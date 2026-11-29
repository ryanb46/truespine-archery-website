// One list drives every product card and product page on the site.
// To add a product, add an entry here. Prices are demo prices: the shop takes no real orders yet.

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
  /** Optional photo in public/, for example 'products/carbon-dozen.jpg'. Without one, an illustration is shown. */
  image?: string
}

export const products: Product[] = [
  {
    id: 'custom-carbon-dozen',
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
    name: 'New archer recurve bundle',
    category: 'Beginner bundles',
    bowTypes: ['recurve'],
    summary:
      'A Southwest Archery takedown recurve at your draw weight, 6 fitted Vector carbon arrows, an armguard, a finger tab and a quick-start guide.',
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
      '6 Vector carbon arrows, spined for your draw weight',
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
    id: 'vector-carbon-arrows',
    name: 'Vector carbon arrows, 6-pack',
    category: 'Arrows',
    bowTypes: ['recurve', 'compound'],
    summary: 'Ready-to-shoot carbon arrows for practice and beginners, cut to your length before they ship.',
    price: 39,
    unit: '6-pack',
    options: [
      { name: 'Spine', values: ['900', '800', '700', '600', '500'], help: 'Lighter bows need a higher number (a weaker spine).' },
      { name: 'Vane color', values: ['Gold and navy', 'Red and white', 'Blue and white'] },
    ],
    includes: ['6 carbon arrows with vanes, nocks and 100 gr field points'],
  },
  {
    id: 'carbon-target-shafts',
    name: 'Carbon target shafts, dozen',
    category: 'Shafts',
    bowTypes: ['recurve', 'compound'],
    summary: 'Raw carbon shafts for building your own target arrows. Uncut, no vanes or points.',
    price: 89,
    unit: 'a dozen',
    options: [{ name: 'Spine', values: ['800', '700', '600', '500', '400'] }],
    specs: [
      { label: 'Inside diameter', value: '.244 in' },
      { label: 'Length', value: '32 in, uncut' },
      { label: 'Weight', value: 'About 8.5 grains per inch (600 spine)' },
    ],
    fitTip: 'Raw shafts are for archers who fletch their own. Want them built? Use the Arrow Builder instead.',
  },
  {
    id: 'carbon-hunting-shafts',
    name: 'Carbon hunting shafts, dozen',
    category: 'Shafts',
    bowTypes: ['compound', 'traditional'],
    summary: 'Thicker-walled raw shafts that hold up to hunting and hit harder.',
    price: 119,
    unit: 'a dozen',
    options: [{ name: 'Spine', values: ['400', '340', '300'] }],
    specs: [
      { label: 'Inside diameter', value: '.246 in' },
      { label: 'Length', value: '32 in, uncut' },
      { label: 'Weight', value: 'About 9.5 grains per inch (340 spine)' },
    ],
  },
  {
    id: 'small-diameter-shafts',
    name: 'Small-diameter carbon shafts, dozen',
    category: 'Shafts',
    bowTypes: ['compound'],
    summary: 'Skinny shafts that drift less in the wind and push deeper. For experienced archers.',
    price: 149,
    unit: 'a dozen',
    options: [{ name: 'Spine', values: ['400', '350', '300', '250'] }],
    specs: [
      { label: 'Inside diameter', value: '.204 in' },
      { label: 'Length', value: '32 in, uncut' },
    ],
    fitTip: 'Small-diameter shafts need matching .204 inserts and points.',
  },
  {
    id: 'aluminum-youth-shafts',
    name: 'Aluminum youth shafts, dozen',
    category: 'Shafts',
    bowTypes: ['recurve'],
    summary: 'Tough, low-cost aluminum shafts for young archers and school programs.',
    price: 59,
    unit: 'a dozen',
    options: [{ name: 'Size', values: ['1416', '1516', '1616'], help: 'The first two digits are the diameter, the last two the wall thickness.' }],
  },
  {
    id: 'aluminum-inserts',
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
    name: 'Fit-check accessory kit',
    category: 'Accessories',
    bowTypes: ['any'],
    summary: 'Nocks, spare fletching, a string wax and an arrow puller, sized to the arrows you already shoot.',
    price: 29,
    unit: 'per kit',
    includes: ['6 nocks', '12 spare vanes', 'String wax', 'Rubber arrow puller'],
  },
]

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
