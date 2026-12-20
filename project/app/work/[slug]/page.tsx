import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAdjacentProjects, getProject, projects } from '@/data/projects'
import { CaseNav } from '@/components/case-study/case-nav'
import { CaseHero, ImpactStrip } from '@/components/case-study/case-hero'
import {
  ProblemSection,
  ProcessSection,
  ResearchSection,
  SolutionSection,
  TakeawaysSection,
} from '@/components/case-study/case-narrative'
import { NextProject } from '@/components/case-study/next-project'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: `${project.title}: ${project.tagline} | Bhumika Nimkar`,
    description: project.caseStudy.executiveSummary,
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const { index, next } = getAdjacentProjects(slug)
  const cs = project.caseStudy

  return (
    <>
      <CaseNav index={index} total={projects.length} title={project.title} next={next} />
      <main>
        <CaseHero project={project} />
        <ImpactStrip project={project} />
        <ProblemSection problem={cs.problem} />
        <ResearchSection research={cs.research} />
        <ProcessSection process={cs.process} slug={project.slug} />
        <SolutionSection solution={cs.solution} />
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
        <TakeawaysSection takeaways={cs.takeaways} />
        <NextProject next={next} />
      </main>
      <CaseNav
        index={index}
        total={projects.length}
        title={project.title}
        next={next}
        position="bottom"
      />
    </>
  )
}
