# UV card examples

Choose a card below, open the YAML in the dashboard card editor and replace the example entity ID with yours. These examples use the testing build of [UV Index Card Plus](../../README.md). Check **Developer Tools > States** for the attributes your integration provides.

| Example | Input | What to look for |
| --- | --- | --- |
| [Met.no](met-no.yaml) | `weather.home` | Automatic `uv_index`, integration name, relative time and a 90-minute trend |
| [OpenWeatherMap](openweathermap.yaml) | `sensor.openweathermap_uv_index` | Compact icon, fixed OWM label, last report time and trend |
| [Combined sensor](combined-uv.yaml) | `sensor.current_uv_index` | Automatic provider, time and trend from a user-defined sensor |
| [Trend without a timestamp](trend-only.yaml) | `sensor.openweathermap_uv_index` | A 60-minute window and a minimum change of 0.2 |
| [Custom weather station](custom-station.yaml) | `sensor.garden_station` | Read `uvi` and use Jinja for the label, observation time and signed UV change |

[See the rendered cards](../../README.md#source-time-and-trend) for examples of rising, steady and falling UV.

## Choosing the time and direction

Use `show_timestamp: true` to display a clock. Set `timestamp_format` to `datetime` for the date and time or `relative` for elapsed time. The tooltip explains whether the time describes a measurement, report, update or state change.

| To display | Setting |
| --- | --- |
| Best available time, preferring a measurement | Omit `timestamp_attribute` |
| The active provider's report on a combined sensor | `timestamp_attribute: source_reported_at` |
| The latest report to Home Assistant, including unchanged values | `timestamp_attribute: last_reported` |
| The last change to the state or its attributes | `timestamp_attribute: last_updated` |
| The last change to the state alone | `timestamp_attribute: last_changed` |

A station with attributes named `observed_at` and `uv_delta` can set `timestamp_attribute: observed_at` and `trend_attribute: uv_delta` directly. Use the Jinja example to derive values or read another entity. Templates can reference the card's entity as `config.entity`. A trend may be a direction (`rising`, `stable`, `falling`) or a signed difference in UV index.

With `show_trend: true`, the card uses the trend template, configured attribute or native `trend` first. Otherwise, it compares the oldest and newest usable readings within the window. A change of exactly 0.1 meets the default threshold. A change from 4.60 to 4.65 is stable at that threshold. Comparisons use unrounded readings.

The time shown on the card can differ from the time used for automatic trends. For example, an icon with its timestamp hidden can still display a steady arrow after two distinct reports of zero.

## Combined sensors and freshness

The combined example expects an existing sensor. A Home Assistant template can choose between providers before the card sees the value. The card displays its state and can read these optional attributes.

| Sensor attribute | Purpose |
| --- | --- |
| `source` | Active provider. A change starts a new trend comparison. |
| `measured_time` | Observation time, ideally an ISO timestamp with an offset. |
| `source_reported_at` | Time the selected provider entity reported to Home Assistant. |
| `trend` | Direction or signed change supplied by the sensor. |
| `source_max_age_minutes` | Optional diagnostic for the sensor's freshness policy. The card does not apply this limit. |

For example, one installation accepts DMI measurements up to 30 minutes old, then tries Met.no reports up to 90 minutes old and OpenWeatherMap reports up to 30 minutes old. Those limits belong to the sensor. The card's `trend_period` only controls how far back it compares readings. Changing the displayed source label never changes the selected sensor.

## Recorder and missing arrows

Automatic trends need at least two usable observations from the same provider. A gap or a change in `source` resets the comparison. A 90-minute window allows two reports roughly an hour apart. With a shorter window the older report can expire before the next arrives.

1. Open **History** in Home Assistant and check the entity used by the card. For a weather entity the UV index is an attribute, so the weather condition alone does not show the UV history.
2. Check whether Recorder excludes that entity. If you already record it, leave the filters alone. Otherwise, adjust your existing filters to allow the exact entity IDs.
3. After changing Recorder filters, check the configuration and restart Home Assistant Core. Recording starts going forward. Earlier excluded readings cannot be reconstructed.
4. If there are no usable history rows, leave the dashboard open for new reports. Repeated identical reports may have no separate history rows. A timer tick by itself never supplies a second sample.

For an existing configuration that excludes `weather.*` and `sensor.openweathermap_*`, the following [Recorder filter](https://www.home-assistant.io/integrations/recorder/#configure-filter) keeps those exclusions and makes two exceptions. Merge the entries into your existing lists. If `recorder:` uses an include file, put only the nested keys in that file. Adding an include list to an otherwise unfiltered setup can exclude other entities.

```yaml
recorder:
  include:
    entities:
      - weather.home
      - sensor.openweathermap_uv_index
  exclude:
    entity_globs:
      - weather.*
      - sensor.openweathermap_*
```

Recorder stores the whole `weather.home` entity, including its other weather attributes. A direct UV sensor only needs its own entity recorded.

## Try it locally

The [development configuration](../../.devcontainer/configuration.yaml) and [demo dashboard](../../.devcontainer/ui-lovelace.yaml) use a slider and a trend selector. Select **rising**, **stable** or **falling** for an immediate arrow. Select **automatic** and move the slider to different values to compare observations. The right-hand icon hides the clock and risk. It uses a 60-minute window and a 0.2 threshold.
