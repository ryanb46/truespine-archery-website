import { useSearchParams } from 'react-router-dom'
import { Info } from 'lucide-react'

import { ProductCard } from '@/components/ProductCard'
import { products, shopSections } from '@/data/products'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/utils'

export default function Shop() {
  usePageTitle('Shop')
  const [params, setParams] = useSearchParams()
  const active = params.get('section') ?? 'All'
  const section = shopSections.find((s) => s.label === active)
  const shown = section ? products.filter((p) => section.categories.includes(p.category)) : products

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

      <nav aria-label="Shop sections" className="mt-8 flex flex-wrap gap-2">
        {['All', ...shopSections.map((s) => s.label)].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === label}
            onClick={() => setParams(label === 'All' ? {} : { section: label }, { replace: true })}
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
      </p>
      <div className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
