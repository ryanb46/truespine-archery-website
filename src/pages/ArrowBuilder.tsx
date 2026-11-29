import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, ShoppingCart, Sparkles } from 'lucide-react'

import { OptionGroup } from '@/components/OptionGroup'
import { StockPhoto } from '@/components/StockPhoto'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  arrowLabel,
  arrowModels,
  bestSize,
  rate,
  recommendArrows,
  sizeLabel,
  type Pick,
} from '@/data/arrows'
import { photos } from '@/data/photos'
import { loadProfile, spineFor, usesFor, type ArrowUse, type FitProfile } from '@/lib/fit'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/utils'

/** Cutting, gluing and fletching a built set. Demo price. */
const BUILD_FEE = 25

const fletchings = {
  vanes2: { label: '2 in vanes', hint: 'Fast, low drag', grains: 6, extra: 0, shape: 'vane' },
  vanes3: { label: '3 in vanes', hint: 'More steering, good for broadheads', grains: 9, extra: 0, shape: 'vane' },
  feathers: { label: '4 in feathers', hint: 'Forgiving, best for traditional bows', grains: 5, extra: 10, shape: 'feather' },
} as const
type FletchId = keyof typeof fletchings

const colors = {
  gold: { label: 'Gold', css: 'var(--target-gold)' },
  red: { label: 'Red', css: 'var(--target-red)' },
  blue: { label: 'Blue', css: 'var(--target-blue)' },
  white: { label: 'White', css: '#ffffff' },
  black: { label: 'Black', css: '#1d2129' },
} as const
type ColorId = keyof typeof colors

const pointWeights = ['70', '85', '100', '125', '150', '200', '250'] as const
type PointId = (typeof pointWeights)[number]

function initial(fit: FitProfile | null) {
  const uses = fit ? usesFor(fit.discipline, fit.venue) : (['outdoor'] as ArrowUse[])
  const pick = fit ? recommendArrows(fit, { uses, level: fit.level }, spineFor)[0] : undefined
  const point = pick ? pick.point : (fit?.pointWeight ?? 100)
  return {
    bow: fit?.bow ?? 'recurve',
    drawWeight: fit?.drawWeight ?? 30,
    arrowLength: fit?.arrowLength ?? 28,
    point: (pointWeights.includes(String(point) as PointId) ? String(point) : '100') as PointId,
    shaft: pick?.model.id ?? 'easton-avance',
    shooting: uses[0],
    front: 0,
    fletch: 'vanes2' as FletchId,
    cock: 'gold' as ColorId,
    hen: 'blue' as ColorId,
    nock: 'red' as ColorId,
    qty: '12' as '6' | '12',
  }
}

