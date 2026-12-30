import type { HomeAssistant } from 'custom-card-helpers';

type Connection = HomeAssistant['connection'];
type Listener = (value: string) => void;

interface Report {
  listeners: Set<Listener>;
  value?: string;
  stop?: () => Promise<void>;
}

// The frontend omits unchanged reports. now() makes HA recheck the timestamp every minute.
export const REPORT_TEMPLATE = "{% set s = states[config.entity] %}{{ s.last_reported.isoformat() if s is not none and s.last_reported is defined and s.last_reported <= now() else '' }}";

const reports = new WeakMap<Connection, Map<string, Report>>();

async function start(connection: Connection, entity: string, report: Report): Promise<void> {
  let latest = -Infinity;
  const notify = (value: string) => {
    const ms = Date.parse(value);
    if (Number.isFinite(ms)) {
      if (ms < latest || ms > Date.now()) return;
      latest = ms;
    }
    report.value = value;
    report.listeners.forEach(listener => listener(value));
  };
  try {
    const stop = await connection.subscribeMessage<{ result?: string; error?: string }>(
      event => notify(event.error ? '' : event.result || ''),
      { type: 'render_template', template: REPORT_TEMPLATE, variables: { config: { entity } }, report_errors: true },
    );
    if (report.listeners.size) report.stop = stop;
    else await stop();
  } catch {
    notify('');
  }
}

// One HA subscription per entity and connection, even across dashboard and editor previews.
export function watchReports(connection: Connection, entity: string, listener: Listener): () => Promise<void> {
  const group = reports.get(connection) ?? new Map<string, Report>();
  reports.set(connection, group);
  const report: Report = group.get(entity) ?? { listeners: new Set<Listener>() };
  report.listeners.add(listener);
  if (!group.has(entity)) {
    group.set(entity, report);
    void start(connection, entity, report);
  } else if (report.value !== undefined) listener(report.value);

  return async () => {
    report.listeners.delete(listener);
    if (!report.listeners.size) {
      group.delete(entity);
      await report.stop?.();
    }
  };
}
