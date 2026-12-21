import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import { company } from '@/data/company';
import { applications } from '@/data/applications';
import { getProduct } from '@/data/products';

export const metadata = {
  title: 'Applications',
  description:
    'Where SSAT products work — commercial, industrial, healthcare, kitchens, infrastructure and green buildings.',
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Applications"
        title="Where performance meets application"
        lead="From malls and kitchens to cleanrooms and pressurization systems — find your sector and see which units fit."
      />

      <section className="section bg-white">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((app, i) => {
            const Icon = app.icon;
            return (
              <Reveal key={app.slug} delay={(i % 3) * 90}>
                <div className="card card-hover flex h-full flex-col p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400/15 to-aqua-400/15 text-brand-600">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <h2 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                    {app.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/60">
                    {app.description}
                  </p>

                  <div className="mt-5 border-t border-mist-200 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/40">
                      Recommended products
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {app.products.map((slug) => {
                        const p = getProduct(slug);
                        if (!p) return null;
                        return (
                          <li key={slug}>
                            <Link
                              href={`/products/${p.slug}`}
                              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-brand-600"
                            >
                              {p.name}
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-center text-white md:px-16">
              <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
              <div
                className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight md:text-4xl">
                  Don&apos;t see your application?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">
                  Our engineers deal with custom duties every day — describe your
                  requirement and we&apos;ll tell you what fits.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                    href={company.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Discuss your project
                  </a>
                  <Link href="/products" className="btn-ghost">
                    Browse products
                    <ArrowRight className="h-4 w-4" />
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
