import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, RotateCcw, Ruler, Target } from 'lucide-react'

import { OptionGroup } from '@/components/OptionGroup'
import { ProductCard } from '@/components/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { arrowLabel, arrowWeight, recommendArrows, sizeLabel } from '@/data/arrows'
import { getProduct, type Product } from '@/data/products'
import {
  bowLabels,
  buildProfile,
  drawLengthFromSpan,
  saveProfile,
  spineFor,
  weightRanges,
  type AgeGroup,
  type BowKind,
  type Discipline,
  type Experience,
  type FitProfile,
  type QuizAnswers,
  type WeightRange,
} from '@/lib/fit'
import { usePageTitle } from '@/lib/usePageTitle'

const screens = ['Your shooting', 'About you', 'Your measurements'] as const

type Draft = Partial<Omit<QuizAnswers, 'drawLength'>> & {
  lengthMode?: 'span' | 'known'
  lengthInput?: string
}

/** Turns the draw length box into inches, or null when it is empty or out of range. */
function readDrawLength(d: Draft): number | null {
  const n = Number(d.lengthInput)
  if (!d.lengthInput || Number.isNaN(n)) return null
  if (d.lengthMode === 'span') return n >= 40 && n <= 90 ? drawLengthFromSpan(n) : null
  return n >= 14 && n <= 34 ? Math.round(n * 2) / 2 : null
}

export default function Quiz() {
  usePageTitle('TrueFit Quiz')
  const [step, setStep] = useState(0)
  const [d, setD] = useState<Draft>({})
  const [result, setResult] = useState<FitProfile | null>(null)
  const set = (patch: Partial<Draft>) => setD((prev) => ({ ...prev, ...patch }))

  const drawLength = readDrawLength(d)
  const ready = [
    Boolean(d.discipline && d.bow),
    Boolean(d.experience && d.age),
    Boolean(drawLength && d.weightRange),
  ]

  function next() {
    if (!ready.at(step)) return
    if (step < screens.length - 1) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const answers = { ...d, drawLength } as QuizAnswers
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
              onChange={(v) => set({ discipline: v })}
              choices={[
                { value: 'target', label: 'Target', hint: 'Paper or foam targets at a range' },
                { value: '3d', label: '3D', hint: 'Life-size foam animals on a course' },
                { value: 'hunting', label: 'Hunting', hint: 'Deer, turkey and other game' },
                { value: 'fun', label: 'Just for fun', hint: 'Backyard and casual shooting' },
              ]}
            />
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
                    type="number"
                    inputMode="decimal"
                    min={40}
                    max={90}
                    placeholder="For example 70"
                    value={d.lengthInput ?? ''}
                    onChange={(e) => set({ lengthInput: e.target.value })}
                  />
                  {d.lengthInput && !drawLength && (
                    <p className="text-destructive text-sm">Enter an arm span between 40 and 90 inches.</p>
                  )}
                  {drawLength && (
                    <p className="text-sm font-semibold">Your draw length is about {drawLength} in.</p>
                  )}
                </div>
              )}
              {d.lengthMode === 'known' && (
                <div className="bg-secondary space-y-3 rounded-lg p-4">
                  <Label htmlFor="draw">Draw length, in inches</Label>
                  <Input
                    id="draw"
                    type="number"
                    inputMode="decimal"
                    min={14}
                    max={34}
                    step={0.5}
                    placeholder="For example 28"
                    value={d.lengthInput ?? ''}
                    onChange={(e) => set({ lengthInput: e.target.value })}
                  />
                  {d.lengthInput && !drawLength && (
                    <p className="text-destructive text-sm">Enter a draw length between 14 and 34 inches.</p>
                  )}
                </div>
              )}
            </div>

            <OptionGroup<WeightRange>
              label="6. How heavy is your bow?"
              help="Draw weight is how hard the bow is to pull back, in pounds. It's usually printed on the lower limb. It's the biggest factor in picking the right spine."
              value={d.weightRange}
              onChange={(v) => set({ weightRange: v })}
              columns={3}
              choices={weightRanges.map((w) => ({ value: w.value, label: w.label }))}
            />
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
    { label: 'Draw length', value: `${profile.drawLength} in`, note: 'How far you pull the string back' },
    {
      label: hadBow ? 'Your draw weight' : 'Recommended draw weight',
      value: `About ${profile.drawWeight} lb`,
      note: hadBow ? 'From the range you picked' : 'A safe starting weight you can build on',
    },
    {
      label: 'Arrow length',
      value: `${profile.arrowLength} in`,
      note:
        profile.bow === 'compound'
          ? 'About an inch under your draw length, since the rest sits behind the riser'
          : 'About your draw length, so the point clears the riser',
    },
    {
      label: 'Starting arrow spine',
      value: String(profile.spine),
      note: `For ${profile.pointWeight} gr points. Lower numbers are stiffer.`,
    },
  ]

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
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
        Sized the way Easton's charts work, for a {profile.drawWeight} lb {bowLabels[profile.bow].toLowerCase()} and{' '}
        {profile.arrowLength} in arrows. Fat indoor shafts are sized for the heavy points they shoot.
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

function RealArrows({ profile }: { profile: FitProfile }) {
  const picks = recommendArrows(profile, profile.discipline, spineFor)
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
              to={`/shop/${model.id}`}
              className="hover-lift bg-card focus-visible:ring-ring/50 group block h-full rounded-xl border p-5 shadow-sm focus-visible:ring-[3px] focus-visible:outline-none"
            >
              <div className="flex flex-wrap items-center gap-2">
                {i === 0 && <Badge variant="accent">Closest fit</Badge>}
                <Badge variant="secondary">{model.material}</Badge>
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
