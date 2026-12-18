'use strict';

// Modules
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const directory = path.resolve(__dirname, '../.github/workflows');
/**
 * Reads a workflow without running it.
 * @param {string} name - Workflow filename
 * @return {Object} Workflow
 */
const workflow = name => yaml.load(fs.readFileSync(path.join(directory, name), 'utf8'));

describe('Workflow safety', () => {
  const integration = workflow('pr-pantheon-tests.yml');
  const job = integration.jobs['leia-tests'];
  const matrix = job.strategy.matrix;
  const optIn = 'github.event_name == \'workflow_dispatch\' && inputs.run-remote-tests';

  it('only publishes images from main', () => {
    const images = workflow('build-pantheon-images.yml');
    const steps = images.jobs.buildx.steps;
    const gate = 'github.ref == \'refs/heads/main\' && (github.event_name == \'push\'' +
      ' || github.event_name == \'schedule\' || github.event_name == \'workflow_dispatch\')';
    assert.deepStrictEqual(images.on.push.branches, ['main']);
    assert(Object.hasOwn(images.on, 'pull_request'));
    assert(Object.hasOwn(images.on, 'workflow_dispatch'));
    assert.deepStrictEqual(images.on.schedule, [{cron: '0 3 * * 1'}]);
    assert.strictEqual(steps.find(step => step.uses && step.uses.startsWith('docker/login-action@')).if, gate);
    const build = steps.find(step => step.uses && step.uses.startsWith('docker/build-push-action@'));
    assert.strictEqual(build.with.push, '${{ ' + gate + ' }}');
    assert.strictEqual(build.with.platforms, 'linux/amd64,linux/arm64');
    assert.strictEqual(images.jobs.buildx.strategy.matrix.include.length, 12);
  });

  it('adds remote fixture pairs only on explicit boolean dispatch', () => {
    const input = integration.on.workflow_dispatch.inputs['run-remote-tests'];
    assert.strictEqual(input.type, 'boolean');
    assert.strictEqual(input.default, false);
    assert.deepStrictEqual(matrix['leia-test'], [
      'examples/pantheon-downstreamer-1', 'examples/pantheon-downstreamer-2',
      'examples/pantheon-drush-uri', 'examples/pantheon-php-warning', 'examples/frontend-build', 'examples/pantheon-mysql84',
    ]);
    // Assert the gate and parse only the literal JSON, not executable expressions.
    const prefix = '${{ fromJSON(' + optIn + ' && \'';
    const suffix = '\' || \'[]\') }}';
    assert(matrix.include.startsWith(prefix) && matrix.include.endsWith(suffix));
    const remote = JSON.parse(matrix.include.slice(prefix.length, -suffix.length));
    assert.deepStrictEqual(remote.map(fixture => fixture['leia-test']), [
      'examples/drupal7', 'examples/drupal9', 'examples/drupal10', 'examples/drupal11',
      'examples/init', 'examples/wordpress', 'examples/wordpressnetworkdomain',
    ]);
    assert(remote.every(fixture => fixture.remote === true));
    assert.strictEqual(job.concurrency.group, 'pantheon-fixture-${{ matrix.leia-test }}');
    assert.strictEqual(job.concurrency['cancel-in-progress'], false);
  });

  it('supplies the token only to opted-in remote Leia steps', () => {
    assert(!Object.hasOwn(job.env, 'PANTHEON_MACHINE_TOKEN'));
    const leia = job.steps.filter(step => step.uses && step.uses.startsWith('lando/run-leia-action@'));
    assert.deepStrictEqual(leia.map(step => step.id), ['tests-stable', 'tests-edge']);
    assert.deepStrictEqual(job.steps.filter(step => step.env && step.env.PANTHEON_MACHINE_TOKEN), leia);
    for (const step of leia) {
      assert.strictEqual(step.env.PANTHEON_MACHINE_TOKEN,
        '${{ matrix.remote && ' + optIn + ' && secrets.PANTHEON_MACHINE_TOKEN || \'\' }}');
      assert.strictEqual(step.with['cleanup-header'], 'Destroy tests');
    }
  });
});
