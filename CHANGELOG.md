## {{ UNRELEASED_VERSION }} - [{{ UNRELEASED_DATE }}]({{ UNRELEASED_LINK }})

## v1.16.2 - [December 19, 2026](https://github.com/lando/pantheon/releases/tag/v1.16.2)

* Updated to [@lando/php@1.13.1](https://github.com/lando/php/releases/tag/v1.13.1)

## v1.16.1 - [December 19, 2026](https://github.com/lando/pantheon/releases/tag/v1.16.1)

* Updated to [@lando/redis@1.4.0](https://github.com/lando/redis/releases/tag/v1.4.0) for Redis 8.4/8.6 support
* Fixed false-positive legacy version warnings for Pantheon Redis `6` and MariaDB `10.3`/`10.4`

## v1.16.0 - [December 12, 2026](https://github.com/lando/pantheon/releases/tag/v1.16.0)

* Updated to [@lando/redis@1.3.0](https://github.com/lando/redis/releases/tag/v1.3.0)
* Updated to [@lando/solr@1.6.0](https://github.com/lando/solr/releases/tag/v1.6.0)
* Updated PHP `8.2`–`8.5` appservers to use the patched `fpm-7` images [#373](https://github.com/lando/pantheon/pull/373)
* Updated local PHP `8.3`–`8.5` appservers to OpenJDK `21` on Debian trixie [#373](https://github.com/lando/pantheon/pull/373)
* Added opt-in MySQL `8.4` support through `database.type: mysql` and `database.version: 8.4` in `pantheon.yml`. MariaDB remains the default [#374](https://github.com/lando/pantheon/issues/374)
* Updated to [@lando/php@1.13.0](https://github.com/lando/php/releases/tag/v1.13.0)

## v1.15.0 - [August 20, 2026](https://github.com/lando/pantheon/releases/tag/v1.15.0)

* Added support for Pantheon `frontend_build`
* Updated PHP `8.2`, `8.3`, `8.4`, and `8.5` images to Terminus `4.3.2` [#360](https://github.com/lando/pantheon/issues/360)
* Fixed `manifest unknown` Docker error by validating `php_version` and `php_runtime_generation` against published images and falling back to a working generation when needed [#347](https://github.com/lando/pantheon/issues/347)
* Added PHP `8.5` coverage to the Drupal 11 Leia example [#352](https://github.com/lando/pantheon/issues/352)

## v1.14.0 - [June 4, 2026](https://github.com/lando/pantheon/releases/tag/v1.14.0)

* Added Solr `9` support [#362](https://github.com/lando/pantheon/pull/362)
* Added PHP `8.5` support with Terminus `4.2.0`
* Added warning when `pantheon.yml` sets a `drush_version` below `8` [#354](https://github.com/lando/pantheon/issues/354)

## v1.13.0 - [March 11, 2026](https://github.com/lando/pantheon/releases/tag/v1.13.0)

* Fixed `@@tx_isolation` usage for MariaDB 10.4 compatibility
* Updated to [@lando/php@1.12.0](https://github.com/lando/php/releases/tag/v1.12.0) to enable mod_headers/mod_expires by default and fix xdebug log ownership

## v1.12.0 - [February 22, 2026](https://github.com/lando/pantheon/releases/tag/v1.12.0)

* Added `-vv`/`--verbose` and `-vvv`/`--debug` flag passthrough to all Terminus commands in `lando pull` and `lando push` [#215](https://github.com/lando/pantheon/issues/215)
* Fixed `Pantheon pre-run scripting` error caused by redundant cert setup on rebuild [#317](https://github.com/lando/pantheon/issues/317)
* Updated PHP 8.4 image to use ImageMagick 7 to match Pantheon's production environment [#315](https://github.com/lando/pantheon/issues/315)
* Added `drush_uri` config option to automatically set `DRUSH_OPTIONS_URI` for Drush
* Set MariaDB `transaction_isolation` to `READ-COMMITTED` to match Pantheon and fix Drupal 10+ status warnings [#246](https://github.com/lando/pantheon/issues/246)
* Fixed `lando init` to initialize main branch to be `master` instead of `main`
* Fixed global drush install issue on PHP 8.4 image
* Added `igbinary` support to `PhpRedis` extension for PHP `7.3`+ images
* Fixed Tika 3 jar download URL that pointed to wrong version directory
* Updated `drush` to latest release version
* Updated to [@lando/php@1.11.1](https://github.com/lando/php/releases/tag/v1.11.1)

## v1.11.0 - [December 8, 2025](https://github.com/lando/pantheon/releases/tag/v1.11.0)

* Added Support for Pantheon's `PHP Runtime Generation 2`
* Added PHP `8.4` support
* Removed support for PHP versions `5.3`, `5.5`, `5.6`, `7.0`, and `7.1`

## v1.10.0 - [September 4, 2025](https://github.com/lando/pantheon/releases/tag/v1.10.0)

* Switched images to [bitnamilegacy](https://github.com/bitnami/containers/issues/83267) namespace
* Updated to [@lando/mariadb@1.7.0](https://github.com/lando/mariadb/releases/tag/v1.7.0)
* Updated to [@lando/php@1.8.0](https://github.com/lando/php/releases/tag/v1.8.0)

## v1.9.5 - [January 31, 2025](https://github.com/lando/pantheon/releases/tag/v1.9.5)

* Added `igbinary`, `tidy`, and `zstd` extensions to PHP 7.0+ images

## v1.9.4 - [January 18, 2025](https://github.com/lando/pantheon/releases/tag/v1.9.4)

* Updated `edge` service to use `varnish:6.0`
* Updated to [@lando/varnish@1.3.1](https://github.com/lando/varnish/releases/tag/v1.3.1)

## v1.9.3 - [January 17, 2025](https://github.com/lando/pantheon/releases/tag/v1.9.3)

* Updated to [@lando/php@1.7.1](https://github.com/lando/php/releases/tag/v1.7.1)
* Updated to [@lando/varnish@1.3.0](https://github.com/lando/varnish/releases/tag/v1.3.0)

## v1.9.2 - [December 13, 2024](https://github.com/lando/pantheon/releases/tag/v1.9.2)

* Fixed bugs present in various interactions with the Pantheon API

## v1.9.1 - [December 11, 2024](https://github.com/lando/pantheon/releases/tag/v1.9.1)

* Fixed bug preventing `lando pull` and `lando push` from correctly surfacing available environments

## v1.9.0 - [December 10, 2024](https://github.com/lando/pantheon/releases/tag/v1.9.0)

* Optimized for `midcore`
* Removed unneeded deps `bluebird`, `dayjs`, and `winston`
* Removed unneeded plugins `@lando/mssql`, `@lando/mysql` and `@lando/postgres`
* Simplified dependency chain
* Updated to [@lando/mariadb@1.6.3](https://github.com/lando/mariadb/releases/tag/v1.6.3)
* Updated to [@lando/php@1.6.3](https://github.com/lando/php/releases/tag/v1.6.3)
* Updated to [@lando/redis@1.2.3](https://github.com/lando/redis/releases/tag/v1.2.3)
* Updated to [@lando/solr@1.3.3](https://github.com/lando/solr/releases/tag/v1.3.3)
* Updated to [@lando/varnish@1.2.3](https://github.com/lando/varnish/releases/tag/v1.2.3)
* Updated to [js-yaml@^4.1.0](https://www.npmjs.com/package/js-yaml)

## v1.8.3 - [December 6, 2024](https://github.com/lando/pantheon/releases/tag/v1.8.3)

* Updated the version index.md to get Docuverse page to build correctly

## v1.8.2 - [December 4, 2024](https://github.com/lando/pantheon/releases/tag/v1.8.2)

* Updated to [@lando/vitepress-theme-default-plus@v1.1.0-beta.24](https://github.com/lando/vitepress-theme-default-plus/releases/tag/v1.1.0-beta.24)

## v1.8.1 - [November 4, 2024](https://github.com/lando/pantheon/releases/tag/v1.8.1)

* Updated to [@lando/vitepress-theme-default-plus@v1.1.0-beta.18](https://github.com/lando/vitepress-theme-default-plus/releases/tag/v1.1.0-beta.18)

## v1.8.0 - [October 25, 2024](https://github.com/lando/pantheon/releases/tag/v1.8.0)

* Updated release process to generate an edge release when stable releases are created

## v1.7.1 - [October 18, 2024](https://github.com/lando/pantheon/releases/tag/v1.7.1)

* Updated to [@lando/php@1.5.0](https://github.com/lando/php/releases/tag/v1.5.0)
* Removed `@lando/nginx`

## v1.7.0 - [October 17, 2024](https://github.com/lando/pantheon/releases/tag/v1.7.0)

* Updated all images to [gen4](https://hub.docker.com/repository/docker/devwithlando/pantheon-appserver/tags?name=-4)
* Updated to [@lando/nginx@1.3.0](https://github.com/lando/nginx/releases/tag/v1.3.0)
* Updated to [@lando/php@1.4.0](https://github.com/lando/php/releases/tag/v1.4.0)

## v1.6.0 - [October 16, 2024](https://github.com/lando/pantheon/releases/tag/v1.6.0)

* Fixed blocking `certs` issues [#261](https://github.com/lando/pantheon/issues/261) [#262](https://github.com/lando/pantheon/issues/262)
* Improved perfomance during `lando init` when `--pantheon-site` is passed in [#254](https://github.com/lando/pantheon/issues/254)

## v1.5.0 - [April 30, 2024](https://github.com/lando/pantheon/releases/tag/v1.5.0)

* Added Drupal10 config file to allow for a `framework: drupal10` value [#242](https://github.com/lando/pantheon/issues/242)

## v1.4.2 - [April 5, 2024](https://github.com/lando/pantheon/releases/tag/v1.4.2)

* Fixed issue with the previous portforward fix [#237](https://github.com/lando/pantheon/issues/237)

## v1.4.1 - [April 5, 2024](https://github.com/lando/pantheon/releases/tag/v1.4.1)

* Fixed issue with portforwarding no longer being available on the `database` service [#237](https://github.com/lando/pantheon/issues/237)

## v1.4.0 - [April 1, 2024](https://github.com/lando/pantheon/releases/tag/v1.4.0)

**CRITICAL FIX**

* Addressed issue with legacy usage of the Pantheon Terminus API that has now been fully deprecated. Fixes issues with running `lando init`, `lando pull` and `lando push` in the Pantheon recipe. [#230](https://github.com/lando/pantheon/pull/230)

## v1.3.0 - [March 8, 2024](https://github.com/lando/pantheon/releases/tag/v1.3.0)

* Updated to latest database services

## v1.2.0 - [March 4, 2024](https://github.com/lando/pantheon/releases/tag/v1.2.0)

### Fixes

* Improved `database` selection for purposes of `config` loading, fixes some `database` bootup issues when the `database` type is overriden downstream

## v1.1.0 - [March 4, 2024](https://github.com/lando/pantheon/releases/tag/v1.1.0)

### New Features

* Added support for `php:8.3`
* Added support for `php:8.2`

### Fixes

* Fixed deprecation notices from Terminus for some versions of PHP [#168](https://github.com/lando/pantheon/issues/168)

### Internal

* Updated to `@lando/php@1.2.0`
* Updated config loading to respect Lando's config settings
* Added some config test coverage
* Added drupal10 test coverage

## v1.0.1 - [January 8, 2024](https://github.com/lando/pantheon/releases/tag/v1.0.1)

* Fixed missing proxy configuration

## v1.0.0 - [December 7, 2023](https://github.com/lando/pantheon/releases/tag/v1.0.0)

* Dialed fully for `lando update`

## v0.14.0 - [December 4, 2023](https://github.com/lando/pantheon/releases/tag/v0.14.0)

* Fixed broken `mkdirp` module usage [#202](https://github.com/lando/pantheon/pull/202)
* Isolated plugin [#202](https://github.com/lando/pantheon/pull/202)
* Extended wait time for user [#202](https://github.com/lando/pantheon/pull/202)

## v0.13.0 - [October 5, 2023](https://github.com/lando/pantheon/releases/tag/v0.13.0)

* Updated path to error log [#190](https://github.com/lando/pantheon/pull/190)
* Added script to make sure user is loaded before repo clone [#198](https://github.com/lando/pantheon/pull/198)
* Added warning/documentation regarding table prefixes on import [#171](https://github.com/lando/pantheon/pull/171)

## v0.12.0 - [July 3, 2023](https://github.com/lando/pantheon/releases/tag/v0.12.0)

* Removed bundle-dependencies and version-bump-prompt from plugin
* Updated package to use prepare-release-action
* Updated documentation to reflect new release process

## v0.11.0 - [May 26, 2023](https://github.com/lando/pantheon/releases/tag/v0.11.0)

* Set default redis to v6 and added default password [#147](https://github.com/lando/pantheon/issues/147)

## v0.10.1 - [May 1, 2023](https://github.com/lando/pantheon/releases/tag/v0.10.1)

* Improved post `pull|push|switch` token re-auth so it only happens when needed

## v0.10.0 - [March 20, 2023](https://github.com/lando/pantheon/releases/tag/v0.10.0)

* Added support for `php` `8.2` [#159](https://github.com/lando/pantheon/issues/159)
* Added correct configset for `solr8` [#15](https://github.com/lando/pantheon/issues/15)

## v0.9.0 - [March 1, 2023](https://github.com/lando/pantheon/releases/tag/v0.9.0)

* Added support for `php` `8.1` [#132](https://github.com/lando/pantheon/issues/132)
* Added support for `solr8` [#15](https://github.com/lando/pantheon/issues/15)
* Fixed bug causing `Fatal error: Uncaught PDOException` in `prepend.php`[#139](https://github.com/lando/pantheon/issues/139)
* Fixed bug where database did not persist on `lando rebuild` for Apple Silicon users. [#148](https://github.com/lando/pantheon/pull/148)

## v0.8.0 - [February 28, 2023](https://github.com/lando/pantheon/releases/tag/v0.8.0)

* Database persistence for Apple Silicon users. [PR #148](https://github.com/lando/pantheon/pull/148)
* Solr8 compatibility [#15](https://github.com/lando/pantheon/issues/15)

## v0.7.0 - [December 12, 2022](https://github.com/lando/pantheon/releases/tag/v0.7.0)

* Added bundle-dependencies to release process.
* Fixed bug in plugin dogfooding test.

## v0.6.0 - [September 7, 2022](https://github.com/lando/pantheon/releases/tag/v0.6.0)

* HYPERDRIVED

## v0.5.9 - [April 21, 2022](https://github.com/lando/pantheon/releases/tag/v0.5.9)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Upgrade 8.0 image to use Terminus 3.0.7

## v0.5.8 - [April 13, 2022](https://github.com/lando/pantheon/releases/tag/v0.5.8)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Update Redis config to use redis:6 for M1 Mac users. [PR #108](https://github.com/lando/pantheon/pull/108)
* Match pantheon varnish max header [#109](https://github.com/lando/pantheon/issues/109)

## RELEASED

## v0.5.7 - [February 11, 2022](https://github.com/lando/pantheon/releases/tag/v0.5.7)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Adjust functionality for pushing keys on various sources for lando init

## v0.5.6 - [February 2, 2022](https://github.com/lando/pantheon/releases/tag/v0.5.6)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Update terminus to 3.0.4 in php 8.0 image [PR #100](https://github.com/lando/pantheon/pull/100)
* Fix typo in README [PR #99](https://github.com/lando/pantheon/pull/99)
* Add the no-interaction flag to composer global require commands [PR #98](https://github.com/lando/pantheon/pull/98)

## v0.5.5 - [December 10, 2021](https://github.com/lando/pantheon/releases/tag/v0.5.5)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Empty release to rebuild on npm

## v0.5.4 - [December 9, 2021](https://github.com/lando/pantheon/releases/tag/v0.5.4)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Add mariadb to Pantheon integration. [#16](https://github.com/lando/pantheon/issues/16)

## v0.5.3 - [December 9, 2021](https://github.com/lando/pantheon/releases/tag/v0.5.3)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Update builder.js to use gen4 tags

## v0.5.2 - [December 8, 2021](https://github.com/lando/pantheon/releases/tag/v0.5.2)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Fixed issues with the `switch` command [#13](https://github.com/lando/pantheon/issues/13)

## v0.5.1 - [December 7, 2021](https://github.com/lando/pantheon/releases/tag/v0.5.1)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Added in php8.0 support [#5](https://github.com/lando/pantheon/issues/5)
* Fixed Typo in Doc [PR#84](https://github.com/lando/pantheon/pull/84)

## v0.5.0 - [November 12, 2021](https://github.com/lando/pantheon/releases/tag/v0.5.0)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* First release of `pantheon` as an external plugin!
* [lando/lando#3137](https://github.com/lando/lando/issues/3137): Add core Docker MariaDB for ARM (M1 Mac) support
* [pantheon-systems/localdev#266](https://github.com/pantheon-systems/localdev/issues/266): Default MariaDB to 10.3, 10.4 and 10.1 available.
