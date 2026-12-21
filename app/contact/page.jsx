import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import { company } from '@/data/company';

export const metadata = {
  title: 'Contact',
  description:
    'Contact S.S. Air Technology (SSAT) — 6th of October City, Egypt. Phone, WhatsApp, email and directions to the factory.',
};

const channels = [
  {
    icon: Phone,
    title: 'Call us',
    value: company.phoneDisplay,
    href: company.tel,
    external: false,
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: 'Chat with us instantly',
    href: company.whatsapp,
    external: true,
  },
  {
    icon: Mail,
    title: 'Email',
    value: company.email,
    href: company.mailto,
    external: false,
  },
  {
    icon: Play,
    title: 'Video gallery',
    value: 'Watch our products on YouTube',
    href: company.youtube,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the people who build the products"
        lead="Reach our factory directly — no call centers, no forms. Call, chat or visit us in the 3rd Industrial Zone, 6th of October City."
      />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Channels */}
          <div className="lg:col-span-2">
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {channels.map((c) => {
                  const Icon = c.icon;
                  const Wrapper = c.external ? 'a' : 'a';
                  return (
                    <Wrapper
                      key={c.title}
                      href={c.href}
                      {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="card card-hover group flex items-center gap-4 p-5"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400/15 to-aqua-400/15 text-brand-600">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-ink/40">
                          {c.title}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-semibold text-ink transition-colors group-hover:text-brand-600">
                          {c.value}
                        </span>
                      </span>
                    </Wrapper>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-6 rounded-3xl bg-ink p-7 text-white">
                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-brand-400" />
                  <div>
                    <p className="font-display text-lg font-bold">Direct line to the factory</p>
                    <p className="mt-0.5 text-sm text-white/55">
                      No forms, no call centers — reach us directly.
                    </p>
                  </div>
                </div>
                <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <a
                    href={company.tel}
                    className="flex items-center gap-3 text-white/75 transition-colors hover:text-brand-400"
                  >
                    <Phone className="h-4 w-4 text-brand-400" />
                    {company.phoneDisplay}
                  </a>
                  <a
                    href={company.mailto}
                    className="flex items-center gap-3 break-all text-white/75 transition-colors hover:text-brand-400"
                  >
                    <Mail className="h-4 w-4 text-brand-400" />
                    {company.email}
                  </a>
                </div>
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  Start a WhatsApp chat
                </a>
              </div>
            </Reveal>
          </div>

          {/* Address + map */}
          <div className="lg:col-span-3">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-3xl border border-mist-200">
                <div className="flex items-start gap-4 bg-mist px-7 py-6">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-600" />
                  <div>
                    <h2 className="font-display text-lg font-bold text-ink">
                      Factory & head office
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                      {company.address}
                    </p>
                    <a
                      href={company.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                      Open in Google Maps
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <iframe
                  src={company.mapEmbed}
                  title="SSAT factory location map"
                  className="h-[380px] w-full border-0 grayscale-[0.3]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-6 rounded-3xl border border-mist-200 bg-mist px-7 py-6">
                <h2 className="font-display text-lg font-bold text-ink">
                  What to send us for a fast quote
                </h2>
                <ul className="mt-4 grid gap-2.5 text-sm text-ink/65 sm:grid-cols-2">
                  {[
                    'Required air volume (m³/h or CFM)',
                    'Application type (hall, kitchen, AHU…)',
                    'Operating temperature',
                    'Installation type (indoor / outdoor / rooftop)',
                    'Noise or pressure requirements',
                    'Quantity and delivery location',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
