import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  MessageCircle,
  Phone,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import { asset } from '@/lib/paths';
import ProductCard from '@/components/ProductCard';
import { company, stats } from '@/data/company';
import { lines, products } from '@/data/products';
import { applications } from '@/data/applications';

const featured = products.filter((p) => p.featured).slice(0, 6);

export default function HomePage() {
  return (
    <>
      {/* ───────────────── Hero ───────────────── */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-ink text-white">
        <img
          src={asset('/images/hero.jpg')}
          alt="SSAT fan manufacturing facility"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        <div className="bg-grid absolute inset-0 opacity-30" aria-hidden="true" />

        <div className="container-x relative py-24">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/75 backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-400" />
              Est. {company.founded} · {company.short} · Made in Egypt
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-7 max-w-3xl font-display text-5xl font-bold leading-[1.04] tracking-tight md:text-6xl lg:text-7xl">
              Breathing air.
              <br />
              <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-aqua-400 bg-clip-text text-transparent">
                Keeping health.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
              {company.fullName} manufactures energy-efficient fans, fan boxes and HVAC
              units — engineered by a team with over 30 years of experience in air
              conditioning and ventilation.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/products" className="btn-primary">
                Explore products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────── Stats ───────────────── */}
      <section className="border-b border-mist-200 bg-white">
        <div className="container-x grid grid-cols-2 gap-8 py-10 md:grid-cols-4 md:py-12">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <div className="text-center md:text-left">
                <p className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1.5 text-sm text-ink/50">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────────── Product lines ───────────────── */}
      <section className="section bg-mist">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">What we make</p>
            <h2 className="section-title mt-3">Two specialized product lines</h2>
            <p className="section-lead">
              From high-temperature extract fans to evaporative cooling systems — every
              unit is designed, tested and manufactured under one roof in 6th of October
              City.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {lines.map((line, i) => (
              <Reveal key={line.slug} delay={i * 140}>
                <Link
                  href={`/products#${line.slug}`}
                  className="group block overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_-30px_rgba(8,16,25,0.35)] transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative h-60 overflow-hidden md:h-72">
                    <img
                      src={line.image}
                      alt={line.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink backdrop-blur">
                      {line.kicker}
                    </span>
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                      {line.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-brand-600">
                      {line.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">
                      {line.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-brand-600">
                      Explore the line
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── Featured products ───────────────── */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Featured products</p>
                <h2 className="section-title mt-3">Engineered for real-world duties</h2>
              </div>
              <Link href="/products" className="btn-outline">
                All products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 100} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── Applications ───────────────── */}
      <section className="section bg-ink text-white">
        <div className="bg-grid absolute inset-x-0 h-full opacity-40" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-400" />
                  Where our products work
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
                  Applications across industries
                </h2>
              </div>
              <Link
                href="/applications"
                className="btn-ghost border-white/25 bg-white/5"
              >
                All applications
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((app, i) => {
              const Icon = app.icon;
              return (
                <Reveal key={app.slug} delay={(i % 3) * 90}>
                  <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.07]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold">{app.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">
                      {app.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────── About teaser ───────────────── */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src={asset('/images/about-factory.jpg')}
                alt="SSAT engineers inspecting a fan impeller"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            </div>
          </Reveal>

          <Reveal delay={140}>
            <p className="eyebrow">About SSAT</p>
            <h2 className="section-title mt-3">
              A new fabrication philosophy,{' '}
              <span className="text-brand-600">Made in Egypt</span>
            </h2>
            <p className="mt-5 leading-relaxed text-ink/60">
              A group of expert engineers with more than 30 years of experience worked to
              establish a new fabrication philosophy — through research, testing and
              measurement of samples and prototypes — introducing high-quality,
              state-of-the-art fan manufacturing.
            </p>
            <blockquote className="mt-6 rounded-2xl border-l-4 border-brand-500 bg-mist px-6 py-5">
              <p className="font-display text-lg font-semibold text-ink">
                “{company.tagline}”
              </p>
              <p className="mt-1 text-sm text-ink/50">
                Energy-efficient products that reduce CO₂ emissions and improve indoor air
                quality.
              </p>
            </blockquote>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn-dark">
                More about us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={company.aboutPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Download className="h-4 w-4" />
                Company profile (PDF)
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────── CTA ───────────────── */}
      <section className="pb-20 pt-4">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink via-ink-800 to-ink-700 px-8 py-14 text-center text-white md:px-16 md:py-16">
              <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
              <div
                className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight md:text-4xl">
                  Talk to our engineering team
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">
                  Send us your project requirements — air volumes, temperatures,
                  installation type — and we will help you select the right unit.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                    href={company.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp us
                  </a>
                  <a href={company.tel} className="btn-ghost">
                    <Phone className="h-4 w-4" />
                    {company.phoneDisplay}
                  </a>
                  <Link href="/contact" className="btn-ghost">
                    Contact page
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
