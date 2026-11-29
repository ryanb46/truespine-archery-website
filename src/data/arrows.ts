// Real arrow models the quiz and Arrow Builder recommend from.
// Specs are copied from the makers' published spec tables (links in `source`). Prices are demo prices only.
// TrueSpine is a class project and is not affiliated with Easton or Carbon Express.

export type ArrowMaterial = 'Aluminum' | 'Carbon' | 'Carbon-aluminum'
export type ArrowUse = 'target' | 'hunting'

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

/** Real models that come in the right spine for this setup, cheapest first. */
export function recommendArrows(spine: number, discipline: 'target' | '3d' | 'hunting' | 'fun', limit = 3) {
  const uses: ArrowUse[] = discipline === 'hunting' ? ['hunting'] : discipline === '3d' ? ['target', 'hunting'] : ['target']
  return arrowModels
    .filter((m) => m.use.some((u) => uses.includes(u)))
    .map((m) => ({ model: m, ...bestSize(m, spine) }))
    .filter((r) => r.fit !== 'off')
    .sort((a, b) => (a.fit === b.fit ? perArrow(a.model) - perArrow(b.model) : a.fit === 'fits' ? -1 : 1))
    .slice(0, limit)
}
