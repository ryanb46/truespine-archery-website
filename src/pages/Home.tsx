import { Link } from 'react-router-dom'
import { ArrowRight, Gauge, PackageCheck, RotateCw, ShieldCheck, Ruler, Wrench, Video } from 'lucide-react'

import { StockPhoto } from '@/components/StockPhoto'
import { ProductCard } from '@/components/ProductCard'
import { SignupForm } from '@/components/SignupForm'
import { Button } from '@/components/ui/button'
import { photos, type PhotoId } from '@/data/photos'
import { products } from '@/data/products'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/utils'

/** Steps with an `image` use a photo from public/; the others use a stock photo from src/data/photos.ts. */
const steps: {
  icon: typeof Ruler
  image?: { src: string; alt: string; position?: string }
  photo?: PhotoId
  title: string
  to: string
  cta: string
  body: string
}[] = [
  {
    icon: Ruler,
    image: { src: 'step-quiz.jpg', position: 'object-top', alt: 'An archer pointing to her arrow in the center of an indoor target' },
    title: 'Take the TrueFit Quiz',
    to: '/quiz',
    cta: 'Start the quiz',
    body: 'Measure your draw length at home in two minutes. We recommend a draw weight and bow class that suit you.',
  },
  {
    icon: Gauge,
    image: { src: 'step-build.jpg', alt: 'A smiling archer giving a thumbs up at an indoor tournament' },
    title: 'Build your arrows',
    to: '/builder',
    cta: 'Open the Arrow Builder',
    body: 'The Arrow Builder works out the right spine for your bow, then you choose shaft, length, points, fletching and nock.',
  },
  {
    icon: PackageCheck,
    photo: 'carbonArrows' as PhotoId,
    title: 'We build and ship',
    to: '/shop',
    cta: 'Shop arrows',
    body: 'A technician checks your build, then cuts, fletches and spin-tests every arrow and ships it ready to shoot.',
  },
]

/** Files in public/ are served from the site's base path. The hero photo is public/hero-archers.jpg. */
const base = import.meta.env.BASE_URL

const fitStats = [
  {
    value: '25+',
    label: 'Real arrows, spine-matched',
    note: 'Easton and Carbon Express models, sized from your draw weight, length and point weight.',
  },
  {
    value: '¼"',
    label: 'Cut to the quarter inch',
    note: 'Arrows cut to your draw length, so they clear the rest and fly straight.',
  },
  {
    value: '100%',
    label: 'Spin-tested',
    note: 'Every arrow is spun and checked for wobble by hand before it ships.',
  },
]

const trust = [
  { icon: RotateCw, label: 'Every arrow spin-tested' },
  { icon: ShieldCheck, label: '30-day fit guarantee' },
  { icon: Video, label: 'Free video fit check' },
  { icon: Wrench, label: 'Built by hand in our workshop' },
]

