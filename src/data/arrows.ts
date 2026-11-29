// Real arrow models the quiz and Arrow Builder recommend from.
// Specs are copied from the makers' published spec tables (links in `source`). Prices are demo prices only.
// TrueSpine is a class project and is not affiliated with Easton or Carbon Express.

export type ArrowMaterial = 'Aluminum' | 'Carbon' | 'Carbon-aluminum'
/** Indoor means fat target shafts for 18 m spot shooting, which cut bigger holes to catch the line. */
export type ArrowUse = 'target' | 'indoor' | 'hunting'
export type BowFit = 'recurve' | 'compound' | 'traditional'

export type ArrowSize = {
  /** The size printed on the shaft, for example "600" or, for aluminum, "1716". */
  size: string
  /** Spine as a carbon-style number: deflection in inches x 1000. Lower is stiffer. */
  spine: number
  /** Grains per inch. */
  gpi: number
  /** Outside diameter, inches. */
  od: number
}

export type FrontEnd = { label: string; grains: number; extra: number }

export type ArrowModel = {
  id: string
  brand: 'Easton' | 'Carbon Express'
  name: string
  material: ArrowMaterial
  use: ArrowUse[]
  /** The bows this arrow is usually shot from. */
  bows: BowFit[]
  /**
   * Point weight most archers run on this shaft, when it differs from the usual 100 gr.
   * Fat indoor shafts carry heavy points, which is why they come in stiff spines.
   */
  defaultPoint?: number
  /** Ready-to-shoot (fletched) arrows or bare shafts. */
  form: 'Shafts' | 'Arrows'
  blurb: string
  sizes: ArrowSize[]
  /** The insert, outsert or glue-in point system and its weight. The first one is included. */
  frontEnds: FrontEnd[]
  points: string
  straightness: string
  /** Demo price for a dozen (or the pack in `unit`). */
  price: number
  unit: string
  source: string
}

