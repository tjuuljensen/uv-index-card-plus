<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/branding/logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./docs/branding/logo-light.svg">
    <img src="./docs/branding/logo-light.png" alt="UV Index Card Plus" width="460">
  </picture>
</h1>

UV Index Card Plus shows a UV sensor reading, its risk level and a color-coded pyramid on a Home Assistant dashboard. Choose a full, compact or icon layout in the visual editor.

**Upgrading from 1.x?** Follow the [migration and rollback guide](docs/migration-v2.md) before updating. Plus uses `custom:uv-index-card-plus` and can run alongside the original card.

[Latest Release](https://github.com/tjuuljensen/uv-index-card-plus/releases/latest) |
[Release History](https://github.com/tjuuljensen/uv-index-card-plus/releases) |
[License](LICENSE)

## Features

- Visual Lovelace editor with live preview.
- `full`, `compact`, and `icon` layouts.
- Read a numeric sensor, a weather entity's current `uv_index` or a custom attribute.
- Show the source and time of a reading, with optional Jinja overrides.
- Display rising, steady or falling UV from a sensor or from history and live reports.
- Optional name, index, and risk visibility controls.
- Configurable decimal precision from `0` to `3`.
- Graceful handling of `unknown`, `unavailable`, and non-numeric states.
- Tap, hold, and double-tap action support.
- Extended translation coverage from upstream community PRs.

[Compare layouts](#screenshots) | [Source, time and trend](#source-time-and-trend) | [Example YAML and Recorder setup](docs/examples/README.md)

<!-- ha-marketplace:exclude-start -->

## Installation

Choose one installation method to avoid loading Plus twice. If you already use version 1.x, follow the [migration guide](docs/migration-v2.md) first.

### Home Assistant Marketplace

The [Marketplace](https://www.home-assistant.io/integrations/marketplace/) is built into Home Assistant 2026.11 and later. Sign in as an administrator and use the button below to open this fork.

[![Open UV Index Card Plus in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=tjuuljensen&repository=uv-index-card-plus&category=plugin)

To find the same repository from Home Assistant, open **Settings > Marketplace** and select **Add from link**. Enter `https://github.com/tjuuljensen/uv-index-card-plus` in **GitHub link** and select **Add**. Connect GitHub if prompted. If asked for a type, choose **Dashboard** and select **Add** again.

1. Open **UV Index Card Plus** by `tjuuljensen` and select **Install**.
2. Review the version and confirm **Install**.
3. Marketplace registers the dashboard resource automatically. If you manage resources in YAML, add the resource shown in the installation dialog instead.

### Manual installation

1. Download [`uv-index-card-plus.js` from the latest release](https://github.com/tjuuljensen/uv-index-card-plus/releases/latest/download/uv-index-card-plus.js).
2. Save it as `/config/www/uv-index-card-plus.js`. If you just created the `www` folder, restart Home Assistant once.
3. Under **Settings > Dashboards**, open the top-right menu and select **Resources > Add resource**. Enter `/local/uv-index-card-plus.js` and choose **JavaScript module**.

If you [manage resources in YAML](https://contributors.home-assistant.io/frontend/custom-ui/resources/#in-yaml), add this entry to your existing `lovelace.resources` list instead of step 3 and run `lovelace.reload_resources`.

```yaml
- url: /local/uv-index-card-plus.js
  type: module
```

<!-- ha-marketplace:exclude-end -->

## Quick Start

After installation, reload your browser, edit the dashboard and select **Add card > UV Index Card Plus**. Choose your UV index sensor or weather entity in the visual editor. For YAML, replace `sensor.openuv_current_uv_index` with your sensor's entity ID.

### Minimal Configuration

The default full layout has no title. It centers the pyramid beside the index and risk.

![Full layout without a title showing a UV index of 1.2 and low risk](docs/images/uv-index-card.png)

```yaml
type: custom:uv-index-card-plus
entity: sensor.openuv_current_uv_index
```

## Screenshots

The first four dashboard examples show the same UV reading of 11.3 (Extreme).

### Full Layout with a Title

![Full card with a UV Index title and labeled index and risk readings beside the pyramid](docs/images/uv-index-card-full-named.png)

```yaml
type: custom:uv-index-card-plus
entity: sensor.openuv_current_uv_index
layout: full
name: UV Index
```

### Compact Layout

![Compact card with the name, reading and risk on the left and the pyramid on the right](docs/images/uv-index-card-compact.png)

```yaml
type: custom:uv-index-card-plus
entity: sensor.openuv_current_uv_index
layout: compact
name: UV Index
decimals: 1
show_name: true
show_index: true
show_risk: true
```

### Icon with Text

![Name, UV reading and risk centered together with a small pyramid](docs/images/uv-index-card-icon.png)

```yaml
type: custom:uv-index-card-plus
entity: sensor.openuv_current_uv_index
layout: icon
name: UV Index
show_name: true
show_index: true
show_risk: true
```

### Icon without Text

![A centered UV pyramid with no text](docs/images/uv-index-card-icon-no-text.png)

```yaml
type: custom:uv-index-card-plus
entity: sensor.openuv_current_uv_index
layout: icon
```

The icon layout hides text by default. To return to the pyramid alone, turn off the name, index, risk, source, timestamp and trend controls.

### Source, time and trend

These screenshots use sample readings rendered by UV Index Card Plus 2.1. Each card can show the provider, time and trend independently. All three options default to off.

#### Met.no weather entity

<img src="docs/images/uv-met-no.png" width="376" alt="Compact card with UV 4.6, a rising arrow, moderate risk and a Met.no report from 8 minutes ago">

The compact card reads `uv_index` from `weather.home`. Here the index rose from 3.1 to 4.6 within the default 90-minute window. Replace `weather.home` with your own weather entity.

[Copy the YAML](docs/examples/met-no.yaml)

```yaml
type: custom:uv-index-card-plus
entity: weather.home
layout: compact
name: UV Index
show_source: true
show_timestamp: true
timestamp_format: relative
show_trend: true
```

#### OpenWeatherMap sensor

<img src="docs/images/uv-openweathermap.png" width="190" alt="Small icon with UV 2.1, a steady arrow, low risk and OWM at 12:20 to the left of the pyramid">

Two separate reports of 2.1 give a steady arrow. The icon keeps text to the left of the pyramid. Set `show_risk: false` to remove the risk line. The short label here is fixed.

[Copy the YAML](docs/examples/openweathermap.yaml)

```yaml
type: custom:uv-index-card-plus
entity: sensor.openweathermap_uv_index
layout: icon
show_index: true
show_risk: true
show_source: true
source: OWM
show_timestamp: true
timestamp_attribute: last_reported
show_trend: true
```

#### Combined UV sensor

<img src="docs/images/uv-combined-uv.png" width="376" alt="Full layout showing UV 7.2, a falling arrow, high risk and a DMI measurement at 12:20">

This example uses a user-defined sensor that selects a provider and supplies `source`, `measured_time` and `trend`. The card follows that sensor's selection. Replace the example ID with your own. A sensor can provide `source_reported_at` when only the provider's report time is available.

[Copy the YAML](docs/examples/combined-uv.yaml)

```yaml
type: custom:uv-index-card-plus
entity: sensor.current_uv_index
layout: full
show_source: true
show_timestamp: true
show_trend: true
```

[More examples and Recorder setup](docs/examples/README.md) cover a hidden clock, a shorter trend window, custom attributes and Jinja templates.

### Visual editor

Select **Show source**, **Show timestamp** or **Show trend** to reveal the corresponding options. Expand **Timestamp options** to choose a format and **Trend options** to set the comparison period and minimum change.

## Configuration

| Option | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `type` | string | Yes |  | Must be `custom:uv-index-card-plus` |
| `entity` | string | Yes |  | UV sensor, weather entity or entity containing a UV attribute |
| `attribute` | string | No | `uv_index` for weather, state otherwise | Read this attribute instead of the default value |
| `name` | string | No | None in `full`, `UV Index` otherwise | Optional full card header or inline label |
| `language` | string | No | Home Assistant language | Force a translation code |
| `layout` | string | No | `full` | One of `full`, `compact`, `icon` |
| `show_name` | boolean | No | `true` for `full` and `compact`, `false` for `icon` | Show the configured name |
| `show_index` | boolean | No | `true` for `full` and `compact`, `false` for `icon` | Show the numeric UV value |
| `show_risk` | boolean | No | `true` for `full` and `compact`, `false` for `icon` | Show the localized risk label |
| `show_source` | boolean | No | `false` | Show the provider of the current reading |
| `source` | string | No | Automatic | Fixed text or a Home Assistant Jinja template when `show_source` is enabled |
| `show_timestamp` | boolean | No | `false` | Display the measurement, report or update time |
| `timestamp_format` | string | No | `time` | `time`, `datetime` or `relative` |
| `timestamp_attribute` | string | No | Automatic | Time attribute, `last_reported`, `last_updated` or `last_changed` |
| `timestamp_template` | string | No | None | Jinja expression returning an ISO date and time or Unix timestamp |
| `show_trend` | boolean | No | `false` | Show the UV direction beside the reading |
| `trend_attribute` | string | No | Automatic | Entity attribute containing a direction or signed UV change |
| `trend_template` | string | No | None | Jinja expression returning a direction or signed UV change |
| `trend_period` | number | No | `90` | History window in minutes, from 1 to 1440 |
| `trend_threshold` | number | No | `0.1` | Minimum absolute change in UV index for a rising or falling arrow |
| `decimals` | number | No | `1` | Decimal precision from `0` to `3` |
| `tap_action` | object | No | `more-info` | Action to run on tap |
| `hold_action` | object | No |  | Action to run on hold |
| `double_tap_action` | object | No |  | Action to run on double tap |

### Select the UV reading

A numeric sensor works directly. For a weather entity, the card reads its current `uv_index` attribute automatically.

```yaml
type: custom:uv-index-card-plus
entity: weather.home
layout: compact
show_source: true
```

Set **UV attribute** to read a specific field, for example on a weather station that stores the UV index as `uvi`.

```yaml
type: custom:uv-index-card-plus
entity: sensor.garden_station
attribute: uvi
```

A configured attribute always takes precedence. Missing attributes, unavailable or unknown entities, negative readings, nonfinite values and text such as `4.5 UV` display `N/A`. Zero and readings above 11 are valid. Risk uses the original value before display rounding. Choose a current UV index, separate from irradiance, risk descriptions and forecast maxima.

### Show the UV provider

Enable **Show source** to display the active provider. Automatic detection checks the entity's `source` attribute first, then its integration name in the Home Assistant registry, then its full `attribution` text. The card hides the label if none are available.

```yaml
type: custom:uv-index-card-plus
entity: sensor.current_uv_index
layout: compact
show_source: true
```

Leave **Source override** blank for automatic detection. Use fixed text such as `source: "Garden station"` for a single provider, or enter a Home Assistant Jinja template. The override only changes the label.

For example, shorten OpenWeatherMap to OWM and keep other provider names as supplied. The card passes its configured UV entity ID as `config.entity`.

```yaml
type: custom:uv-index-card-plus
entity: sensor.current_uv_index
layout: compact
show_source: true
source: >-
  {% set provider = state_attr(config.entity, 'source') %}
  {{ 'OWM' if provider == 'OpenWeatherMap' else provider }}
```

You can also reference another entity with `source: "{{ states('sensor.uv_provider') }}"`. Home Assistant renders the template and updates the label when its dependencies change. The card displays the result as plain text.

While the template loads, or if it fails or returns a blank or unavailable value, the card falls back to automatic source detection. The line stays hidden when the UV reading is unavailable or there is no usable label.

Full and compact layouts show the provider and time together below the reading. The icon layout keeps all text to the left of the pyramid and shortens OpenWeatherMap to OWM on narrow cards.

### Reading time and UV trend

Enable either option independently. A standard weather entity or UV sensor needs no extra helpers.

```yaml
type: custom:uv-index-card-plus
entity: weather.home
layout: compact
show_source: true
show_timestamp: true
timestamp_format: relative
show_trend: true
```

The first valid timestamp wins, in this order.

1. `timestamp_template` (Home Assistant Jinja)
2. `timestamp_attribute` (an attribute or a Home Assistant state property)
3. `measured_time` (the observation)
4. `source_reported_at` (the active provider's report on a combined sensor)
5. `last_reported` (the entity's report to Home Assistant)
6. `last_updated` (the most recent state or attribute change)

Use an ISO date and time with a UTC offset or a Unix timestamp in seconds or milliseconds. The tooltip labels measurements, reports, updates and state changes. A recent report confirms that Home Assistant received a value. The provider may still be serving an older observation.

To show when a UV sensor last reported, even while its value stays at zero, select `last_reported` in the time attribute field or set it in YAML.

```yaml
type: custom:uv-index-card-plus
entity: sensor.openweathermap_uv_index
layout: compact
show_timestamp: true
timestamp_attribute: last_reported
timestamp_format: relative
```

The card uses a Home Assistant template subscription for `last_reported` only when needed. Cards on the same connection share it for each entity. Home Assistant checks for unchanged reports every minute without polling the provider. If the subscription fails, the card continues through the remaining timestamps. Relative times refresh every minute.

Use `timestamp_attribute: last_updated` to show when the state or attributes last changed, or `timestamp_attribute: last_changed` for the state alone.

The arrow shows rising, stable or falling UV. The card tries the trend template, the configured attribute and then `trend`. Supply `rising`, `stable`, `falling` or a signed UV difference. A numeric change below the threshold is stable. An explicit direction takes precedence over the threshold.

If none yields a direction, the card requests recent Home Assistant history once and follows live updates. Cards sharing the same entity and period reuse the request for up to five minutes. It compares the oldest and newest usable readings within the window, resetting on unavailable readings or a change of the sensor's `source`. The default window is 90 minutes so two hourly reports can fit. Set `trend_period: 60` to compare only the past hour.

Automatic trends use `measured_time`, then `source_reported_at`, then Home Assistant's `last_reported`. This works with `show_timestamp: false` and is independent of display time overrides. Two distinct reports of the same UV value can show a stable arrow, including two zeros. A clock refresh or an unrelated change to weather attributes alone supplies no new reading. Without report times the card can still follow changes in UV.

An automatic arrow needs two usable samples. [Check Recorder settings](docs/examples/README.md#recorder-and-missing-arrows) if no arrow appears when you open the dashboard. With no history, leave the card open to collect updates.

For a custom sensor you can set `timestamp_attribute: measured_time` and `trend_attribute: trend` explicitly, or use templates. This example uses the helper from the [development demo](.devcontainer/configuration.yaml).

```yaml
type: custom:uv-index-card-plus
entity: sensor.demo_uv_index
layout: icon
show_index: true
show_risk: true
show_timestamp: true
timestamp_template: "{{ state_attr(config.entity, 'measured_time') }}"
show_trend: true
trend_template: "{{ states('input_select.demo_uv_trend') }}"
```

### Dashboard actions

Use `perform-action` with `tap_action`, `hold_action` or `double_tap_action` in YAML. This example keeps the default tap for sensor details and turns on a patio light when you hold the card.

```yaml
type: custom:uv-index-card-plus
entity: sensor.openuv_current_uv_index
hold_action:
  action: perform-action
  perform_action: light.turn_on
  target:
    entity_id: light.patio
  data:
    brightness_pct: 75
```

Replace both entity IDs with your own. Existing `call-service` configurations still work.

### Layout Notes

- `full` centers the pyramid and readings together. Leave Name empty to omit the header. Set `name: UV Index` to keep the previous default title, or use a location such as `Garden`. Set `show_name: false` to hide a configured title.
- `compact` keeps the text on the left and the pyramid on the right with 16px padding.
- `icon` centers the pyramid alone by default. Optional text stays next to the pyramid as a centered group.
- If the entity state is `unknown`, `unavailable`, empty, or non-numeric, the card stays visible and renders `N/A`.

## Supported Languages

| Language | Code | Contributor |
| --- | --- | --- |
| Catalan | `ca` | [@carlesfernandez](https://github.com/carlesfernandez) |
| Czech | `cs` | [@MiisaTrAnCe](https://github.com/MiisaTrAnCe) |
| Danish | `da` | [@tjuuljensen](https://github.com/tjuuljensen) |
| German | `de` | [@t1gr0u](https://github.com/t1gr0u) |
| English | `en` | [@t1gr0u](https://github.com/t1gr0u) |
| Spanish | `es` | [@vmbajop](https://github.com/vmbajop) |
| Finnish | `fi` | [@PolarFox](https://github.com/PolarFox) |
| French | `fr` | [@t1gr0u](https://github.com/t1gr0u) |
| Hebrew | `he` | [@EarthGoodness](https://github.com/EarthGoodness) |
| Hungarian | `hu` | [@erelke](https://github.com/erelke) |
| Italian | `it` | [@SiriosDev](https://github.com/SiriosDev) |
| Norwegian Bokmal | `nb` | [@kilrolf](https://github.com/kilrolf) |
| Dutch | `nl` | [@WoBBeLnl](https://github.com/WoBBeLnl) |
| Polish | `pl` | [@madkrystiank](https://github.com/madkrystiank) |
| Portuguese | `pt` | [@ViPeR5000](https://github.com/viper5000) |
| Brazilian Portuguese | `pt-BR` | [@hudsonbrendon](https://github.com/hudsonbrendon) |
| Russian | `ru` | [@TheLightTwist](https://github.com/TheLightTwist) |
| Slovak | `sk` | [@milandzuris](https://github.com/milandzuris) |
| Slovenian | `sl` | [@palfyz](https://github.com/palfyz) |
| Swedish | `sv` | [@el97](https://github.com/el97) |
| Ukrainian | `uk` | [@TheLightTwist](https://github.com/TheLightTwist) |

## Development

```bash
npm ci
npm run build
```

The [development dashboard](.devcontainer/ui-lovelace.yaml) includes a UV slider and a trend selector. Select **automatic** and move the slider twice to try the comparison window without a weather integration.

The build produces `dist/uv-index-card-plus.js`. The GitHub Actions workflows check the build, validate the repository for Marketplace and bundle the card for each release.

To check source labels, timestamps and trends, serve the repository locally with `python -m http.server 8000 --bind 127.0.0.1` and open [the browser tests](http://127.0.0.1:8000/tests/source-template.html). The tests use the built card and a simulated Home Assistant connection. Run the [action tests](http://127.0.0.1:8000/tests/actions.html) to check tap, hold and double-tap events without controlling any devices.

## Credits

- Original card by [@t1gr0u](https://github.com/t1gr0u)
- Based on the custom card boilerplate from [@iantrich](https://github.com/iantrich)
