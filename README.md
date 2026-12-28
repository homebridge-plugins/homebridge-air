<p align="center">
   <a href="https://github.com/homebridge-plugins/homebridge-air"><img alt="homebridge-air" src="https://raw.githubusercontent.com/homebridge-plugins/homebridge-air/latest/branding/Homebridge_x_Air.png" width="600px"></a>
</p>
<span align="center">

## homebridge-air

Homebridge plugin to integrate air quality data into HomeKit

[![npm](https://img.shields.io/npm/v/@homebridge-plugins/homebridge-air/latest?label=latest)](https://www.npmjs.com/package/@homebridge-plugins/homebridge-air)
[![npm](https://img.shields.io/npm/v/@homebridge-plugins/homebridge-air/beta?label=beta)](https://github.com/homebridge/homebridge/wiki/How-to-Install-Alternate-Plugin-Versions)<br>
[![certified-by-homebridge](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/homebridge/plugins/latest/assets/badges/@homebridge-plugins/homebridge-air.json&style=flat)](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge)<br>
[![npm](https://img.shields.io/npm/dt/@homebridge-plugins/homebridge-air)](https://www.npmjs.com/package/@homebridge-plugins/homebridge-air)
[![Discord](https://img.shields.io/discord/432663330281226270?color=728ED5&logo=discord&label=hb-discord)](https://discord.gg/bHjKNkN)

</span>

### Plugin Information

- This plugin allows you to view live air quality data for your location within HomeKit. The plugin:
  - creates a HomeKit air quality sensor for each city you configure
  - retrieves its data from [AirNow](https://www.airnow.gov) (USA) or [Aqicn](https://aqicn.org) (international)
  - requires a free API key from the provider you choose

### Prerequisites

- To use this plugin, you will need to already have:
  - [Node](https://nodejs.org): latest version of `v22`, `v24` or `v26` - any other major version is not supported.
  - [Homebridge](https://homebridge.io): `v2` - refer to link for more information and installation instructions.

### Setup

- [Installation](https://github.com/homebridge-plugins/homebridge-air/wiki/Installation)
- [Configuration](https://github.com/homebridge-plugins/homebridge-air/wiki/Configuration)
- [Beta Version](https://github.com/homebridge-plugins/homebridge-air/wiki/Beta-Version)
- [Node Version](https://github.com/homebridge-plugins/homebridge-air/wiki/Node-Version)

### Features

- Measurements shown are PM2.5, PM10 and O3 for AirNow. AQICN adds NO2 and SO2.
  - The Home app shows the overall air quality; the Eve app shows more of the individual measurements.
  - Under Matter, only the overall air quality is shown.
- **Device Name** names an accessory whatever you like, per location, on the settings form or when adding a location from the Location tab:
  - Left empty, a new accessory is named after the city you entered, then after the station the provider reports on once data arrives - so a station id becomes a place name rather than `Station 92323`.
  - Filling it in wins over both, and applies to accessories that have already been named. Clearing it again hands naming back to the provider, which picks the station name up again on the next refresh.
  - HomeKit keeps the name it stored when the accessory was added, so rename it in the Home app too if it is already there. The Homebridge log and the accessory's Name follow this setting either way.
  - Under Matter the station name is never adopted, so the choice there is your Device Name or the city, clamped to Matter's 32 character limit.
- **Matter** support is available when running Homebridge v2.0+ with Matter enabled:
  - `options.enableMatter: true` explicitly requests Matter. If Matter is unavailable or disabled, the plugin logs a warning and falls back to HAP.
  - `options.preferMatter: true` uses Matter when available and enabled, but silently falls back to HAP otherwise.
  - Switching between HAP and Matter removes stale cached accessories from the previous mode.

### Help/About

- [Common Errors](https://github.com/homebridge-plugins/homebridge-air/wiki/Common-Errors)
- [Support Request](https://github.com/homebridge-plugins/homebridge-air/issues/new/choose)
- [Changelog](https://github.com/homebridge-plugins/homebridge-air/blob/latest/CHANGELOG.md)

### Credits

- To [@donavanbecker](https://github.com/donavanbecker): the original creator and maintainer of this plugin.
- To ToddGreenfield: the author of the original accessory-based plugin homebridge-airnow.
- To the creators/contributors of [Homebridge](https://homebridge.io) who make this plugin possible.

### Disclaimer

- I am in no way affiliated with AirNow, AQICN or the World Air Quality Index Project, and this plugin is a personal project that I maintain in my free time.
- Use this plugin entirely at your own risk - please see licence for more information.
