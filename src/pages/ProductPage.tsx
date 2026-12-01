import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, ExternalLink, Lightbulb, Minus, Plus, ShoppingCart } from 'lucide-react'

import { ArrowPreview, FletchingOptions, type FletchChoice } from '@/components/FletchingOptions'
import { OptionGroup } from '@/components/OptionGroup'
import { ProductArt } from '@/components/ProductArt'
import { ProductCard } from '@/components/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { arrowModels, getArrowModel, sizeLabel, type ArrowModel } from '@/data/arrows'
import { BUILD_FEE, colors, defaultFletch, fletchLabel, getFletchLength, pointWeights } from '@/data/fletching'
import { formatPrice, getProduct, products } from '@/data/products'
import { formatInches, loadProfile, parseInches, usesFor } from '@/lib/fit'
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

  const model = getArrowModel(id)
  const [params] = useSearchParams()

  // Each option starts unpicked so the shopper makes a real choice, unless the quiz sent their size along.
  const [picked, setPicked] = useState<Record<string, string>>(() => {
    const size = model?.sizes.find((x) => x.size === params.get('size'))
    const first = product?.options?.[0]
    return size && first ? { [first.name]: sizeLabel(size) } : {}
  })
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [build, setBuild] = useState(() => (model ? initialBuild(model, params.get('point')) : null))

  if (!product) return <NotFound />

  const options = product.options ?? []
  const lengthOk = !build || build.mode === 'stock' || readLength(build.lengthInput) !== null
  const missing = options.filter((o) => !picked[o.name])
  const fletch = build ? getFletchLength(build.fletch.type, build.fletch.length) : null
  // Build fee and fletching extras are priced per dozen, so a 6-pack pays half.
  const packShare = model?.unit === '6-pack' ? 0.5 : 1
  const buildCost = build && build.mode === 'custom' && fletch ? Math.round((BUILD_FEE + fletch.extra) * packShare) : 0
  const setBuildPatch = (patch: Partial<Build>) => {
    setBuild((b) => (b ? { ...b, ...patch } : b))
    setAdded(false)
  }
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  function addToCart() {
    if (missing.length > 0 || !lengthOk) return
    setAdded(true)
  }

  const buildSummary =
    build && build.mode === 'custom'
      ? [
          `cut to ${formatInches(readLength(build.lengthInput) ?? 0)} in`,
          `${build.point} gr points`,
          fletchLabel(build.fletch.type, build.fletch.length, build.fletch.type === 'feathers' ? build.fletch.cut : undefined),
          `${colors[build.fletch.cock].label.toLowerCase()} cock, ${colors[build.fletch.hen].label.toLowerCase()} hens, ${colors[build.fletch.nock].label.toLowerCase()} nocks`,
        ]
      : []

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

            {model && build && (
              <div className="bg-card mt-8 space-y-6 rounded-xl border p-5 shadow-sm">
                <div>
                  <h2 className="text-primary text-xl font-extrabold">Customize your arrows</h2>
                  <p className="text-muted-foreground mt-1 text-sm">
                    Pick your fletching and we'll cut, glue and fletch them by hand before they ship.
                  </p>
                </div>
                <OptionGroup<Build['mode']>
                  label="How do you want them?"
                  value={build.mode}
                  onChange={(v) => setBuildPatch({ mode: v })}
                  choices={[
                    {
                      value: 'custom',
                      label: model.form === 'Arrows' ? 'Refletch to my choices' : 'Build them for me',
                      hint: `Cut, points in, fletched · +$${Math.round((BUILD_FEE + (fletch?.extra ?? 0)) * packShare)}`,
                    },
                    {
                      value: 'stock',
                      label: model.form === 'Arrows' ? 'As they come' : 'Bare shafts',
                      hint: model.form === 'Arrows' ? 'Factory vanes' : 'Uncut, no fletching',
                    },
                  ]}
                />
                {build.mode === 'custom' && (
                  <>
                    <ArrowPreview fletch={build.fletch} length={readLength(build.lengthInput) ?? 28} />
                    <div className="space-y-2">
                      <Label htmlFor="cut-length" className="font-display text-primary text-lg font-bold">
                        Arrow length
                      </Label>
                      <p className="text-muted-foreground text-sm">
                        Nock to end of shaft, in inches. Quarter inches are fine: 28 1/4 or 28.25.
                        {build.fromQuiz && ' Filled in from your TrueFit Quiz.'}
                      </p>
                      <Input
                        id="cut-length"
                        type="text"
                        autoComplete="off"
                        className="max-w-40"
                        value={build.lengthInput}
                        onChange={(e) => setBuildPatch({ lengthInput: e.target.value })}
                      />
                      {!lengthOk && (
                        <p className="text-destructive text-sm">Enter a length between 20 and 34 inches.</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="point-weight" className="font-display text-primary text-lg font-bold">
                        Point weight
                      </Label>
                      <p className="text-muted-foreground text-sm">
                        The tip of the arrow, in grains. Heavier points make the arrow act weaker.
                      </p>
                      <select
                        id="point-weight"
                        value={build.point}
                        onChange={(e) => setBuildPatch({ point: e.target.value })}
                        className="border-input bg-card focus-visible:ring-ring/50 h-12 w-full max-w-40 rounded-lg border-2 px-3 text-base font-semibold focus-visible:ring-[3px] focus-visible:outline-none"
                      >
                        {pointWeights.map((g) => (
                          <option key={g} value={String(g)}>
                            {g} gr
                          </option>
                        ))}
                      </select>
                    </div>
                    <FletchingOptions
                      value={build.fletch}
                      onChange={(patch) => setBuildPatch({ fletch: { ...build.fletch, ...patch } })}
                    />
                  </>
                )}
              </div>
            )}

            {model && (
              <p className="mt-6 text-lg font-bold">
                Total: ${product.price + buildCost}{' '}
                <span className="text-muted-foreground text-base font-normal">
                  {product.unit}
                  {buildCost > 0 && `, with $${buildCost} for the build`}
                </span>
              </p>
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
              <Button size="lg" variant="accent" onClick={addToCart} aria-disabled={missing.length > 0 || !lengthOk}>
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
                  {buildSummary.length > 0 && (
                    <p className="mt-1">Built {buildSummary.join(', ')}.</p>
                  )}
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

type Build = {
  mode: 'custom' | 'stock'
  lengthInput: string
  point: string
  fletch: FletchChoice
  fromQuiz: boolean
}

/** Arrow lengths we cut, in inches. */
function readLength(text: string) {
  const n = parseInches(text)
  return n !== null && n >= 20 && n <= 34 ? n : null
}

/** Starts the build from the quiz results when there are some, otherwise from the shaft's usual setup. */
function initialBuild(model: ArrowModel, pointParam: string | null): Build {
  const fit = loadProfile()
  const use = fit ? usesFor(fit.discipline, fit.venue).find((u) => model.use.includes(u)) : model.use[0]
  const bow = fit?.bow ?? model.bows[0]
  const wanted = Number(pointParam) || (fit?.pointChosen ? fit.pointWeight : undefined) || model.defaultPoint || 100
  const point = pointWeights.reduce((a, b) => (Math.abs(b - wanted) < Math.abs(a - wanted) ? b : a))
  return {
    mode: 'custom',
    lengthInput: fit ? formatInches(fit.arrowLength) : '28',
    point: String(point),
    fletch: { ...defaultFletch(use ?? model.use[0], bow), cut: 'Parabolic', cock: 'gold', hen: 'blue', nock: 'red' },
    fromQuiz: Boolean(fit),
  }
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
