import type { Metadata } from "next"
import { getCaseStudy } from "@/lib/case-studies"
import { PageHero } from "@/components/ea/hero"
import { Section } from "@/components/ea/primitives"
import { SectionHeading } from "@/components/ea/section-heading"
import { FeatureGrid } from "@/components/ea/feature-grid"
import { DynamicIcon } from "@/components/ea/icon"
import { CTABanner } from "@/components/ea/cta-banner"
import { Reveal, RevealGroup, RevealItem, SwingIn } from "@/components/ea/reveal"
import { ArrowIcon, Button } from "@/components/ea/button"
import { CaseStudyCard } from "@/components/story/case-study-card"

export const metadata: Metadata = {
  title: "Commercial: Connected Customer and Business Operations",
  description: "Enabled Analytics modernizes sales, service, data and enterprise processes for manufacturing, retail, services and financial services organizations on Salesforce.",
  alternates: { canonical: "/industries/commercial" },
}

// Card copy per Jira EW-28 (17 Dec 2026).
const WORKFLOWS = [
  { title: "Sales", text: "Support sales processes, customer relationships, opportunity management, quoting, and reporting through Salesforce.", icon: "trending" },
  { title: "Customer Service", text: "Help service teams manage customer inquiries, cases, and service workflows with connected information and processes.", icon: "headset" },
  { title: "Data & Integration", text: "Connect Salesforce with existing business systems and data sources to improve information flow and reduce manual processes.", icon: "cable" },
  { title: "Business Operations", text: "Design and improve workflows that support approvals, coordination, reporting, and everyday business activities.", icon: "layers" },
]

const VERTICALS = [
  { slug: "manufacturing", title: "Manufacturing", icon: "factory", text: "Help manufacturers connect sales, quoting, order management, and customer service processes with Salesforce and existing enterprise systems. Improve visibility and reduce manual handoffs across business operations." },
  { slug: "retail", title: "Retail & Consumer Goods", icon: "shopping", text: "Support customer engagement, sales operations, marketing, and service processes through connected Salesforce solutions. Help teams improve access to customer information and coordinate activities across channels." },
  { slug: "services", title: "Professional Services", icon: "briefcase", text: "Connect customer relationships, sales opportunities, service activities, and operational workflows. Support better visibility into business processes through Salesforce automation, reporting, and integrations." },
  { slug: "financial-services", title: "Financial & Insurance Services", icon: "landmark", text: "Help organizations manage customer relationships, service processes, data, and reporting through Salesforce solutions tailored to their operational and security requirements." },
]

const VALUE = [
  { title: "Connected Systems", text: "Integrate Salesforce with business applications and data sources to support connected operations.", icon: "cable" },
  { title: "Practical Automation", text: "Simplify repetitive tasks and improve workflows using appropriate Salesforce capabilities.", icon: "zap" },
  { title: "Scalable & Maintainable Design", text: "Design solutions that can adapt to changing business and technical requirements.", icon: "layers" },
  { title: "Ongoing Expertise", text: "Provide technical guidance, Salesforce support, and enhancements as part of ongoing engagements.", icon: "headset" },
]

/** One Manufacturing, one Professional Services and one Consumer Goods study (EW-28). */
const STUDIES = ["manufacturing-implementation-risk", "professional-services-ahead-of-schedule", "consumer-goods-consistent-delivery"].map((slug) => {
  const c = getCaseStudy(slug)
  if (!c) throw new Error(`Missing case study: ${slug}`)
  return c
})

export default function CommercialPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries · Commercial"
        title="Connected customer and business operations."
        lead="Modernize sales, service, data and enterprise processes with practical engineering."
        crumbs={[{ label: "Industries", href: "/industries" }, { label: "Commercial" }]}
        image={{ src: "/images/photos/commercial-boardroom.webp", alt: "Leadership team reviewing sales and service performance dashboards" }}
      >
        <Button href="/contact" size="lg">
          Contact Us <ArrowIcon />
        </Button>
      </PageHero>

      <Section className="pt-6 md:pt-10">
        <SectionHeading index="01" eyebrow="Workflows we support" title="Built around how your business runs" />
        <FeatureGrid items={WORKFLOWS} columns={4} />
      </Section>

      <Section tone="tint">
        <SectionHeading index="02" eyebrow="Industry experience" title="Commercial industries we work in" />
        <div className="grid gap-6 md:grid-cols-2">
          {VERTICALS.map((ind, i) => (
            <SwingIn key={ind.slug} from={i % 2 === 0 ? "left" : "right"} delay={(i % 2) * 0.08} className="h-full">
              <article className="group/ind relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift md:p-8">
                <span aria-hidden="true" className="absolute -top-20 -right-20 size-56 rounded-full bg-brand-50 transition-transform duration-700 group-hover/ind:scale-150" />
                <div className="relative flex items-center gap-4">
                  <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow transition-transform duration-300 group-hover/ind:-rotate-6">
                    <DynamicIcon name={ind.icon} className="size-7" />
                  </span>
                  <h3 className="text-2xl font-extrabold">{ind.title}</h3>
                </div>
                <p className="relative mt-5 leading-relaxed">{ind.text}</p>
              </article>
            </SwingIn>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading index="03" eyebrow="How we deliver value" title="Engineered to last" />
        <FeatureGrid items={VALUE} columns={4} />
      </Section>

      <Section id="experience" tone="tint" className="scroll-mt-20">
        <SectionHeading index="04" eyebrow="Experience" title="Commercial Case Studies" />
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STUDIES.map((c) => (
            <RevealItem key={c.slug} className="h-full">
              <CaseStudyCard c={c} />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 flex justify-center">
          <Button href="/case-studies#commercial" size="lg">
            View All Commercial Case Studies <ArrowIcon />
          </Button>
        </Reveal>
      </Section>

      <CTABanner title="Start a conversation" lead="Tell us about your project in brief and we’ll connect you to one of our specialists." primary={{ label: "Contact Us", href: "/contact" }} />
    </>
  )
}
