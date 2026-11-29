import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, ShoppingCart, Sparkles } from 'lucide-react'

import { OptionGroup } from '@/components/OptionGroup'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { loadProfile, spineFor, type FitProfile } from '@/lib/fit'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/utils'

/** The shafts the workshop builds with. Prices are demo prices for a built dozen. */
const shafts = [
  {
    id: 'target',
    name: 'Carbon target',
    blurb: 'All-round shaft for target, 3D and practice.',
    diameter: '.244 in ID',
    spines: [800, 700, 600, 500, 400],
    gpi: 8.0,
    dozen: 120,
  },
  {
    id: 'hunting',
    name: 'Carbon hunting',
    blurb: 'Thicker wall, heavier and tougher for hunting.',
    diameter: '.246 in ID',
    spines: [400, 340, 300],
    gpi: 9.5,
    dozen: 139,
  },
  {
    id: 'small',
    name: 'Small-diameter carbon',
    blurb: 'Skinny shaft that drifts less in the wind.',
    diameter: '.204 in ID',
    spines: [400, 350, 300, 250],
    gpi: 9.2,
    dozen: 169,
  },
  {
    id: 'vector',
    name: 'Vector carbon',
    blurb: 'Budget-friendly practice shaft for lighter bows.',
    diameter: '.244 in ID',
    spines: [900, 800, 700, 600, 500],
    gpi: 7.6,
    dozen: 79,
  },
] as const

type ShaftId = (typeof shafts)[number]['id']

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

const inserts = {
  aluminum: { label: 'Aluminum, 16 gr', hint: 'Standard', grains: 16, extra: 0 },
  brass: { label: 'Brass, 50 gr', hint: 'Heavier front for steadier flight', grains: 50, extra: 12 },
} as const
type InsertId = keyof typeof inserts

const pointWeights = ['85', '100', '125', '150'] as const
type PointId = (typeof pointWeights)[number]

function initial(fit: FitProfile | null) {
  return {
    bow: fit?.bow ?? 'recurve',
    drawWeight: fit?.drawWeight ?? 30,
    arrowLength: fit?.arrowLength ?? 29,
    point: (fit ? (String(fit.pointWeight) as PointId) : '100') as PointId,
    shaft: (fit && fit.spine <= 400 ? 'hunting' : 'target') as ShaftId,
    insert: 'aluminum' as InsertId,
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

  const shaft = shafts.find((s) => s.id === b.shaft) ?? shafts[0]
  const insert = inserts[b.insert]
  const fletch = fletchings[b.fletch]
  // A heavier insert acts like a heavier point, so it counts toward the spine.
  const frontWeight = Number(b.point) + (insert.grains - 16)
  const spine = spineFor(b.drawWeight, b.arrowLength, frontWeight)
  const available = shaft.spines as readonly number[]
  const exact = available.includes(spine)
  const chosenSpine = exact
    ? spine
    : available.reduce((best, s) => (Math.abs(s - spine) < Math.abs(best - spine) ? s : best), available[0])
  const grains = Math.round(shaft.gpi * b.arrowLength + Number(b.point) + insert.grains + 10 + fletch.grains * 3)
  const perDozen = shaft.dozen + insert.extra + fletch.extra
  const price = b.qty === '12' ? perDozen : Math.round(perDozen / 2 + 5)

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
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
              max={33}
              step={0.5}
              value={b.arrowLength}
              onChange={(v) => set({ arrowLength: v })}
              help="About an inch longer than your draw length."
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
              Your setup needs about a <span className="text-foreground font-bold">{spine}</span> spine. Shafts that
              come in that spine are marked "Fits".
            </p>
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Shaft">
              {shafts.map((s) => {
                const fits = (s.spines as readonly number[]).includes(spine)
                const selected = s.id === b.shaft
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => set({ shaft: s.id })}
                    className={cn(
                      'rounded-xl border-2 p-4 text-left transition-all duration-200',
                      'focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none',
                      selected ? 'border-primary bg-secondary shadow-md' : 'hover:border-accent hover:-translate-y-0.5',
                    )}
                  >
                    <span className="flex items-start justify-between gap-2">
                      <span className="font-display text-primary font-bold">{s.name}</span>
                      <span
                        className={cn(
                          'shrink-0 rounded-full px-2 py-0.5 text-xs font-bold',
                          fits ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground',
                        )}
                      >
                        {fits ? 'Fits' : 'No exact spine'}
                      </span>
                    </span>
                    <span className="text-muted-foreground mt-1 block text-sm">{s.blurb}</span>
                    <span className="text-muted-foreground mt-2 block text-xs">
                      {s.diameter} · spines {s.spines.join(', ')} · ${s.dozen} a dozen
                    </span>
                  </button>
                )
              })}
            </div>
            <OptionGroup
              label="Insert"
              value={b.insert}
              onChange={(v) => set({ insert: v })}
              choices={(Object.keys(inserts) as InsertId[]).map((k) => ({
                value: k,
                label: inserts[k].label,
                hint: inserts[k].hint,
              }))}
            />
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
            <Row label="Spine" value={String(chosenSpine)} />
            <Row label="Shaft" value={shaft.name} />
            <Row label="Length" value={`${b.arrowLength} in`} />
            <Row label="Point" value={`${b.point} gr, ${insert.label.toLowerCase()} insert`} />
            <Row label="Fletching" value={fletch.label} />
            <Row label="Arrow weight" value={`About ${grains} gr`} />
            <Row label="Price" value={`$${price} for ${b.qty}`} />
          </dl>
          {exact ? (
            <p className="flex gap-2 text-sm">
              <CheckCircle2 className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
              This shaft comes in the {spine} spine your bow needs.
            </p>
          ) : (
            <p className="flex gap-2 text-sm">
              <AlertTriangle className="text-highlight mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {shaft.name} doesn't come in a {spine} spine, so we'd use {chosenSpine}, the closest. Pick a shaft marked
              "Fits" for the best flight.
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
        <span className="font-display text-2xl font-extrabold">
          {value} <span className="text-muted-foreground text-base font-semibold">{unit}</span>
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
