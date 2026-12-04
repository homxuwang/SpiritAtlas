import type { ThemeConfig } from '../engine/types';
import { spiritAnimalsTheme } from './spirit-animals';

/**
 * Theme Registry for the Universal Atlas Quiz Engine.
 *
 * Add future Xiaohongshu mini-tool themes here (e.g. 古代身份图鉴, 人生属性图鉴,
 * 灵魂职业图鉴) to reuse 100% of the quiz, matching, atlas, and card-export engine.
 */
export const THEME_REGISTRY: Record<string, ThemeConfig> = {
  [spiritAnimalsTheme.id]: spiritAnimalsTheme,
};

export const DEFAULT_THEME_ID = spiritAnimalsTheme.id;

export function getThemeById(id?: string): ThemeConfig {
  if (id && THEME_REGISTRY[id]) {
    return THEME_REGISTRY[id];
  }
  return THEME_REGISTRY[DEFAULT_THEME_ID];
}