export default function ArrowBuilder() {
  usePageTitle('Arrow Builder')
  const [fit] = useState(loadProfile)
  const [b, setB] = useState(() => initial(fit))
  const [added, setAdded] = useState(false)
  const set = (patch: Partial<typeof b>) => {
    setB((prev) => ({ ...prev, ...patch }))
    setAdded(false)
  }

  const shaft = arrowModels.find((m) => m.id === b.shaft) ?? arrowModels[0]
  const front = shaft.frontEnds[b.front] ?? shaft.frontEnds[0]
  const fletch = fletchings[b.fletch]
  // Easton counts insert or outsert weight over 25 gr like extra point weight.
  const frontWeight = Number(b.point) + Math.max(0, front.grains - 25)
  const setup = { bow: b.bow, drawWeight: b.drawWeight, arrowLength: b.arrowLength, pointWeight: frontWeight }
  const spine = spineFor(setup)
  const match = bestSize(shaft, spine)
  const size = match.size
  const grains = Math.round(size.gpi * b.arrowLength + Number(b.point) + front.grains + 8 + fletch.grains * 3)
  const shaftsPerDozen = shaft.unit === '6-pack' ? shaft.price * 2 : shaft.price
  const perDozen = shaftsPerDozen + BUILD_FEE + front.extra + fletch.extra
  const price = b.qty === '12' ? perDozen : Math.round(perDozen / 2 + 5)
  // Shafts made for this bow, rated with the points they are usually shot with. Shafts that fit come first.
  const rank = { fits: 0, close: 1, off: 2 }
  const listed = arrowModels
    .filter((m) => (m.bows.includes(b.bow) && m.use.includes(b.shooting)) || m.id === shaft.id)
    .map((m) => (m.id === shaft.id ? { model: m, spine, point: Number(b.point), ...match } : rate(m, setup, spineFor)))
    .sort((x, y) => rank[x.fit] - rank[y.fit])

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <div className="mb-8 aspect-[21/9] md:aspect-[4/1] overflow-hidden rounded-xl border shadow-sm">
        <StockPhoto photo={photos.targetsRow} sizes="(min-width: 1152px) 1152px, 100vw" credit eager />
      </div>
      <p className="text-highlight text-sm font-bold tracking-widest uppercase">Arrow Builder</p>
      <h1 className="text-primary mt-2 text-3xl font-extrabold sm:text-4xl">Build arrows that fit your bow</h1>
      <p className="text-muted-foreground mt-2 max-w-2xl">
        Tell us about your bow and we work out the spine, which is how much the arrow flexes. Then pick your shaft,
        fletching and colors. Every build is checked by a technician.
      </p>

      {fit ? (
        <p className="bg-secondary mt-6 flex items-start gap-2 rounded-lg px-4 py-3 text-sm">
          <Sparkles className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Filled in from your TrueFit Quiz results. Change anything below.
        </p>
      ) : (
        <p className="bg-secondary mt-6 flex items-start gap-2 rounded-lg px-4 py-3 text-sm">
          <Sparkles className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            Not sure of your numbers?{' '}
            <Link to="/quiz" className="text-primary font-semibold underline underline-offset-4">
              Take the TrueFit Quiz
            </Link>{' '}
            first and we'll fill this in.
          </span>
        </p>
      )}

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          {/* Step 1 */}
          <div className="bg-card space-y-6 rounded-xl border p-5 shadow-sm sm:p-6">
            <h2 className="text-primary text-xl font-extrabold">1. Your bow</h2>
            <OptionGroup<ArrowUse>
              label="What you shoot"
              help="Indoor spots favor fat shafts; outdoor distances favor skinny ones."
              columns={4}
              value={b.shooting}
              onChange={(v) => set({ shooting: v })}
              choices={[
                { value: 'outdoor', label: 'Outdoor target' },
                { value: 'indoor', label: 'Indoor target' },
                { value: '3d', label: '3D' },
                { value: 'hunting', label: 'Hunting' },
              ]}
            />
            <OptionGroup
              label="Bow type"
              columns={3}
              value={b.bow}
              onChange={(v) => set({ bow: v })}
              choices={[
                { value: 'recurve', label: 'Recurve' },
                { value: 'compound', label: 'Compound' },
                { value: 'traditional', label: 'Traditional' },
              ]}
            />
            <Slider
              id="weight"
              label="Draw weight"
              unit="lb"
              min={10}
              max={80}
              step={1}
              value={b.drawWeight}
              onChange={(v) => set({ drawWeight: v })}
              help="How hard your bow is to pull back. It's usually printed on the lower limb."
            />
            <Slider
              id="length"
              label="Arrow length"
              unit="in"
              min={24}
              max={34}
              step={0.5}
              value={b.arrowLength}
              onChange={(v) => set({ arrowLength: v })}
              help={
                b.bow === 'compound'
                  ? b.shooting === 'indoor'
                    ? 'Nock to end of shaft. Indoors, about your draw length, so the arrow sits back on a blade rest.'
                    : 'Nock to end of shaft. On a compound, about an inch under your draw length, since the rest sits behind the riser.'
                  : 'Nock to end of shaft. On a recurve, about your draw length, so the point clears the riser.'
              }
            />
            <OptionGroup
              label="Point weight"
              help="Heavier points hit harder and make the arrow act weaker."
              columns={4}
              value={b.point}
              onChange={(v) => set({ point: v })}
              choices={pointWeights.map((p) => ({ value: p, label: `${p} gr` }))}
            />
          </div>

          {/* Step 2 */}
          <div className="bg-card space-y-4 rounded-xl border p-5 shadow-sm sm:p-6">
            <h2 className="text-primary text-xl font-extrabold">2. Your shaft</h2>
            <p className="text-muted-foreground text-sm">
              Your setup needs about a <span className="text-foreground font-bold">{spine}</span> spine. These are
              real Easton and Carbon Express arrows; the ones that come in your spine are marked "Fits".
            </p>
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Shaft">
              {listed.map((r) => (
                <ShaftCard
                  key={r.model.id}
                  r={r}
                  selected={r.model.id === b.shaft}
                  currentPoint={Number(b.point)}
                  onPick={() =>
                    set({
                      shaft: r.model.id,
                      front: 0,
                      point: r.model.defaultPoint ? (String(r.model.defaultPoint) as PointId) : b.point,
                    })
                  }
                />
              ))}
            </div>
            <p className="text-muted-foreground text-xs">
              Specs from the makers' published spec tables. Prices are examples. TrueSpine is a class project and
              isn't affiliated with Easton or Carbon Express.
            </p>
            {shaft.frontEnds.length > 1 ? (
              <OptionGroup
                label="Insert"
                help="The part glued into the front of the shaft. Heavier ones hit harder."
                columns={3}
                value={String(b.front)}
                onChange={(v) => set({ front: Number(v) })}
                choices={shaft.frontEnds.map((f, i) => ({
                  value: String(i),
                  label: f.label,
                  hint: f.extra ? `+$${f.extra}` : undefined,
                }))}
              />
            ) : (
              <p className="text-sm">
                <span className="font-semibold">Front end: </span>
                {front.label}. <span className="text-muted-foreground">Points: {shaft.points}.</span>
              </p>
            )}
          </div>

          {/* Step 3 */}
          <div className="bg-card space-y-6 rounded-xl border p-5 shadow-sm sm:p-6">
            <h2 className="text-primary text-xl font-extrabold">3. Fletching and nocks</h2>
            <OptionGroup
              label="Fletching"
              help="The vanes or feathers that steer the arrow."
              columns={3}
              value={b.fletch}
              onChange={(v) => set({ fletch: v })}
              choices={(Object.keys(fletchings) as FletchId[]).map((k) => ({
                value: k,
                label: fletchings[k].label,
                hint: fletchings[k].hint,
              }))}
            />
            <ColorPicker label="Cock vane color (the odd one out)" value={b.cock} onChange={(v) => set({ cock: v })} />
            <ColorPicker label="Hen vane color (the other two)" value={b.hen} onChange={(v) => set({ hen: v })} />
            <ColorPicker label="Nock color" value={b.nock} onChange={(v) => set({ nock: v })} />
            <OptionGroup
              label="How many?"
              value={b.qty}
              onChange={(v) => set({ qty: v })}
              choices={[
                { value: '6', label: 'Half dozen (6)' },
                { value: '12', label: 'Dozen (12)' },
              ]}
            />
          </div>
        </div>

        {/* Summary */}
        <aside className="bg-card space-y-5 rounded-xl border p-5 shadow-sm lg:sticky lg:top-24" aria-label="Your build">
          <h2 className="text-primary text-xl font-extrabold">Your build</h2>
          <ArrowPreview
            cock={colors[b.cock].css}
            hen={colors[b.hen].css}
            nock={colors[b.nock].css}
            feather={fletch.shape === 'feather'}
            length={b.arrowLength}
          />
          <dl className="divide-y text-sm">
            <Row label="Shaft" value={arrowLabel(shaft)} />
            <Row label="Material" value={shaft.material} />
            <Row label={shaft.material === 'Aluminum' ? 'Size' : 'Spine'} value={sizeLabel(size)} />
            <Row label="Length" value={`${b.arrowLength} in`} />
            <Row label="Point" value={`${b.point} gr`} />
            <Row label="Front end" value={front.label} />
            <Row label="Fletching" value={fletch.label} />
            <Row label="Arrow weight" value={`About ${grains} gr`} />
            <Row label="Price" value={`$${price} for ${b.qty}`} />
          </dl>
          {match.fit === 'fits' ? (
            <p className="flex gap-2 text-sm">
              <CheckCircle2 className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
              The {arrowLabel(shaft)} {sizeLabel(size)} fits the {spine} spine your bow needs.
            </p>
          ) : (
            <p className="flex gap-2 text-sm">
              <AlertTriangle className="text-highlight mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {arrowLabel(shaft)} doesn't come in a {spine} spine. The closest is {sizeLabel(size)}
              {match.fit === 'off' ? ', which is too far off to fly well' : ''}. Pick a shaft marked "Fits" for the
              best flight.
            </p>
          )}
          <Button size="lg" variant="accent" className="w-full" onClick={() => setAdded(true)}>
            <ShoppingCart /> Add build to cart
          </Button>
          {added && (
            <p role="status" className="bg-secondary rounded-lg p-3 text-sm">
              Build saved. This is a pre-launch demo, so no order is placed.{' '}
              <Link to="/#signup" className="text-primary font-semibold underline underline-offset-4">
                Join the launch list
              </Link>{' '}
              to order it when we open.
            </p>
          )}
        </aside>
      </div>
    </section>
  )
}

