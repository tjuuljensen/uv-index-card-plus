import type { HomeAssistant } from 'custom-card-helpers';
import type { UVIndexCardPlusConfig } from './types';

export type Direction = 'rising' | 'stable' | 'falling';
type Attributes = Record<string, unknown>;
type Connection = HomeAssistant['connection'];
type Entity = HomeAssistant['states'][string];

export function uvValue(state: string, attrs: Attributes, attribute: string): number | undefined {
  if (state === 'unavailable' || state === 'unknown' || (!attribute && attrs.device_class === 'irradiance')) {
    return undefined;
  }
  const raw = attribute ? attrs[attribute] : state;
  if (typeof raw === 'number') return Number.isFinite(raw) && raw >= 0 ? raw : undefined;
  if (typeof raw !== 'string') return undefined;
  const text = raw.trim();
  if (!/^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) return undefined;
  const value = Number(text);
  return Number.isFinite(value) ? value : undefined;
}

export function direction(raw: unknown, threshold: number): Direction | undefined {
  if (typeof raw !== 'number' && typeof raw !== 'string') return undefined;
  const text = String(raw).trim().toLowerCase();
  if (['up', 'rising', 'increasing'].includes(text)) return 'rising';
  if (['down', 'falling', 'decreasing'].includes(text)) return 'falling';
  if (['steady', 'stable', 'unchanged'].includes(text)) return 'stable';
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/.test(text)) return undefined;
  const delta = Number(text);
  if (!Number.isFinite(delta)) return undefined;
  // Allow for floating point subtraction at the configured boundary.
  if (delta === 0 || Math.abs(delta) + 1e-12 < threshold) return 'stable';
  return delta > 0 ? 'rising' : 'falling';
}

function timestamp(value: unknown): number | undefined {
  if (typeof value !== 'string' && typeof value !== 'number') return undefined;
  const text = String(value).trim();
  let ms: number;
  if (/^\d{10}(?:\.\d+)?$/.test(text)) ms = Number(text) * 1000;
  else if (/^\d{13}$/.test(text)) ms = Number(text);
  else if (/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d/.test(text)) ms = Date.parse(text);
  else return undefined;
  return Number.isFinite(ms) ? ms : undefined;
}

type TimeKind = 'measured' | 'reported' | 'updated' | 'changed';
type ReadingTime = { ms: number; kind: TimeKind };

function asTime(raw: unknown, kind: TimeKind): ReadingTime | undefined {
  const ms = timestamp(raw);
  return ms === undefined ? undefined : { ms, kind };
}

export function readingTime(
  entity: Entity, config: UVIndexCardPlusConfig, rendered: string | undefined, report: () => string | undefined,
): ReadingTime | undefined {
  const prop = config.timestamp_attribute?.trim();
  const template = asTime(rendered, 'measured');
  if (template) return template;

  let explicit: ReadingTime | undefined;
  if (prop === 'last_changed') explicit = asTime(entity.last_changed, 'changed');
  else if (prop === 'last_updated') explicit = asTime(entity.last_updated, 'updated');
  else if (prop === 'last_reported') explicit = asTime(report(), 'reported');
  else if (prop) explicit = asTime(entity.attributes[prop], prop === 'source_reported_at' ? 'reported' : 'measured');

  return explicit
    ?? asTime(entity.attributes.measured_time, 'measured')
    ?? asTime(entity.attributes.source_reported_at, 'reported')
    ?? (prop === 'last_reported' ? undefined : asTime(report(), 'reported'))
    ?? asTime(entity.last_updated, 'updated');
}

export function formatTime(ms: number, hass: HomeAssistant, format: UVIndexCardPlusConfig['timestamp_format']): { full: string; text: string } {
  const locale = hass.locale as HomeAssistant['locale'] & { time_zone?: string; time_format?: string };
  const timeZone = locale?.time_zone === 'local' ? undefined : hass.config?.time_zone;
  const language = locale?.language || undefined;
  const clock = locale?.time_format;
  const parts: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', timeZone };
  if (clock === '12' || clock === '24') parts.hour12 = clock === '12';
  const date = { ...parts, day: 'numeric', month: 'short' } as Intl.DateTimeFormatOptions;
  const full = new Intl.DateTimeFormat(language, { ...date, year: 'numeric', second: '2-digit' }).format(ms);
  if (format === 'relative') {
    const minutes = (ms - Date.now()) / 60000;
    const divisor = Math.abs(minutes) >= 1440 ? 1440 : Math.abs(minutes) >= 60 ? 60 : 1;
    const unit = divisor === 1440 ? 'day' : divisor === 60 ? 'hour' : 'minute';
    const text = new Intl.RelativeTimeFormat(language, { numeric: 'auto', style: 'short' })
      .format(Math.round(minutes / divisor), unit);
    return { full, text };
  }
  const text = new Intl.DateTimeFormat(clock === 'system' ? undefined : language, format === 'datetime' ? date : parts)
    .format(ms);
  return { full, text };
}

// Home Assistant's compact history response uses seconds for lu (last updated).
interface Row { s: string; lu: number; a?: Attributes }
interface CachedRows { expires: number; rows: Promise<Row[]> }
const cache = new WeakMap<Connection, Map<string, CachedRows>>();