export const arrowModels: ArrowModel[] = [
  {
    id: 'easton-xx75-jazz',
    brand: 'Easton',
    name: 'XX75 Jazz',
    material: 'Aluminum',
    use: ['target'],
    bows: ['recurve', 'traditional'],
    form: 'Shafts',
    blurb: 'Tough, low-cost aluminum. The classic first arrow for youth, camps and new recurve archers.',
    sizes: [
      { size: '1214', spine: 2501, gpi: 5.9, od: 0.197 },
      { size: '1416', spine: 1685, gpi: 7.2, od: 0.219 },
      { size: '1516', spine: 1405, gpi: 7.3, od: 0.234 },
      { size: '1616', spine: 1082, gpi: 8.4, od: 0.25 },
      { size: '1716', spine: 882, gpi: 9.0, od: 0.266 },
      { size: '1816', spine: 759, gpi: 9.3, od: 0.281 },
      { size: '1916', spine: 627, gpi: 10.0, od: 0.297 },
      { size: '2016', spine: 567, gpi: 10.6, od: 0.312 },
    ],
    frontEnds: [{ label: 'Bullet point on the bushing', grains: 0, extra: 0 }],
    points: 'Bullet points 45 to 90 gr, by size',
    straightness: '±.005 in, 7075 alloy',
    price: 75,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/xx75-jazz/',
  },
  {
    id: 'easton-vector',
    brand: 'Easton',
    name: 'Vector',
    material: 'Carbon',
    use: ['target'],
    bows: ['recurve', 'traditional'],
    form: 'Shafts',
    blurb: 'All-carbon 4MM shaft built for light recurves. The step up from aluminum.',
    sizes: [
      { size: '600', spine: 600, gpi: 7.6, od: 0.228 },
      { size: '800', spine: 800, gpi: 6.2, od: 0.219 },
      { size: '1000', spine: 1000, gpi: 5.4, od: 0.214 },
      { size: '1200', spine: 1200, gpi: 5.1, od: 0.211 },
      { size: '1400', spine: 1400, gpi: 4.2, od: 0.206 },
      { size: '1600', spine: 1600, gpi: 3.8, od: 0.202 },
      { size: '1800', spine: 1800, gpi: 3.6, od: 0.2 },
      { size: '2000', spine: 2000, gpi: 3.4, od: 0.198 },
    ],
    frontEnds: [{ label: '4MM glue-in point, no insert', grains: 0, extra: 0 }],
    points: '4MM zinc points, 70 gr',
    straightness: 'Not listed',
    price: 65,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/vector-arrow/',
  },
  {
    id: 'easton-vector-rts',
    brand: 'Easton',
    name: 'Vector ready-to-shoot',
    material: 'Carbon',
    use: ['target'],
    bows: ['recurve', 'traditional'],
    form: 'Arrows',
    blurb: 'Vector arrows cut to length with nocks, 70 gr points and feathers or vanes installed.',
    sizes: [
      { size: '600', spine: 600, gpi: 7.6, od: 0.228 },
      { size: '800', spine: 800, gpi: 6.2, od: 0.219 },
      { size: '1000', spine: 1000, gpi: 5.4, od: 0.214 },
      { size: '1200', spine: 1200, gpi: 5.1, od: 0.211 },
      { size: '1400', spine: 1400, gpi: 4.2, od: 0.206 },
    ],
    frontEnds: [{ label: '70 gr point installed', grains: 0, extra: 0 }],
    points: '70 gr, installed',
    straightness: 'Not listed',
    price: 45,
    unit: '6-pack',
    source: 'https://eastonarchery.com/arrows_/vector-ready-to-shoot/',
  },
  {
    id: 'easton-avance',
    brand: 'Easton',
    name: 'Avance',
    material: 'Carbon',
    use: ['target'],
    bows: ['recurve', 'compound'],
    form: 'Shafts',
    blurb: 'Competition-grade 4MM carbon in 16 sizes, from beginner recurves to Olympic-style setups.',
    sizes: [
      { size: '340', spine: 340, gpi: 8.8, od: 0.24 },
      { size: '400', spine: 400, gpi: 7.9, od: 0.234 },
      { size: '450', spine: 450, gpi: 7.4, od: 0.23 },
      { size: '500', spine: 500, gpi: 6.9, od: 0.227 },
      { size: '550', spine: 550, gpi: 6.5, od: 0.224 },
      { size: '600', spine: 600, gpi: 6.5, od: 0.224 },
      { size: '660', spine: 660, gpi: 6.2, od: 0.22 },
      { size: '730', spine: 730, gpi: 5.7, od: 0.217 },
      { size: '810', spine: 810, gpi: 5.5, od: 0.215 },
      { size: '900', spine: 900, gpi: 5.2, od: 0.211 },
      { size: '1000', spine: 1000, gpi: 4.9, od: 0.209 },
      { size: '1150', spine: 1150, gpi: 4.9, od: 0.208 },
      { size: '1400', spine: 1400, gpi: 4.2, od: 0.205 },
      { size: '1600', spine: 1600, gpi: 3.8, od: 0.202 },
      { size: '1800', spine: 1800, gpi: 3.6, od: 0.2 },
      { size: '2000', spine: 2000, gpi: 3.4, od: 0.198 },
    ],
    frontEnds: [{ label: '4MM glue-in stainless point', grains: 0, extra: 0 }],
    points: 'Stainless 4MM points: 50-70, 70-90, 90-110 or 100-120 gr',
    straightness: '±.0025 in, ±1 gr',
    price: 150,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/avance-avance-sport/',
  },
  {
    id: 'easton-x10',
    brand: 'Easton',
    name: 'X10',
    material: 'Carbon-aluminum',
    use: ['target'],
    bows: ['recurve'],
    form: 'Shafts',
    blurb: 'Carbon bonded to an aluminum core and barreled for less wind drift. The Olympic arrow.',
    sizes: [
      { size: '325', spine: 325, gpi: 9.2, od: 0.221 },
      { size: '350', spine: 350, gpi: 8.8, od: 0.218 },
      { size: '380', spine: 380, gpi: 8.9, od: 0.215 },
      { size: '410', spine: 410, gpi: 8.5, od: 0.212 },
      { size: '450', spine: 450, gpi: 8.1, od: 0.209 },
      { size: '500', spine: 500, gpi: 7.8, od: 0.206 },
      { size: '550', spine: 550, gpi: 7.5, od: 0.203 },
      { size: '600', spine: 600, gpi: 7.0, od: 0.2 },
      { size: '650', spine: 650, gpi: 6.8, od: 0.197 },
      { size: '700', spine: 700, gpi: 6.7, od: 0.194 },
      { size: '750', spine: 750, gpi: 6.4, od: 0.191 },
      { size: '830', spine: 830, gpi: 6.2, od: 0.188 },
      { size: '900', spine: 900, gpi: 5.8, od: 0.185 },
      { size: '1000', spine: 1000, gpi: 5.3, od: 0.182 },
    ],
    frontEnds: [{ label: 'X10 glue-in break-off point', grains: 0, extra: 0 }],
    points: 'Break-off points 80-100 or 100-120 gr',
    straightness: '±.001 in, ±0.5 gr per dozen',
    price: 499,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/x10/',
  },
  {
    id: 'easton-4mm-axis-long-range',
    brand: 'Easton',
    name: '4MM Axis Long Range',
    material: 'Carbon',
    use: ['hunting', 'target'],
    bows: ['compound'],
    form: 'Shafts',
    blurb: 'Skinny, heavy hunting shaft that buries deep and drifts less at long range.',
    sizes: [
      { size: '250', spine: 250, gpi: 9.8, od: 0.244 },
      { size: '300', spine: 300, gpi: 9.3, od: 0.241 },
      { size: '340', spine: 340, gpi: 8.3, od: 0.234 },
      { size: '400', spine: 400, gpi: 7.6, od: 0.229 },
    ],
    frontEnds: [
      { label: 'Aluminum half-out, 50 gr (included)', grains: 50, extra: 0 },
      { label: 'Titanium half-out, 55 gr', grains: 55, extra: 30 },
      { label: 'Steel half-out, 95 gr', grains: 95, extra: 25 },
    ],
    points: '8-32 field points, 5/16 in; Deep Six 100 gr optional',
    straightness: '±.003 in',
    price: 150,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/4mm-axis-long-range/',
  },
  {
    id: 'easton-6-5mm-bowhunter',
    brand: 'Easton',
    name: '6.5mm Bowhunter',
    material: 'Carbon',
    use: ['hunting'],
    bows: ['compound', 'recurve', 'traditional'],
    form: 'Shafts',
    blurb: 'Standard-diameter hunting carbon that works with almost any insert and broadhead.',
    sizes: [
      { size: '250', spine: 250, gpi: 10.0, od: 0.301 },
      { size: '300', spine: 300, gpi: 9.5, od: 0.3 },
      { size: '340', spine: 340, gpi: 9.3, od: 0.298 },
      { size: '400', spine: 400, gpi: 8.4, od: 0.294 },
      { size: '500', spine: 500, gpi: 7.3, od: 0.287 },
    ],
    frontEnds: [
      { label: '6.5MM insert, 23 gr (included)', grains: 23, extra: 0 },
      { label: 'Brass insert, 50 gr', grains: 50, extra: 15 },
    ],
    points: '8-32 field points and broadheads',
    straightness: '±.005 in',
    price: 110,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/6-5mm-acu-carbon-bowhunter/',
  },
  {
    id: 'carbon-express-maxima-red-4mm',
    brand: 'Carbon Express',
    name: 'Maxima Red 4mm',
    material: 'Carbon',
    use: ['hunting'],
    bows: ['compound'],
    form: 'Shafts',
    blurb: 'Small-diameter hunting shaft with an outsert front end for tough penetration.',
    sizes: [
      { size: '300', spine: 300, gpi: 10.7, od: 0.249 },
      { size: '350', spine: 350, gpi: 9.8, od: 0.243 },
      { size: '400', spine: 400, gpi: 8.8, od: 0.237 },
    ],
    frontEnds: [{ label: 'Aluminum outsert, 50 gr (included)', grains: 50, extra: 0 }],
    points: '8-32 field points and broadheads',
    straightness: 'Not listed',
    price: 280,
    unit: 'a dozen',
    source: 'https://lancasterarchery.com/products/carbon-express-maxima-red-4mm-arrow-shafts',
  },
  {
    id: 'carbon-express-adrenaline-fps',
    brand: 'Carbon Express',
    name: 'Adrenaline FPS',
    material: 'Carbon',
    use: ['hunting'],
    bows: ['compound', 'recurve'],
    form: 'Arrows',
    blurb: 'Budget-friendly fletched hunting arrows with 2 in vanes, spine and weight sorted.',
    sizes: [
      { size: '350', spine: 351, gpi: 7.7, od: 0.3 },
      { size: '400', spine: 402, gpi: 7.2, od: 0.295 },
    ],
    frontEnds: [{ label: 'Standard insert (included)', grains: 16, extra: 0 }],
    points: '8-32 field points and broadheads',
    straightness: '±.006 in, weight sorted ±2 gr',
    price: 50,
    unit: '6-pack',
    source: 'https://www.cabelas.ca/product/157289/carbon-express-adrenaline-fps-arrows-6-pack',
  },
  {
    id: 'easton-x23',
    brand: 'Easton',
    name: 'X23',
    material: 'Aluminum',
    use: ['indoor'],
    bows: ['recurve', 'compound'],
    defaultPoint: 200,
    form: 'Shafts',
    blurb: 'The classic fat aluminum indoor shaft. Cuts a big hole to catch the higher scoring line.',
    sizes: [
      { size: '2312', spine: 423, gpi: 9.5, od: 0.363 },
      { size: '2314', spine: 391, gpi: 10.8, od: 0.357 },
      { size: '2315', spine: 342, gpi: 11.8, od: 0.365 },
      { size: '2318', spine: 300, gpi: 13.7, od: 0.365 },
    ],
    frontEnds: [{ label: 'Screw-in target point and insert (sold separately)', grains: 0, extra: 0 }],
    points: 'Heavy screw-in target points, often 150 to 250 gr indoors',
    straightness: '±.001 in, 7178 alloy',
    price: 180,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/legendary-x23/',
  },
  {
    id: 'easton-x27',
    brand: 'Easton',
    name: 'X27',
    material: 'Aluminum',
    use: ['indoor'],
    bows: ['compound'],
    defaultPoint: 250,
    form: 'Shafts',
    blurb: 'The biggest legal indoor diameter. Built for compound archers shooting 18 m spots.',
    sizes: [{ size: '2712', spine: 260, gpi: 11.3, od: 0.42 }],
    frontEnds: [{ label: 'Screw-in target point and insert (sold separately)', grains: 0, extra: 0 }],
    points: 'Heavy screw-in target points, often 200 to 300 gr indoors',
    straightness: '±.001 in, 7178 alloy',
    price: 199,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/x27/',
  },
  {
    id: 'easton-superdrive-19',
    brand: 'Easton',
    name: 'Superdrive 19',
    material: 'Carbon',
    use: ['target', 'indoor'],
    bows: ['compound'],
    defaultPoint: 150,
    form: 'Shafts',
    blurb: 'Mid-size carbon for 3D and indoor. Wide enough to catch lines, light enough for distance.',
    sizes: [
      { size: '330', spine: 330, gpi: 8.3, od: 0.281 },
      { size: '380', spine: 380, gpi: 7.8, od: 0.278 },
      { size: '460', spine: 460, gpi: 6.9, od: 0.273 },
    ],
    frontEnds: [{ label: 'Adjustable stainless point, 90 gr base', grains: 0, extra: 0 }],
    points: 'Adjustable stainless points, 90 gr base up to 200 gr',
    straightness: '±0.5 gr weight sorted',
    price: 160,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/superdrive-19/',
  },
  {
    id: 'easton-superdrive-23',
    brand: 'Easton',
    name: 'Superdrive 23',
    material: 'Carbon',
    use: ['indoor'],
    bows: ['compound', 'recurve'],
    defaultPoint: 200,
    form: 'Shafts',
    blurb: 'Fat, light carbon for indoor spots. Flies flatter than aluminum at the same diameter.',
    sizes: [
      { size: '325', spine: 325, gpi: 7.4, od: 0.361 },
      { size: '375', spine: 375, gpi: 6.9, od: 0.359 },
      { size: '475', spine: 475, gpi: 6.4, od: 0.356 },
    ],
    frontEnds: [{ label: 'Weight-adjustable point (sold separately)', grains: 0, extra: 0 }],
    points: 'Weight-adjustable target points',
    straightness: 'Not listed',
    price: 170,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/target/superdrive-23/',
  },
  {
    id: 'easton-superdrive-27',
    brand: 'Easton',
    name: 'Superdrive 27',
    material: 'Carbon',
    use: ['indoor'],
    bows: ['compound'],
    defaultPoint: 250,
    form: 'Shafts',
    blurb: 'Maximum-diameter carbon for indoor compound. Same size hole as an X27, lighter shaft.',
    sizes: [{ size: '280', spine: 280, gpi: 9.0, od: 0.42 }],
    frontEnds: [{ label: 'Point and bushing (sold separately)', grains: 0, extra: 0 }],
    points: 'Heavy target points, sold separately',
    straightness: '±.001 in, ±1 gr',
    price: 210,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/target/superdrive-27/',
  },
]

