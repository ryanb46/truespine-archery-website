// Fletching choices shared by the Arrow Builder and the arrow product pages.
// Weights are typical per-fletch weights; prices are demo prices for a dozen.

import type { ArrowUse, BowFit } from '@/data/arrows'

/** Vanes are plastic and weatherproof. Feathers are real turkey feathers: lighter and more forgiving. */
export type FletchType = 'vanes' | 'feathers'

export type FletchLength = {
  /** Length in inches, as a string so it can be an option value. */
  length: string
  hint: string
  /** Grains for one vane or feather. */
  grains: number
  /** Extra demo cost for a dozen arrows. */
  extra: number
}

export const fletchTypes: Record<FletchType, { label: string; hint: string }> = {
  vanes: { label: 'Vanes', hint: 'Plastic. Tough and weatherproof' },
  feathers: { label: 'Feathers', hint: 'Turkey feather. Light and forgiving' },
}

export const fletchLengths: Record<FletchType, FletchLength[]> = {
  vanes: [
    { length: '1.75', hint: 'Low drag for outdoor target', grains: 5, extra: 0 },
    { length: '2', hint: 'All-round target and 3D', grains: 6, extra: 0 },
    { length: '2.25', hint: 'A bit more steering for 3D', grains: 7, extra: 0 },
    { length: '3', hint: 'Steers broadheads for hunting', grains: 9, extra: 0 },
    { length: '4', hint: 'Big steering for indoor fat shafts', grains: 12, extra: 6 },
  ],
  feathers: [
    { length: '2', hint: 'Low drag for target', grains: 2, extra: 10 },
    { length: '3', hint: 'All-round', grains: 3, extra: 10 },
    { length: '4', hint: 'Traditional bows and hunting', grains: 5, extra: 12 },
    { length: '5', hint: 'Most steering, for heavy broadheads and indoor', grains: 7, extra: 14 },
  ],
}

/** Feather cut: parabolic is a smooth curve, shield has a notched back that steers a little more. */
export const featherCuts = ['Parabolic', 'Shield'] as const
export type FeatherCut = (typeof featherCuts)[number]

export function getFletchLength(type: FletchType, length: string) {
  return fletchLengths[type].find((f) => f.length === length) ?? fletchLengths[type][0]
}

/** A sensible first choice for the kind of shooting and bow. */
export function defaultFletch(use: ArrowUse | undefined, bow: BowFit | undefined): { type: FletchType; length: string } {
  if (bow === 'traditional') return { type: 'feathers', length: '4' }
  if (use === 'hunting') return { type: 'vanes', length: '3' }
  if (use === 'indoor') return { type: 'vanes', length: '4' }
  if (use === '3d') return { type: 'vanes', length: '2.25' }
  return { type: 'vanes', length: bow === 'compound' ? '2' : '1.75' }
}

export function fletchLabel(type: FletchType, length: string, cut?: FeatherCut) {
  const one = type === 'vanes' ? 'vanes' : `${cut ? `${cut.toLowerCase()} ` : ''}feathers`
  return `${length} in ${one}`
}

/**
 * Fletching and nock colors, in groups like a pro shop's color chart.
 * Gold, red and blue use the target ring colors from the theme.
 */
export const colorGroups = [
  {
    label: 'Target colors',
    colors: {
      gold: { label: 'Target gold', css: 'var(--target-gold)' },
      red: { label: 'Target red', css: 'var(--target-red)' },
      blue: { label: 'Target blue', css: 'var(--target-blue)' },
      white: { label: 'White', css: '#ffffff' },
      black: { label: 'Black', css: '#1d2129' },
    },
  },
  {
    label: 'Bright, easy to see',
    colors: {
      'neon-yellow': { label: 'Neon yellow', css: '#e8f700' },
      'neon-green': { label: 'Neon green', css: '#39e639' },
      'neon-orange': { label: 'Fluorescent orange', css: '#ff6a13' },
      'hot-pink': { label: 'Hot pink', css: '#ff2e9a' },
      'electric-blue': { label: 'Electric blue', css: '#1fa4ff' },
      lime: { label: 'Lime', css: '#a6e22e' },
    },
  },
  {
    label: 'Classic',
    colors: {
      'dark-red': { label: 'Dark red', css: '#8b1a1a' },
      orange: { label: 'Orange', css: '#f08a24' },
      yellow: { label: 'Yellow', css: '#ffd23f' },
      green: { label: 'Green', css: '#2e8b3e' },
      navy: { label: 'Navy', css: '#1b2a4a' },
      purple: { label: 'Purple', css: '#6b3fa0' },
      teal: { label: 'Teal', css: '#1a9a9a' },
      silver: { label: 'Silver', css: '#b8bec7' },
    },
  },
  {
    label: 'Hunting and earth tones',
    colors: {
      olive: { label: 'Olive drab', css: '#5b6236' },
      tan: { label: 'Tan', css: '#c8a97e' },
      brown: { label: 'Brown', css: '#6b4423' },
      gray: { label: 'Slate gray', css: '#5f6670' },
    },
  },
] as const

type Group = (typeof colorGroups)[number]
type ColorsOf<G> = G extends { colors: infer C } ? keyof C & string : never
export type ColorId = ColorsOf<Group>

/** Every color by id, for looking up a label or swatch. */
export const colors = Object.assign({}, ...colorGroups.map((g) => g.colors)) as Record<
  ColorId,
  { label: string; css: string }
>

/** Cutting, gluing and fletching a built set. Demo price for a dozen. */
export const BUILD_FEE = 25

/** Every point weight the builder and product pages offer, in grains. */
export const pointWeights = [70, 80, 85, 90, 100, 110, 120, 125, 130, 140, 150, 175, 200, 225, 250, 300] as const
