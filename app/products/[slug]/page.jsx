import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Cog,
  Download,
  Fan,
  FileText,
  Gauge,
  Layers,
  Leaf,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  Thermometer,
  Waves,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';

// Feature icons referenced by name from data/productDetails.js
const ICONS = {
  Wind,
  Zap,
  Ruler,
  Wrench,
  Gauge,
  Waves,
  Cog,
  Fan,
  SlidersHorizontal,
  ShieldCheck,
  Snowflake,
  Thermometer,
  Layers,
  Leaf,
};
import Reveal from '@/components/Reveal';
import ProductCard from '@/components/ProductCard';
import { company } from '@/data/company';
import {
  getProduct,
  getProductsByLine,
  lines,
  productImage,
  products,
} from '@/data/products';
import { productDetails } from '@/data/productDetails';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.name} — ${product.tagline}. ${company.fullName}.`,
  };
}

function SectionTitle({ children }) {
  return (
    <div>
      <h2 className="font-display text-xl font-bold tracking-tight text-ink md:text-2xl">
        {children}
      </h2>
      <span
        className="mt-2 block h-0.5 w-10 rounded-full bg-gradient-to-r from-brand-400 to-aqua-400"
        aria-hidden="true"
      />
    </div>
  );
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const line = lines.find((l) => l.slug === product.line);
  const related = getProductsByLine(product.line).filter((p) => p.slug !== product.slug);
  const details = productDetails[product.slug];

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-mist-200 bg-mist">
        <div className="container-x flex items-center gap-2 overflow-x-auto py-3.5 text-xs text-ink/50">
          <Link href="/" className="whitespace-nowrap transition-colors hover:text-brand-600">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <Link
            href="/products"
            className="whitespace-nowrap transition-colors hover:text-brand-600"
          >
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <Link
            href={`/products#${product.line}`}
            className="whitespace-nowrap transition-colors hover:text-brand-600"
          >
            {line?.name}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <span className="whitespace-nowrap font-semibold text-ink">{product.name}</span>
        </div>
      </div>

      <article className="bg-white">
        {/* Header */}
        <div className="container-x pb-6 pt-12 md:pt-16">
          <Reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
                {line?.kicker} · {line?.name}
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
                {product.name}
              </h1>
            </div>
            <p className="mt-4 max-w-2xl text-lg leading-snug text-ink/60 md:text-xl">
              {product.tagline}
            </p>
          </Reveal>
        </div>

        {/* Product image */}
        <div className="container-x pb-2">
          <Reveal delay={70}>
            <div className="relative overflow-hidden rounded-3xl bg-ink">
              <img
                src={productImage(product.slug)}
                alt={product.name}
                className="aspect-[16/9] w-full object-cover md:aspect-[21/9]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent"
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>

        {/* Body — single full-width column */}
        <div className="container-x pb-4 pt-10">
          <div className="space-y-12">
            {/* Overview */}
            <Reveal>
              <SectionTitle>Overview</SectionTitle>
              <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-ink/65">
                {product.description.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Reveal>

            {/* Specifications — all spec rows as tiles */}
            {product.specs?.length > 0 && (
              <Reveal>
                <SectionTitle>Specifications</SectionTitle>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {product.specs.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-mist-200 bg-white px-4 py-3.5"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                        {s.label}
                      </p>
                      <p className="mt-1 text-sm font-bold leading-snug text-ink">{s.value}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Key features */}
            {details?.features?.length > 0 && (
              <Reveal>
                <SectionTitle>Engineering Highlights</SectionTitle>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {details.features.map((f, i) => {
                    const Icon = ICONS[f.icon] ?? Wind;
                    return (
                      <div
                        key={i}
                        className="flex items-start gap-3.5 rounded-2xl border border-mist-200 bg-mist/60 p-4 transition-colors hover:border-brand-500/30"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm">
                          <Icon className="h-4 w-4" strokeWidth={2} />
                        </span>
                        <p className="text-sm leading-relaxed text-ink/70">{f.text}</p>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            )}

            {/* Applications */}
            {product.applications?.length > 0 && (
              <Reveal>
                <SectionTitle>Applications</SectionTitle>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {product.applications.map((a) => (
                    <span
                      key={a}
                      className="inline-flex items-center gap-2 rounded-full border border-mist-200 bg-white px-4 py-2 text-sm text-ink/70"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-brand-600" />
                      {a}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Models */}
            {product.models?.length > 0 && (
              <Reveal>
                <SectionTitle>Models in this series</SectionTitle>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {product.models.map((m) => (
                    <a
                      key={m.name}
                      href={m.catalog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card card-hover group flex items-center justify-between gap-4 p-5"
                    >
                      <div>
                        <p className="font-display text-base font-bold text-ink">{m.name}</p>
                        <p className="mt-0.5 text-sm text-ink/55">{m.subtitle}</p>
                      </div>
                      <Download className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-hover:translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </div>

        {/* Documentation band — full-width horizontal */}
        <section className="border-t border-mist-200 bg-white">
          <div className="container-x py-8 md:py-10">
            <a
              href={product.catalog ? product.catalog.url : company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4 rounded-2xl border border-mist-200 bg-white p-5 transition-colors duration-300 ease-in-out hover:border-brand-500/30 md:flex-row md:items-center md:justify-between md:p-6"
            >
              <div className="flex min-w-0 items-start gap-3">
                <FileText className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" strokeWidth={1.8} />
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-ink">
                    {product.catalog ? 'Technical documentation' : 'Need the data?'}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-ink/55">
                    {product.catalog
                      ? 'Full specifications & performance curves — PDF'
                      : 'Request the official datasheet from our team'}
                  </p>
                </div>
              </div>
              <span className="btn-primary shrink-0 justify-center">
                {product.catalog ? (
                  <>
                    <Download className="h-4 w-4" />
                    Download PDF
                  </>
                ) : (
                  <>
                    <MessageCircle className="h-4 w-4" />
                    Request datasheet
                  </>
                )}
              </span>
            </a>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <div className="border-t border-mist-200 bg-mist py-14">
            <div className="container-x">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Same line</p>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                    More from {line?.name}
                  </h2>
                </div>
                <Link
                  href={`/products#${product.line}`}
                  className="hidden text-sm font-semibold text-ink transition-colors hover:text-brand-600 sm:inline-flex sm:items-center sm:gap-1.5"
                >
                  View the line
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.slice(0, 3).map((p, i) => (
                  <Reveal key={p.slug} delay={i * 90} className="h-full">
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Sticky contact bar — pins to viewport bottom, settles before footer */}
        <div className="sticky bottom-0 z-40 border-t border-mist-200 bg-white/95 backdrop-blur-sm">
          <div className="container-x flex items-center justify-between gap-3 py-2.5 md:py-3">
            <p className="hidden text-sm font-semibold text-ink md:block">
              {product.catalog ? 'Need help selecting a unit?' : 'Prefer to call?'}
            </p>
            <div className="flex w-full gap-2.5 md:w-auto">
              {product.catalog && (
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 !py-2.5 text-sm md:flex-none"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              )}
              <a
                href={company.tel}
                className={`btn-outline !py-2.5 text-sm ${
                  product.catalog ? 'flex-1 md:flex-none' : 'w-full md:w-auto'
                }`}
              >
                <Phone className="h-4 w-4" />
                {product.catalog ? 'Call us' : company.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
