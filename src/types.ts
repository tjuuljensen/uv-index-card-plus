import {
  ActionConfig,
  BaseActionConfig,
  LovelaceCard,
  LovelaceCardConfig,
  LovelaceCardEditor,
} from 'custom-card-helpers';

declare global {
  interface HTMLElementTagNameMap {
    'uv-index-card-plus-editor': LovelaceCardEditor;
    'hui-error-card': LovelaceCard;
  }
}

export type UVIndexCardPlusLayout = 'full' | 'compact' | 'icon';

interface PerformActionConfig extends BaseActionConfig {
  action: 'perform-action';
  perform_action: string;
  data?: Record<string, unknown>;
  target?: Record<string, string | string[]>;
}

export type CardAction = ActionConfig | PerformActionConfig;

export interface UVIndexCardPlusConfig extends LovelaceCardConfig {
  type: string;
  name?: string;
  show_warning?: boolean;
  show_error?: boolean;
  test_gui?: boolean;
  entity?: string;
  attribute?: string;
  language?: string;
  layout?: UVIndexCardPlusLayout;
  show_name?: boolean;
  show_index?: boolean;
  show_risk?: boolean;
  show_source?: boolean;
  source?: string;
  show_timestamp?: boolean;
  timestamp_attribute?: string;
  timestamp_template?: string;
  timestamp_format?: 'time' | 'datetime' | 'relative';
  show_trend?: boolean;
  trend_attribute?: string;
  trend_template?: string;
  trend_period?: number;
  trend_threshold?: number;
  decimals?: number;
  tap_action?: CardAction;
  hold_action?: CardAction;
  double_tap_action?: CardAction;
}
