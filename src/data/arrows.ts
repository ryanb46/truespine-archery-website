// Real arrow models the quiz and Arrow Builder recommend from.
// Specs are copied from the makers' published spec tables (links in `source`). Prices are demo prices only.
// TrueSpine is a class project and is not affiliated with Easton or Carbon Express.

export type ArrowMaterial = 'Aluminum' | 'Carbon' | 'Carbon-aluminum'
/** Outdoor target (field, 50-70 m), indoor target (18 m spots), 3D courses, or hunting. */
export type ArrowUse = 'outdoor' | 'indoor' | '3d' | 'hunting'
export type BowFit = 'recurve' | 'compound' | 'traditional'
export type Level = 'beginner' | 'intermediate' | 'advanced'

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
  /** Who it suits. A very experienced target archer is not sent beginner shafts, and the reverse. */
  levels: Level[]
  /** Fat indoor shafts (23/64 in and up) that cut a big hole to catch the line. */
  fat?: boolean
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

const sz = (size: string, spine: number, gpi: number, od: number): ArrowSize => ({ size, spine, gpi, od })
/** Carbon sizes, where the size is the spine. */
const carbon = (rows: [number, number, number][]) => rows.map(([s, gpi, od]) => sz(String(s), s, gpi, od))

const ALL: Level[] = ['beginner', 'intermediate', 'advanced']
const KEEN: Level[] = ['intermediate', 'advanced']

