import { arrowLabel, arrowModels, sizeLabel, type ArrowModel } from '@/data/arrows'
import type { PhotoId } from '@/data/photos'

// One list drives every product card and product page on the site.
// To add a product, add an entry here. Real arrow models live in arrows.ts and are added at the end. Prices are demo prices: the shop takes no real orders yet.

export type BowType = 'recurve' | 'compound' | 'traditional' | 'any'

export type Category =
  | 'Custom arrows'
  | 'Beginner bundles'
  | 'Bows'
  | 'Arrows'
  | 'Shafts'
  | 'Inserts'
  | 'Points'
  | 'Nocks'
  | 'Accessories'

/** A choice the shopper makes on the product page, such as draw weight or spine. */
export type ProductOption = {
  name: string
  values: string[]
  /** Short plain-language help shown under the option name. */
  help?: string
}

export type Product = {
  id: string
  name: string
  category: Category
  bowTypes: BowType[]
  summary: string
  /** Demo price in US dollars. */
  price: number
  /** Show the price as "From $X" because options change it. */
  priceFrom?: boolean
  /** What the price covers, for example "a dozen" or "12-pack". */
  unit: string
  highlight?: string
  options?: ProductOption[]
  /** What comes in the box. */
  includes?: string[]
  specs?: { label: string; value: string }[]
  /** A plain-language tip from the shop. */
  fitTip?: string
  /** The maker's page for this exact product. */
  makerUrl?: string
  /** A stock photo from src/data/photos.ts. Without one, an illustration is shown. */
  photo?: PhotoId
}

