import { useSearchParams } from 'react-router-dom'
import { Info, Search, X } from 'lucide-react'

import { ProductCard } from '@/components/ProductCard'
import { products, shopSections, type Product } from '@/data/products'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/utils'

export default function Shop() {
  usePageTitle('Shop')
  const [params, setParams] = useSearchParams()
  const active = params.get('section') ?? 'All'
  const section = shopSections.find((s) => s.label === active)
  const query = params.get('q') ?? ''
  const inSection = section ? products.filter((p) => section.categories.includes(p.category)) : products
  const shown = query.trim() ? search(inSection, query) : inSection

  /** Updates one search param and keeps the others, without adding a history entry for every keystroke. */
  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-highlight text-sm font-bold tracking-widest uppercase">Shop</p>
          <h1 className="text-primary mt-2 text-4xl font-extrabold sm:text-5xl">Gear fitted to your setup</h1>
          <p className="text-muted-foreground mt-3 max-w-2xl text-lg">
            Bows, ready-made and custom arrows, and the parts to build or repair your own: raw shafts, inserts,
            points and nocks. Click any item to see its options.
          </p>
        </div>
        <div className="aspect-[16/10] overflow-hidden rounded-xl border shadow-sm">
          <img
            src={`${import.meta.env.BASE_URL}shop-hero.jpg`}
            alt="An archer checking his anchor between ends at an indoor tournament, compound bows on stands beside him"
            className="bg-secondary h-full w-full object-cover object-[40%_center]"
          />
        </div>
      </div>

      <p className="bg-secondary text-secondary-foreground mt-6 flex items-start gap-2 rounded-lg px-4 py-3 text-sm">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        Pre-launch demo: prices are examples and no orders are taken yet.
      </p>

      <form role="search" className="relative mt-8" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="shop-search" className="sr-only">
          Search the shop
        </label>
        <Search
          className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
          aria-hidden="true"
        />
        <input
          id="shop-search"
          type="search"
          autoComplete="off"
          placeholder="Search the shop, for example X27, 400 spine or broadheads"
          value={query}
          onChange={(e) => setParam('q', e.target.value)}
          className="border-input bg-card focus-visible:border-primary focus-visible:ring-ring/50 h-14 w-full rounded-xl border-2 pr-12 pl-12 text-base shadow-sm transition-colors focus-visible:ring-[3px] focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setParam('q', '')}
            className="text-muted-foreground hover:text-primary hover:bg-secondary absolute top-1/2 right-2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full transition-colors"
          >
            <X className="size-5" />
          </button>
        )}
      </form>

      <nav aria-label="Shop sections" className="mt-4 flex flex-wrap gap-2">
        {['All', ...shopSections.map((s) => s.label)].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === label}
            onClick={() => setParam('section', label === 'All' ? '' : label)}
            className={cn(
              'min-h-11 rounded-full border-2 px-4 text-sm font-semibold transition-all duration-200',
              'focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none',
              active === label
                ? 'border-primary bg-primary text-primary-foreground'
                : 'bg-card hover:border-accent border-border hover:-translate-y-0.5',
            )}
          >
            {label}
          </button>
        ))}
      </nav>

      <p className="text-muted-foreground mt-6 text-sm" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'item' : 'items'}
        {query.trim() && ` matching “${query.trim()}”${section ? ` in ${section.label}` : ''}`}
      </p>
      {shown.length === 0 && (
        <div className="bg-card mt-3 rounded-xl border p-6 text-center">
          <p className="font-semibold">Nothing matches “{query.trim()}”.</p>
          <p className="text-muted-foreground mt-1 text-sm">
            Try a model like X27 or Avance, a spine like 400, or a word like points or nocks.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {section && (
              <button
                type="button"
                onClick={() => setParam('section', '')}
                className="text-primary min-h-11 rounded-full border-2 px-4 text-sm font-semibold"
              >
                Search all sections
              </button>
            )}
            <button
              type="button"
              onClick={() => setParam('q', '')}
              className="text-primary min-h-11 rounded-full border-2 px-4 text-sm font-semibold"
            >
              Clear search
            </button>
          </div>
        </div>
      )}
      <div className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}

/** Lowercase with spaces, dashes and dots removed, so "X 27", "x-27" and "X27" all match. */
function squash(text: string) {
  return text.toLowerCase().replace(/[\s\-.,/()'’]+/g, '')
}

function haystack(p: Product) {
  return squash(
    [
      p.name,
      p.category,
      p.summary,
      p.highlight ?? '',
      ...(p.options ?? []).flatMap((o) => [o.name, ...o.values]),
      ...(p.specs ?? []).map((sp) => sp.value),
      ...(p.includes ?? []),
    ].join(' '),
  )
}

/**
 * Products that contain every word typed, ignoring case, spaces and dashes inside a model name.
 * A short letter prefix is joined to the number after it, so "X 27" and "x-27" both find the X27.
 */
function search(list: Product[], query: string) {
  const words = query
    .replace(/\b([a-z]{1,2})[\s-]+(\d)/gi, '$1$2')
    .split(/\s+/)
    .map(squash)
    .filter(Boolean)
    .map((w) => (w.length > 3 ? w.replace(/s$/, '') : w))
  return list.filter((p) => {
    const h = haystack(p)
    return words.every((w) => h.includes(w))
  })
}
