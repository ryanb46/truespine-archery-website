// Fit logic shared by the TrueFit Quiz and the Arrow Builder.
// These are simplified shop rules of thumb for a pre-launch demo. A technician checks every real build.

export type Discipline = 'target' | '3d' | 'hunting' | 'fun'
export type BowKind = 'recurve' | 'compound' | 'traditional' | 'none'
export type Experience = 'new' | 'under-1' | '1-3' | '3-plus'
export type AgeGroup = 'youth' | 'teen' | 'adult'
/** Where a target archer shoots: indoor 18 m spots, outdoor distances, or both. */
export type Venue = 'indoor' | 'outdoor' | 'both'
export type Level = 'beginner' | 'intermediate' | 'advanced'
export type ArrowUse = 'outdoor' | 'indoor' | '3d' | 'hunting'

export type QuizAnswers = {
  discipline: Discipline
  /** Only asked when the discipline is target. */
  venue?: Venue
  bow: BowKind
  experience: Experience
  age: AgeGroup
  drawLength: number
  /** Peak draw weight in pounds, or null when they don't know or have no bow yet. */
  drawWeight: number | null
  /** Point weight in grains. Only asked of archers with 3+ years; left out, we pick one. */
  pointWeight?: number
}

/** The saved fit that the Arrow Builder reads. */
export type FitProfile = {
  bow: Exclude<BowKind, 'none'>
  drawLength: number
  drawWeight: number
  arrowLength: number
  pointWeight: number
  /** True when the archer picked the point weight, so recommendations keep it instead of a shaft's usual point. */
  pointChosen?: boolean
  spine: number
  discipline: Discipline
  venue?: Venue
  level?: Level
}

export function levelFor(e: Experience): Level {
  return e === '3-plus' ? 'advanced' : e === '1-3' ? 'intermediate' : 'beginner'
}

/** Which kinds of arrows suit this kind of shooting. */
export function usesFor(discipline: Discipline, venue?: Venue): ArrowUse[] {
  if (discipline === 'target') return venue === 'indoor' ? ['indoor'] : venue === 'outdoor' ? ['outdoor'] : ['indoor', 'outdoor']
  if (discipline === '3d') return ['3d']
  if (discipline === 'hunting') return ['hunting']
  return ['outdoor']
}

/**
 * Reads inches typed as "29", "29.25", "29 1/4", "29-1/4", "29¼" or "29 1/4 in".
 * Rounds to the nearest quarter inch. Returns null when it can't read a number.
 */
