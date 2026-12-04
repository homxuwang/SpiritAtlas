/**
 * Universal Atlas Quiz Engine — Core Type Definitions
 *
 * Five-layer decoupled architecture:
 *   A. ThemeConfig (主题层)
 *   B. Question / QuestionOption (题库层)
 *   C. Dimension (维度层)
 *   D. ResultProfile (角色图鉴层)
 *   E. CardTemplate (渲染卡片层)
 *
 * Designed so new Xiaohongshu mini-tools (e.g. 古代身份图鉴, 人生属性图鉴,
 * 灵魂职业图鉴) can be launched purely by registering a new ThemeConfig.
 */

export type Rarity = 'N' | 'R' | 'SR' | 'SSR';

export interface Dimension {
  id: string;
  name: string;
  /** Label shown on the negative/low side (e.g. "内敛") */
  lowLabel: string;
  /** Label shown on the positive/high side (e.g. "外放") */
  highLabel: string;
  min: number;
  max: number;
  weight?: number;
}

export interface QuestionOption {
  id: string;
  badge: string;
  text: string;
  scores: Record<string, number>;
}

export interface Question {
  id: string;
  title: string;
  sceneTag?: string;
  options: QuestionOption[];
}

export interface ProfileMatches {
  /** 最合拍 */
  best: string;
  /** 最互补 */
  complement: string;
  /** 最像闺蜜 / 灵魂搭子 */
  bff: string;
}

export interface ResultProfile {
  id: string;
  code: string;
  name: string;
  englishName: string;
  series: string;
  rarity: Rarity;
  tags: string[];
  /** Standard personality vector aligned with ThemeConfig.dimensions (-2 to +2 scale) */
  vector: Record<string, number>;
  summary: string;
  socialStyle: string;
  loveStyle: string;
  recoveryStyle: string;
  talent: string;
  nemesis: string;
  highlight: string;
  quote: string;
  matches: ProfileMatches;
  shareTemplates: string[];
  /** Visual palette for the result card & detail page */
  themeColor: string;
  bgColor: string;
  accentColor: string;
  illustrationId: string;
}

export interface CardTemplate {
  brandTitle: string;
  brandSubtitle: string;
  footerCta: string;
  watermark: string;
  aspectWidth: number;
  aspectHeight: number;
}

export interface ThemeConfig {
  id: string;
  name: string;
  englishName: string;
  subtitle: string;
  tagline: string;
  estimatedTime: string;
  seriesList: string[];
  dimensions: Dimension[];
  questions: Question[];
  results: ResultProfile[];
  cardTemplate: CardTemplate;
}

export interface QuizAnswerMap {
  [questionId: string]: string; // optionId
}

export interface NormalizedDimensionScore {
  dimension: Dimension;
  raw: number;
  /** Normalized to [-2, +2] */
  normalized: number;
  /** Percentage [0, 100] for visual attribute bar */
  percent: number;
  dominantLabel: string;
}

export interface MatchOutput {
  profile: ResultProfile;
  matchPercent: number;
  dimensionScores: NormalizedDimensionScore[];
  runnerUps: Array<{
    profile: ResultProfile;
    matchPercent: number;
  }>;
  timestamp: number;
}

export interface StoredThemeState {
  unlockedIds: string[];
  lastResult: {
    profileId: string;
    matchPercent: number;
    answers: QuizAnswerMap;
    timestamp: number;
  } | null;
  playCount: number;
}
