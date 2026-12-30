/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  CSSResultGroup,
  LitElement,
  PropertyValues,
  TemplateResult,
  css,
  html,
  nothing,
} from 'lit';
import { property, state } from 'lit/decorators.js';
import {
  ActionHandlerEvent,
  HomeAssistant,
  getLovelace,
  hasConfigOrEntityChanged,
} from 'custom-card-helpers';

import { actionHandler } from './action-handler-directive';
import { CARD_TYPE, CARD_VERSION, EDITOR_TYPE } from './const';
import { localize } from './localize/localize';
import type { CardAction, UVIndexCardPlusConfig, UVIndexCardPlusLayout } from './types';

import { Direction, direction, formatTime, readingTime, TrendWindow, uvValue } from './uv-details';
import { REPORT_TEMPLATE, watchReports } from './report-time';
import './editor';

console.info(
  `%c  UV-INDEX-CARD-PLUS \n%c  ${localize('common.version')} ${CARD_VERSION}    `,
  'color: orange; font-weight: bold; background: black',
  'color: white; font-weight: bold; background: dimgray',
);

type UVRisk = 'low' | 'moderate' | 'high' | 'very_high' | 'extreme';

// The helper library predates the frontend's entity registry display entries.
type CardHass = HomeAssistant & {
  entities?: Record<string, { platform?: string }>;
};

type TemplateKey = 'source' | 'time' | 'trend' | 'report';

interface TemplateSubscription {
  connection: HomeAssistant['connection'];
  template: string;
  entity: string;
  unsubscribe?: () => Promise<void>;
}

function sourceLabel(value: unknown): string {
  const text = typeof value === 'string' ? value.trim() : '';
  return /^(unknown|unavailable|none|null)$/i.test(text) ? '' : text;
}

const hasAction = (config?: CardAction): boolean => !!config && config.action !== 'none';

export class UVIndexCardPlus extends LitElement {
  public static async getConfigElement(): Promise<HTMLElement> {
    return document.createElement(EDITOR_TYPE);
  }

  public static getStubConfig(): Record<string, unknown> {
    return {
      layout: 'full',
      show_name: true,
      show_index: true,
      show_risk: true,
      show_source: false,
      show_timestamp: false,
      show_trend: false,
      decimals: 1,
    };
  }

  @property({ attribute: false }) public hass!: CardHass;

  @state() private config!: UVIndexCardPlusConfig;

  @state() private _revision = 0;

  private readonly _subscriptions = new Map<TemplateKey, TemplateSubscription>();
  private readonly _results: Partial<Record<TemplateKey, string>> = {};
  private readonly _window = new TrendWindow();
  private _value?: number;
  private _readingTime?: ReturnType<typeof readingTime>;
  private _trend?: Direction;
  private _timer?: number;

  public connectedCallback(): void {
    super.connectedCallback();
    // Lit can reconnect an existing card without changing its config or hass.
    if (this.hasUpdated) this.requestUpdate();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._subscriptions.forEach((_, key) => this._stopTemplate(key));
    this._window.reset();
    this._tick(false);
  }

  public setConfig(config: UVIndexCardPlusConfig): void {
    if (!config) {
      throw new Error(localize('common.invalid_configuration'));
    }

    if (config.test_gui) {
      getLovelace().setEditMode(true);
    }

    this.config = {
      layout: 'full',
      decimals: 1,
      show_warning: false,
      show_error: false,
      ...config,
    };
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (!this.config || !this.hass) {
      return false;
    }

    const oldHass = changedProps.get('hass') as CardHass | undefined;
    const entity = this.config.entity;
    return (
      changedProps.has('_revision') ||
      oldHass?.locale !== this.hass.locale ||
      oldHass?.config?.time_zone !== this.hass.config?.time_zone ||
      oldHass?.connection !== this.hass.connection ||
      (this.config.show_source === true && !!entity &&
        (oldHass?.entities?.[entity]?.platform !== this.hass.entities?.[entity]?.platform ||
          oldHass?.localize !== this.hass.localize)) ||
      hasConfigOrEntityChanged(this, changedProps, false)
    );
  }

