'use strict';

const _ = require('lodash');

/**
 * Clones a Lando service plugin config and drops versions from `legacy`.
 *
 * lodash.merge cannot replace arrays with a shorter list; leftover indices stay.
 * Assign `legacy` after the merge so Pantheon-current versions are not flagged.
 *
 * @param {Object} pluginConfig - Upstream plugin config
 * @param {string[]} currentVersions - Versions Pantheon currently runs
 * @param {Object} [overrides={}] - Extra config merged before replacing legacy
 * @return {Object} Config with currentVersions removed from legacy
 */
module.exports = (pluginConfig, currentVersions, overrides = {}) => {
  const config = _.merge({}, pluginConfig, overrides);
  config.legacy = _.difference(pluginConfig.legacy || [], currentVersions);
  return config;
};
