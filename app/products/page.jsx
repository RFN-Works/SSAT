import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { company } from '@/data/company';
import { getProductsByLine, lines } from '@/data/products';

export const metadata = {
  title: 'Products',
  description:
    'SSAT product range — Smart Fan Technology (centrifugal fans, fan boxes, plug fans, axial fans) and Clima Green (IDEC, AHUs, packaged cooling units).',
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Two product lines, one standard: efficiency"
        lead="Every unit is designed for a specific duty — pick a line, open any product for real specs and the official catalog."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          {lines.map((l) => (
            <a key={l.slug} href={`#${l.slug}`} className="btn-ghost">
              {l.name}
            </a>
          ))}
        </div>
      </PageHeader>

      {lines.map((line) => {
        const items = getProductsByLine(line.slug);
        return (
          <section key={line.slug} id={line.slug} className="section scroll-mt-24 bg-white">
            <div className="container-x">
              <Reveal>
                <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-ink text-white lg:grid-cols-2">
                  <div className="relative h-56 lg:h-full lg:min-h-[300px]">
                    <img
                      src={line.image}
                      alt={line.name}
                      className="absolute inset-0 h-full w-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/60 lg:to-ink" />
                  </div>
                  <div className="p-8 lg:py-10 lg:pl-4 lg:pr-12">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
                      {line.kicker}
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
                      {line.name}
                    </h2>
                    <p className="mt-1.5 text-sm font-semibold text-brand-400">
                      {line.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-white/60 md:text-base">
                      {line.description}
                    </p>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-white/40">
                      {items.length} products in this line
                    </p>
                  </div>
                </div>
              </Reveal>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p, i) => (
                  <Reveal key={p.slug} delay={(i % 3) * 90} className="h-full">
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="pb-20">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-mist-200 bg-mist px-8 py-12 text-center md:flex-row md:text-left">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
                  Not sure which unit fits your project?
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/60">
                  Send us the required air volume and application — our engineers will
                  recommend the right configuration.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
                <Link href="/applications" className="btn-outline">
                  See applications
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
