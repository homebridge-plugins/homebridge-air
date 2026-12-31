# Changelog

All notable changes to this project will be documented in this file. This project uses [Semantic Versioning](https://semver.org/)

## v2.4.0 (Pending Release)

### Changed

- docs: use the new certified by homebridge badge in the readme
- chore(deps): update the antfu eslint config to v11
- fix(ui): show the same logo on the settings page as in the readme
- chore(github): let Dependabot check for updates once a month, with small updates together
- feat(ui): use the shared settings page of the homebridge plugins
- chore: remove ts-node, nodemon and typedoc, which nothing uses
- chore: use the same typescript settings as the other plugins
- ci: use the same release workflow as the other plugins
- fix(ui): give the settings page the same look as in the other plugins
- chore(github): use the default code scanning of github, without a workflow file
- chore(lint): turn off three old rules for vue files
- chore(deps): dependency updates

## v2.3.5 (2026-12-28)

### Changed

- chore: add the homepage to package.json

## v2.3.4 (2026-12-27)

### Changed

- chore(deps): dependency updates
- docs: say carbon monoxide is not shown, and what matter shows

## v2.3.3 (2026-11-14)

### Changed

- ci: update github actions to their latest versions (#104)
- fix: stop loading the Matter stack on bridges that only use HAP (#105) (@tbaur)
- fix(schema): stop the plugin logging default failing ui validation (#106) (@tbaur)
- chore(deps): dependency updates
- chore: leave CLAUDE.md out of the published package
- ci: publish releases with node.js v26, the current lts

## v2.3.2 (2026-10-18)

### Changed

- fix: stop logging provider URLs that include the API key (#103) (@tbaur)

## v2.3.1 (2026-10-18)

### Changed

- fix(schema): require the plugin logging level to drop the duplicate none entry (#96)
- chore(deps): dependency updates

## v2.3.0 (2026-08-18)

### Changed

- fix: replace the dead bit.ly bug-report link with the GitHub issue form (#91) (@tbaur)
- fix(ui): stop describing the plugin as AirNow and zip-code only (#92) (@tbaur)
- fix: align config types with the schema for refreshRate, logging and firmware (#90) (@tbaur)
- fix(ui): bind Location tab actions once (#88) (@tbaur)
- fix(schema): show per-device settings for city or coordinate locations (#89) (@tbaur)
- fix(schema): accept numeric lat/long and drop the API key email widget (#87) (@tbaur)
- fix(ui): let the Location tab save AirNow or AQICN (#93) (@tbaur)
- feat: name an accessory yourself with the new Device Name setting (#94) (@tbaur)
- fix(ui): drop the example place name from the Device Name field (#95) (@tbaur)
- chore(deps): dependency updates

## v2.2.3 (2026-08-13)

### Changed

- fix: keep debug warnings, errors and successes out of the log unless debug is on
- chore(deps): dependency updates

## v2.2.2 (2026-08-09)

### Changed

- chore: keep test files out of the published package
- chore(github): run the build and tests in ci, on node 22, 24 and 26
- chore: use the same lint setup across every plugin
- chore: add a changelog:sync script to populate the pending section from the commits
- chore: count a repeated commit subject once when syncing the changelog
- chore(github): check the changelog against the commits in ci
- chore: restore the original author and remove personal funding links
- docs: add node 26 to the supported node versions
- chore: allow dependency install scripts by package name rather than pinned version, so a version bump cannot silently block a native build
- chore: exclude test files and the test config from the published package
- fix: restore debug logging when the plugin runs in a child bridge
- fix: stop dropping the platform options, so the advanced settings take effect
- fix: report the worst airnow pollutant as the overall air quality, not the last one read
- fix: stop adding a carbon monoxide reading the air quality sensor cannot show
- fix: use the real airnow zip code endpoint on the fallback lookup, so it can succeed
- fix: stop filling in a placeholder zip code that blocked the coordinates fallback
- fix: stop two refreshes running at once, and stop polling when homebridge shuts down
- fix: stop confirming updateRate and pushRate in the log, when nothing reads either
- fix: clamp the poll interval, so a very large refresh rate cannot make it poll every millisecond
- fix: explain an empty AirNow result as no station in range, not a bad response (#84)
- fix: accept the newer AirNow response shape as well as the older one (#84) (@horsenoggingit)
- fix: use the AirNow endpoint that finds a reading per pollutant (#84) (@horsenoggingit)
- chore(deps): dependency updates

## v2.2.1 (2026-07-28)

### Changed

- chore(deps): dependency updates
- chore(github): allow the codeql scan to be started manually
- chore(deps): bump undici from 8.7.0 to 8.8.0 (#78)
- chore(github): stop concurrent release runs racing for the same version
- fix: read the aqicn pm2.5 index off the scale it is published on (#79) (@jsiegenthaler)
- chore: add the supports-matter keyword
- chore(github): use the shared homebridge action to deprecate past pre-releases
- style(ui): standardise the custom ui layout and sync the support tab with the readme
- fix(schema): declare required fields the standard way so the homebridge ui stops reporting a config validation failure
- chore: declare the supports-hap and supports-matter transport keywords for the homebridge ui
- chore(deps): dependency updates

## v2.2.0 (2026-07-20)

### Changed

- fix: report pollutant readings as concentrations rather than aqi index values (#77) (@dougrs007)
- fix: name the correct provider in the cached data debug message (#73) (@jsiegenthaler)
- fix(schema): give the logging levels clear, distinct names (#76) (@jsiegenthaler)

## v2.1.2 (2026-07-19)

### Changed

- fix(schema): show the city field as soon as a provider is chosen and use 'location' for the add button (#75) (@jsiegenthaler)

## v2.1.1 (2026-07-18)

### Changed

- chore(deps): dependency updates

## v2.1.0 (2026-07-17)

### Changed

- feat: name new accessories after the station their data describes (#69) (@jsiegenthaler)
- fix: strip the station prefix from aqicn station name paths (#72) (@jsiegenthaler)
- docs: spell airnow consistently (#71) (@jsiegenthaler)
- docs: mention both air quality providers in the plugin description (#74) (@jsiegenthaler)
- docs: spell aqicn consistently as uppercase across the project (#74) (@jsiegenthaler)
- fix: drop the country from aqicn station names so homekit accepts them (#74) (@jsiegenthaler)
- fix: collapse doubled spaces left behind when cleaning accessory names (#74) (@jsiegenthaler)

## v2.0.3 (2026-07-15)

### Changed

- fix: stop the config ui failing validation over the optional logging settings (#70) (@jsiegenthaler)

## v2.0.2 (2026-07-15)

### Changed

- fix: give aqicn accessories a unique serial number instead of a shared placeholder (#49) (@jsiegenthaler)
- fix: report the air quality provider as the manufacturer instead of always airnow (#68) (@jsiegenthaler)

## v2.0.1 (2026-07-15)

### Changed

- chore(deps): update dependencies
- chore: add .idea to .gitignore
- fix: guard Matter API calls for optional api.matter
- chore(github): align workflows, funding and issue templates with the other org plugins
- chore: align npm publishing files with the other org plugins
- chore: standardise the eslint setup with the other org plugins
- refactor: store device instances on their accessories like the other org plugins
- style: apply the standardised lint rules
- chore: standardise the package scripts and publishing config
- chore: update the plugin metadata for the new maintainer
- docs: refresh the readme
- docs: add claude and copilot instructions files
- docs: use the standard org readme banner
- fix: keep matter display names within the 32 character limit
- chore(github): update the setup-node action to v7
- fix: convert aqicn station and city website paths into valid feed api paths (#49) (@jsiegenthaler)
- fix: fall back to the highest pollutant reading when aqicn omits the overall aqi (#7) (@rafalkarolczyk)
- fix: report the real aqicn api error message instead of a generic missing data error (#7) (@rafalkarolczyk)
- fix: request aqicn community sensors using their a prefixed feed id (#7) (#49) (@jsiegenthaler)
- fix: remove cached accessories for devices that are no longer configured (#49) (@jsiegenthaler)
- fix: accept a prefixed sensor ids written inside a station path (#7) (@rafalkarolczyk)

## [2.0.0](https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.8...v2.0.0) (2026-04-15)

### What's Changed
- Added Homebridge v2.0 Matter support with runtime HAP/Matter platform proxy selection.
- Added Matter platform implementation and Matter sensor poller with AQI state updates.
- Added config options `options.enableMatter` and `options.preferMatter` with distinct fallback behavior.
- Added schema UI support for Matter settings.
- Added tests for platform proxy runtime selection and fallback semantics.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.8...v2.0.0

## [1.0.8](https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.7...v1.0.8) (2025-11-03)

### What's Changed
- **Bug Fix**: Fixed AirNow API endpoints to use correct paths (`latLong` and `zipCode`) per official documentation
- **Feature**: Added "Save to Config" button on location lookup tab with duplicate prevention
- **Feature**: Implemented 10-minute caching and rate limiting (60 calls/hour) per AirNow best practices
- **Feature**: Added reverse geocoding fallback using OpenStreetMap Nominatim API
- **Improvement**: Enhanced error handling and debug logging
- Housekeeping and updated dependencies

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.7...v1.0.8

## [1.0.7](https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.6...v1.0.7) (2025-09-17)

### What's Changed
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.6...v1.0.7

## [1.0.6](https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.5...v1.0.6) (2025-09-15)

### What's Changed
- Enable blank issues in issue template configuration ([56f3f86](https://github.com/homebridge-plugins/homebridge-air/commit/56f3f86))
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.5...v1.0.6

## [1.0.5](https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.4...v1.0.5) (2025-09-03)

### What's Changed
- Fix HAP-NodeJS warning by validating accessory names before constructor call [#31](https://github.com/homebridge-plugins/homebridge-air/pull/31)
- Fix AQICN API response structure handling and improve error messages
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.4...v1.0.5

## [1.0.4](https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.3...v1.0.4) (2025-09-03)

### What's Changed
- Fix AQICN status parsing bug by handling different data structures correctly [#24](https://github.com/homebridge-plugins/homebridge-air/pull/24)
- Modified parseStatus() method to conditionally handle AirNow (array) vs AQICN (object) data structures
- Added test case for AQICN device status handling
- Resolves AQICN provider failing to parse air quality data [#22](https://github.com/homebridge-plugins/homebridge-air/issues/22)

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.3...v1.0.4

## [1.0.3](https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.2...v1.0.3) (2025-04-10)

### What's Changed
- Fix AQICN status update bug by completing interface and adding error handling [#17](https://github.com/homebridge-plugins/homebridge-air/pull/17)
- Fix can't fetch data from AQICN [#11](https://github.com/homebridge-plugins/homebridge-air/pull/11)
- Update config.schema.json [#19](https://github.com/homebridge-plugins/homebridge-air/pull/19)
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.2...v1.0.3

## [1.0.2](https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.1...v1.0.2) (2025-03-05)

### What's Changed
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.1...v1.0.2

## [1.0.1](https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.0...v1.0.1) (2025-01-25)

### What's Changed
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v1.0.0...v1.0.1

## [1.0.0](https://github.com/homebridge-plugins/homebridge-air/compare/v0.1.0...v1.0.0) (2024-11-10)

### What's Changed
- Release of [homebridge-air](https://github.com/homebridge-plugins/homebridge-air) which allows you to see the air quality from AirNow Web API.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-air/compare/v0.1.0...v1.0.0

## [0.1.0](https://github.com/homebridge-plugins/homebridge-air/releases/tag/v0.1.0) (2024-09-07)

### What's Changed
- Initial Release
