'use strict';

const _ = require('lodash');
const chai = require('chai');
const withoutLegacy = require('../utils/without-legacy');

chai.should();

describe('without-legacy', () => {
  describe('#withoutLegacy', () => {
    it('should drop current versions from legacy instead of lodash-merging the array', () => {
      const pluginConfig = {version: '7.4', legacy: ['6', '6.0', '2.8']};
      const config = withoutLegacy(pluginConfig, ['6', '6.0']);

      config.legacy.should.deep.equal(['2.8']);
      config.version.should.equal('7.4');

      // lodash.merge leaves leftover indices when the override array is shorter.
      const merged = _.merge({}, pluginConfig, {legacy: []});
      merged.legacy.should.deep.equal(['6', '6.0', '2.8']);
    });

    it('should merge extra overrides before replacing legacy', () => {
      const config = withoutLegacy(
        {legacy: ['10.4', '10.3', '10.1'], creds: {user: 'mariadb'}},
        ['10.4', '10.3'],
        {creds: {user: 'pantheon', database: 'pantheon'}},
      );

      config.legacy.should.deep.equal(['10.1']);
      config.creds.should.deep.equal({user: 'pantheon', database: 'pantheon'});
    });
  });
});