export const products: Product[] = [
  {
    id: 'custom-carbon-dozen',
    photo: 'carbonArrows',
    name: 'Custom carbon arrows, dozen',
    category: 'Custom arrows',
    bowTypes: ['recurve', 'compound'],
    summary:
      'Spine-matched to your bow, cut to your length and fletched by hand. Built from your Arrow Builder settings.',
    price: 120,
    priceFrom: true,
    unit: 'a dozen',
    highlight: 'Most popular',
    options: [
      { name: 'Spine', values: ['800', '700', '600', '500', '400', '340'], help: 'Not sure? The TrueFit Quiz or Arrow Builder picks it for you.' },
      { name: 'Point weight', values: ['85 gr', '100 gr', '125 gr'] },
      { name: 'Vane color', values: ['Gold and navy', 'Red and white', 'Blue and white', 'All black'] },
    ],
    includes: ['12 carbon arrows cut to your length', 'Inserts and points installed', '3 vanes per arrow, lighted nock optional', 'Rigid shipping tube'],
    specs: [
      { label: 'Shaft', value: 'Carbon, .244 inside diameter' },
      { label: 'Straightness', value: '±.003 in' },
      { label: 'Weight tolerance', value: '±2 grains per dozen' },
    ],
    fitTip: 'For a custom build with every option, use the Arrow Builder. It checks the spine against your bow as you go.',
  },
  {
    id: 'new-archer-recurve-bundle',
    photo: 'recurveParts',
    name: 'New archer recurve bundle',
    category: 'Beginner bundles',
    bowTypes: ['recurve'],
    summary:
      'A Southwest Archery takedown recurve at your draw weight, 6 fitted Easton Vector arrows, an armguard, a finger tab and a quick-start guide.',
    price: 189,
    unit: 'per bundle',
    highlight: 'Great first bow',
    options: [
      { name: 'Draw weight', values: ['20 lb', '25 lb', '30 lb', '35 lb', '40 lb', '45 lb', '50 lb'], help: 'How hard the bow is to pull back. Most new adults start at 25 to 30 lb.' },
      { name: 'Bow length', values: ['62 in', '64 in'], help: 'Taller archers or draws over 28 in: pick 64 in.' },
      { name: 'Hand', values: ['Right hand', 'Left hand'], help: 'Right hand = you hold the bow in your left hand and pull with your right.' },
    ],
    includes: [
      'Southwest Archery takedown recurve, riser and limbs',
      'Bowstring and stringer tool',
      '6 Easton Vector arrows, spined for your draw weight',
      'Armguard and leather finger tab',
      'Quick-start guide and a free video fit check',
    ],
    specs: [
      { label: 'Riser', value: 'Wood, takedown' },
      { label: 'Limb swap', value: 'Buy heavier limbs later as you get stronger' },
    ],
    fitTip: 'A takedown bow lets you keep the riser and only buy new limbs when you move up in draw weight.',
  },
  {
    id: 'hunting-arrow-half-dozen',
    photo: 'bowhunter',
    name: 'Hunting arrows, half dozen',
    category: 'Custom arrows',
    bowTypes: ['compound', 'traditional'],
    summary:
      'Heavier builds with a stiffer spine and weight-matched points, ready for broadheads before the fall season.',
    price: 79,
    unit: 'half dozen',
    options: [
      { name: 'Spine', values: ['400', '340', '300'] },
      { name: 'Point weight', values: ['100 gr', '125 gr'] },
      { name: 'Nocks', values: ['Standard', 'Lighted'] },
    ],
    includes: ['6 carbon hunting arrows cut to your length', 'Brass inserts for a heavier front end', 'Field points matched to your broadhead weight'],
    specs: [
      { label: 'Shaft', value: 'Carbon, .246 inside diameter, heavier wall' },
      { label: 'Straightness', value: '±.003 in' },
    ],
    fitTip: 'Practice with field points that weigh the same as your broadheads, so your sight marks stay the same.',
  },
  {
    id: 'southwest-takedown-recurve',
    photo: 'recurveRack',
    name: 'Southwest Archery takedown recurve',
    category: 'Bows',
    bowTypes: ['recurve'],
    summary: 'A wood takedown recurve that grows with you: swap in heavier limbs as you get stronger.',
    price: 139,
    unit: 'per bow',
    options: [
      { name: 'Draw weight', values: ['20 lb', '25 lb', '30 lb', '35 lb', '40 lb', '45 lb', '50 lb', '55 lb', '60 lb'] },
      { name: 'Bow length', values: ['62 in', '64 in'] },
      { name: 'Hand', values: ['Right hand', 'Left hand'] },
    ],
    includes: ['Riser, limbs and string', 'Stringer tool'],
    fitTip: 'Draw weight is marked at a 28 in draw. If your draw is longer, the bow pulls about 2 lb heavier per inch.',
  },
  {
    id: 'aluminum-inserts',
    photo: 'competitionGroup',
    name: 'Aluminum inserts, 12-pack',
    category: 'Inserts',
    bowTypes: ['any'],
    summary: 'Light glue-in inserts that let you screw points onto carbon shafts.',
    price: 12,
    unit: '12-pack',
    options: [
      { name: 'Fits shaft', values: ['.244 ID', '.246 ID', '.204 ID'] },
      { name: 'Weight', values: ['16 gr', '20 gr'] },
    ],
  },
  {
    id: 'brass-inserts',
    photo: 'competitionGroup',
    name: 'Brass weight-forward inserts, 12-pack',
    category: 'Inserts',
    bowTypes: ['compound', 'traditional'],
    summary: 'Heavier inserts that move weight to the front of the arrow for steadier flight.',
    price: 24,
    unit: '12-pack',
    options: [
      { name: 'Fits shaft', values: ['.244 ID', '.246 ID', '.204 ID'] },
      { name: 'Weight', values: ['50 gr', '75 gr', '100 gr'] },
    ],
    fitTip: 'Extra front weight makes the arrow act weaker. Add 50 gr or more and you may need a stiffer spine.',
  },
  {
    id: 'field-points',
    photo: 'bullseye',
    name: 'Screw-in field points, 12-pack',
    category: 'Points',
    bowTypes: ['any'],
    summary: 'Steel practice points for targets, foam and 3D.',
    price: 10,
    unit: '12-pack',
    options: [
      { name: 'Fits shaft', values: ['.244 / .246', '.204'] },
      { name: 'Weight', values: ['85 gr', '100 gr', '125 gr'] },
    ],
  },
  {
    id: 'target-points',
    photo: 'bullseye',
    name: 'Glue-in target points, 12-pack',
    category: 'Points',
    bowTypes: ['recurve'],
    summary: 'One-piece glue-in points for Olympic-style and indoor target arrows.',
    price: 14,
    unit: '12-pack',
    options: [{ name: 'Weight', values: ['80 gr', '100 gr', '120 gr'] }],
  },
  {
    id: 'fixed-broadheads',
    photo: 'bowhunter',
    name: 'Fixed-blade broadheads, 3-pack',
    category: 'Points',
    bowTypes: ['compound', 'traditional'],
    summary: 'Three-blade hunting heads that fly like field points of the same weight.',
    price: 39,
    unit: '3-pack',
    options: [{ name: 'Weight', values: ['100 gr', '125 gr'] }],
    fitTip: 'Always check your local hunting rules for the minimum broadhead width and draw weight.',
  },
  {
    id: 'press-fit-nocks',
    photo: 'nocks',
    name: 'Press-fit nocks, 12-pack',
    category: 'Nocks',
    bowTypes: ['any'],
    summary: 'Replacement nocks that press into the back of the shaft and snap onto your string.',
    price: 6,
    unit: '12-pack',
    options: [
      { name: 'Fits shaft', values: ['.244 / .246', '.204'] },
      { name: 'Color', values: ['Gold', 'Red', 'Blue', 'White', 'Black'] },
    ],
  },
  {
    id: 'lighted-nocks',
    photo: 'nocks',
    name: 'Lighted nocks, 3-pack',
    category: 'Nocks',
    bowTypes: ['compound', 'traditional'],
    summary: 'Nocks that light up on the shot, so you can follow the arrow and find it later.',
    price: 25,
    unit: '3-pack',
    options: [{ name: 'Color', values: ['Red', 'Green', 'Blue'] }],
  },
  {
    id: 'fit-check-accessories',
    photo: 'recurveFlatLay',
    name: 'Fit-check accessory kit',
    category: 'Accessories',
    bowTypes: ['any'],
    summary: 'Nocks, spare fletching, a string wax and an arrow puller, sized to the arrows you already shoot.',
    price: 29,
    unit: 'per kit',
    includes: ['6 nocks', '12 spare vanes', 'String wax', 'Rubber arrow puller'],
  },
]

