export default function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-16 text-white md:pb-20 md:pt-24">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-aqua-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative">
        {eyebrow && (
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-400" />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