export const arrowModels: ArrowModel[] = [
  // ---------- Beginner and all-round target ----------
  {
    id: 'easton-xx75-jazz',
    brand: 'Easton',
    name: 'XX75 Jazz',
    material: 'Aluminum',
    use: ['outdoor', 'indoor'],
    bows: ['recurve', 'traditional'],
    levels: ['beginner'],
    form: 'Shafts',
    blurb: 'Tough, low-cost aluminum. The classic first arrow for youth, camps and new recurve archers.',
    sizes: [
      sz('1214', 2501, 5.9, 0.197),
      sz('1416', 1685, 7.2, 0.219),
      sz('1516', 1405, 7.3, 0.234),
      sz('1616', 1082, 8.4, 0.25),
      sz('1716', 882, 9.0, 0.266),
      sz('1816', 759, 9.3, 0.281),
      sz('1916', 627, 10.0, 0.297),
      sz('2016', 567, 10.6, 0.312),
    ],
    frontEnds: [{ label: 'Bullet point on the bushing', grains: 0, extra: 0 }],
    points: 'Bullet points 45 to 90 gr, by size',
    straightness: '±.005 in, 7075 alloy',
    price: 75,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/xx75-jazz/',
  },
  {
    id: 'easton-inspire',
    brand: 'Easton',
    name: 'Inspire',
    material: 'Carbon',
    use: ['outdoor', 'indoor'],
    bows: ['recurve', 'traditional'],
    levels: ['beginner'],
    form: 'Shafts',
    blurb: 'Easton’s carbon shaft for beginning archers of any age, down to very light bows.',
    sizes: carbon([
      [2000, 3.4, 0.198],
      [1800, 3.6, 0.2],
      [1600, 3.8, 0.202],
      [1400, 4.2, 0.205],
      [1200, 7.2, 0.22],
      [1000, 7.2, 0.22],
      [900, 7.7, 0.223],
      [750, 8.1, 0.227],
      [630, 7.9, 0.254],
      [570, 8.2, 0.256],
    ]),
    frontEnds: [{ label: 'Zinc point, glue-in', grains: 0, extra: 0 }],
    points: 'Zinc points, 4MM or 5MM by size',
    straightness: 'Not listed',
    price: 60,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/inspire/',
  },
  {
    id: 'easton-vector',
    brand: 'Easton',
    name: 'Vector',
    material: 'Carbon',
    use: ['outdoor', 'indoor'],
    bows: ['recurve', 'traditional'],
    levels: ['beginner'],
    form: 'Shafts',
    blurb: 'All-carbon 4MM shaft built for light recurves. The step up from aluminum.',
    sizes: carbon([
      [600, 7.6, 0.228],
      [800, 6.2, 0.219],
      [1000, 5.4, 0.214],
      [1200, 5.1, 0.211],
      [1400, 4.2, 0.206],
      [1600, 3.8, 0.202],
      [1800, 3.6, 0.2],
      [2000, 3.4, 0.198],
    ]),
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
    use: ['outdoor', 'indoor'],
    bows: ['recurve', 'traditional'],
    levels: ['beginner'],
    form: 'Arrows',
    blurb: 'Vector arrows cut to length with nocks, 70 gr points and feathers or vanes installed.',
    sizes: carbon([
      [600, 7.6, 0.228],
      [800, 6.2, 0.219],
      [1000, 5.4, 0.214],
      [1200, 5.1, 0.211],
      [1400, 4.2, 0.206],
    ]),
    frontEnds: [{ label: '70 gr point installed', grains: 0, extra: 0 }],
    points: '70 gr, installed',
    straightness: 'Not listed',
    price: 45,
    unit: '6-pack',
    source: 'https://eastonarchery.com/arrows_/vector-ready-to-shoot/',
  },
  {
    id: 'easton-xx75-platinum-plus',
    brand: 'Easton',
    name: 'XX75 Platinum Plus',
    material: 'Aluminum',
    use: ['outdoor', 'indoor'],
    bows: ['recurve', 'compound', 'traditional'],
    levels: ['beginner', 'intermediate'],
    form: 'Shafts',
    blurb: 'A step up from Jazz in 7075 alloy. Good for clubs, league nights and traditional bows.',
    sizes: [
      sz('1416', 1685, 7.2, 0.219),
      sz('1516', 1405, 7.3, 0.234),
      sz('1616', 1082, 8.4, 0.25),
      sz('1716', 882, 9.0, 0.266),
      sz('1816', 759, 9.3, 0.281),
      sz('1913', 738, 8.3, 0.298),
      sz('1916', 627, 10.0, 0.297),
      sz('2013', 616, 9.0, 0.313),
      sz('2016', 537, 10.6, 0.312),
      sz('2114', 513, 9.9, 0.328),
      sz('2213', 464, 9.8, 0.344),
    ],
    frontEnds: [{ label: 'Bullet point on the bushing', grains: 0, extra: 0 }],
    points: 'Bullet points 50 to 90 gr, or screw-in points with inserts',
    straightness: '7075-T9 alloy',
    price: 95,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/xx75-platinum-plus/',
  },
  {
    id: 'easton-avance',
    brand: 'Easton',
    name: 'Avance',
    material: 'Carbon',
    use: ['outdoor', 'indoor'],
    bows: ['recurve', 'compound'],
    levels: ['beginner', 'intermediate'],
    form: 'Shafts',
    blurb: 'Tough 4MM carbon in 16 sizes. Most at home outdoors, and a solid first competition arrow.',
    sizes: carbon([
      [340, 8.8, 0.24],
      [400, 7.9, 0.234],
      [450, 7.4, 0.23],
      [500, 6.9, 0.227],
      [550, 6.5, 0.224],
      [600, 6.5, 0.224],
      [660, 6.2, 0.22],
      [730, 5.7, 0.217],
      [810, 5.5, 0.215],
      [900, 5.2, 0.211],
      [1000, 4.9, 0.209],
      [1150, 4.9, 0.208],
      [1400, 4.2, 0.205],
      [1600, 3.8, 0.202],
      [1800, 3.6, 0.2],
      [2000, 3.4, 0.198],
    ]),
    frontEnds: [{ label: '4MM glue-in stainless point', grains: 0, extra: 0 }],
    points: 'Glue-in stainless 4MM points: 50-70, 70-90, 90-110 or 100-120 gr',
    straightness: '±.0025 in, ±1 gr',
    price: 150,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/avance-avance-sport/',
  },

  // ---------- Competition outdoor target ----------
  {
    id: 'easton-x10',
    brand: 'Easton',
    name: 'X10',
    material: 'Carbon-aluminum',
    use: ['outdoor', 'indoor'],
    bows: ['recurve'],
    levels: ['advanced'],
    form: 'Shafts',
    blurb: 'Carbon bonded to an aluminum core and barreled for less wind drift. The Olympic recurve arrow.',
    sizes: carbon([
      [325, 9.2, 0.221],
      [350, 8.8, 0.218],
      [380, 8.9, 0.215],
      [410, 8.5, 0.212],
      [450, 8.1, 0.209],
      [500, 7.8, 0.206],
      [550, 7.5, 0.203],
      [600, 7.0, 0.2],
      [650, 6.8, 0.197],
      [700, 6.7, 0.194],
      [750, 6.4, 0.191],
      [830, 6.2, 0.188],
      [900, 5.8, 0.185],
      [1000, 5.3, 0.182],
    ]),
    frontEnds: [{ label: 'X10 glue-in break-off point', grains: 0, extra: 0 }],
    points: 'Glue-in break-off points 80-100 or 100-120 gr',
    straightness: '±.001 in, ±0.5 gr per dozen',
    price: 499,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/x10/',
  },
  {
    id: 'easton-x10-protour',
    brand: 'Easton',
    name: 'X10 ProTour',
    material: 'Carbon-aluminum',
    use: ['outdoor', 'indoor'],
    bows: ['compound'],
    levels: ['advanced'],
    form: 'Shafts',
    blurb: 'The X10 built for compound: carbon over an aluminum core, made for long outdoor distances.',
    sizes: carbon([
      [340, 8.8, 0.213],
      [380, 8.4, 0.207],
      [420, 8.0, 0.202],
      [470, 7.6, 0.198],
      [520, 7.3, 0.194],
      [570, 6.9, 0.191],
      [620, 6.7, 0.188],
      [670, 6.5, 0.186],
      [720, 6.2, 0.183],
      [770, 6.0, 0.181],
    ]),
    frontEnds: [{ label: 'X10 glue-in break-off point', grains: 0, extra: 0 }],
    points: 'X10 glue-in points, all weights fit',
    straightness: 'Not listed',
    price: 520,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/x10-protour/',
  },
  {
    id: 'easton-x10-parallel-pro',
    brand: 'Easton',
    name: '4MM X10 Parallel Pro',
    material: 'Carbon-aluminum',
    use: ['outdoor', 'indoor', '3d'],
    bows: ['recurve', 'compound'],
    levels: KEEN,
    form: 'Shafts',
    blurb: 'Parallel 4MM carbon over an aluminum core for recurve, compound, field and barebow.',
    sizes: carbon([
      [250, 10.8, 0.245],
      [300, 9.5, 0.236],
      [340, 8.9, 0.231],
      [380, 8.3, 0.227],
      [420, 7.8, 0.224],
      [470, 7.3, 0.22],
      [520, 7.0, 0.217],
      [570, 6.6, 0.215],
      [610, 7.3, 0.218],
      [660, 6.9, 0.215],
      [710, 6.5, 0.213],
      [810, 6.1, 0.209],
      [880, 5.9, 0.207],
      [1000, 5.5, 0.204],
      [1150, 5.5, 0.208],
    ]),
    frontEnds: [{ label: '4MM HL glue-in point', grains: 0, extra: 0 }],
    points: '4MM HL glue-in points, or half-outs on stiff sizes',
    straightness: 'Not listed',
    price: 330,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/x10-parallel-pro/',
  },

  // ---------- Indoor (fat shafts) ----------
  {
    id: 'easton-x7-eclipse',
    brand: 'Easton',
    name: 'X7 Eclipse',
    material: 'Aluminum',
    use: ['indoor', 'outdoor'],
    bows: ['recurve', 'compound'],
    levels: KEEN,
    form: 'Shafts',
    blurb: '7178 alloy, black anodized. A wide size range for indoor spots and outdoor aluminum fans.',
    sizes: [
      sz('1514', 1384, 6.8, 0.244),
      sz('1614', 1157, 7.7, 0.251),
      sz('1714', 967, 8.1, 0.268),
      sz('1814', 804, 8.6, 0.284),
      sz('1914', 663, 9.3, 0.3),
      sz('2014', 584, 9.6, 0.314),
      sz('2114', 511, 9.9, 0.328),
      sz('2213', 464, 9.9, 0.344),
      sz('2214', 431, 10.4, 0.348),
      sz('2413', 372, 10.5, 0.372),
      sz('2512', 329, 10.3, 0.398),
      sz('2613', 272, 11.5, 0.414),
    ],
    frontEnds: [{ label: 'Screw-in target point and insert', grains: 0, extra: 0 }],
    points: 'Bullet or screw-in points, 50 to 150 gr by size',
    straightness: '7178-T9 alloy',
    price: 150,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/x7-eclipse/',
  },
  {
    id: 'easton-x23',
    brand: 'Easton',
    name: 'X23',
    material: 'Aluminum',
    use: ['indoor'],
    bows: ['recurve', 'compound'],
    levels: KEEN,
    fat: true,
    defaultPoint: 200,
    form: 'Shafts',
    blurb: 'The classic fat aluminum indoor shaft. Cuts a big hole to catch the higher scoring line.',
    sizes: [sz('2312', 423, 9.5, 0.363), sz('2314', 391, 10.8, 0.357), sz('2315', 342, 11.8, 0.365), sz('2318', 300, 13.7, 0.365)],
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
    levels: KEEN,
    fat: true,
    defaultPoint: 250,
    form: 'Shafts',
    blurb: 'The biggest legal indoor diameter. Built for compound archers shooting 18 m spots.',
    sizes: [sz('2712', 260, 11.3, 0.42)],
    frontEnds: [{ label: 'Screw-in target point and insert (sold separately)', grains: 0, extra: 0 }],
    points: 'Heavy screw-in target points, often 200 to 300 gr indoors',
    straightness: '±.001 in, 7178 alloy',
    price: 199,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/x27/',
  },
  {
    id: 'easton-superdrive-23',
    brand: 'Easton',
    name: 'Superdrive 23',
    material: 'Carbon',
    use: ['indoor'],
    bows: ['compound', 'recurve'],
    levels: KEEN,
    fat: true,
    defaultPoint: 200,
    form: 'Shafts',
    blurb: 'Fat, light carbon for indoor spots. Flies flatter than aluminum at the same diameter.',
    sizes: carbon([
      [325, 7.4, 0.361],
      [375, 6.9, 0.359],
      [475, 6.4, 0.356],
    ]),
    frontEnds: [{ label: 'Weight-adjustable point (sold separately)', grains: 0, extra: 0 }],
    points: 'Weight-adjustable target points',
    straightness: 'Not listed',
    price: 170,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/target/superdrive-23/',
  },
  {
    id: 'easton-superdrive-25',
    brand: 'Easton',
    name: 'Superdrive 25',
    material: 'Carbon',
    use: ['indoor', '3d'],
    bows: ['compound'],
    levels: KEEN,
    fat: true,
    defaultPoint: 225,
    form: 'Shafts',
    blurb: 'Engineered for indoor and 3D: a 25/64 in carbon shaft that still flies well at distance.',
    sizes: carbon([[290, 7.8, 0.396]]),
    frontEnds: [{ label: 'Point, insert and bushing (sold separately)', grains: 0, extra: 0 }],
    points: 'Heavy target points, sold separately',
    straightness: 'Not listed',
    price: 190,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/superdrive-25/',
  },
  {
    id: 'easton-superdrive-27',
    brand: 'Easton',
    name: 'Superdrive 27',
    material: 'Carbon',
    use: ['indoor'],
    bows: ['compound'],
    levels: KEEN,
    fat: true,
    defaultPoint: 250,
    form: 'Shafts',
    blurb: 'Maximum-diameter carbon for indoor compound. Same size hole as an X27, lighter shaft.',
    sizes: carbon([[280, 9.0, 0.42]]),
    frontEnds: [{ label: 'Point and bushing (sold separately)', grains: 0, extra: 0 }],
    points: 'Heavy target points, sold separately',
    straightness: '±.001 in, ±1 gr',
    price: 210,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/target/superdrive-27/',
  },

  // ---------- 3D ----------
  {
    id: 'easton-superdrive-19',
    brand: 'Easton',
    name: 'Superdrive 19',
    material: 'Carbon',
    use: ['3d', 'indoor'],
    bows: ['compound'],
    levels: ALL,
    defaultPoint: 150,
    form: 'Shafts',
    blurb: 'Mid-size carbon for 3D and indoor. Wide enough to catch lines, light enough for distance.',
    sizes: carbon([
      [330, 8.3, 0.281],
      [380, 7.8, 0.278],
      [460, 6.9, 0.273],
    ]),
    frontEnds: [{ label: 'Adjustable stainless point, 90 gr base', grains: 0, extra: 0 }],
    points: 'Adjustable stainless points, 90 gr base up to 200 gr',
    straightness: '±0.5 gr weight sorted',
    price: 160,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/superdrive-19/',
  },

  // ---------- Hunting ----------
  {
    id: 'easton-5-0',
    brand: 'Easton',
    name: '5.0',
    material: 'Carbon',
    use: ['hunting', '3d'],
    bows: ['compound'],
    levels: ALL,
    form: 'Shafts',
    blurb: 'Lightweight 5MM hunting carbon with HIT inserts or steel half-outs. A versatile all-rounder.',
    sizes: carbon([
      [200, 10.6, 0.273],
      [250, 9.5, 0.27],
      [300, 8.4, 0.264],
      [340, 7.5, 0.258],
      [400, 6.8, 0.253],
      [500, 6.2, 0.249],
    ]),
    frontEnds: [
      { label: 'HIT insert (included)', grains: 16, extra: 0 },
      { label: 'Steel one-piece half-out, 50 gr', grains: 50, extra: 25 },
    ],
    points: '8-32 field points and broadheads',
    straightness: '±.003 in',
    price: 120,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/easton-5-0/',
  },
  {
    id: 'easton-5mm-axis',
    brand: 'Easton',
    name: '5mm Axis',
    material: 'Carbon',
    use: ['hunting', '3d'],
    bows: ['compound', 'recurve'],
    levels: ALL,
    form: 'Shafts',
    blurb: 'Small-diameter, heavier hunting carbon for deep penetration.',
    sizes: carbon([
      [600, 7.2, 0.253],
      [500, 8.1, 0.258],
      [400, 9.0, 0.264],
      [340, 9.5, 0.267],
      [300, 10.7, 0.275],
      [260, 11.5, 0.28],
      [200, 12, 0.286],
    ]),
    frontEnds: [
      { label: '5mm HIT insert, 16 gr', grains: 16, extra: 0 },
      { label: 'Brass HIT break-off insert, 50 gr', grains: 50, extra: 15 },
      { label: 'Steel half-out, 75 gr', grains: 75, extra: 25 },
    ],
    points: '8-32 field points and broadheads',
    straightness: '±.003 in',
    price: 140,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/5mm-axis/',
  },
  {
    id: 'easton-5mm-fmj',
    brand: 'Easton',
    name: '5mm FMJ',
    material: 'Carbon-aluminum',
    use: ['hunting'],
    bows: ['compound'],
    levels: KEEN,
    form: 'Shafts',
    blurb: 'Carbon core in an aluminum jacket. Heavy, tough and built for maximum penetration.',
    sizes: carbon([
      [400, 10.2, 0.263],
      [340, 11.3, 0.269],
      [300, 12.0, 0.273],
      [250, 11.5, 0.273],
    ]),
    frontEnds: [
      { label: '5mm HIT insert, 16 gr (included)', grains: 16, extra: 0 },
      { label: 'Steel half-out, 75 gr', grains: 75, extra: 25 },
    ],
    points: '8-32 field points and broadheads',
    straightness: '±.002 in',
    price: 190,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/5mm-fmj/',
  },
  {
    id: 'easton-4mm-fmj',
    brand: 'Easton',
    name: '4MM FMJ',
    material: 'Carbon-aluminum',
    use: ['hunting'],
    bows: ['compound'],
    levels: KEEN,
    form: 'Shafts',
    blurb: 'The skinniest FMJ: an aluminum-jacketed 4MM carbon core for hard-hitting, heavy setups.',
    sizes: carbon([
      [400, 9.8, 0.234],
      [340, 11.0, 0.24],
      [300, 11.7, 0.244],
      [250, 12.3, 0.247],
    ]),
    frontEnds: [
      { label: 'Aluminum half-out, 50 gr (included)', grains: 50, extra: 0 },
      { label: 'Steel half-out, 95 gr', grains: 95, extra: 25 },
    ],
    points: '8-32 field points; Deep Six 100 gr optional',
    straightness: '±.002 in',
    price: 210,
    unit: 'a dozen',
    source: 'https://eastonarchery.com/arrows_/4mm-fmj/',
  },
  {
    id: 'easton-4mm-axis-long-range',
    brand: 'Easton',
    name: '4MM Axis Long Range',
    material: 'Carbon',
    use: ['hunting', '3d', 'outdoor'],
    bows: ['compound'],
    levels: ALL,
    form: 'Shafts',
    blurb: 'Skinny, heavy carbon that buries deep and drifts less at long range.',
    sizes: carbon([
      [250, 9.8, 0.244],
      [300, 9.3, 0.241],
      [340, 8.3, 0.234],
      [400, 7.6, 0.229],
    ]),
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
    id: 'easton-sonic-6-0',
    brand: 'Easton',
    name: 'Sonic 6.0',
    material: 'Carbon',
    use: ['hunting', '3d'],
    bows: ['compound', 'recurve'],
    levels: ALL,
    form: 'Arrows',
    blurb: 'Light, fast 6MM carbon, factory fletched. An all-purpose hunting and 3D arrow.',
    sizes: carbon([
      [250, 9.5, 0.291],
      [300, 8.8, 0.286],
      [340, 7.8, 0.279],
      [400, 7.2, 0.275],
      [500, 6.7, 0.273],
      [600, 5.8, 0.268],
    ]),
    frontEnds: [
      { label: '6MM HP insert, 23 gr (included)', grains: 23, extra: 0 },
      { label: 'Brass break-off insert, 50 gr', grains: 50, extra: 15 },
    ],
    points: '8-32 field points and broadheads',
    straightness: '±.001 in (Match Grade)',
    price: 70,
    unit: '6-pack',
    source: 'https://eastonarchery.com/arrows_/sonic-6-0/',
  },
  {
    id: 'easton-6-5mm-bowhunter',
    brand: 'Easton',
    name: '6.5mm Bowhunter',
    material: 'Carbon',
    use: ['hunting'],
    bows: ['compound', 'recurve', 'traditional'],
    levels: ALL,
    form: 'Shafts',
    blurb: 'Standard-diameter hunting carbon that works with almost any insert and broadhead.',
    sizes: carbon([
      [250, 10.0, 0.301],
      [300, 9.5, 0.3],
      [340, 9.3, 0.298],
      [400, 8.4, 0.294],
      [500, 7.3, 0.287],
    ]),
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
    levels: KEEN,
    form: 'Shafts',
    blurb: 'Small-diameter hunting shaft with an outsert front end for tough penetration.',
    sizes: carbon([
      [300, 10.7, 0.249],
      [350, 9.8, 0.243],
      [400, 8.8, 0.237],
    ]),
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
    levels: ['beginner', 'intermediate'],
    form: 'Arrows',
    blurb: 'Budget-friendly fletched hunting arrows with 2 in vanes, spine and weight sorted.',
    sizes: [sz('350', 351, 7.7, 0.3), sz('400', 402, 7.2, 0.295)],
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
  // Recurves don't carry compound-heavy points, so fat shafts get 50 gr less on a recurve.
  const heavy = m.defaultPoint && s.bow !== 'compound' ? m.defaultPoint - 50 : m.defaultPoint
  const point = useDefaultPoint && heavy ? heavy : s.pointWeight
  const spine = spineFor({ ...s, pointWeight: point })
  return { model: m, spine, point, ...bestSize(m, spine) }
}

export type Shooting = {
  uses: ArrowUse[]
  level?: Level
  /** The archer picked their point weight, so rate every shaft with it instead of the shaft's usual point. */
  fixedPoint?: boolean
}

/**
 * Real models that come in the right spine and are made for this bow, this kind of shooting and this archer.
 * Indoor picks put fat shafts first. Closest spine first otherwise, with variety across materials.
 */
export function recommendArrows(s: Setup, shooting: Shooting, spineFor: (s: Setup) => number, limit = 6): Pick[] {
  const indoorOnly = shooting.uses.length === 1 && shooting.uses[0] === 'indoor'
  const ranked = arrowModels
    .filter(
      (m) =>
        m.bows.includes(s.bow) &&
        m.use.some((u) => shooting.uses.includes(u)) &&
        (!shooting.level || m.levels.includes(shooting.level)),
    )
    .map((m) => rate(m, s, spineFor, !shooting.fixedPoint))
    .filter((r) => r.fit !== 'off')
    .sort(
      (a, b) =>
        (indoorOnly ? Number(Boolean(b.model.fat)) - Number(Boolean(a.model.fat)) : 0) ||
        Number(b.fit === 'fits') - Number(a.fit === 'fits') ||
        gapOf(a) - gapOf(b) ||
        perArrow(a.model) - perArrow(b.model),
    )
  // Experienced indoor archers shoot fat shafts, so they only see those when one fits.
  if (indoorOnly && shooting.level === 'advanced' && ranked.some((r) => r.model.fat)) {
    return ranked.filter((r) => r.model.fat).slice(0, limit)
  }
  // At most two of the same material and shaft style in the first picks, so the list shows real choices.
  const picks: Pick[] = []
  const count: Record<string, number> = {}
  for (const r of ranked) {
    const k = `${r.model.material}-${r.model.fat ? 'fat' : 'std'}`
    if ((count[k] ?? 0) >= 2) continue
    count[k] = (count[k] ?? 0) + 1
    picks.push(r)
  }
  for (const r of ranked) if (!picks.includes(r)) picks.push(r)
  return picks.slice(0, limit)
}

function gapOf(r: Pick) {
  return Math.abs(Math.log(r.size.spine / r.spine))
}
