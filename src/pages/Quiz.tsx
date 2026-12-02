import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, RotateCcw, Ruler, Target } from 'lucide-react'

import { OptionGroup } from '@/components/OptionGroup'
import { ProductCard } from '@/components/ProductCard'
import { StockPhoto } from '@/components/StockPhoto'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { arrowLabel, arrowWeight, recommendArrows, sizeLabel } from '@/data/arrows'
import { photos } from '@/data/photos'
import { arrowPhoto, getProduct, type Product } from '@/data/products'
import {
  bowLabels,
  buildProfile,
  drawLengthFromSpan,
  formatInches,
  parseInches,
  pointChoices,
  saveProfile,
  spineFor,
  usesFor,
  type AgeGroup,
  type BowKind,
  type Discipline,
  type Experience,
  type FitProfile,
  type QuizAnswers,
  type Venue,
} from '@/lib/fit'
import { usePageTitle } from '@/lib/usePageTitle'

const screens = ['Your shooting', 'About you', 'Your measurements'] as const

type Draft = Partial<Omit<QuizAnswers, 'drawLength' | 'drawWeight' | 'pointWeight'>> & {
  /** Grains as a string, or 'auto' to let us pick. */
  point?: string
  lengthMode?: 'span' | 'known'
  lengthInput?: string
  weightInput?: string
  weightUnsure?: boolean
}

/** Turns the bow weight box into pounds, or null when it is empty or out of range. */
function readDrawWeight(d: Draft): number | null {
  const n = Number(d.weightInput)
  if (!d.weightInput || Number.isNaN(n)) return null
  return n >= 10 && n <= 90 ? Math.round(n) : null
}

/** Turns the draw length box into inches, or null when it is empty or out of range. */
function readDrawLength(d: Draft): number | null {
  // Accepts quarter inches typed either way: "29 1/4" or "29.25".
  const n = parseInches(d.lengthInput)
  if (n === null) return null
  if (d.lengthMode === 'span') return n >= 40 && n <= 90 ? drawLengthFromSpan(n) : null
  return n >= 14 && n <= 34 ? n : null
}