export function getArrowModel(id: string | undefined) {
  return arrowModels.find((m) => m.id === id)
}

export function arrowLabel(m: ArrowModel) {
  return `${m.brand} ${m.name}`
}

/** "1716 (spine 882)" for aluminum, "600" for carbon. */
export function sizeLabel(s: ArrowSize) {
  return s.size === String(s.spine) ? s.size : `${s.size} (spine ${s.spine})`
}

export type SizeMatch = { size: ArrowSize; fit: 'fits' | 'close' | 'off' }

/** The model's size closest to the spine the setup needs. Within 10% fits, within 20% is close. */
export function bestSize(m: ArrowModel, spine: number): SizeMatch {
  const gap = (s: ArrowSize) => Math.abs(Math.log(s.spine / spine))
  const size = m.sizes.reduce((best, s) => (gap(s) < gap(best) ? s : best), m.sizes[0])
  const g = gap(size)
  return { size, fit: g <= Math.log(1.1) ? 'fits' : g <= Math.log(1.2) ? 'close' : 'off' }
}

/** Finished arrow weight in grains: shaft, front end, point, nock and fletching. */
export function arrowWeight(size: ArrowSize, length: number, pointGrains: number, frontGrains: number) {
  return Math.round(size.gpi * length + pointGrains + frontGrains + 8 + 18)
}

