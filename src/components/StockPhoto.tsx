import { photoCredit, photoUrl, type Photo } from '@/data/photos'
import { cn } from '@/lib/utils'

const WIDTHS = [480, 800, 1200, 1600]

/**
 * A stock photo, sized for the screen it's on. With `credit`, the photographer's name sits in the
 * bottom corner and links to the photo's page.
 */
export function StockPhoto({
  photo,
  sizes = '(min-width: 768px) 50vw, 100vw',
  className,
  imgClassName,
  credit = false,
  eager = false,
}: {
  photo: Photo
  sizes?: string
  className?: string
  imgClassName?: string
  credit?: boolean
  eager?: boolean
}) {
  return (
    <figure className={cn('relative h-full w-full overflow-hidden', className)}>
      <img
        src={photoUrl(photo, 800)}
        srcSet={WIDTHS.map((w) => `${photoUrl(photo, w)} ${w}w`).join(', ')}
        sizes={sizes}
        alt={photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('bg-secondary h-full w-full object-cover', imgClassName)}
      />
      {credit && (
        <figcaption className="absolute right-2 bottom-2 rounded bg-black/55 px-2 py-0.5 text-[11px] text-white">
          <a href={photo.page} target="_blank" rel="noreferrer" className="hover:underline">
            {photoCredit(photo)}
          </a>
        </figcaption>
      )}
    </figure>
  )
}
