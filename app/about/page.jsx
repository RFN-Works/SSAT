import Link from 'next/link';
import { ArrowRight, Download, Globe, Leaf, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import { asset } from '@/lib/paths';
import { company } from '@/data/company';

const values = [
  {
    icon: Sparkles,
    title: 'Smart engineering',
    text: 'A culture of research, testing and measurement — samples, prototypes and different models validated before anything reaches production.',
  },
  {
    icon: Leaf,
    title: 'Sustainable by design',
    text: 'Energy-efficient and sustainable products that reduce carbon dioxide emissions and lower operating costs over the system lifetime.',
  },
  {
    icon: ShieldCheck,
    title: 'Healthy indoor air',
    text: 'Everything we build serves one goal: better indoor climate and air quality — breathing air, keeping health.',
  },
  {
    icon: Globe,
    title: 'Made in Egypt',
    text: 'High-quality, state-of-the-art fan manufacturing in line with the Egyptian state’s tendency to encourage local industry.',
  },
];

const facts = [
  { label: 'Founded', value: '2021' },
  { label: 'Headquarters', value: '6th of October City, Egypt' },
  { label: 'Sectors', value: 'Ventilation · HVAC' },
];

export const metadata = {
  title: 'About',
  description:
    'S.S. Air Technology (SSAT) — founded in 2021, uniting expert engineers with 30+ years of experience in air conditioning and ventilation. Made in Egypt.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A new Egyptian brand in air conditioning & ventilation"
        lead="S.S. Air Technology — Smart Sustainable Air Technology — is a manufacturing brand founded in 2021, built on decades of hands-on experience in the field."
      />

      {/* Story */}
      <section className="section bg-white">
        <div className="container-x grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <Reveal>
              <p className="eyebrow">Our story</p>
              <h2 className="section-title mt-3">From research lab to production line</h2>
              <div className="mt-6 space-y-5 leading-relaxed text-ink/65">
                <p>
                  Over the past five years, a group of expert engineers with more than 30
                  years of experience in the field of air conditioning and ventilation
                  worked to establish a new fabrication philosophy — through a lot of
                  research, testing and measuring of samples, prototypes and different
                  models.
                </p>
                <p>
                  <strong className="text-ink">Smart Fan Technology</strong> successfully
                  introduced high-quality, state-of-the-art fans —{' '}
                  <strong className="text-ink">Made in Egypt</strong> — coming with the
                  Egyptian state&apos;s tendency to encourage local industry.
                </p>
                <p>
                  Smart fan technology helps improve the indoor climate with
                  energy-efficient and sustainable products that reduce carbon dioxide
                  emissions, improve indoor air quality and achieve the best of a healthy
                  environment.
                </p>
                <p>
                  To achieve the best possible solutions, we look forward to fostering
                  close cooperation with our customers — finding the best options in terms
                  of cost-effective price, lead time and design solutions, supported by a
                  global logistical network that allows for short delivery times.
                </p>
                <p>
                  <strong className="text-ink">Forward looking:</strong> if you are looking
                  for the best ventilation solutions of tomorrow, you&apos;ve come to the
                  right place. {company.short} is your innovation partner — we will not
                  rest until you are completely satisfied, today and in the future, at home
                  and around the globe.
                </p>
              </div>
              <a
                href={company.aboutPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline mt-8"
              >
                <Download className="h-4 w-4" />
                Download company profile (PDF)
              </a>
            </Reveal>
          </div>

          <aside className="lg:col-span-2">
            <Reveal delay={140}>
              <div className="overflow-hidden rounded-3xl border border-mist-200 bg-mist">
                <img
                  src={asset('/images/about-factory.jpg')}
                  alt="Engineers inspecting a fan impeller on the SSAT production line"
                  className="h-56 w-full object-cover"
                />
                <dl className="divide-y divide-mist-200 px-6">
                  {facts.map((f) => (
                    <div key={f.label} className="flex items-center justify-between gap-4 py-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-ink/45">
                        {f.label}
                      </dt>
                      <dd className="text-right text-sm font-semibold text-ink">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex items-start gap-3 border-t border-mist-200 px-6 py-5 text-sm text-ink/60">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span className="leading-relaxed">{company.address}</span>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Pull quote */}
      <section className="bg-ink py-16 text-white md:py-20">
        <div className="container-x text-center">
          <Reveal>
            <p className="mx-auto max-w-3xl font-display text-3xl font-bold leading-snug tracking-tight md:text-4xl lg:text-[2.75rem]">
              “{company.tagline}”
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/55 md:text-base">
              The principle behind every product we design and manufacture.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-mist">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">What we stand for</p>
            <h2 className="section-title mt-3">Our values</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 100}>
                  <div className="card card-hover h-full p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400/15 to-aqua-400/15 text-brand-600">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 font-display text-base font-bold text-ink">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">{v.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-ink px-8 py-12 text-white md:flex-row md:px-12">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                  Want the full technical picture?
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/60">
                  Browse the complete product range or talk to our engineering team
                  directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/products" className="btn-primary">
                  View products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