function ShaftCard({
  r,
  selected,
  currentPoint,
  onPick,
}: {
  r: Pick
  selected: boolean
  currentPoint: number
  onPick: () => void
}) {
  const m = r.model
  const badge = { fits: `Fits: ${r.size.size}`, close: `Close: ${r.size.size}`, off: 'No size fits' }[r.fit]
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onPick}
      className={cn(
        'rounded-xl border-2 p-4 text-left transition-all duration-200',
        'focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none',
        selected ? 'border-primary bg-secondary shadow-md' : 'hover:border-accent hover:-translate-y-0.5',
        r.fit === 'off' && !selected && 'opacity-70',
      )}
    >
      <span className="flex items-start justify-between gap-2">
        <span>
          <span className="text-muted-foreground block text-xs font-semibold uppercase">{m.brand}</span>
          <span className="font-display text-primary font-bold">{m.name}</span>
        </span>
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 text-xs font-bold',
            r.fit === 'fits' ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground',
          )}
        >
          {badge}
        </span>
      </span>
      <span className="text-muted-foreground mt-1 block text-sm">{m.blurb}</span>
      <span className="text-muted-foreground mt-2 block text-xs">
        {m.material} · {m.form === 'Arrows' ? 'ready to shoot' : 'shafts'} · ${m.price} {m.unit}
        {r.point !== currentPoint && ` · rated with ${r.point} gr points`}
      </span>
    </button>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 py-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  )
}

