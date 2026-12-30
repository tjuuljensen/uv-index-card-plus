/* eslint-disable @typescript-eslint/no-explicit-any */
import { CSSResultGroup, LitElement, TemplateResult, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor, fireEvent } from 'custom-card-helpers';

import { DEFAULT_TREND_PERIOD } from './uv-details';
import { EDITOR_TYPE } from './const';
import { CARD_LANGUAGES } from './localize/localize';
import { UVIndexCardPlusConfig, UVIndexCardPlusLayout } from './types';

type HaFormSchema = Record<string, any>;
type HaFormValueChangedEvent = CustomEvent<{ value: Partial<UVIndexCardPlusConfig> }>;

export class UVIndexCardPlusEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: UVIndexCardPlusConfig;

  public setConfig(config: UVIndexCardPlusConfig): void {
    this._config = config;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this._config) {
      return html``;
    }

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._formData}
        .schema=${this._schema}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private get _layout(): UVIndexCardPlusLayout {
    return this._config?.layout || 'full';
  }

  private get _schema(): HaFormSchema[] {
    return [
      {
        name: 'entity',
        required: true,
        selector: {
          entity: {},
        },
      },
      {
        name: 'attribute',
        selector: { text: {} },
      },
      {
        name: 'name',
        selector: {
          text: {},
        },
      },
      {
        name: 'layout',
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: 'full', label: 'Full' },
              { value: 'compact', label: 'Compact' },
              { value: 'icon', label: 'Icon' },
            ],
          },
        },
      },
      {
        name: 'decimals',
        selector: {
          number: {
            min: 0,
            max: 3,
            step: 1,
            mode: 'box',
          },
        },
      },
      {
        name: 'language',
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: '', label: 'Automatic' },
              ...CARD_LANGUAGES.map((language) => ({
                value: language,
                label: language,
              })),
            ],
          },
        },
      },
      {
        name: 'show_name',
        selector: {
          boolean: {},
        },
      },
      {
        name: 'show_index',
        selector: {
          boolean: {},
        },
      },
      {
        name: 'show_risk',
        selector: {
          boolean: {},
        },
      },
      {
        name: 'show_source',
        selector: { boolean: {} },
      },
      ...(this._config?.show_source ? [{ name: 'source', selector: { text: { multiline: true } } }] : []),
      { name: 'show_timestamp', selector: { boolean: {} } },
      ...(this._config?.show_timestamp ? [{
        type: 'expandable', name: '', title: 'Timestamp options', icon: 'mdi:clock-outline',
        schema: [
          { name: 'timestamp_format', selector: { select: { mode: 'dropdown', options: [
            { value: 'time', label: 'Time' },
            { value: 'datetime', label: 'Date and time' },
            { value: 'relative', label: 'Relative time' },
          ] } } },
          { name: 'timestamp_attribute', selector: { text: {} } },
          { name: 'timestamp_template', selector: { text: { multiline: true } } },
        ],
      }] : []),
      { name: 'show_trend', selector: { boolean: {} } },
      ...(this._config?.show_trend ? [{
        type: 'expandable', name: '', title: 'Trend options', icon: 'mdi:trending-up',
        schema: [
          { name: 'trend_attribute', selector: { text: {} } },
          { name: 'trend_template', selector: { text: { multiline: true } } },
          { name: 'trend_period', selector: { number: { min: 1, max: 1440, step: 1, mode: 'box' } } },
          { name: 'trend_threshold', selector: { number: { min: 0, step: 0.01, mode: 'box' } } },
        ],
      }] : []),
    ];
  }

  private get _formData(): Record<string, any> {
    return {
      entity: this._config?.entity || '',
      attribute: this._config?.attribute || '',
      name: this._config?.name || '',
      layout: this._layout,
      decimals: this._config?.decimals ?? 1,
      language: this._config?.language || '',
      show_name: this._config?.show_name ?? this._layout !== 'icon',
      show_index: this._config?.show_index ?? this._layout !== 'icon',
      show_risk: this._config?.show_risk ?? this._layout !== 'icon',
      show_source: this._config?.show_source ?? false,
      source: this._config?.source || '',
      show_timestamp: this._config?.show_timestamp ?? false,
      timestamp_format: this._config?.timestamp_format ?? 'time',
      timestamp_attribute: this._config?.timestamp_attribute || '',
      timestamp_template: this._config?.timestamp_template || '',
      show_trend: this._config?.show_trend ?? false,
      trend_attribute: this._config?.trend_attribute || '',
      trend_template: this._config?.trend_template || '',
      trend_period: this._config?.trend_period ?? DEFAULT_TREND_PERIOD,
      trend_threshold: this._config?.trend_threshold ?? 0.1,
    };
  }

  private _computeLabel = (schema: HaFormSchema): string => {
    if (schema.type === 'expandable') return schema.title;
    switch (schema.name) {
      case 'show_timestamp':
        return 'Show timestamp';
      case 'timestamp_format':
        return 'Timestamp format';
      case 'timestamp_attribute':
        return 'Time attribute, last_reported, last_updated or last_changed';
      case 'timestamp_template':
        return 'Timestamp override (Jinja)';
      case 'show_trend':
        return 'Show trend';
      case 'trend_attribute':
        return 'Trend attribute';
      case 'trend_template':
        return 'Trend override (Jinja)';
      case 'trend_period':
        return 'Comparison period (minutes)';
      case 'trend_threshold':
        return 'Minimum change (UV index)';
      case 'entity':
        return 'Entity';
      case 'attribute':
        return 'UV attribute (blank for automatic)';
      case 'name':
        return 'Name';
      case 'layout':
        return 'Layout';
      case 'decimals':
        return 'Decimals';
      case 'language':
        return 'Language';
      case 'show_name':
        return 'Show name';
      case 'show_index':
        return 'Show index';
      case 'show_risk':
        return 'Show risk';
      case 'show_source':
        return 'Show source';
      case 'source':
        return 'Source override (text or Jinja, blank for automatic)';
      default:
        return schema.name;
    }
  };

  private _valueChanged(ev: HaFormValueChangedEvent): void {
    if (!this._config) {
      return;
    }

    const value = ev.detail.value;
    const nextConfig: UVIndexCardPlusConfig = {
      ...this._config,
      ...value,
    };

    if (!nextConfig.entity) {
      delete nextConfig.entity;
    }

    if (!nextConfig.attribute?.trim()) {
      delete nextConfig.attribute;
    }

    if (!nextConfig.name) {
      delete nextConfig.name;
    }

    if (!nextConfig.source?.trim()) {
      delete nextConfig.source;
    }

    for (const key of ['timestamp_attribute', 'timestamp_template', 'trend_attribute', 'trend_template'] as const) {
      if (!nextConfig[key]?.trim()) delete nextConfig[key];
    }
    if (!nextConfig.show_trend && !this._config.trend_period) delete nextConfig.trend_period;
    if (!nextConfig.show_trend && this._config.trend_threshold == null) delete nextConfig.trend_threshold;
    if (!nextConfig.show_timestamp && !this._config.timestamp_format) delete nextConfig.timestamp_format;

    if (!nextConfig.language) {
      delete nextConfig.language;
    }

    const decimals = Number(nextConfig.decimals ?? 1);
    nextConfig.decimals = Number.isFinite(decimals) ? Math.max(0, Math.min(3, Math.round(decimals))) : 1;

    this._config = nextConfig;
    fireEvent(this, 'config-changed', { config: nextConfig });
  }

  static styles: CSSResultGroup = css`
    :host {
      display: block;
    }
  `;
}

if (!customElements.get(EDITOR_TYPE)) {
  customElements.define(EDITOR_TYPE, UVIndexCardPlusEditor);
}
