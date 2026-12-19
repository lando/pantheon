'use strict';

const _ = require('lodash');
const LandoRedis = require('@lando/redis/builders/redis.js');
const withoutLegacy = require('../utils/without-legacy');

// Pantheon Object Cache is Redis 6.2 (or 2.8). Redis 6 is current, not legacy.
const config = withoutLegacy(LandoRedis.config, ['6', '6.2', '6.0']);

// Builder
module.exports = {
  name: 'pantheon-redis',
  parent: '_service',
  config,
  builder: (parent, config) => class PantheonRedis extends LandoRedis.builder(parent, config) {
    constructor(id, options = {}) {
      super(id, options, {services: _.set({}, options.name)});
    }
  },
};