export default function Quiz() {
  usePageTitle('TrueFit Quiz')
  const [step, setStep] = useState(0)
  const [d, setD] = useState<Draft>({})
  const [result, setResult] = useState<FitProfile | null>(null)
  const set = (patch: Partial<Draft>) => setD((prev) => ({ ...prev, ...patch }))

  const drawLength = readDrawLength(d)
  const drawWeight = readDrawWeight(d)
  const noBow = d.bow === 'none'
  const ready = [
    Boolean(d.discipline && d.bow && (d.discipline !== 'target' || d.venue)),
    Boolean(d.experience && d.age),
    Boolean(drawLength && (drawWeight || d.weightUnsure || noBow)),
  ]

  function next() {
    if (!ready.at(step)) return
    if (step < screens.length - 1) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const pointWeight = d.experience === '3-plus' && d.point && d.point !== 'auto' ? Number(d.point) : undefined
    const answers = {
      ...d,
      drawLength,
      drawWeight: d.weightUnsure || noBow ? null : drawWeight,
      pointWeight,
    } as QuizAnswers
    const profile = buildProfile(answers)
    saveProfile(profile)
    setResult(profile)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function restart() {
    setD({})
    setStep(0)
    setResult(null)
  }

  if (result) return <Results profile={result} hadBow={d.bow !== 'none'} onRestart={restart} />

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
      <div className="mb-8 aspect-[21/9] overflow-hidden rounded-xl border shadow-sm">
        <StockPhoto photo={photos.fieldRange} sizes="(min-width: 768px) 768px, 100vw" credit eager />
      </div>
      <p className="text-highlight text-sm font-bold tracking-widest uppercase">TrueFit Quiz</p>
      <h1 className="text-primary mt-2 text-3xl font-extrabold sm:text-4xl">Find your fit in about 2 minutes</h1>
      <p className="text-muted-foreground mt-2">
        Six questions on three short screens. We'll recommend your draw weight, arrow length and arrow spine.
      </p>

      {/* Progress */}
      <div className="mt-8">
        <div className="text-muted-foreground flex justify-between text-sm font-semibold">
          <span>
            Step {step + 1} of {screens.length}: {screens.at(step)}
          </span>
          <span>{Math.round(((step + 1) / screens.length) * 100)}%</span>
        </div>
        <div
          className="bg-secondary mt-2 h-2.5 overflow-hidden rounded-full"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={screens.length}
          aria-valuenow={step + 1}
          aria-label="Quiz progress"
        >
          <div
            className="bg-accent h-full rounded-full transition-all duration-500"
            style={{ width: `${((step + 1) / screens.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-card mt-8 space-y-8 rounded-xl border p-5 shadow-sm sm:p-8">
        {step === 0 && (
          <>
            <OptionGroup<Discipline>
              label="1. What do you want to shoot?"
              value={d.discipline}
              onChange={(v) => set({ discipline: v, venue: v === 'target' ? d.venue : undefined, point: undefined })}
              choices={[
                { value: 'target', label: 'Target', hint: 'Paper or foam targets at a range' },
                { value: '3d', label: '3D', hint: 'Life-size foam animals on a course' },
                { value: 'hunting', label: 'Hunting', hint: 'Deer, turkey and other game' },
                { value: 'fun', label: 'Just for fun', hint: 'Backyard and casual shooting' },
              ]}
            />
            {d.discipline === 'target' && (
              <div className="bg-secondary space-y-2 rounded-lg p-4">
                <Label htmlFor="venue" className="font-display text-primary text-lg font-bold">
                  Indoor or outdoor?
                </Label>
                <p className="text-muted-foreground text-sm">
                  Indoor spots at 18 m favor fat shafts that catch the line. Outdoor distances favor skinny shafts
                  that beat the wind.
                </p>
                <select
                  id="venue"
                  value={d.venue ?? ''}
                  onChange={(e) => set({ venue: (e.target.value || undefined) as Venue | undefined, point: undefined })}
                  className="border-input bg-card focus-visible:ring-ring/50 h-12 w-full rounded-lg border-2 px-3 text-base font-semibold focus-visible:ring-[3px] focus-visible:outline-none"
                >
                  <option value="">Choose one</option>
                  <option value="indoor">Indoor target (18 m spots, leagues)</option>
                  <option value="outdoor">Outdoor target (field, 30 to 70 m)</option>
                  <option value="both">Both, one setup for the whole year</option>
                </select>
              </div>
            )}
            <OptionGroup<BowKind>
              label="2. What bow do you have?"
              value={d.bow}
              onChange={(v) => set({ bow: v })}
              choices={[
                { value: 'recurve', label: 'Recurve', hint: 'Limbs curve away at the tips' },
                { value: 'compound', label: 'Compound', hint: 'Has wheels (cams) and cables' },
                { value: 'traditional', label: 'Traditional or longbow', hint: 'Simple wood bow' },
                { value: 'none', label: "I don't have one yet", hint: "We'll recommend one" },
              ]}
            />
          </>
        )}

        {step === 1 && (
          <>
            <OptionGroup<Experience>
              label="3. How long have you been shooting?"
              value={d.experience}
              onChange={(v) => set({ experience: v })}
              choices={[
                { value: 'new', label: 'Brand new' },
                { value: 'under-1', label: 'Under a year' },
                { value: '1-3', label: '1 to 3 years' },
                { value: '3-plus', label: '3 years or more' },
              ]}
            />
            {d.experience === '3-plus' && d.discipline && (
              <div className="bg-secondary rounded-lg p-4">
                <OptionGroup<string>
                  label="Pick your point weight"
                  help="Since you've been shooting a while, choose the point (the tip of the arrow) you like, in grains. A heavier point makes the arrow act weaker, so we size a stiffer spine to match. Skip it and we'll pick one."
                  columns={4}
                  value={d.point ?? 'auto'}
                  onChange={(v) => set({ point: v })}
                  choices={[
                    { value: 'auto', label: 'Pick for me' },
                    ...pointChoices(d.discipline, d.venue).map((g) => ({ value: String(g), label: `${g} gr` })),
                  ]}
                />
              </div>
            )}
            <OptionGroup<AgeGroup>
              label="4. Who is the archer?"
              value={d.age}
              onChange={(v) => set({ age: v })}
              columns={3}
              choices={[
                { value: 'youth', label: 'Youth', hint: 'Under 12' },
                { value: 'teen', label: 'Teen', hint: '12 to 17' },
                { value: 'adult', label: 'Adult', hint: '18 and up' },
              ]}
            />
          </>
        )}

        {step === 2 && (
          <>
            <div className="space-y-3">
              <OptionGroup<'span' | 'known'>
                label="5. Your draw length"
                help="Draw length is how far you pull the string back, in inches. It sets how long your arrows should be."
                value={d.lengthMode}
                onChange={(v) => set({ lengthMode: v, lengthInput: '' })}
                choices={[
                  { value: 'span', label: 'Measure it now', hint: 'Takes 30 seconds' },
                  { value: 'known', label: 'I already know it' },
                ]}
              />
              {d.lengthMode === 'span' && (
                <div className="bg-secondary space-y-3 rounded-lg p-4">
                  <p className="flex gap-2 text-sm">
                    <Ruler className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    Stand with your arms straight out to the sides, palms forward. Have someone measure from the tip
                    of one middle finger to the other. We divide that by 2.5.
                  </p>
                  <Label htmlFor="span">Arm span, in inches</Label>
                  <Input
                    id="span"
                    type="text"
                    autoComplete="off"
                    placeholder="For example 70 or 70 1/2"
                    value={d.lengthInput ?? ''}
                    onChange={(e) => set({ lengthInput: e.target.value })}
                  />
                  {d.lengthInput && !drawLength && (
                    <p className="text-destructive text-sm">Enter an arm span between 40 and 90 inches.</p>
                  )}
                  {drawLength && (
                    <p className="text-sm font-semibold">Your draw length is about {formatInches(drawLength)} in.</p>
                  )}
                </div>
              )}
              {d.lengthMode === 'known' && (
                <div className="bg-secondary space-y-3 rounded-lg p-4">
                  <Label htmlFor="draw">Draw length, in inches</Label>
                  <p id="draw-help" className="text-muted-foreground text-sm">
                    Quarter inches are fine. Type 29 1/4 or 29.25.
                  </p>
                  <Input
                    id="draw"
                    type="text"
                    autoComplete="off"
                    aria-describedby="draw-help"
                    placeholder="For example 28 or 29 1/4"
                    value={d.lengthInput ?? ''}
                    onChange={(e) => set({ lengthInput: e.target.value })}
                  />
                  {d.lengthInput && !drawLength && (
                    <p className="text-destructive text-sm">
                      Enter a draw length between 14 and 34 inches, like 28, 29 1/4 or 29.25.
                    </p>
                  )}
                  {drawLength && (
                    <p className="text-sm font-semibold">Got it: {formatInches(drawLength)} in.</p>
                  )}
                </div>
              )}
            </div>

            {noBow ? (
              <p className="bg-secondary rounded-lg p-4 text-sm">
                <span className="font-semibold">6. Bow weight: </span>
                you don't have a bow yet, so we'll recommend a safe starting draw weight.
              </p>
            ) : (
              <div className="space-y-3">
                <Label htmlFor="weight" className="font-display text-primary text-lg font-bold">
                  6. How heavy is your bow?
                </Label>
                <p className="text-muted-foreground text-sm">
                  Draw weight is how hard the bow is to pull back, in pounds. It's usually printed on the lower limb.
                  On a compound, use the peak weight. It's the biggest factor in picking the right spine.
                </p>
                <div className="flex items-center gap-3">
                  <Input
                    id="weight"
                    type="number"
                    inputMode="numeric"
                    min={10}
                    max={90}
                    placeholder="For example 60"
                    disabled={d.weightUnsure}
                    value={d.weightInput ?? ''}
                    onChange={(e) => set({ weightInput: e.target.value })}
                    className="max-w-40"
                  />
                  <span className="font-semibold">lb</span>
                </div>
                {d.weightInput && !drawWeight && !d.weightUnsure && (
                  <p className="text-destructive text-sm">Enter a draw weight between 10 and 90 pounds.</p>
                )}
                <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    className="accent-primary size-5"
                    checked={Boolean(d.weightUnsure)}
                    onChange={(e) => set({ weightUnsure: e.target.checked })}
                  />
                  I'm not sure. Recommend a starting weight for me.
                </label>
              </div>
            )}
          </>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <Button variant="outline" size="lg" onClick={() => setStep(step - 1)} disabled={step === 0}>
          <ArrowLeft /> Back
        </Button>
        <Button variant="accent" size="lg" onClick={next} disabled={!ready.at(step)}>
          {step === screens.length - 1 ? 'See my results' : 'Next'} <ArrowRight />
        </Button>
      </div>
      {!ready.at(step) && (
        <p className="text-muted-foreground mt-3 text-right text-sm">Answer both questions to continue.</p>
      )}
    </section>
  )
}

/** Picks up to three other products that go with the fit. */
function matches(p: FitProfile, hadBow: boolean): Product[] {
  const ids: string[] = []
  if (!hadBow && p.bow === 'recurve') ids.push('new-archer-recurve-bundle')
  if (p.discipline === 'hunting') ids.push('hunting-arrow-half-dozen', 'fixed-broadheads')
  else ids.push('custom-carbon-dozen', 'target-points')
  ids.push('field-points')
  return ids
    .map((id) => getProduct(id))
    .filter((x): x is Product => Boolean(x))
    .slice(0, 3)
}

function Results({ profile, hadBow, onRestart }: { profile: FitProfile; hadBow: boolean; onRestart: () => void }) {
  const stats = [
    { label: 'Draw length', value: `${formatInches(profile.drawLength)} in`, note: 'How far you pull the string back' },
    {
      label: hadBow ? 'Your draw weight' : 'Recommended draw weight',
      value: `About ${profile.drawWeight} lb`,
      note: hadBow ? 'The weight you entered' : 'A safe starting weight you can build on',
    },
    {
      label: 'Arrow length',
      value: `${formatInches(profile.arrowLength)} in`,
      note:
        profile.bow !== 'compound'
          ? 'About your draw length, so the point clears the riser'
          : profile.arrowLength >= profile.drawLength
            ? 'Indoor length: longer, so the arrow sits back on a blade rest'
            : 'About an inch under your draw length, since the rest sits behind the riser',
    },
    {
      label: 'Starting arrow spine',
      value: String(profile.spine),
      note: `For ${profile.pointChosen ? 'the ' : ''}${profile.pointWeight} gr points${profile.pointChosen ? ' you picked' : ''}. Lower numbers are stiffer.`,
    },
  ]

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
      {/* A small celebration: an arrow flies into the gold, then the fit summary. */}
      <div
        role="status"
        className="bg-primary text-primary-foreground animate-in fade-in zoom-in-95 mb-10 flex flex-col items-center gap-5 rounded-2xl p-6 text-center shadow-lg duration-500 sm:flex-row sm:p-8 sm:text-left"
      >
        <BullseyeHit />
        <div>
          <p className="text-accent text-sm font-bold tracking-widest uppercase">Bullseye</p>
          <p className="font-display mt-1 text-3xl font-extrabold text-white sm:text-4xl">Your fit is ready!</p>
          <p className="mt-2 text-white/80">
            {profile.spine} spine · {formatInches(profile.arrowLength)} in arrows · {profile.drawWeight} lb{' '}
            {bowLabels[profile.bow].toLowerCase()} · {profile.pointWeight} gr points
          </p>
        </div>
      </div>
      <p className="text-highlight text-sm font-bold tracking-widest uppercase">Your TrueFit results</p>
      <h1 className="text-primary mt-2 text-3xl font-extrabold sm:text-4xl">
        {hadBow ? `Your ${bowLabels[profile.bow].toLowerCase()} fit` : `We recommend a ${bowLabels[profile.bow].toLowerCase()}`}
      </h1>
      <p className="text-muted-foreground mt-2 max-w-2xl">
        A starting point based on shop rules of thumb. A technician checks every real order before it's built.
      </p>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="hover-lift bg-card rounded-xl border p-5 shadow-sm">
            <dt className="text-muted-foreground text-sm font-semibold">{s.label}</dt>
            <dd className="font-display text-primary mt-1 text-3xl font-extrabold">{s.value}</dd>
            <dd className="text-muted-foreground mt-1 text-xs">{s.note}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg" variant="accent">
          <Link to="/builder">
            <Target /> Build my arrows
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/#signup">Email me my results</Link>
        </Button>
        <Button size="lg" variant="ghost" onClick={onRestart}>
          <RotateCcw /> Retake the quiz
        </Button>
      </div>
      <p className="text-muted-foreground mt-2 text-sm">
        Your results are saved in this browser, so the Arrow Builder starts from them.
      </p>

      <h2 className="text-primary mt-12 text-2xl font-extrabold">Real arrows that fit you</h2>
      <p className="text-muted-foreground mt-2 max-w-2xl">
        Sized the way Easton's charts work, for a {profile.drawWeight} lb {bowLabels[profile.bow].toLowerCase()},{' '}
        {formatInches(profile.arrowLength)} in arrows{profile.venue ? `, ${venueLabels[profile.venue]}` : ''}
        {profile.level ? ` and ${profile.level === 'beginner' ? 'a newer archer' : `an ${profile.level} archer`}` : ''}.{' '}
        {profile.pointChosen
          ? `Every arrow is sized for your ${profile.pointWeight} gr points. Click one to pick your fletching.`
          : 'Fat indoor shafts are sized for the heavy points they shoot. Click an arrow to pick your fletching.'}
      </p>
      <RealArrows profile={profile} />

      <h2 className="text-primary mt-12 text-2xl font-extrabold">Also picked for your fit</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {matches(profile, hadBow).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}

/** A 10-ring target in the official colors with an arrow that flies into the gold. */
function BullseyeHit() {
  const rings = ['--target-white', '--target-black', '--target-blue', '--target-red', '--target-gold']
  return (
    <svg viewBox="0 0 120 120" className="size-28 shrink-0" aria-hidden="true">
      <g className="animate-target-wobble origin-center [animation-delay:0.55s]">
        {rings.map((r, i) => (
          <circle key={r} cx="60" cy="60" r={56 - i * 11} fill={`var(${r})`} stroke="#0f1b2d" strokeWidth="0.8" />
        ))}
        <circle cx="60" cy="60" r="2.5" fill="#0f1b2d" />
      </g>
      <g className="animate-arrow-in">
        <line x1="60" y1="60" x2="112" y2="8" stroke="#f5f7fa" strokeWidth="3" strokeLinecap="round" />
        <path d="M104 6 l10 -4 l-4 10 z M98 12 l12 -6 l-6 12 z" fill="var(--target-gold)" stroke="#0f1b2d" strokeWidth="0.6" />
      </g>
    </svg>
  )
}

const venueLabels: Record<Venue, string> = {
  indoor: 'shooting indoors',
  outdoor: 'shooting outdoors',
  both: 'shooting indoors and out',
}

function RealArrows({ profile }: { profile: FitProfile }) {
  const picks = recommendArrows(
    profile,
    { uses: usesFor(profile.discipline, profile.venue), level: profile.level, fixedPoint: profile.pointChosen },
    spineFor,
  )
  if (picks.length === 0) {
    return (
      <p className="bg-secondary mt-6 rounded-lg p-4 text-sm">
        None of the arrows we carry come in a {profile.spine} spine. A technician will help you pick one.{' '}
        <Link to="/#signup" className="text-primary font-semibold underline underline-offset-4">
          Join the launch list
        </Link>
        .
      </p>
    )
  }
  return (
    <>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map(({ model, size, fit, point }, i) => (
          <li key={model.id}>
            <Link
              to={`/shop/${model.id}?size=${encodeURIComponent(size.size)}&point=${point}`}
              className="hover-lift bg-card focus-visible:ring-ring/50 group block h-full overflow-hidden rounded-xl border shadow-sm focus-visible:ring-[3px] focus-visible:outline-none"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <StockPhoto
                  photo={photos[arrowPhoto(model)]}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
              <div className="flex flex-wrap items-center gap-2">
                {i === 0 && <Badge variant="accent">Closest fit</Badge>}
                <Badge variant="secondary">{model.material}</Badge>
                {model.fat && <Badge variant="outline">Fat indoor shaft</Badge>}
                {fit === 'close' && <Badge variant="outline">Close spine</Badge>}
              </div>
              <p className="font-display text-primary group-hover:text-highlight mt-3 text-lg font-bold transition-colors">
                {arrowLabel(model)}
              </p>
              <p className="text-muted-foreground mt-1 text-sm">{model.blurb}</p>
              <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <dt className="text-muted-foreground">Your size</dt>
                  <dd className="font-semibold">{sizeLabel(size)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Points</dt>
                  <dd className="font-semibold">{point} gr</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Arrow weight</dt>
                  <dd className="font-semibold">
                    About {arrowWeight(size, profile.arrowLength, point, model.frontEnds[0].grains)} gr
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Demo price</dt>
                  <dd className="font-semibold">
                    ${model.price} {model.unit}
                  </dd>
                </div>
              </dl>
              <p className="text-primary group-hover:text-highlight mt-4 text-sm font-bold transition-colors">
                Choose fletching and add to cart →
              </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
      <p className="text-muted-foreground mt-3 text-xs">
        Specs from Easton and Carbon Express published spec tables. Prices are examples. TrueSpine is a class project
        and isn't affiliated with either brand.
      </p>
    </>
  )
}
