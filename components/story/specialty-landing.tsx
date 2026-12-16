import Link from "next/link"
import { notFound } from "next/navigation"
import { getCaseStudy } from "@/lib/case-studies"
import { siteUrl } from "@/lib/site-config"
import { publicSectorSolutions, type SpecialtyPage } from "@/lib/public-sector-solutions"
import { HeroBackdrop, LineReveal } from "@/components/ea/hero"
import { Breadcrumbs } from "@/components/ea/breadcrumbs"
import { Section } from "@/components/ea/primitives"
import { SectionHeading } from "@/components/ea/section-heading"
import { CTABanner } from "@/components/ea/cta-banner"
import { DynamicIcon } from "@/components/ea/icon"
import { ArrowIcon, Button } from "@/components/ea/button"
import { RevealGroup, RevealItem, SwingIn } from "@/components/ea/reveal"
import { BillRecordPanel, GrantRecordPanel, GrantsDashboardPanel, LegislativeDashboardPanel } from "@/components/story/product-panels"
import { JsonLd } from "@/components/seo/json-ld"

/** Card art for each case study (the mockup's image slots), by the client's line of work. */
export const CASE_ICON: Record<string, string> = {
  "state-developmental-disabilities-council-grants": "heart",
  "state-land-natural-resources-grants": "globe",
  "state-emergency-communications-modernization": "radio",
  "texas-school-district-grants-donations": "graduation",
  "state-transportation-legislative-tracking": "truck",
  "state-public-safety-legislative-tracking": "shield",
  "state-education-legislative-tracking": "graduation",
}