function Slider({
  id,
  label,
  unit,
  min,
  max,
  step,
  value,
  onChange,
  help,
}: {
  id: string
  label: string
  unit: string
  min: number
  max: number
  step: number
  value: number
  onChange: (v: number) => void
  help: string
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <Label htmlFor={id} className="font-display text-primary text-lg font-bold">
          {label}
        </Label>
        <span className="flex items-baseline gap-1">
          <input
            type="number"
            aria-label={`${label} in ${unit}`}
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => {
              const n = Number(e.target.value)
              if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n)))
            }}
            className="font-display border-input bg-card focus-visible:ring-ring/50 h-11 w-20 rounded-lg border-2 px-2 text-right text-xl font-extrabold focus-visible:ring-[3px] focus-visible:outline-none"
          />
          <span className="text-muted-foreground text-base font-semibold">{unit}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="accent-primary h-11 w-full cursor-pointer"
      />
      <p className="text-muted-foreground text-sm">{help}</p>
    </div>
  )
}

function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string
  value: ColorId
  onChange: (v: ColorId) => void
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-3" role="radiogroup" aria-label={label}>
        {(Object.keys(colors) as ColorId[]).map((k) => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={value === k}
            aria-label={colors[k].label}
            title={colors[k].label}
            onClick={() => onChange(k)}
            className={cn(
              'size-11 rounded-full border-2 transition-transform duration-200 hover:scale-110',
              'focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none',
              value === k ? 'border-primary ring-primary ring-2 ring-offset-2' : 'border-border',
            )}
            style={{ background: colors[k].css }}
          />
        ))}
      </div>
    </fieldset>
  )
}

/** A live drawing of the arrow, in the colors picked. */
function ArrowPreview({
  cock,
  hen,
  nock,
  feather,
  length,
}: {
  cock: string
  hen: string
  nock: string
  feather: boolean
  length: number
}) {
  // Longer arrows draw a little longer, within the frame.
  const shaftEnd = 40 + (length - 24) * 8 + 200
  const vane = (y: number) =>
    feather
      ? `M100 0 C 80 ${y * 0.6} 50 ${y} 28 ${y} L 24 0 z`
      : `M96 0 L 40 ${y} h-12 L 24 0 z`
  return (
    <svg viewBox="0 0 340 70" className="bg-secondary w-full rounded-lg" role="img" aria-label="Preview of your arrow">
      <g transform="translate(0 35)">
        <line x1="20" y1="0" x2={shaftEnd} y2="0" stroke="#1d2129" strokeWidth="5" strokeLinecap="round" />
        <path d={vane(-16)} fill={cock} stroke="#0f1b2d" strokeWidth="0.8" />
        <path d={vane(16)} fill={hen} stroke="#0f1b2d" strokeWidth="0.8" />
        <rect x="10" y="-4" width="14" height="8" rx="2" fill={nock} stroke="#0f1b2d" strokeWidth="0.8" />
        <path d={`M${shaftEnd - 2} -4 h12 l10 4 l-10 4 h-12 z`} fill="#c9ced6" stroke="#4b5260" strokeWidth="0.8" />
      </g>
    </svg>
  )
}
