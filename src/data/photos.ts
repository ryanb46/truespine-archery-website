// Free stock photos used across the site, each with its photographer credit.
// Pexels and Unsplash photos are free to use under their licenses, and both sites serve them
// from their own image servers, so nothing is copied into this repo. The Credits page lists them all.
// These are stock photos of similar gear, not the exact products we list.

export type PhotoSource = 'Pexels' | 'Unsplash'

export type Photo = {
  source: PhotoSource
  /** Pexels photo number, or the Unsplash image file id (photo-...). */
  file: string
  /** Link to the photo's page on Pexels or Unsplash. */
  page: string
  photographer: string
  alt: string
  /** Where the photo is used, for the Credits page. */
  usedFor: string
}

function pexels(id: number, photographer: string, alt: string, usedFor: string): Photo {
  return { source: 'Pexels', file: String(id), page: `https://www.pexels.com/photo/${id}/`, photographer, alt, usedFor }
}

function unsplash(file: string, slug: string, photographer: string, alt: string, usedFor: string): Photo {
  return { source: 'Unsplash', file, page: `https://unsplash.com/photos/${slug}`, photographer, alt, usedFor }
}

export const photos = {
  heroCompound: pexels(
    6620628,
    'Mikhail Nilov',
    'An archer holding a white target compound bow with a stabilizer',
    'Home page',
  ),
  coachKid: pexels(6655698, 'RDNE Stock project', 'A coach helping a young archer draw a compound bow', 'How it works'),
  recurveParts: pexels(
    6620411,
    'Mikhail Nilov',
    'A takedown recurve riser, limbs and carbon arrows laid out on a bench',
    'How it works, beginner bundle',
  ),
  pullingArrows: pexels(
    6620337,
    'Mikhail Nilov',
    'An archer pulling arrows from an indoor target',
    'How it works, About page',
  ),
  compoundWall: pexels(6620428, 'Mikhail Nilov', 'Compound bows hanging on a pro shop wall', 'About page, Shop page'),
  recurveRack: unsplash(
    'photo-1709568859007-7a2960ac8629',
    'PisCgMyjAko',
    'Chris Bair',
    'Wooden recurve bows on a rack in an archery store',
    'About page, takedown recurve',
  ),
  fieldRange: unsplash(
    'photo-1686445921828-d9c22e714f24',
    '0iA5B6g_vXo',
    'Bill Fairs',
    'An archer shooting at a row of targets on an outdoor range',
    'TrueFit Quiz',
  ),
  targetsRow: unsplash(
    'photo-1777471975342-bb5b9d030f87',
    'HLBk8qtQKbY',
    'Gabriela',
    'Numbered archery targets lined up on a grass range',
    'Arrow Builder',
  ),
  carbonArrows: unsplash(
    'photo-1781031324987-e93f81bfae0e',
    'LsG8w6vlO_8',
    'Gabriela',
    'Carbon target arrows with blue and white vanes',
    'Custom arrows, target arrows',
  ),
  aluminumArrows: unsplash(
    'photo-1564936566874-235b39ef9492',
    'VXTY7MN379Y',
    'Matthew Smith',
    'Target arrows with orange and white vanes standing in a quiver',
    'Aluminum and carbon-aluminum arrows',
  ),
  competitionGroup: pexels(
    6540714,
    'Kampus Production',
    'A tight group of carbon arrows in the gold of a target',
    'Competition arrows, inserts',
  ),
  indoorArrows: unsplash(
    'photo-1528037316938-a1faa7812673',
    'XbxA3-Fn03E',
    'Laura Crowe',
    'Brightly fletched arrows in front of indoor target faces',
    'Indoor fat shafts',
  ),
  arrowsInBoard: unsplash(
    'photo-1781031325051-321c95fd723e',
    '5P-zk8-2Byw',
    'Gabriela',
    'Arrows stuck in a wooden target board',
    '3D arrows',
  ),
  bullseye: pexels(6620413, 'Mikhail Nilov', 'An arrow in the gold of an archery target', 'Points'),
  nocks: pexels(6655488, 'RDNE Stock project', 'Close-up of arrow nocks and fletching', 'Nocks'),
  bowhunter: pexels(10802039, 'Bailey Cloud', 'A bowhunter in camouflage carrying a compound bow', 'Hunting arrows, broadheads'),
  compoundRelease: pexels(
    6669341,
    'RDNE Stock project',
    'An archer at full draw on a compound bow with a release aid',
    'Hunting arrows',
  ),
  recurveFlatLay: pexels(
    6620412,
    'Mikhail Nilov',
    'A target recurve riser, limbs, sight and stabilizers laid out on a bench',
    'Accessory kit',
  ),
} satisfies Record<string, Photo>

export type PhotoId = keyof typeof photos

/** The image address at a given width. Both sites resize on their own servers. */
export function photoUrl(p: Photo, width: number) {
  return p.source === 'Pexels'
    ? `https://images.pexels.com/photos/${p.file}/pexels-photo-${p.file}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
    : `https://images.unsplash.com/${p.file}?auto=format&fit=crop&q=75&w=${width}`
}

/** Plain-text credit, as Pexels and Unsplash ask for it. */
export function photoCredit(p: Photo) {
  return `Photo by ${p.photographer} on ${p.source}`
}
