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

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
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
          <section className="py-16 overflow-hidden" aria-label={cs.showcase.title}>
            <div className="mx-auto max-w-6xl px-6 mb-8">
              <p className="text-xs tracking-widest uppercase opacity-60">
                {cs.showcase.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-semibold">{cs.showcase.title}</h2>
              <p className="mt-2 max-w-2xl opacity-75">{cs.showcase.subtitle}</p>
            </div>

            <div className="unstudio-marquee-wrap relative w-full overflow-hidden">
              <div className="unstudio-marquee-track gap-5 pr-5">
                {[...cs.showcase.images, ...cs.showcase.images].map((img, idx) => (
                  <div
                    key={`${img.src}-${idx}`}
                    className="h-[260px] sm:h-[300px] w-[260px] sm:w-[300px] shrink-0 rounded-2xl overflow-hidden bg-neutral-100"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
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
      <CaseNav index={index} total={projects.length} title={project.title} next={next} position="bottom" />
    </>
  )
}