export function parseInches(text: string | undefined): number | null {
  if (!text) return null
  const t = text
    .replace(/¼/g, ' 1/4')
    .replace(/½/g, ' 1/2')
    .replace(/¾/g, ' 3/4')
    .replace(/(inches|inch|in\.?|"|”)\s*$/i, '')
    .trim()
  const m = t.match(/^(\d+(?:\.\d+)?|\.\d+)?(?:\s*[-\s]\s*|\s*)?(?:(\d+)\s*\/\s*(\d+))?$/)
  if (!m || (!m[1] && !m[2])) return null
  let n = m[1] ? Number(m[1]) : 0
  if (m[2]) {
    const den = Number(m[3])
    if (!den) return null
    n += Number(m[2]) / den
  }
  return Number.isFinite(n) ? Math.round(n * 4) / 4 : null
}

/** 29.25 becomes "29¼", 28 stays "28". */
export function formatInches(n: number) {
  const whole = Math.floor(n)
  const frac = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' }[Math.round((n - whole) * 4) / 4] ?? ''
  return `${whole}${frac}`
}

/** Draw length from arm span: fingertip to fingertip in inches, divided by 2.5, to the nearest half inch. */
export function drawLengthFromSpan(spanInches: number) {
  return Math.round((spanInches / 2.5) * 2) / 2
}

/**
 * Arrow length, measured like Easton does: from the throat of the nock to the end of the shaft.
 * - Compound: the rest sits behind the riser, so arrows are cut about an inch under the draw length.
 * - Compound indoors, for archers past their first year: about an inch longer than that, so the arrow
 *   sits back on a blade rest and there is room to tune with heavy points.
 * - Recurve or longbow: the arrow rests on the shelf, so it stays about the draw length to clear the riser.
 */
export function arrowLengthFor(
  drawLength: number,
  bow: FitProfile['bow'],
  opts: { indoor?: boolean; level?: Level } = {},
) {
  const longIndoor = bow === 'compound' && opts.indoor && opts.level && opts.level !== 'beginner'
  const length = bow === 'compound' && !longIndoor ? drawLength - 1 : drawLength
  return Math.round(length * 4) / 4
}

/** The point weight we pick when the archer doesn't choose one. */
export function defaultPointWeight(discipline: Discipline) {
  return discipline === 'hunting' ? 125 : 100
}

/**
 * Point weights an experienced archer can pick from, by kind of shooting.
 * Indoor target archers run heavy points on fat shafts; outdoor archers run lighter ones; hunters match broadheads.
 */
export function pointChoices(discipline: Discipline, venue?: Venue): number[] {
  if (discipline === 'target') {
    if (venue === 'indoor') return [100, 120, 150, 200, 250, 300]
    if (venue === 'outdoor') return [80, 90, 100, 110, 120, 130]
    return [90, 100, 110, 120, 150, 200]
  }
  if (discipline === '3d') return [90, 100, 110, 120, 125, 150]
  if (discipline === 'hunting') return [100, 125, 150, 175, 200]
  return [85, 100, 125, 150]
}

/** A safe starting draw weight when the archer has no bow yet. */
export function suggestedDrawWeight(a: Pick<QuizAnswers, 'age' | 'experience' | 'discipline'>, bow: FitProfile['bow']) {
  if (a.age === 'youth') return bow === 'compound' ? 25 : 15
  if (a.age === 'teen') return bow === 'compound' ? 40 : 25
  const beginner = a.experience === 'new' || a.experience === 'under-1'
  if (bow === 'compound') return a.discipline === 'hunting' ? 55 : beginner ? 45 : 55
  if (a.discipline === 'hunting') return 45
  return beginner ? 28 : 35
}

/** The bow class to recommend: keep the bow they have, otherwise pick by what they want to shoot. */
export function recommendedBow(a: Pick<QuizAnswers, 'bow' | 'discipline' | 'age'>): FitProfile['bow'] {
  if (a.bow !== 'none') return a.bow
  if (a.discipline === 'hunting' && a.age !== 'youth') return 'compound'
  return 'recurve'
}

export type SpineSetup = {
  bow: FitProfile['bow']
  /** Peak draw weight in pounds, at the archer's draw length. */
  drawWeight: number
  arrowLength: number
  /** Point weight plus any insert weight over 25 gr. */
  pointWeight: number
}

// Spine (deflection x 1000; lower is stiffer) by "calculated bow weight" at a 28 in arrow.
// Modeled on Easton's arrow selection charts: compound rows assume a 301-340 fps bow and a release aid;
// recurve rows are finger weight. Each [limit, spine] means: below this weight, use this spine.
const compoundChart: [number, number][] = [
  [22, 1000],
  [27, 800],
  [32, 700],
  [42, 600],
  [52, 500],
  [62, 400],
  [73, 340],
  [79, 300],
  [85, 260],
]
const recurveChart: [number, number][] = [
  [14, 2000],
  [17, 1600],
  [20, 1400],
  [23, 1200],
  [26, 1000],
  [29, 900],
  [32, 800],
  [35, 700],
  [38, 660],
  [41, 600],
  [45, 550],
  [50, 500],
  [55, 450],
  [60, 400],
  [66, 340],
]

/**
 * Starting spine, the way Easton's charts work:
 * - start from peak bow weight;
 * - add 3 lb for every 25 gr of point over 100 gr (take 3 off for every 25 gr under);
 * - round the arrow length to the closest inch, and each inch over 28 in moves one row (about 5 lb) heavier.
 */
export function spineFor(s: SpineSetup) {
  const calculated = s.drawWeight + ((s.pointWeight - 100) / 25) * 3
  const effective = calculated + (Math.round(s.arrowLength) - 28) * 5
  const chart = s.bow === 'compound' ? compoundChart : recurveChart
  return chart.find(([under]) => effective < under)?.[1] ?? (s.bow === 'compound' ? 250 : 300)
}

export function buildProfile(a: QuizAnswers): FitProfile {
  const bow = recommendedBow(a)
  const drawWeight = a.drawWeight && a.bow !== 'none' ? a.drawWeight : suggestedDrawWeight(a, bow)
  const level = levelFor(a.experience)
  const venue = a.discipline === 'target' ? (a.venue ?? 'both') : undefined
  const arrowLength = arrowLengthFor(a.drawLength, bow, { indoor: venue === 'indoor', level })
  const pointChosen = a.experience === '3-plus' && Boolean(a.pointWeight)
  const pointWeight = pointChosen && a.pointWeight ? a.pointWeight : defaultPointWeight(a.discipline)
  return {
    bow,
    drawLength: a.drawLength,
    drawWeight,
    arrowLength,
    pointWeight,
    pointChosen,
    spine: spineFor({ bow, drawWeight, arrowLength, pointWeight }),
    discipline: a.discipline,
    venue,
    level,
  }
}

const STORAGE_KEY = 'truespine-fit'

/** Saves the fit in this browser so the Arrow Builder can start from it. Fails quietly in private windows. */
export function saveProfile(p: FitProfile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
  } catch {
    // Storage blocked: the results still show on screen.
  }
}

export function loadProfile(): FitProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as FitProfile) : null
  } catch {
    return null
  }
}

export const bowLabels: Record<BowKind, string> = {
  recurve: 'Recurve',
  compound: 'Compound',
  traditional: 'Traditional or longbow',
  none: 'No bow yet',
}
