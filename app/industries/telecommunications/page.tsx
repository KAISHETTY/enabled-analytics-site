import type { Metadata } from "next"
import { caseStudies } from "@/lib/case-studies"
import { PageHero } from "@/components/ea/hero"
import { Section } from "@/components/ea/primitives"
import { SectionHeading } from "@/components/ea/section-heading"
import { FeatureGrid } from "@/components/ea/feature-grid"
import { CTABanner } from "@/components/ea/cta-banner"
import { Reveal, RevealGroup, RevealItem } from "@/components/ea/reveal"
import { ArrowIcon, Button } from "@/components/ea/button"
import { CaseStudyCard } from "@/components/story/case-study-card"

export const metadata: Metadata = {
  title: "Telecommunications: Salesforce Communications Cloud",
  description: "Enabled Analytics helps telecommunications providers modernize legacy systems, simplify complex sales and order management, and deliver connected customer experiences.",
  alternates: { canonical: "/industries/telecommunications" },
}

// Copy carried forward from the Telecommunications page drafted on the current website, per the 12 Nov 2026 handoff.
// Pending Sandeep's pre-launch review: product names and any team-experience figures must be validated before publication.
// Card copy per Jira EW-27 (17 Dec 2026).
const WHERE = [
  { title: "Communications Cloud", text: "Design and implement Salesforce Communications Cloud solutions that support complex sales, service, and customer management processes.", icon: "radio" },
  { title: "Industries CPQ & EPC", text: "Configure product catalogs, pricing rules, bundles, and quoting processes to support complex telecommunications offerings.", icon: "calculator" },
  { title: "Order Management", text: "Connect order capture, processing, and fulfillment workflows with the business and operational systems needed to deliver services.", icon: "route" },
  { title: "OmniStudio & Digital Experiences", text: "Develop guided workflows and digital experiences for sales representatives, service teams, customers, and partners.", icon: "globe" },
]

const WHY = [
  { title: "Telecommunications Experience", text: "Our team brings practical experience with complex telecom product catalogs, sales processes, order management, and service operations.", icon: "users" },
  { title: "Salesforce Communications Expertise", text: "Hands-on experience with Salesforce Communications Cloud, Enterprise Product Catalog (EPC), Industries CPQ, OmniStudio, and Order Management.", icon: "layers" },
  { title: "Architecture & Integration", text: "We design Salesforce solutions that connect with existing business applications, data sources, and operational systems to support complex telecommunications environments.", icon: "cable" },
  { title: "Reusable Solutions & Delivery Experience", text: "We leverage established implementation patterns, reusable components, and experience from previous telecom projects to deliver solutions tailored to each client's requirements.", icon: "recycle" },
]

const STUDIES = caseStudies.filter((c) => c.industry === "Communications")

export default function TelecommunicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries · Telecommunications"
        title="Telecom transformation built around real operations."
        lead="Experience across complex sales, product, order and service workflows."
        crumbs={[{ label: "Industries", href: "/industries" }, { label: "Telecommunications" }]}
        image={{ src: "/images/photos/telecom-team.webp", alt: "A consultant presenting a CRM dashboard to a telecom team beside a network coverage map" }}
      >
        <Button href="/contact" size="lg">
          Contact Us <ArrowIcon />
        </Button>
      </PageHero>

      <Section className="pt-6 md:pt-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHeading index="01" eyebrow="Overview" title="Modernizing telecommunications with Salesforce" className="mb-0 md:mb-0" />
          <Reveal className="space-y-5 text-lg leading-relaxed">
            <p>Enabled Analytics helps telecommunications providers modernize legacy systems, simplify complex sales and order management processes, and connect customer-facing and operational workflows.</p>
            <p>Our team combines telecommunications industry knowledge with hands-on Salesforce implementation experience, including Communications Cloud, product configuration, quoting, order management, and integrations. We tailor solutions to each organization&apos;s business requirements and existing technology environment.</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeading index="02" eyebrow="Where we work" title="Across the telecom value chain" />
        <FeatureGrid items={WHERE} columns={4} />
        <Reveal className="mt-10 max-w-3xl text-lg leading-relaxed">
          <p>Our telecommunications experience also includes Revenue Cloud, Contract Lifecycle Management, Document Generation, and Digital Commerce, supporting connected sales and operational processes.</p>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading index="03" eyebrow="Experience" title="Telecommunications Case Studies" />
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STUDIES.map((c) => (
            <RevealItem key={c.slug} className="h-full">
              <CaseStudyCard c={c} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="tint">
        <SectionHeading index="04" eyebrow="Why Enabled Analytics" title="Why Enabled Analytics for Telecom" />
        <FeatureGrid items={WHY} columns={4} />
      </Section>

      <CTABanner title="Discuss your needs" lead="Tell us about your telecom program and we’ll connect you to one of our specialists." primary={{ label: "Contact Us", href: "/contact" }} />
    </>
  )
}
