import type { Metadata } from "next"
import { groupByFocusArea, publicSectorFocusAreas } from "@/lib/case-studies"
import { PageHero } from "@/components/ea/hero"
import { Section } from "@/components/ea/primitives"
import { SectionHeading } from "@/components/ea/section-heading"
import { CTABanner } from "@/components/ea/cta-banner"
import { Reveal, RevealGroup, RevealItem } from "@/components/ea/reveal"
import { ArrowIcon, Button } from "@/components/ea/button"
import { TrustStrip } from "@/components/story/trust-strip"
import { CaseStudyCard } from "@/components/story/case-study-card"

export const metadata: Metadata = {
  title: "Case Studies: Public Sector, Telecom & Commercial",
  description: "Enabled Analytics client results: Public Sector, Telecommunications and Commercial Salesforce case studies in Challenge → Solution → Result format.",
  alternates: { canonical: "/case-studies" },
}

const groups = [
  { id: "public-sector", title: "Public Sector" },
  { id: "commercial", title: "Commercial" },
]

/** Commercial client highlights in place of full case studies until more write-ups arrive (Jira EW-29). */
const HIGHLIGHTS = [
  { industry: "Manufacturing", title: "Salesforce Implementation & Delivery", text: "Client feedback highlighting Enabled Analytics' project planning, understanding of business processes, and on-time delivery.", role: "IT Director" },
  { industry: "Professional Services", title: "Salesforce Project Delivery", text: "Client feedback recognizing Enabled Analytics' Salesforce knowledge and ability to meet project timelines.", role: "Customer Success Director" },
  { industry: "Consumer Goods", title: "An Experienced Salesforce Partner", text: "Client feedback highlighting Enabled Analytics' platform expertise and consistent delivery.", role: "Sales Director" },
]

export default function ClientResultsPage() {
  return (
    <>
      <PageHero eyebrow="Client Success · Case Studies" title="Challenge. Solution. Result." lead="How Enabled Analytics delivers Salesforce outcomes for Public Sector, Telecom and Commercial clients." crumbs={[{ label: "Client Success", href: "/clients" }, { label: "Case Studies" }]}>
        {groups.map((g) => (
          <Button key={g.id} href={`#${g.id}`} size="lg" variant={g.id === "public-sector" ? "primary" : "secondary"}>
            {g.title} <ArrowIcon />
          </Button>
        ))}
      </PageHero>

      <Section className="pt-6 md:pt-10">
        <Reveal>
          <TrustStrip credibility />
        </Reveal>
      </Section>

      <Section id="public-sector" tone="tint" className="scroll-mt-20">
        <SectionHeading index="01" eyebrow="Case studies" title="Public Sector" lead="Explore how Enabled Analytics supports government organizations through Salesforce implementations, modernization, and connected business processes." />
        {groupByFocusArea("Public Sector", publicSectorFocusAreas, "Other Public Sector").map((area) => (
          <div key={area.title} className="mt-10 first:mt-0">
            <h3 className="mb-5 flex items-baseline gap-3 font-heading text-xl font-bold md:text-2xl">
              {area.title}
              <span className="font-mono text-sm font-medium text-brand-600">{area.items.length}</span>
            </h3>
            <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {area.items.map((c) => (
                <RevealItem key={c.slug}>
                  <CaseStudyCard c={c} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        ))}
      </Section>

      <Section id="commercial" className="scroll-mt-20">
        <SectionHeading index="02" eyebrow="Client highlights" title="Commercial Client Highlights" lead="Hear from commercial clients about their experiences working with Enabled Analytics across Salesforce implementations, enhancements, and ongoing support." />
        <RevealGroup as="ul" className="grid gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <RevealItem as="li" key={h.title} className="h-full">
              <article className="flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-7 shadow-soft">
                <p className="font-mono text-xs tracking-[0.14em] text-brand-600 uppercase">{h.industry}</p>
                <h3 className="mt-3 text-xl leading-snug font-bold">{h.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed">{h.text}</p>
                <p className="mt-5 border-t border-line pt-4 text-sm font-semibold text-ink">{h.role}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 flex justify-center">
          <Button href="/testimonials" size="lg">
            Read the full client testimonials <ArrowIcon />
          </Button>
        </Reveal>
      </Section>

      <CTABanner title="Ready to be our next success story?" lead="Tell us about your project in brief and we’ll connect you to one of our Salesforce experts." primary={{ label: "Contact Us", href: "/contact" }} />
    </>
  )
}