/** Demo price of one arrow or shaft, to compare dozens with 6-packs. */
export function perArrow(m: ArrowModel) {
  return m.price / (m.unit === '6-pack' ? 6 : 12)
}

export type Setup = {
  bow: BowFit
  drawWeight: number
  arrowLength: number
  pointWeight: number
}

export type Pick = SizeMatch & { model: ArrowModel; spine: number; point: number }

/**
 * Rates one model for a setup. Fat indoor shafts are rated with the heavy points they are shot with,
 * because a heavy point makes the arrow act weaker (Easton: about 3 lb of bow weight per 25 gr).
 */
export function rate(m: ArrowModel, s: Setup, spineFor: (s: Setup) => number, useDefaultPoint = true): Pick {
  const point = useDefaultPoint && m.defaultPoint ? m.defaultPoint : s.pointWeight
  const spine = spineFor({ ...s, pointWeight: point })
  return { model: m, spine, point, ...bestSize(m, spine) }
}

const usesFor = {
  target: ['target', 'indoor'],
  fun: ['target'],
  '3d': ['target', 'hunting'],
  hunting: ['hunting'],
} as const satisfies Record<string, ArrowUse[]>

/**
 * Real models that come in the right spine for this setup and are made for this bow and kind of shooting.
 * Closest spine first, with at most one model per material and shaft style so the picks show real choices.
 */
export function recommendArrows(
  s: Setup,
  discipline: keyof typeof usesFor,
  spineFor: (s: Setup) => number,
  limit = 4,
): Pick[] {
  const uses: readonly ArrowUse[] = usesFor[discipline]
  const ranked = arrowModels
    .filter((m) => m.bows.includes(s.bow) && m.use.some((u) => uses.includes(u)))
    .map((m) => rate(m, s, spineFor))
    .filter((r) => r.fit !== 'off')
    .sort((a, b) => gapOf(a) - gapOf(b) || perArrow(a.model) - perArrow(b.model))
  const picks: Pick[] = []
  const seen = new Set<string>()
  for (const r of ranked) {
    const style = `${r.model.material}-${r.model.use.includes('indoor') && !r.model.use.includes('target') ? 'fat' : 'std'}`
    if (seen.has(style)) continue
    seen.add(style)
    picks.push(r)
  }
  for (const r of ranked) if (!picks.includes(r)) picks.push(r)
  return picks.slice(0, limit)
}

function gapOf(r: Pick) {
  return Math.abs(Math.log(r.size.spine / r.spine))
}
