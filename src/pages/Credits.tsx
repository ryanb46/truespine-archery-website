import { StockPhoto } from '@/components/StockPhoto'
import { photos } from '@/data/photos'
import { usePageTitle } from '@/lib/usePageTitle'

/** Lists every stock photo on the site with its photographer, as Pexels and Unsplash ask. */
export default function Credits() {
  usePageTitle('Photo credits')

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <p className="text-highlight text-sm font-bold tracking-widest uppercase">Credits</p>
      <h1 className="text-primary mt-2 text-4xl font-extrabold sm:text-5xl">Photo credits</h1>
      <p className="text-muted-foreground mt-3 max-w-2xl text-lg">
        The photos on this site are free stock photos from Pexels and Unsplash, used under their free licenses.
        They show similar gear, not the exact products we list. Thank you to these photographers. The Home, Shop and quiz results photos of
        archers at an indoor tournament were supplied by TrueSpine Archery.
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Object.values(photos).map((p) => (
          <li key={p.file} className="bg-card overflow-hidden rounded-xl border shadow-sm">
            <div className="aspect-[16/10]">
              <StockPhoto photo={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </div>
            <div className="p-4 text-sm">
              <p className="font-semibold">
                <a href={p.page} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">
                  Photo by {p.photographer} on {p.source}
                </a>
              </p>
              <p className="text-muted-foreground mt-1">Used on: {p.usedFor}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
