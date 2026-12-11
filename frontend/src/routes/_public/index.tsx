import {
  ArrowRight,
  CalendarCheck,
  Camera,
  CheckCircle2,
  Cpu,
  Laptop,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Tablet,
  TrendingUp,
  UserCheck,
  Wallet,
} from 'lucide-react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { CategoryCard, ProductGrid, SearchBar } from '#/components/marketplace'
import { Badge, Button, Card, CardContent } from '#/components/ui'
import { useProducts } from '#/hooks/useProducts'
import { EQUIPMENT_CATEGORIES } from '#/lib/constants'

export const Route = createFileRoute('/_public/')({
  component: HomePage,
})

const howItWorksSteps = [
  {
    step: '01',
    title: 'Discover & Compare',
    description:
      'Search verified laptops, cameras, lenses, and workstations by location, specs, and daily rate.',
    icon: <Search className="h-5 w-5" aria-hidden="true" />,
  },
  {
    step: '02',
    title: 'Reserve Your Dates',
    description:
      'Choose your rental window, review included accessories and deposit terms, and request a booking.',
    icon: <CalendarCheck className="h-5 w-5" aria-hidden="true" />,
  },
  {
    step: '03',
    title: 'Create, Build & Return',
    description:
      'Pick up or receive your gear, complete your project on schedule, and return it hassle-free.',
    icon: <CheckCircle2 className="h-5 w-5" aria-hidden="true" />,
  },
] as const

const renterBenefits = [
  {
    title: 'Zero Heavy Upfront Cost',
    description:
      'Access flagship workstations and cinema gear for projects without committing thousands upfront.',
    icon: <Wallet className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: 'Try Before You Buy',
    description:
      'Test specific hardware configurations or camera systems in real-world workflows before purchasing.',
    icon: <Sparkles className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: 'Flexible Rental Windows',
    description:
      'Rent for a weekend shoot, a semester, or a multi-week sprint with transparent daily pricing.',
    icon: <CalendarCheck className="h-5 w-5" aria-hidden="true" />,
  },
] as const

const ownerBenefits = [
  {
    title: 'Monetize Idle Hardware',
    description:
      'Turn underused laptops, lenses, and studio peripherals into a steady secondary income stream.',
    icon: <TrendingUp className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: 'Full Listing Control',
    description:
      'Set your own daily rental rate, security deposit, availability calendar, and included accessories.',
    icon: <CheckCircle2 className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: 'Dedicated Owner Tools',
    description:
      'Track active bookings, review renter requests, and manage your equipment catalog from one portal.',
    icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
  },
] as const

function HomePage() {
  const navigate = useNavigate()
  const { products, isLoading, error, refetch } = useProducts({ perPage: 6 })

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="space-y-6 lg:col-span-7">
            <Badge variant="primary" className="px-3 py-1">
              Peer-to-Peer Technology Equipment Marketplace
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-brand-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Rent the Technology You Need.{' '}
              <span className="text-accent-600">Without Buying It.</span>
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
              Access premium laptops, cameras, tablets, and more. Rent smarter,
              spend less.
            </p>

            <div className="pt-2">
              <SearchBar
                onSubmit={({ query, category, location }) => {
                  void navigate({
                    to: '/explore',
                    search: {
                      q: query || undefined,
                      category: category !== 'all' ? category : undefined,
                      location: location || undefined,
                    },
                  })
                }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="h-4 w-4 text-accent-600"
                  aria-hidden="true"
                />
                Verified Equipment Specs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-accent-600" aria-hidden="true" />
                Transparent Security Deposits
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UserCheck
                  className="h-4 w-4 text-accent-600"
                  aria-hidden="true"
                />
                Built for Renters &amp; Owners
              </span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-border-subtle bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 p-6 text-white shadow-modal sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-200">
                  Hardware Catalog
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white">
                  8 Categories
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
                  <Laptop
                    className="h-6 w-6 text-accent-200"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-semibold">Laptops</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    MacBooks &amp; Workstations
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
                  <Camera
                    className="h-6 w-6 text-accent-200"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-semibold">Cameras</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Mirrorless &amp; Cinema
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
                  <Tablet
                    className="h-6 w-6 text-accent-200"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-semibold">Tablets</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Creative &amp; Pro Slates
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
                  <Cpu className="h-6 w-6 text-accent-200" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold">Mini PCs</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Compact Compute Power
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                <span className="text-xs text-slate-200">
                  Ready to browse available gear?
                </span>
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-accent-200"
                >
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Popular Categories
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Browse equipment across specialized hardware categories.
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 hover:text-accent-700"
          >
            View all categories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EQUIPMENT_CATEGORIES.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      {/* Featured Equipment */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Featured Equipment
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Live listings supplied by verified equipment owners.
            </p>
          </div>
          <Link to="/explore">
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Explore Marketplace
            </Button>
          </Link>
        </div>

        <div className="mt-8">
          <ProductGrid
            products={products}
            isLoading={isLoading}
            error={error}
            onRetry={refetch}
            emptyTitle="No products available yet."
            emptyDescription="Featured equipment will appear here once owners publish listings and the Laravel backend is connected."
            emptyAction={
              <Link to="/owner/listings/new">
                <Button variant="primary" size="sm">
                  List Your Equipment
                </Button>
              </Link>
            }
          />
        </div>
      </section>

      {/* How RentByte Works */}
      <section
        id="how-it-works"
        className="border-y border-border-subtle bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="info">Simple Workflow</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              How RentByte Works
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              A clear, predictable rental process designed for students,
              freelancers, and production teams.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {howItWorksSteps.map((item) => (
              <Card key={item.step} className="relative">
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                      {item.icon}
                    </div>
                    <span className="font-display text-2xl font-bold text-slate-200">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits for Renters & Owners */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardContent className="space-y-6">
              <div>
                <Badge variant="info">For Renters</Badge>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  Equip Every Project Without Overpaying
                </h3>
              </div>
              <div className="space-y-5">
                {renterBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-600">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        {benefit.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-6">
              <div>
                <Badge variant="primary">For Owners</Badge>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  Put Idle Technology to Work
                </h3>
              </div>
              <div className="space-y-5">
                {ownerBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-800">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        {benefit.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust & Safety */}
      <section
        id="trust-safety"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <Card className="bg-white">
          <CardContent className="grid gap-8 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Condition &amp; Accessory Clarity
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Every listing documents condition grades, technical specs, and
                included accessories upfront.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Account &amp; Listing Moderation
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Dedicated administrative review workflows keep marketplace
                listings accurate and reliable.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Structured Dispute Resolution
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Transparent booking records and dispute tracking protect both
                renters and equipment owners.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Become an Owner CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-950 px-6 py-10 text-white shadow-card sm:px-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Have unused laptops, cameras, or studio gear?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Create an owner account to list your equipment, set daily rates,
              and manage rental bookings from your dashboard.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/register">
              <Button variant="secondary" size="lg">
                Become an Owner
              </Button>
            </Link>
            <Link to="/explore">
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                Browse Equipment
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