  private get _sourceOverride(): string {
    return this.config.show_source === true && typeof this.config.source === 'string' ? this.config.source.trim() : '';
  }

  private get _sourceTemplate(): string {
    const source = this._sourceOverride;
    return /\{[\{%#]/.test(source) ? source : '';
  }

  private _syncTemplate(key: TemplateKey, template?: string): void {
    const { connection } = this.hass;
    const { entity } = this.config;
    const current = this._subscriptions.get(key);
    if (current && current.connection === connection && current.template === template && current.entity === entity) {
      return;
    }
    this._stopTemplate(key);
    if (this.isConnected && connection && template && entity) {
      const sub = { connection, template, entity };
      this._subscriptions.set(key, sub);
      void this._subscribeTemplate(key, sub);
    }
  }

  private async _subscribeTemplate(key: TemplateKey, sub: TemplateSubscription): Promise<void> {
    const { connection, template, entity } = sub;
    const update = (result: string) => {
      if (this._subscriptions.get(key) === sub && this._results[key] !== result) {
        this._results[key] = result;
        this._revision++;
      }
    };
    if (key === 'report') {
      sub.unsubscribe = watchReports(connection, entity, update);
      return;
    }
    try {
      const unsubscribe = await connection.subscribeMessage<{ result?: string | number; error?: string }>(
        event => update(event.error ? '' : sourceLabel(String(event.result ?? ''))),
        { type: 'render_template', template, variables: { config: { entity } }, report_errors: true },
      );
      if (this._subscriptions.get(key) === sub) sub.unsubscribe = unsubscribe;
      else await unsubscribe();
    } catch {
      update('');
    }
  }

  private _stopTemplate(key: TemplateKey): void {
    const current = this._subscriptions.get(key);
    this._subscriptions.delete(key);
    delete this._results[key];
    current?.unsubscribe?.().catch(() => undefined);
  }

  private _tick(enabled: boolean): void {
    if (enabled && this._timer === undefined) {
      this._timer = window.setInterval(() => { this._revision++; }, 60000);
    } else if (!enabled && this._timer !== undefined) {
      window.clearInterval(this._timer);
      this._timer = undefined;
    }
  }

  protected willUpdate(): void {
    const config = this.config;
    const entity = config.entity && this.hass.states[config.entity];
    const attribute = config.attribute?.trim() || (config.entity?.startsWith('weather.') ? 'uv_index' : '');
    this._value = entity ? uvValue(entity.state, entity.attributes, attribute) : undefined;
    const valid = this.isConnected && this._value !== undefined;
    this._syncTemplate('source', valid ? this._sourceTemplate : '');
    this._syncTemplate('time', valid && config.show_timestamp ? config.timestamp_template?.trim() : '');
    this._syncTemplate('trend', valid && config.show_trend ? config.trend_template?.trim() : '');

    const showTime = valid && config.show_timestamp;
    const pendingTime = this._subscriptions.has('time') && this._results.time === undefined;
    let needsReport = false;
    const report = () => {
      needsReport = true;
      this._syncTemplate('report', REPORT_TEMPLATE);
      return this._results.report;
    };
    this._readingTime = showTime && entity
      ? readingTime(entity, config, this._results.time, () => pendingTime ? undefined : report())
      : undefined;

    this._trend = undefined;
    let automatic = false;
    if (valid && entity && config.show_trend && this._value !== undefined) {
      const threshold = Number.isFinite(config.trend_threshold) && Number(config.trend_threshold) >= 0
        ? Number(config.trend_threshold) : 0.1;
      const attr = config.trend_attribute?.trim();
      this._trend = direction(this._results.trend, threshold)
        ?? direction(attr && entity.attributes[attr], threshold)
        ?? direction(entity.attributes.trend, threshold);
      const pending = this._subscriptions.has('trend') && this._results.trend === undefined;
      if (!this._trend && !pending) {
        automatic = true;
        this._window.observe(this.hass, config, attribute, this._value, report, () => { this._revision++; });
        this._trend = this._window.trend(threshold);
      }
    }
    if (!needsReport) this._stopTemplate('report');
    if (!valid && config.show_trend) this._window.interrupt();
    else if (!automatic) this._window.reset();
    this._tick(automatic || (valid && !!config.show_timestamp && config.timestamp_format === 'relative'));
  }

  private _arrow(): TemplateResult | typeof nothing {
    if (!this._trend) return nothing;
    const label = localize('uv_details.' + this._trend, '', '', this.config.language);
    const angle = this._trend === 'rising' ? -45 : this._trend === 'falling' ? 45 : 0;
    return html`<span class="trend" role="img" aria-label=${label} title=${label}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"
        stroke-linecap="round" stroke-linejoin="round">
        <path transform=${'rotate(' + angle + ' 12 12)'} d="M3 12 H21 M13 4 L21 12 L13 20"></path>
      </svg>
    </span>`;
  }

  private _time(): TemplateResult | typeof nothing {
    if (!this.config.show_timestamp || !this.config.entity) return nothing;
    const value = this._readingTime;
    if (!value) return nothing;
    const { text, full } = formatTime(value.ms, this.hass, this.config.timestamp_format);
    const label = localize('uv_details.' + value.kind, '', '', this.config.language) + ' ' + full;
    return html`<time datetime=${new Date(value.ms).toISOString()} title=${label} aria-label=${label}>${text}</time>`;
  }

  private _details(entityId: string, attrs: Record<string, unknown>): TemplateResult | typeof nothing {
    const source = this._renderSource(entityId, attrs);
    const time = this._time();
    if (source === nothing && time === nothing) return nothing;
    return html`<div class="details">${source}${time}</div>`;
  }
  protected render(): TemplateResult | void {
    if (this.config.show_warning) {
      return this._showWarning(localize('common.show_warning', '', '', this.config.language));
    }

    if (this.config.show_error) {
      return this._showError(localize('common.show_error', '', '', this.config.language));
    }

    const entityId = this.config.entity;
    const entityState = entityId ? this.hass.states[entityId] : undefined;

    if (!entityId || !entityState) {
      return this._showWarning(localize('common.invalid_configuration', '', '', this.config.language));
    }

    const uvIndex = this._value;
    const source = uvIndex === undefined ? nothing : this._details(entityId, entityState.attributes);
    const layout = this._layout;

    if (layout === 'compact') {
      return this._renderCard(this._renderCompact(uvIndex, source), 'compact');
    }

    if (layout === 'icon') {
      return this._renderCard(this._renderIcon(uvIndex, source), 'icon');
    }

    return this._renderCard(this._renderFull(uvIndex, source), 'full');
  }

  private _integrationName(entityId: string): string {
    const platform = this.hass.entities?.[entityId]?.platform;
    if (!platform) return '';

    // Use compact provider names even when the translated integration title is long.
    if (platform === 'met') return 'Met.no';
    if (platform === 'openweathermap') return 'OpenWeatherMap';
    return sourceLabel(this.hass.localize?.(`component.${platform}.title`));
  }

  private _renderSource(entityId: string, attributes: Record<string, unknown>): TemplateResult | typeof nothing {
    if (this.config.show_source !== true) {
      return nothing;
    }

    const override = this._sourceTemplate ? this._results.source : this._sourceOverride;
    const provider = override || sourceLabel(attributes.source) || this._integrationName(entityId);
    const source = provider || sourceLabel(attributes.attribution);
    if (!source) {
      return nothing;
    }

    const text = this._layout === 'icon' && source === 'OpenWeatherMap'
      ? html`<span class="long-name">OpenWeatherMap</span><span class="short-name"></span>`
      : source;
    return html`<div class="source" ?data-attribution=${!provider} title=${source}>${text}</div>`;
  }

  private get _layout(): UVIndexCardPlusLayout {
    const layout = this.config.layout ?? 'full';

    if (layout === 'compact' || layout === 'icon' || layout === 'full') {
      return layout;
    }

    return 'full';
  }

  private get _decimals(): number {
    const decimals = Number(this.config.decimals ?? 1);

    if (!Number.isFinite(decimals)) {
      return 1;
    }

    return Math.max(0, Math.min(3, Math.round(decimals)));
  }

  private _renderCard(content: TemplateResult, layout: UVIndexCardPlusLayout): TemplateResult {
    const header = layout === 'full' && this._showNameForLayout(layout) ? this.config.name?.trim() : undefined;

    return html`
      <ha-card
        class=${`layout-${layout}`}
        .header=${header || undefined}
        @action=${this._handleAction}
        .actionHandler=${actionHandler({
          hasHold: hasAction(this.config.hold_action),
          hasDoubleClick: hasAction(this.config.double_tap_action),
        })}
        tabindex="0"
        .label=${`UV Index: ${this.config.entity || 'No Entity Defined'}`}
      >
        ${content}
      </ha-card>
    `;
  }

  private _renderFull(uvIndex: number | undefined, source: TemplateResult | typeof nothing): TemplateResult {
    const risk = uvIndex === undefined ? undefined : this._riskForIndex(uvIndex);
    const showIndex = this._showIndexForLayout('full');
    const showRisk = this._showRiskForLayout('full');

    return html`
      <div class="full-card card-content">
        <div class="full-pyramid">${this._renderPyramid(uvIndex)}</div>
        <div class="full-content" ?hidden=${!showIndex && !showRisk && !this._trend && source === nothing}>
          ${showIndex || this._trend
            ? html`
                <div class="full-row">
                  <span class="label">${localize('common.uv_index', '', '', this.config.language)}</span><br />
                  <span class="value">${showIndex ? this._formatUvIndex(uvIndex) : nothing}${this._arrow()}</span>
                </div>
              `
            : nothing}
          ${showRisk
            ? html`
                <div class="full-row">
                  <span class="label">${localize('common.uv_risk', '', '', this.config.language)}</span><br />
                  <span class="risk">${this._riskText(risk)}</span>
                </div>
              `
            : nothing}
          ${source}
        </div>
      </div>
    `;
  }

  private _renderCompact(uvIndex: number | undefined, source: TemplateResult | typeof nothing): TemplateResult {
    const risk = uvIndex === undefined ? undefined : this._riskForIndex(uvIndex);
    const showName = this._showNameForLayout('compact');
    const showIndex = this._showIndexForLayout('compact');
    const showRisk = this._showRiskForLayout('compact');

    return html`
      <div class="compact-card">
        <div class="compact-content">
          ${showName ? html`<div class="compact-name">${this.config.name || 'UV Index'}</div>` : nothing}
          ${showIndex || this._trend
            ? html`<div class="compact-index">${showIndex ? this._formatUvIndex(uvIndex) : nothing}${this._arrow()}</div>`
            : nothing}
          ${showRisk ? html`<div class="compact-risk">${this._riskText(risk)}</div>` : nothing}
          ${source}
        </div>
        <div class="compact-pyramid">${this._renderPyramid(uvIndex)}</div>
      </div>
    `;
  }

  private _renderIcon(uvIndex: number | undefined, source: TemplateResult | typeof nothing): TemplateResult {
    const risk = uvIndex === undefined ? undefined : this._riskForIndex(uvIndex);
    const showName = this._showNameForLayout('icon');
    const showIndex = this._showIndexForLayout('icon');
    const showRisk = this._showRiskForLayout('icon');
    const showText = showName || showIndex || showRisk || this._trend || source !== nothing;

    return html`
      <div class=${source === nothing ? 'icon-card' : 'icon-card with-details'}>
        ${showText
          ? html`
              <div class="icon-content">
                ${showName ? html`<div class="icon-name">${this.config.name || 'UV Index'}</div>` : nothing}
                ${showIndex || this._trend
                  ? html`<div class="icon-index">${showIndex ? this._formatUvIndex(uvIndex) : nothing}${this._arrow()}</div>`
                  : nothing}
                ${showRisk ? html`<div class="icon-risk">${this._riskText(risk)}</div>` : nothing}
                ${source}
              </div>
            `
          : nothing}
        <div class="icon-pyramid">${this._renderPyramid(uvIndex)}</div>
      </div>
    `;
  }

  private _renderPyramid(uvIndex?: number): TemplateResult {
    const activeIndex = uvIndex ?? -1;
    const idle = this._idleColor;
    const low = this._riskColor('low');
    const moderate = this._riskColor('moderate');
    const high = this._riskColor('high');
    const veryHigh = this._riskColor('very_high');
    const extreme = this._riskColor('extreme');

    return html`
      <svg
        class="uv-pyramid"
        viewBox="0 0 162 136"
        preserveAspectRatio="xMidYMid meet"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label=${`${localize('common.uv_index', '', '', this.config.language)} ${this._formatUvIndex(uvIndex)}`}
      >
        <title>UV</title>
        <g id="UV-Index-Triangle" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
          <polygon points="81.9537723 2.99975159 77.2979826 10.4602611 86.4956236 10.4362484" fill=${activeIndex >= 12 ? extreme : idle}></polygon>
          <polygon points="92.8108692 20.7694268 70.8323051 20.8356688 76.2650231 12.1248408 87.5102538 12.0925478" fill=${activeIndex >= 11 ? extreme : idle}></polygon>
          <polygon points="99.1192621 31.0946561 64.3589492 31.2022994 69.7916672 22.4914713 93.8186467 22.4177771" fill=${activeIndex >= 10 ? veryHigh : idle}></polygon>
          <polygon points="105.434921 41.428828 57.8945103 41.5778726 63.3272282 32.8670446 100.134305 32.751121" fill=${activeIndex >= 9 ? veryHigh : idle}></polygon>
          <polygon points="111.751405 51.7620892 51.4218149 51.9450828 56.8627892 43.2334268 106.442533 43.0769299" fill=${activeIndex >= 8 ? veryHigh : idle}></polygon>
          <polygon points="118.058972 62.0882293 44.9567154 62.3192484 50.3894333 53.6092484 112.758356 53.4105223" fill=${activeIndex >= 7 ? high : idle}></polygon>
          <polygon points="124.367447 72.4134586 38.4834421 72.686707 43.9244164 63.975879 119.066832 63.7440318" fill=${activeIndex >= 6 ? high : idle}></polygon>
          <polygon points="130.17996 81.9276369 32.5388267 82.2331783 37.4513908 74.3512038 125.38216 74.0696752" fill=${activeIndex >= 5 ? moderate : idle}></polygon>
          <polygon points="136.495618 92.2528662 26.0661313 92.6006369 31.4988492 83.8889809 131.195003 83.5759873" fill=${activeIndex >= 4 ? moderate : idle}></polygon>
          <polygon points="142.804011 102.58621 19.6010318 102.96793 25.0337497 94.2562739 137.503396 93.9093312" fill=${activeIndex >= 3 ? moderate : idle}></polygon>
          <polygon points="149.111661 112.912268 13.1285841 113.342841 18.5613021 104.632013 143.819302 104.242013" fill=${activeIndex >= 2 ? low : idle}></polygon>
          <polygon points="155.427732 123.23758 6.66373231 123.717834 12.0964503 115.007006 150.127117 114.560701" fill=${activeIndex >= 1 ? low : idle}></polygon>
          <polygon points="5.62342462 125.373554 0.999834872 132.792662 161.264189 132.792662 156.435014 124.893299" fill=${uvIndex === undefined ? idle : low}></polygon>
        </g>
      </svg>
    `;
  }
  private get _idleColor(): string {
    return '#ededed';
  }

  private _riskColor(risk: UVRisk): string {
    const colors: Record<UVRisk, string> = {
      low: 'green',
      moderate: 'yellow',
      high: 'orange',
      very_high: 'red',
      extreme: 'blueviolet',
    };

    return colors[risk];
  }

  private _riskForIndex(uvIndex: number): UVRisk {
    if (uvIndex >= 11) {
      return 'extreme';
    }

    if (uvIndex >= 8) {
      return 'very_high';
    }

    if (uvIndex >= 6) {
      return 'high';
    }

    if (uvIndex >= 3) {
      return 'moderate';
    }

    return 'low';
  }

  private _riskText(risk?: UVRisk): string {
    if (risk === undefined) {
      return 'N/A';
    }

    const key = risk === 'very_high' ? 'uv_levels.very_high' : `uv_levels.${risk}`;
    return localize(key, '', '', this.config.language);
  }

  private _showNameForLayout(layout: UVIndexCardPlusLayout): boolean {
    return this.config.show_name ?? layout !== 'icon';
  }

  private _showIndexForLayout(layout: UVIndexCardPlusLayout): boolean {
    return this.config.show_index ?? layout !== 'icon';
  }

  private _showRiskForLayout(layout: UVIndexCardPlusLayout): boolean {
    return this.config.show_risk ?? layout !== 'icon';
  }

  private _formatUvIndex(uvIndex?: number): string {
    if (uvIndex === undefined) {
      return 'N/A';
    }

    const decimals = this._decimals;
    const language = this.hass?.locale?.language || this.config.language || undefined;

    try {
      return uvIndex.toLocaleString(language, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    } catch (e) {
      return uvIndex.toFixed(decimals);
    }
  }

  private _handleAction(ev: ActionHandlerEvent): void {
    if (this.hass && this.config && ev.detail.action) {
      // Let the dashboard handle modern and legacy actions, including targets and confirmation.
      this.dispatchEvent(
        new CustomEvent('hass-action', {
          bubbles: true,
          composed: true,
          detail: { config: this.config, action: ev.detail.action },
        }),
      );
    }
  }

  private _showWarning(warning: string): TemplateResult {
    return html`<hui-warning>${warning}</hui-warning>`;
  }

  private _showError(error: string): TemplateResult {
    const errorCard = document.createElement('hui-error-card');

    errorCard.setConfig({
      type: 'error',
      error,
      origConfig: this.config,
    });

    return html`${errorCard}`;
  }

  static get styles(): CSSResultGroup {
    return css`
      :host {
        display: block;
      }

      ha-card {
        box-sizing: border-box;
        height: 100%;
        overflow: hidden;
      }

      ha-card.layout-compact {
        min-height: 140px;
      }

      .full-card {
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        gap: 24px;
        align-items: center;
      }

      .full-pyramid,
      .compact-pyramid {
        min-width: 0;
        display: flex;
        align-items: center;
      }

      .full-pyramid {
        flex: 0 1 var(--uv-index-card-plus-pyramid-size, var(--uv-index-card-pyramid-size, 120px));
      }

      .full-content {
        flex: 0 0 auto;
        max-width: 50%;
        overflow-wrap: anywhere;
        line-height: 1.45;
      }

      .full-row + .full-row {
        margin-top: 8px;
      }

      .details {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0 5px;
        margin-top: 4px;
        color: var(--secondary-text-color);
        font-size: 12px;
        line-height: 16px;
      }

      .source {
        min-width: 0;
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .source[data-attribution] {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      time {
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }

      .source + time::before {
        content: '\\00b7';
        margin-inline-end: 5px;
      }

      .trend {
        display: inline-flex;
        vertical-align: middle;
        color: var(--secondary-text-color);
        line-height: 1;
        margin-inline-start: 4px;
      }

      .trend svg { width: 17px; height: 17px; }
      .compact-index .trend svg { width: 22px; height: 22px; }
      .icon-index .trend svg { width: 15px; height: 15px; }
      .layout-icon .details { font-size: 11px; line-height: 13px; margin-top: 2px; }

      .icon-card.with-details {
        display: grid;
        grid-template-columns: minmax(0, 1fr) clamp(36px, 40%, 64px);
        padding: 6px 8px;
        gap: 5px;
      }

      .with-details .icon-content { min-width: 0; max-width: none; }
      .with-details .icon-index { font-size: 20px; }
      .with-details .icon-risk { color: var(--primary-text-color); }

      .short-name { display: none; }
      .layout-icon { container-type: inline-size; }
      @container (max-width: 179px) {
        .with-details .long-name { display: none; }
        .with-details .short-name { display: inline; }
        .with-details .short-name::after { content: 'OWM'; }
      }
      @container (max-width: 132px) {
        .with-details .icon-index { font-size: 18px; }
        .with-details .details { display: grid; grid-template-columns: minmax(0, 1fr); }
        .with-details .source + time::before { content: none; }
      }

      .label {
        color: var(--primary-text-color);
        font-weight: bold;
      }

      .value,
      .risk {
        color: var(--primary-text-color);
      }

      .compact-card {
        box-sizing: border-box;
        min-height: 140px;
        padding: 16px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(86px, 42%);
        gap: 12px;
        align-items: center;
      }

      .compact-content {
        min-width: 0;
        z-index: 1;
      }

      .compact-name {
        color: var(--primary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: var(--ha-card-header-font-size, 16px);
        font-weight: 500;
        line-height: 20px;
        margin-bottom: 8px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .compact-index {
        color: var(--primary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 32px;
        font-weight: 400;
        line-height: 36px;
        letter-spacing: 0;
      }

      .compact-risk {
        margin-top: 4px;
        color: var(--secondary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 14px;
        font-weight: 400;
        line-height: 18px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .compact-pyramid {
        justify-content: flex-end;
        height: 100%;
        overflow: hidden;
      }

      .icon-card {
        box-sizing: border-box;
        min-height: 80px;
        padding: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .icon-content {
        flex: 0 0 auto;
        max-width: min(96px, 60%);
        overflow: hidden;
      }

      .icon-name {
        color: var(--primary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 13px;
        font-weight: 500;
        line-height: 16px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .icon-index {
        color: var(--primary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 18px;
        font-weight: 400;
        line-height: 22px;
        letter-spacing: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .icon-risk {
        color: var(--secondary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 11px;
        font-weight: 400;
        line-height: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .icon-pyramid {
        flex: 0 1 var(--uv-index-card-plus-pyramid-size, var(--uv-index-card-pyramid-size, 64px));
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .uv-pyramid {
        display: block;
        width: 100%;
        height: auto;
        max-width: var(--uv-index-card-plus-pyramid-size, var(--uv-index-card-pyramid-size, 120px));
        aspect-ratio: 162 / 136;
        flex: 0 1 auto;
      }

      .compact-pyramid .uv-pyramid {
        width: 100%;
        max-width: var(--uv-index-card-plus-compact-pyramid-size, var(--uv-index-card-compact-pyramid-size, 128px));
        height: auto;
        max-height: 104px;
      }

      .icon-pyramid .uv-pyramid {
        max-width: var(--uv-index-card-plus-pyramid-size, var(--uv-index-card-pyramid-size, 64px));
      }


    `;
  }
}

if (!customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, UVIndexCardPlus);
}

const cards = ((window as any).customCards ??= []);
if (!cards.some((card: { type: string }) => card.type === CARD_TYPE)) {
  cards.push({
    type: CARD_TYPE,
    name: 'UV Index Card Plus',
    preview: true,
    description: 'Show the UV index and risk with a pyramid in full, compact or icon layout.',
  });
}