/** Which stock photo stands in for a real arrow model. They show similar arrows, not the exact model. */
export function arrowPhoto(m: ArrowModel): PhotoId {
  if (m.fat) return 'indoorArrows'
  if (m.use.includes('hunting')) return m.brand === 'Easton' ? 'bowhunter' : 'compoundRelease'
  if (m.use[0] === '3d') return 'arrowsInBoard'
  if (m.id.startsWith('easton-x10')) return 'competitionGroup'
  if (m.material === 'Aluminum') return 'aluminumArrows'
  return 'carbonArrows'
}

/** Turns a real arrow model into a shop product. */
function arrowProduct(m: ArrowModel): Product {
  const spines = m.sizes.map((x) => x.spine)
  return {
    id: m.id,
    name: `${arrowLabel(m)} ${m.form === 'Arrows' ? 'arrows' : 'shafts'}`,
    category: m.form,
    bowTypes: m.use.includes('hunting') ? ['compound', 'traditional'] : ['recurve', 'compound'],
    summary: m.blurb,
    price: m.price,
    unit: m.unit,
    photo: arrowPhoto(m),
    makerUrl: m.source,
    highlight: m.fat ? 'Indoor fat shaft' : m.material === 'Carbon' ? undefined : m.material,
    options: [
      {
        name: m.material === 'Aluminum' ? 'Size' : 'Spine',
        values: m.sizes.map(sizeLabel),
        help: 'Lower spine numbers are stiffer. The TrueFit Quiz or Arrow Builder picks the right one for you.',
      },
      ...(m.frontEnds.length > 1 ? [{ name: 'Insert', values: m.frontEnds.map((f) => f.label) }] : []),
    ],
    includes:
      m.form === 'Arrows'
        ? [`${m.unit === '6-pack' ? 6 : 12} fletched ${arrowLabel(m)} arrows`, m.frontEnds[0].label]
        : [`${m.unit === '6-pack' ? 6 : 12} uncut ${arrowLabel(m)} shafts`, m.frontEnds[0].label],
    specs: [
      { label: 'Maker', value: m.brand },
      { label: 'Material', value: m.material },
      { label: 'Spines', value: `${Math.max(...spines)} to ${Math.min(...spines)}` },
      {
        label: 'Weight',
        value: `${Math.min(...m.sizes.map((x) => x.gpi))} to ${Math.max(...m.sizes.map((x) => x.gpi))} grains per inch`,
      },
      { label: 'Points', value: m.points },
      { label: 'Straightness', value: m.straightness },
    ],
    fitTip: `Specs from ${m.brand}'s published spec table. Price is a demo price; TrueSpine is not affiliated with ${m.brand}.`,
  }
}

products.push(...arrowModels.map(arrowProduct))

/** The order categories appear in the shop's filter. */
export const shopSections: { label: string; categories: Category[] }[] = [
  { label: 'Bows and bundles', categories: ['Beginner bundles', 'Bows'] },
  { label: 'Arrows', categories: ['Custom arrows', 'Arrows'] },
  { label: 'Raw shafts', categories: ['Shafts'] },
  { label: 'Inserts', categories: ['Inserts'] },
  { label: 'Points', categories: ['Points'] },
  { label: 'Nocks', categories: ['Nocks'] },
  { label: 'Accessories', categories: ['Accessories'] },
]

export function getProduct(id: string | undefined) {
  return products.find((p) => p.id === id)
}

export function formatPrice(product: Product) {
  return `${product.priceFrom ? 'From ' : ''}$${product.price}`
}