function recentRows(connection: Connection, entity: string, period: number): Promise<Row[]> {
  const now = Date.now();
  const entries = cache.get(connection) || new Map<string, CachedRows>();
  cache.set(connection, entries);
  for (const [key, item] of entries) if (item.expires <= now) entries.delete(key);
  const key = entity + ':' + period;
  const cached = entries.get(key);
  if (cached) return cached.rows;
  const rows = connection.sendMessagePromise<Record<string, Row[]>>({
    type: 'history/history_during_period',
    start_time: new Date(now - period).toISOString(),
    end_time: new Date(now).toISOString(),
    entity_ids: [entity],
    minimal_response: false,
    no_attributes: false,
    significant_changes_only: false,
  }).then(data => data[entity] || []).catch(() => []);
  entries.set(key, { rows, expires: now + Math.min(period, 300000) });
  return rows;
}

interface Sample { ms: number; value: number; confirmed: boolean }

export const DEFAULT_TREND_PERIOD = 90;

function observationTime(attrs: Attributes, now: number): number | undefined {
  for (const raw of [attrs.measured_time, attrs.source_reported_at]) {
    const ms = timestamp(raw);
    if (ms !== undefined && ms <= now) return ms;
  }
  return undefined;
}

// A changed value can stand on its own. For an unchanged value we need two
// distinct observations. The first report confirms the provisional update.
function append(samples: Sample[], next: Sample): void {
  const last = samples[samples.length - 1];
  if (last) {
    if (next.ms < last.ms) return;
    if (last.value === next.value) {
      if (!next.confirmed) return;
      if (!last.confirmed) {
        samples[samples.length - 1] = next;
        return;
      }
    }
    if (next.ms === last.ms) return;
  }
  samples.push(next);
}

// Seed each continuous run once from Recorder, then follow live events even without Recorder.
export class TrendWindow {
  private samples: Sample[] = [];
  private generation = 0;
  private key = '';
  private connection?: Connection;
  private source?: unknown;
  private gap = false;

  interrupt(): void {
    this.reset();
    this.gap = true;
  }

  reset(): void {
    this.generation++;
    this.samples = [];
    this.key = '';
    this.connection = undefined;
    this.source = undefined;
    this.gap = false;
  }

  observe(
    hass: HomeAssistant, config: UVIndexCardPlusConfig, attribute: string, value: number,
    report: () => string | undefined, refresh: () => void,
  ): void {
    const id = config.entity as string;
    const entity = hass.states[id];
    const period = Math.min(1440, Math.max(1, Number(config.trend_period) || DEFAULT_TREND_PERIOD)) * 60000;
    const key = JSON.stringify([id, attribute, period]);
    const now = Date.now();
    const source = entity.attributes.source ?? '';
    const updated = timestamp(entity.last_updated);
    const nativeTime = observationTime(entity.attributes, now);
    let observed = nativeTime;
    if (nativeTime === undefined) {
      const ms = timestamp(report());
      // An earlier callback still belongs to the previous state.
      if (ms !== undefined && ms <= now && (updated === undefined || ms >= updated)) observed = ms;
    }

    const switched = this.key === key && this.source !== source;
    if (this.key !== key || this.connection !== hass.connection || switched) {
      const interrupted = this.gap || switched;
      this.reset();
      this.key = key;
      this.connection = hass.connection;
      this.source = source;
      const token = this.generation;
      if (!interrupted && typeof this.connection?.sendMessagePromise === 'function') {
        recentRows(this.connection, id, period).then(rows => {
          if (token !== this.generation || !Array.isArray(rows)) return;
          const previous: Sample[] = [];
          for (const row of rows) {
            const attrs = row.a || {};
            const reading = uvValue(row.s, attrs, attribute);
            if (reading === undefined || (attrs.source ?? '') !== source) {
              previous.length = 0;
              continue;
            }
            const observation = observationTime(attrs, now);
            const ms = observation ?? Math.round(row.lu * 1000);
            if (!Number.isFinite(ms) || ms < now - period || ms >= (observed ?? updated ?? now)) continue;
            append(previous, { ms, value: reading, confirmed: observation !== undefined });
          }
          if (previous.length) {
            for (const sample of this.samples) append(previous, sample);
            this.samples = previous;
            refresh();
          }
        });
      }
    }
    const last = this.samples[this.samples.length - 1];
    const ms = observed ?? updated ?? (last?.value === value ? last.ms : now);
    // A report callback may precede the corresponding state change. Correct
    // that sample in place once the matching state arrives, without adding one.
    if (nativeTime === undefined && last?.confirmed && last.ms === observed && updated === observed) {
      last.value = value;
    } else if (ms <= now) {
      append(this.samples, { ms, value, confirmed: observed !== undefined });
    }
    // Retain a single expired tail as a watermark. A timer tick must never
    // recreate an old undated sample or accept an out-of-order callback.
    while (this.samples.length > 1 && this.samples[0].ms < now - period) this.samples.shift();
  }

  trend(threshold: number): Direction | undefined {
    if (this.samples.length < 2) return undefined;
    return direction(this.samples[this.samples.length - 1].value - this.samples[0].value, threshold);
  }
}
