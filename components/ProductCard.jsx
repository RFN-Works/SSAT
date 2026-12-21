import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { lines, productImage } from '@/data/products';

// Product image convention: /images/products/<slug>.jpg
// PLACEHOLDER: AI-generated stand-ins until the client sends real product photos.
export default function ProductCard({ product }) {
  const line = lines.find((l) => l.slug === product.line);
  const stats = product.cardStats;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-mist-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-[0_24px_60px_-24px_rgba(8,16,25,0.35)]"
    >
      {/* Product image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <img
          src={productImage(product.slug)}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink backdrop-blur">
          {line?.name}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold tracking-tight text-ink">
          {product.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink/55">
          {product.tagline}
        </p>

        {/* Unified two-cell stat bar */}
        {stats?.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-mist-200 bg-mist-200">
            {stats.map((s) => (
              <div key={s.label} className="bg-white px-2.5 py-2.5 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                  {s.label}
                </p>
                <p className="mt-0.5 text-[13px] font-bold leading-snug text-ink">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        )}

        <span className="mt-auto flex items-center justify-between gap-3 border-t border-mist-200 pt-4 text-sm font-semibold text-ink transition-colors group-hover:text-brand-600">
          View details
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist text-ink transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white">
            <ArrowRight className="h-4 w-4" />
          </span>
        </span>
      </div>
    </Link>
  );
}
