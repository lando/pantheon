'use strict';

const chai = require('chai');
const LandoMariadb = require('@lando/mariadb/builders/mariadb.js');
const LandoRedis = require('@lando/redis/builders/redis.js');
const pantheonMariadb = require('../builders/pantheon-mariadb');
const pantheonMariadbArm = require('../builders/pantheon-mariadb-arm');
const pantheonRedis = require('../builders/pantheon-redis');

chai.should();

/**
 * Instantiates a pantheon service builder with a parent that records options.
 * @param {Object} builder - Builder module
 * @param {Object} options - Service options
 * @return {Object} Constructed service
 */
const buildService = (builder, options) => {
  class Parent {
    constructor(id, serviceOptions) {
      this.options = serviceOptions;
    }
  }
  const Service = builder.builder(Parent, builder.config);
  return new Service(options.name, options);
};

describe('pantheon service builders', () => {
  describe('pantheon-redis', () => {
    it('should not treat Pantheon Redis 6 as legacy', () => {
      LandoRedis.config.legacy.should.include('6.0');
      pantheonRedis.config.legacy.should.not.include('6');
      pantheonRedis.config.legacy.should.not.include('6.2');
    });

    it('should still treat Redis 6.0 and 2.8 as legacy', () => {
      pantheonRedis.config.legacy.should.include('6.0');
      pantheonRedis.config.legacy.should.include('2.8');
    });

    it('should pass the overridden legacy list into the parent redis builder', () => {
      const service = buildService(pantheonRedis, {name: 'cache', version: '6'});
      service.options.legacy.should.not.include('6');
      service.options.version.should.equal('6');
    });
  });

  describe('pantheon-mariadb', () => {
    it('should not treat Pantheon MariaDB 10.3 or 10.4 as legacy', () => {
      LandoMariadb.config.legacy.should.include('10.3');
      LandoMariadb.config.legacy.should.include('10.4');
      pantheonMariadb.config.legacy.should.not.include('10.3');
      pantheonMariadb.config.legacy.should.not.include('10.4');
      pantheonMariadb.config.legacy.should.not.include('10.6');
    });

    it('should still treat MariaDB 10.1 as legacy', () => {
      pantheonMariadb.config.legacy.should.include('10.1');
      pantheonMariadbArm.config.legacy.should.deep.equal(['10.1']);
    });

    it('should keep pantheon database creds', () => {
      pantheonMariadb.config.creds.should.deep.equal({
        database: 'pantheon',
        password: 'pantheon',
        user: 'pantheon',
      });
    });

    it('should pass the overridden legacy list into the parent mariadb builder', () => {
      const service = buildService(pantheonMariadb, {
        name: 'database',
        version: '10.3',
        _app: {nonRoot: []},
      });
      service.options.legacy.should.not.include('10.3');
      service.options.version.should.equal('10.3');
      service.options.creds.user.should.equal('pantheon');
    });
  });
});
