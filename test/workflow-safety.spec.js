'use strict';

// Modules
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const yaml = require('js-yaml');

/**
 * Reads a workflow without contacting GitHub or running its steps.
 * @param {string} name - Workflow filename
 * @return {Object} Parsed workflow
 */
const readWorkflow = name => yaml.load(fs.readFileSync(path.join(__dirname, '../.github/workflows', name), 'utf8'));

/**
 * Evaluates the limited shared JS/GitHub expression syntax used by these gates.
 * @param {string} expression - Workflow expression
 * @param {Object} context - Synthetic event, input, matrix and secret context
 * @return {*} Evaluated value
 */
const evaluate = (expression, context) => vm.runInNewContext(expression.trim()
  .replace(/^\$\{\{\s*|\s*\}\}$/g, '')
  .replace(/\b(inputs|matrix)\.([\w-]+)/g, (_, object, key) => `${object}['${key}']`),
Object.assign({fromJSON: JSON.parse, contains: (values, value) => values.includes(value)}, context));

describe('Workflow publication safety', () => {
  const images = readWorkflow('build-pantheon-images.yml');
  const integration = readWorkflow('pr-pantheon-tests.yml');
  const job = integration.jobs['leia-tests'];
  const build = images.jobs.buildx.steps.find(step => step.uses === 'docker/build-push-action@v7');
  const login = images.jobs.buildx.steps.find(step => step.uses === 'docker/login-action@v4');
  const leia = job.steps.find(step => step.uses === 'lando/run-leia-action@v2');
  const stagger = job.steps.find(step => step.name === 'Stagger start to avoid Pantheon API burst');
  const localFixtures = [
    'examples/pantheon-downstreamer-1',
    'examples/pantheon-downstreamer-2',
    'examples/pantheon-drush-uri',
    'examples/pantheon-php-warning',
    'examples/pantheon-mysql84',
    'examples/frontend-build',
  ];
  const remoteFixtures = [
    'examples/drupal7',
    'examples/drupal9',
    'examples/drupal10',
    'examples/drupal11',
    'examples/init',
    'examples/wordpress',
    'examples/wordpressnetworkdomain',
  ];
  const scenarios = [
    {name: 'pull request', event: 'pull_request', ref: 'refs/pull/375/merge', optIn: false, remote: false, publish: false},
    {name: 'default dispatch', event: 'workflow_dispatch', ref: 'refs/heads/main', optIn: false, remote: false, publish: false},
    {name: 'opt-in dispatch', event: 'workflow_dispatch', ref: 'refs/heads/main', optIn: true, remote: true, publish: false},
    {name: 'main push', event: 'push', ref: 'refs/heads/main', optIn: false, remote: false, publish: true},
    {name: 'other push', event: 'push', ref: 'refs/heads/fix', optIn: true, remote: false, publish: false},
    {name: 'PR with opt-in value', event: 'pull_request', ref: 'refs/pull/375/merge', optIn: true, remote: false, publish: false},
  ];

  for (const scenario of scenarios) {
    it(`should gate effects for ${scenario.name}`, () => {
      const context = {
        github: {event_name: scenario.event, ref: scenario.ref},
        inputs: scenario.event === 'workflow_dispatch' ? {'run-remote-tests': scenario.optIn} : {},
        secrets: {PANTHEON_MACHINE_TOKEN: 'synthetic-token'},
      };
      assert.strictEqual(evaluate(login.if, context), scenario.publish);
      assert.strictEqual(evaluate(build.with.push, context), scenario.publish);
      const fixtures = Array.from(evaluate(job.strategy.matrix['leia-test'], context));
      const expectedFixtures = scenario.remote ? localFixtures.concat(remoteFixtures) : localFixtures.slice();
      assert.deepStrictEqual(fixtures.sort(), expectedFixtures.sort());
      assert.strictEqual(fixtures.length * job.strategy.matrix['lando-version'].length, scenario.remote ? 26 : 12);
      for (const fixture of fixtures) {
        context.matrix = {'leia-test': fixture};
        const needsToken = remoteFixtures.includes(fixture);
        const expected = scenario.remote && needsToken ? 'synthetic-token' : '';
        assert.strictEqual(evaluate(leia.env.PANTHEON_MACHINE_TOKEN, context), expected);
        assert.strictEqual(evaluate(stagger.if, context), needsToken);
      }
    });
  }

  it('should retain all multi-architecture image builds and main-only publishing', () => {
    assert.deepStrictEqual(images.on.push.branches, ['main']);
    assert(Object.hasOwn(images.on, 'pull_request'));
    assert.strictEqual(images.jobs.buildx.strategy.matrix.include.length, 12);
    assert.strictEqual(build.with.platforms, 'linux/amd64,linux/arm64');
    assert.strictEqual(build.with.tags, 'devwithlando/${{ matrix.image }}:${{ matrix.tag }}${{ steps.pr.outputs.tag-suffix }}');
    assert.strictEqual(login.if, 'github.event_name == \'push\' && github.ref == \'refs/heads/main\'');
  });

  it('should keep the image builder as the only push-triggered workflow', () => {
    const directory = path.join(__dirname, '../.github/workflows');
    const pushWorkflows = fs.readdirSync(directory).filter(name => {
      const triggers = readWorkflow(name).on;
      return typeof triggers === 'object' && Object.hasOwn(triggers, 'push');
    });
    assert.deepStrictEqual(pushWorkflows, ['build-pantheon-images.yml']);
  });

  it('should require explicit boolean manual consent and scope the token to Leia', () => {
    const input = integration.on.workflow_dispatch.inputs['run-remote-tests'];
    assert.strictEqual(input.type, 'boolean');
    assert.strictEqual(input.default, false);
    assert(!Object.hasOwn(job.env, 'PANTHEON_MACHINE_TOKEN'));
    assert.strictEqual(leia.with.version, '1.0.0-beta.4');
    assert.deepStrictEqual(job.strategy.matrix['lando-version'], ['3-edge', '3-stable']);
    assert(Object.hasOwn(integration.on, 'pull_request'));
    assert(!Object.hasOwn(integration.on, 'push'));
    assert.strictEqual(job.steps.filter(step => step.env && step.env.PANTHEON_MACHINE_TOKEN).length, 1);
  });
});
