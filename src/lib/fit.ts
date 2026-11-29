// Fit logic shared by the TrueFit Quiz and the Arrow Builder.
// These are simplified shop rules of thumb for a pre-launch demo. A technician checks every real build.

export type Discipline = 'target' | '3d' | 'hunting' | 'fun'
export type BowKind = 'recurve' | 'compound' | 'traditional' | 'none'
export type Experience = 'new' | 'under-1' | '1-3' | '3-plus'
export type AgeGroup = 'youth' | 'teen' | 'adult'
/** The quiz's bow draw weight ranges, in pounds. */
export type WeightRange = 'under-25' | '25-35' | '35-45' | '45-55' | '55-65' | '65-plus' | 'unsure'

export const weightRanges: { value: WeightRange; label: string; mid: number }[] = [
  { value: 'under-25', label: 'Under 25 lb', mid: 20 },
  { value: '25-35', label: '25 to 35 lb', mid: 30 },
  { value: '35-45', label: '35 to 45 lb', mid: 40 },
  { value: '45-55', label: '45 to 55 lb', mid: 50 },
  { value: '55-65', label: '55 to 65 lb', mid: 60 },
  { value: '65-plus', label: '65 lb or more', mid: 70 },
  { value: 'unsure', label: 'Not sure, or no bow yet', mid: 0 },
]

export type QuizAnswers = {
  discipline: Discipline
  bow: BowKind
  experience: Experience
  age: AgeGroup
  drawLength: number
  weightRange: WeightRange
}

/** The saved fit that the Arrow Builder reads. */
export type FitProfile = {
  bow: Exclude<BowKind, 'none'>
  drawLength: number
  drawWeight: number
  arrowLength: number
  pointWeight: number
  spine: number
  discipline: Discipline
}

/** Draw length from arm span: fingertip to fingertip in inches, divided by 2.5, to the nearest half inch. */
export function drawLengthFromSpan(spanInches: number) {
  return Math.round((spanInches / 2.5) * 2) / 2
}

/** Arrow length: draw length plus about an inch so the point clears the bow. */
export function arrowLengthFor(drawLength: number) {
  return Math.round((drawLength + 1) * 2) / 2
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

/**
 * Starting spine as a carbon-style number (deflection x 1000; lower = stiffer).
 * Each inch of arrow over 28 in and each 25 grains of point over 100 gr makes the arrow act about 5 lb weaker,
 * so we add that to the draw weight before reading the chart.
 */
export function spineFor(drawWeight: number, arrowLength: number, pointWeight: number) {
  const effective = drawWeight + (arrowLength - 28) * 5 + ((pointWeight - 100) / 25) * 5
  const chart: [number, number][] = [
    [14, 2000],
    [18, 1600],
    [21, 1400],
    [24, 1200],
    [27, 1000],
    [30, 900],
    [34, 800],
    [38, 700],
    [43, 600],
    [49, 500],
    [56, 400],
    [64, 340],
    [72, 300],
  ]
  return chart.find(([under]) => effective < under)?.[1] ?? 250
}

export function buildProfile(a: QuizAnswers): FitProfile {
  const bow = recommendedBow(a)
  const range = weightRanges.find((w) => w.value === a.weightRange)
  const drawWeight = range && range.mid > 0 ? range.mid : suggestedDrawWeight(a, bow)
  const arrowLength = arrowLengthFor(a.drawLength)
  const pointWeight = a.discipline === 'hunting' ? 125 : 100
  return {
    bow,
    drawLength: a.drawLength,
    drawWeight,
    arrowLength,
    pointWeight,
    spine: spineFor(drawWeight, arrowLength, pointWeight),
    discipline: a.discipline,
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
