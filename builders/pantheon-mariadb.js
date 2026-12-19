'use strict';

const _ = require('lodash');
const LandoMariadb = require('@lando/mariadb/builders/mariadb.js');
const withoutLegacy = require('../utils/without-legacy');

// Pantheon still defaults to 10.3 and offers 10.4/10.6. ARM already treats only 10.1 as legacy.
const config = withoutLegacy(LandoMariadb.config, ['10.6', '10.4', '10.3'], {
  creds: {
    database: 'pantheon',
    password: 'pantheon',
    user: 'pantheon',
  },
});

// Builder
module.exports = {
  name: 'pantheon-mariadb',
  parent: '_service',
  config,
  builder: (parent, config) => class PantheonMariadb extends LandoMariadb.builder(parent, config) {
    constructor(id, options = {}) {
      super(id, options, {services: _.set({}, options.name)});
    }
  },
};