/** Links between the Public Sector overview and its specialty pages. */
function SiblingNav({ current }: { current: SpecialtyPage }) {
  const links = [{ label: "Public Sector overview", href: "/industries/public-sector" }, ...publicSectorSolutions.map((p) => ({ label: p.label, href: p.href }))]
  return (
    <nav aria-label="Public Sector solutions" className="border-y border-line bg-white/80 backdrop-blur">
      <ul className="container-page flex gap-1 overflow-x-auto py-2 text-sm">
        {links.map((l) => {
          const active = l.href === current.href
          return (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className="inline-flex h-9 items-center rounded-full px-4 font-medium text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand-700 aria-[current=page]:bg-brand-600 aria-[current=page]:text-white"
              >
                {l.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Public Sector specialty landing page, laid out as in Mike's mockups (Jira EW-9, EW-10). */
export function SpecialtyLanding({ page }: { page: SpecialtyPage }) {
  const studies = page.caseStudies.slugs.map((s) => ({ ...s, c: getCaseStudy(s.slug) }))
  if (studies.some((s) => !s.c)) notFound()
  const HeroVisual = page.visual === "grants" ? GrantRecordPanel : BillRecordPanel
  const WhyVisual = page.visual === "grants" ? GrantsDashboardPanel : LegislativeDashboardPanel

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 to-white pt-32 pb-16 md:pt-40 md:pb-24">
        <HeroBackdrop />
        <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Breadcrumbs items={[{ label: "Industries", href: "/industries" }, { label: "Public Sector", href: "/industries/public-sector" }, { label: page.label }]} className="mb-6" />
            <p className="eyebrow mb-4 animate-in fade-in duration-500 fill-mode-both">{page.hero.eyebrow}</p>
            <h1 className="text-[2.25rem] leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.25rem]">
              <LineReveal lines={[page.hero.title]} />
            </h1>
            <p className="mt-6 max-w-2xl animate-in text-lg leading-relaxed text-ink-muted duration-700 fill-mode-both fade-in slide-in-from-bottom-2 md:text-xl" style={{ animationDelay: "250ms" }}>
              {page.hero.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" size="lg">
                Request a demo <ArrowIcon />
              </Button>
              <Button href="#case-studies" size="lg" variant="secondary">
                Read the case studies
              </Button>
            </div>
          </div>
          <div className="animate-in fill-mode-both duration-1000 fade-in zoom-in-95" style={{ animationDelay: "200ms" }}>
            <HeroVisual caption={page.hero.visual} />
          </div>
        </div>
      </section>

      <SiblingNav current={page} />

      {/* The challenge */}
      <Section>
        <SectionHeading index="01" eyebrow="The challenge" title={page.challenge.title} className="max-w-4xl" />
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.challenge.items.map((c) => (
            <RevealItem key={c.title} className="h-full">
              <article className="flex h-full flex-col rounded-[1.5rem] border border-line bg-white p-6 shadow-soft">
                <h3 className="text-lg leading-snug font-bold">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{c.text}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* The solution */}
      <Section tone="tint" id="solution" className="scroll-mt-20">
        <SectionHeading index="02" eyebrow="The solution" title={page.solution.title} className="max-w-4xl" />
        <RevealGroup className={page.solution.items.length % 3 === 0 ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"}>
          {page.solution.items.map((s) => (
            <RevealItem key={s.title} className="h-full">
              <article className="flex h-full flex-col rounded-[1.5rem] border border-line bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <DynamicIcon name={s.icon} className="size-5" />
                </span>
                <h3 className="mt-4 text-lg leading-snug font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{s.text}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Why Enabled Analytics */}
      <Section>
        {page.why.visual ? (
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading index="03" eyebrow="Why Enabled Analytics" title={page.why.title ?? "Why Enabled Analytics"} className="mb-8 md:mb-10" />
              <RevealGroup as="ul" className="border-b border-ink/80">
                {page.why.items.map((w) => (
                  <RevealItem as="li" key={w.title} className="border-t border-ink/80 py-5">
                    <h3 className="text-lg font-bold">{w.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-ink-muted">{w.text}</p>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
            <SwingIn from="right">
              <WhyVisual caption={page.why.visual} />
            </SwingIn>
          </div>
        ) : (
          <>
            {page.why.title ? <SectionHeading index="03" eyebrow="Why Enabled Analytics" title={page.why.title} /> : <SectionHeading index="03" title="Why Enabled Analytics" />}
            <RevealGroup as="ul" className="grid gap-x-10 md:grid-cols-3">
              {page.why.items.map((w) => (
                <RevealItem as="li" key={w.title} className="border-t-2 border-ink/80 py-6">
                  <h3 className="text-xl leading-snug font-bold">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{w.text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </>
        )}
      </Section>

      {/* Case studies */}
      <Section tone="tint" id="case-studies" className="scroll-mt-20">
        <SectionHeading index="04" eyebrow="Case studies" title={page.caseStudies.title} />
        <RevealGroup className={studies.length === 4 ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-4" : "grid gap-5 md:grid-cols-3"}>
          {studies.map(({ slug, label, c }) => (
            <RevealItem key={slug} className="h-full">
              <article className="group/cs relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div aria-hidden="true" className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500">
                  <span className="bg-grid absolute inset-0 opacity-20" />
                  <span className="absolute -top-10 -right-10 size-40 rounded-full bg-white/10 blur-2xl" />
                  <DynamicIcon name={CASE_ICON[slug] ?? "landmark"} className="relative size-12 text-white transition-transform duration-500 group-hover/cs:scale-110" strokeWidth={1.5} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-brand-600 uppercase">{c!.industry}</p>
                  <h3 className="mt-2 text-lg leading-snug font-bold">{label}</h3>
                  <Link href={`/case-studies/${slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-700 after:absolute after:inset-0">
                    Read the case study <ArrowIcon className="transition-transform group-hover/cs:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <CTABanner eyebrow="Request a demo" title={page.closing} primary={{ label: "Request a demo", href: "/contact" }} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: page.metaTitle,
          description: page.metaDescription,
          url: `${siteUrl}${page.href}`,
          publisher: { "@id": `${siteUrl}/#organization` },
        }}
      />
    </>
  )
}
