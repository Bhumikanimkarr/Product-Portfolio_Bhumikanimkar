{cs.showcase && (
  <section
    id="showcase"
    aria-labelledby="showcase-title"
    className="bg-ink text-primary-foreground overflow-hidden py-20 md:py-28"
  >
    <style>{`
      @keyframes unstudioMarqueeScroll {
        0% { transform: translate3d(0, 0, 0); }
        100% { transform: translate3d(-50%, 0, 0); }
      }
      @media (prefers-reduced-motion: reduce) {
        .unstudio-marquee-anim { animation: none !important; }
      }
    `}</style>

    <div className="mx-auto max-w-6xl px-5 md:px-8 mb-10">
      <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary-foreground/65">
        {cs.showcase.eyebrow}
      </p>
      <h2
        id="showcase-title"
        className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl"
      >
        {cs.showcase.title}
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-primary-foreground/75">
        {cs.showcase.subtitle}
      </p>
    </div>

    <div className="relative w-full overflow-hidden">
      <div
        className="unstudio-marquee-anim"
        style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          alignItems: 'stretch',
          gap: '20px',
          width: 'max-content',
          willChange: 'transform',
          animation: 'unstudioMarqueeScroll 55s linear infinite',
        }}
      >
        {[...cs.showcase.images, ...cs.showcase.images].map((img, idx) => (
          <div
            key={`${img.src}-${idx}`}
            className="border border-primary-foreground/15"
            style={{
              width: '300px',
              height: '300px',
              flexShrink: 0,
              borderRadius: '16px',
              overflow: 'hidden',
              backgroundColor: 'rgba(255,255,255,0.06)',
            }}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="eager"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
)}
