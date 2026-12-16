export function About() {
  return (
    <section id="about" aria-label="About" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <div className="grid gap-10 rounded-3xl bg-ink p-8 text-primary-foreground md:p-14 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-4 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">About</p>
          <p className="text-pretty text-2xl leading-snug md:text-4xl">
            {profile.bio.split('Conversational AI')[0]}
            <span className="font-serif italic text-brand">
              Conversational AI, B2B Enterprise Systems and Agentic AI
            </span>
            {profile.bio.split('Agentic AI')[1]}
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-white/50">
            {profile.location}
          </p>
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-4 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <img
              src="/images/WhatsApp%20Image%202025-12-31%20at%2001.11.14.jpeg"
              alt="Bhumika product and UX design visual"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/10">
            {profile.stats.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-4 bg-ink p-5">
                <dt className="text-sm text-white/60">{s.label}</dt>
                <dd
                  className={`whitespace-nowrap font-semibold tracking-tight ${
                    s.value.length > 4 ? 'text-2xl sm:text-3xl' : 'text-4xl'
                  }`}
                >
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
