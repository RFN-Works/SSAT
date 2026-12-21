import Link from 'next/link';
import { company } from '@/data/company';

// Official SSAT mark (same artwork as app/icon.svg / public/favicon.ico).
export default function Logo({ compact = false, href = '/' }) {
  return (
    <Link href={href} className="group flex items-center gap-3">
      <svg
        viewBox="0 0 64 64"
        className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:rotate-6"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#FFFFFF" />
        <path
          d="M12 26C9 15 20 8 33 9C44 10 51 17 54 26C45 20 35 20 29 28C24 34 15 35 12 26Z"
          fill="#0B4EA2"
        />
        <path
          d="M52 38C55 49 44 56 31 55C20 54 13 47 10 38C19 44 29 44 35 36C40 30 49 29 52 38Z"
          fill="#0B4EA2"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-tight text-white">
          {company.short}
        </span>
        {!compact && (
          <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.14em] text-white/50 lg:block">
            Smart Sustainable Air Technology
          </span>
        )}
      </span>
    </Link>
  );
}