export default function Home() {
  usePageTitle()

  return (
    <>
      {/* Hero: a full-width photo behind the headline, darkened on the left so the text stays readable. */}
      <section className="bg-primary relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={`${base}hero-archers.jpg`}
            srcSet={`${base}hero-archers-960.jpg 960w, ${base}hero-archers.jpg 2000w`}
            sizes="100vw"
            alt="A line of compound archers at full draw on an indoor range"
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover object-[70%_center]"
          />
          <div
            aria-hidden="true"
            className="from-primary/90 via-primary/55 pointer-events-none to-transparent absolute inset-0 bg-gradient-to-r"
          />
          <div
            aria-hidden="true"
            className="from-primary/70 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent to-35%"
          />
        </div>
        <p className="absolute right-2 bottom-2 rounded bg-black/55 px-2 py-0.5 text-[11px] text-white">
          Photo supplied by TrueSpine Archery
        </p>
        <div className="mx-auto flex min-h-[32rem] max-w-6xl items-center px-4 py-16 sm:px-6 md:min-h-[38rem] md:py-24">
          <div className="max-w-2xl space-y-6">
            <p className="text-accent text-sm font-bold tracking-widest uppercase">Your online pro shop</p>
            <h1 className="text-4xl leading-[1.05] font-extrabold text-white sm:text-5xl lg:text-6xl">
              Arrows fitted to you, not a generic box.
            </h1>
            <p className="max-w-xl text-lg text-white/85">
              The right arrow depends on your draw length, draw weight and bow. TrueSpine does the
              spine math for you, then builds and spin-tests every arrow in our workshop.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="accent">
                <Link to="/quiz">
                  Take the TrueFit Quiz <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/70 bg-transparent text-white hover:bg-white hover:text-primary"
              >
                <Link to="/builder">Open the Arrow Builder</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip: a ribbon that scrolls left to right. Hover to pause it. */}
      <section
        aria-label="Why archers trust TrueSpine"
        className="bg-primary text-primary-foreground group/ribbon overflow-hidden"
      >
        <ul className="sr-only">
          {trust.map(({ label }) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
        <div
          className="animate-ribbon flex w-max group-hover/ribbon:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0">
              {[0, 1, 2].flatMap((rep) =>
                trust.map(({ icon: Icon, label }) => (
                  <span
                    key={`${rep}-${label}`}
                    className="group flex items-center gap-3 px-8 py-6 text-sm font-semibold whitespace-nowrap"
                  >
                    <Icon
                      className="text-accent size-5 shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
                      aria-hidden="true"
                    />
                    {label}
                    <span className="bg-accent ml-8 size-1.5 rounded-full" />
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-primary text-3xl font-extrabold sm:text-4xl">How it works</h2>
          <p className="text-muted-foreground mt-3 text-lg">
            Pro-shop fitting without the drive to a pro shop, in three steps. Tap a step to get started.
          </p>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, image, photo, title, body, to, cta }, i) => (
            <li key={title}>
              <Link
                to={to}
                className="focus-visible:ring-ring/50 block h-full rounded-xl focus-visible:ring-[3px] focus-visible:outline-none"
              >
                <div className="group hover-lift bg-card relative h-full overflow-hidden rounded-xl border shadow-sm">
                  <div className="aspect-[16/9] overflow-hidden">
                    {image ? (
                      <img
                        src={`${base}${image.src}`}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          'bg-secondary h-full w-full object-cover transition-transform duration-500 group-hover:scale-105',
                          image.position,
                        )}
                      />
                    ) : (
                      photo && (
                        <StockPhoto
                          photo={photos[photo]}
                          sizes="(min-width: 768px) 33vw, 100vw"
                          imgClassName="transition-transform duration-500 group-hover:scale-105"
                        />
                      )
                    )}
                  </div>
                  <div className="p-6">
                  <span className="bg-secondary text-primary group-hover:bg-accent mb-4 inline-flex size-12 items-center justify-center rounded-full transition-colors duration-300">
                    <Icon className="size-6 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                  </span>
                  <p className="text-highlight text-xs font-bold tracking-widest uppercase">Step {i + 1}</p>
                  <h3 className="mt-1 text-xl font-bold">{title}</h3>
                  <p className="text-muted-foreground mt-2">{body}</p>
                  <p className="text-primary group-hover:text-highlight mt-4 inline-flex items-center gap-1 font-bold transition-colors">
                    {cta}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Why fit matters: three numbers that show the value at a glance. */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="max-w-2xl">
            <p className="text-accent text-sm font-bold tracking-widest uppercase">Why fit matters</p>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              The wrong arrow misses, even with perfect form.
            </h2>
            <p className="mt-3 text-lg text-white/80">
              An arrow that's too stiff or too weak for your bow bends the wrong way and flies off to the side. Most
              starter arrows come in one size. Ours are built for you.
            </p>
          </div>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {fitStats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/15 bg-white/5 p-6 transition-colors duration-300 hover:border-[var(--target-gold)] hover:bg-white/10"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-accent text-5xl font-extrabold">{s.value}</dd>
                <dd className="mt-2 text-lg font-bold text-white">{s.label}</dd>
                <dd className="mt-1 text-sm text-white/75">{s.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Product preview */}
      <section className="bg-muted/60 border-y">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-primary text-3xl font-extrabold sm:text-4xl">What we'll sell</h2>
              <p className="text-muted-foreground mt-3 text-lg">
                Custom arrows first, plus beginner bundles and the accessories that go with them.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/shop">
                See the shop preview <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Signup */}
      <section id="signup" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-primary text-3xl font-extrabold sm:text-4xl">Get early access</h2>
            <p className="text-muted-foreground text-lg">
              We're getting the workshop ready. Join the list and be first to try the TrueFit Quiz
              and Arrow Builder, with a launch discount on your first dozen.
            </p>
            <ul className="text-muted-foreground space-y-2">
              <li>• One launch email, then archery tips you can actually use</li>
              <li>• Your info is only used for TrueSpine, never sold</li>
            </ul>
          </div>
          <SignupForm />
        </div>
      </section>
    </>
  )
}
