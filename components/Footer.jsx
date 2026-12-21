import Link from 'next/link';
import { Mail, MapPin, MessageCircle, Phone, Play } from 'lucide-react';
import Logo from './Logo';
import { company } from '@/data/company';
import { getProductsByLine, lines } from '@/data/products';

export default function Footer() {
  const fans = getProductsByLine('smart-fan-technology').slice(0, 4);
  const clima = getProductsByLine('clima-green');

  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-white/55">
            {company.fullName} — energy-efficient fans and HVAC units, engineered and
            manufactured in Egypt.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand-400">
            {company.tagline}
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/40">
            Products
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {lines.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/products#${l.slug}`}
                  className="text-white/70 transition-colors hover:text-brand-400"
                >
                  {l.name}
                </Link>
              </li>
            ))}
            {fans.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="text-white/70 transition-colors hover:text-brand-400"
                >
                  {p.name}
                </Link>
              </li>
            ))}
            {clima.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="text-white/70 transition-colors hover:text-brand-400"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/40">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="text-white/70 transition-colors hover:text-brand-400">
                About us
              </Link>
            </li>
            <li>
              <Link
                href="/applications"
                className="text-white/70 transition-colors hover:text-brand-400"
              >
                Applications
              </Link>
            </li>
            <li>
              <Link href="/products" className="text-white/70 transition-colors hover:text-brand-400">
                All products
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-white/70 transition-colors hover:text-brand-400">
                Contact
              </Link>
            </li>
            <li>
              <a
                href={company.aboutPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 transition-colors hover:text-brand-400"
              >
                Company profile (PDF)
              </a>
            </li>
            <li>
              <a
                href={company.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-brand-400"
              >
                <Play className="h-3.5 w-3.5" /> Video gallery
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/40">
            Contact
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <span className="leading-relaxed">{company.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <a href={company.tel} className="transition-colors hover:text-brand-400">
                {company.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-brand-400"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <a
                href={company.mailto}
                className="break-all transition-colors hover:text-brand-400"
              >
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-400" />
            {company.fullName} · Made in Egypt
          </p>
        </div>
      </div>
    </footer>
  );
}
