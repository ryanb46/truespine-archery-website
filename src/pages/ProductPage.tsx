import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, ExternalLink, Lightbulb, Minus, Plus, ShoppingCart } from 'lucide-react'

import { OptionGroup } from '@/components/OptionGroup'
import { ProductArt } from '@/components/ProductArt'
import { ProductCard } from '@/components/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { arrowModels } from '@/data/arrows'
import { formatPrice, getProduct, products } from '@/data/products'
import { usePageTitle } from '@/lib/usePageTitle'
import NotFound from '@/pages/NotFound'

/** Keyed by product id so the chosen options reset when the shopper opens another product. */
export default function ProductRoute() {
  const { id } = useParams()
  return <ProductPage key={id} id={id} />
}

function ProductPage({ id }: { id: string | undefined }) {
  const product = getProduct(id)
  usePageTitle(product?.name ?? 'Product not found')

  // Each option starts unpicked so the shopper makes a real choice.
  const [picked, setPicked] = useState<Record<string, string>>({})
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) return <NotFound />

  const options = product.options ?? []
  const missing = options.filter((o) => !picked[o.name])
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  function addToCart() {
    if (missing.length > 0) return
    setAdded(true)
  }

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
        <Link
          to="/shop"
          className="text-muted-foreground hover:text-primary inline-flex min-h-11 items-center gap-1 text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to the shop
        </Link>

        <div className="mt-4 grid gap-10 md:grid-cols-2">
          <div className="md:sticky md:top-24 md:self-start">
            <div className="group bg-secondary aspect-[4/3] overflow-hidden rounded-xl border">
              <ProductArt product={product} sizes="(min-width: 768px) 50vw, 100vw" credit />
            </div>
            {product.photo && (
              <p className="text-muted-foreground mt-2 text-xs">Stock photo of similar gear, not the exact item.</p>
            )}
            {product.makerUrl && (
              <Button asChild variant="outline" className="mt-3">
                <a href={product.makerUrl} target="_blank" rel="noreferrer">
                  See the real {maker(product.id)} at {siteName(product.makerUrl)} <ExternalLink />
                </a>
              </Button>
            )}
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{product.category}</Badge>
              {product.highlight && <Badge variant="accent">{product.highlight}</Badge>}
            </div>
            <h1 className="text-primary mt-3 text-3xl font-extrabold sm:text-4xl">{product.name}</h1>
            <p className="mt-3 text-2xl font-bold">
              {formatPrice(product)}{' '}
              <span className="text-muted-foreground text-base font-normal">{product.unit}</span>
            </p>
            <p className="text-muted-foreground mt-3 text-lg">{product.summary}</p>

            {options.length > 0 && (
              <div className="mt-8 space-y-6">
                {options.map((o) => (
                  <OptionGroup
                    key={o.name}
                    label={o.name}
                    help={o.help}
                    columns={o.values.length > 4 ? 4 : o.values.length === 3 ? 3 : 2}
                    choices={o.values.map((v) => ({ value: v, label: v }))}
                    value={picked[o.name]}
                    onChange={(v) => {
                      setPicked((p) => ({ ...p, [o.name]: v }))
                      setAdded(false)
                    }}
                  />
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-lg border" role="group" aria-label="Quantity">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="One fewer"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <Minus />
                </Button>
                <span className="w-10 text-center font-semibold" aria-live="polite">
                  {qty}
                </span>
                <Button variant="ghost" size="icon" aria-label="One more" onClick={() => setQty((q) => q + 1)}>
                  <Plus />
                </Button>
              </div>
              <Button size="lg" variant="accent" onClick={addToCart} aria-disabled={missing.length > 0}>
                <ShoppingCart /> Add to cart
              </Button>
            </div>

            {missing.length > 0 && (
              <p className="text-muted-foreground mt-3 text-sm">
                Choose {missing.map((o) => o.name.toLowerCase()).join(', ')} to add this to your cart.
              </p>
            )}

            {added && (
              <div
                role="status"
                className="border-primary bg-secondary mt-4 flex items-start gap-3 rounded-lg border-2 p-4"
              >
                <CheckCircle2 className="text-primary mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-semibold">
                    Added {qty} x {product.name}
                    {options.length > 0 && ` (${options.map((o) => picked[o.name]).join(', ')})`}
                  </p>
                  <p className="text-muted-foreground mt-1">
                    This is a pre-launch demo, so no order is placed and nothing is charged.{' '}
                    <Link to="/#signup" className="text-primary font-semibold underline underline-offset-4">
                      Join the launch list
                    </Link>{' '}
                    to be first to order.
                  </p>
                </div>
              </div>
            )}

            {product.fitTip && (
              <p className="bg-accent/20 mt-8 flex items-start gap-3 rounded-lg p-4 text-sm">
                <Lightbulb className="text-primary mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-semibold">Fit tip: </span>
                  {product.fitTip}
                </span>
              </p>
            )}

            {product.includes && (
              <div className="mt-8">
                <h2 className="text-primary text-xl font-bold">What's included</h2>
                <ul className="text-muted-foreground mt-3 space-y-2">
                  {product.includes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <CheckCircle2 className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.specs && (
              <div className="mt-8">
                <h2 className="text-primary text-xl font-bold">Specs</h2>
                <dl className="mt-3 divide-y rounded-lg border">
                  {product.specs.map((s) => (
                    <div key={s.label} className="grid grid-cols-[9rem_1fr] gap-3 px-4 py-3 text-sm">
                      <dt className="font-semibold">{s.label}</dt>
                      <dd className="text-muted-foreground">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <p className="text-muted-foreground mt-8 text-sm">
              Not sure what fits?{' '}
              <Link to="/quiz" className="text-primary font-semibold underline underline-offset-4">
                Take the TrueFit Quiz
              </Link>{' '}
              or{' '}
              <Link to="/builder" className="text-primary font-semibold underline underline-offset-4">
                open the Arrow Builder
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-muted/60 border-t">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h2 className="text-primary text-2xl font-extrabold">More {product.category.toLowerCase()}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function maker(id: string) {
  const m = arrowModels.find((a) => a.id === id)
  return m ? `${m.name} ${m.form === 'Arrows' ? 'arrows' : 'shafts'}` : 'product'
}

function siteName(url: string) {
  if (url.includes('eastonarchery')) return 'Easton'
  if (url.includes('lancasterarchery')) return 'Lancaster Archery'
  if (url.includes('cabelas')) return "Cabela's"
  return new URL(url).hostname
}
