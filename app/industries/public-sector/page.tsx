import type { Metadata } from "next"
import Link from "next/link"
import { publicSectorSolutions } from "@/lib/public-sector-solutions"
import { DynamicIcon } from "@/components/ea/icon"
import { getCaseStudy } from "@/lib/case-studies"
import { PageHero } from "@/components/ea/hero"
import { Section } from "@/components/ea/primitives"
import { SectionHeading } from "@/components/ea/section-heading"
import { CTABanner } from "@/components/ea/cta-banner"
import { Reveal, RevealGroup, RevealItem, SwingIn } from "@/components/ea/reveal"
import { ArrowIcon, Button } from "@/components/ea/button"
import { CASE_ICON } from "@/components/story/specialty-landing"
import { ImageBand } from "@/components/story/image-band"

export const metadata: Metadata = {
  title: "Public Sector: Modernize Government Operations on Salesforce",
  description: "Enabled Analytics helps state and local government agencies modernize existing Salesforce environments, replace legacy applications, and improve processes that support public services.",
  alternates: { canonical: "/industries/public-sector" },
}

// Page copy: the Public Sector landing page content supplied by Mike (EA_Public_Sector_Landing_Page_Final), carried forward per the 12 Nov 2026 handoff.
const BARRIERS = [
  { title: "Disconnected systems increase effort and delay decisions.", text: "Staff reenter information, reconcile records, and coordinate work through emails and spreadsheets." },
  { title: "Limited digital options make services harder to access.", text: "Residents, businesses, and service providers must call, submit documents, or visit an office for steps that could be completed online." },
  { title: "Administrative demands consume staff capacity.", text: "Finding information, checking requirements, preparing documents, and answering routine questions leave less time for work that requires judgment and personal attention." },
]

const PILLARS = [
  {
    title: "Accelerate modernization",
    text: "We use Salesforce's public sector capabilities, established design patterns, and reusable components where appropriate to help agencies modernize existing processes. Our teams configure and extend Salesforce solutions based on agency requirements, integrating with existing systems as needed. Where available, Enabled Analytics accelerators can provide a starting point for delivery.",
  },
  {
    title: "AI Where It Adds Value",
    text: "For agencies with approved AI capabilities, Enabled Analytics can help evaluate opportunities to use Salesforce Agentforce or other approved technologies to support information retrieval, document summarization, and routine administrative workflows. Solutions are designed around agency requirements, available data, security considerations, and appropriate human oversight.",
  },
]

const SPECIALIZATIONS: { title: string; text: string; href?: string }[] = [
  { title: "Grants Management", href: "/industries/public-sector/grants-management", text: "Design and modernize Salesforce solutions for grant applications, reviews, awards, grantee reporting, and program oversight." },
  { title: "Legislative Tracking", href: "/industries/public-sector/legislative-tracking", text: "Help agencies coordinate bill tracking, version management, legislative analysis, fiscal impact assessments, and approval workflows." },
  { title: "Health & Human Services", text: "Support public health and human services programs with solutions for service intake, provider coordination, case management, reporting, and program oversight." },
  { title: "Digital Front Door", text: "Help residents and businesses access government services through connected digital experiences, including online applications, service requests, and status tracking integrated with agency workflows and systems." },
  { title: "Real Estate Services", text: "Modernize property-related requests, approvals, and operational workflows." },
  { title: "Contract Management", text: "Connect contract requests, reviews, approvals, and ongoing tracking." },
  { title: "Regulatory Compliance & Inspections", text: "Support inspection workflows, findings, corrective actions, and regulatory recordkeeping." },
]

/** "Client Success": four selected case studies, per the mockup attached to Jira EW-20. */
const FEATURED = [
  { slug: "state-developmental-disabilities-council-grants", title: "Enterprise Grants Management", client: "Large state developmental disabilities council", text: "Unified grant administration and supporting workflows within Salesforce." },
  { slug: "state-emergency-communications-modernization", title: "Grants & Platform Modernization", client: "State emergency communications agency", text: "Modernized an existing Salesforce solution supporting grants, vendors, and requests." },
  { slug: "state-transportation-legislative-tracking", title: "Legislative Tracking & Analysis", client: "Large state transportation agency", text: "Improved coordination of bill tracking, assignments, and legislative analysis." },
  { slug: "state-education-legislative-tracking", title: "Legislative Tracking & Fiscal Notes", client: "Large state education agency", text: "Supported legislative reviews, fiscal analysis, and coordination across agency teams." },
]
// fail the build if a featured study is renamed or removed
for (const f of FEATURED) if (!getCaseStudy(f.slug)) throw new Error(`Missing case study: ${f.slug}`)

export default function PublicSectorPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries · State and Local Government"
        title="Modernize operations. Expand what government can deliver."
        lead="Enabled Analytics helps state and local government agencies modernize existing Salesforce environments, replace legacy applications, and improve processes that support public services. We design and implement solutions tailored to each agency's needs."
        crumbs={[{ label: "Industries", href: "/industries" }, { label: "Public Sector" }]}
        image={{ src: "/images/photos/public-sector-dashboard.webp", alt: "Grants program team reviewing a state grant programs dashboard" }}
      >
        <Button href="/contact" size="lg">
          Talk with our team <ArrowIcon />
        </Button>
      </PageHero>

      {/* Jira EW-8: the specialty application pages, also listed under Public Sector in the Industries menu. */}
      <Section className="pt-6 md:pt-10" aria-labelledby="specialty-apps-title">
        <h2 id="specialty-apps-title" className="sr-only">Specialty applications</h2>
        <RevealGroup className="grid gap-6 md:grid-cols-2">
          {publicSectorSolutions.map((p) => (
            <RevealItem key={p.href} className="h-full">
              <Link href={p.href} className="group/sp relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift md:p-8">
                <span aria-hidden="true" className="absolute -top-16 -right-16 size-48 rounded-full bg-brand-50 blur-2xl transition-colors group-hover/sp:bg-brand-100" />
                <span className="relative flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                    <DynamicIcon name={p.visual === "grants" ? "wallet" : "scale"} className="size-5" />
                  </span>
                  <span className="font-mono text-xs tracking-[0.12em] text-brand-600 uppercase">{p.hero.eyebrow}</span>
                </span>
                <span className="relative mt-5 font-heading text-2xl leading-snug font-bold text-ink">{p.hero.title}</span>
                <span className="relative mt-3 leading-relaxed text-ink-muted">{p.hero.lead}</span>
                <span className="relative mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-brand-700">
                  Explore {p.label} <ArrowIcon className="transition-transform group-hover/sp:translate-x-0.5" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="tint">
        <SectionHeading index="01" eyebrow="The challenge" title="Reduce the barriers to better public service" />
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {BARRIERS.map((b) => (
            <RevealItem key={b.title} className="h-full">
              <article className="flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-7 shadow-soft">
                <h3 className="text-xl leading-snug font-bold">{b.title}</h3>
                <p className="mt-4 leading-relaxed">{b.text}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section>
        <SectionHeading index="02" eyebrow="Public Sector Specializations" title="Explore our public sector specializations" />
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPECIALIZATIONS.map((s, i) => (
            <RevealItem key={s.title} className="h-full">
              <article className="flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                <span className="font-mono text-sm font-medium text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 leading-relaxed">{s.text}</p>
                {s.href && (
                  <Link href={s.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700">
                    Explore {s.title} <ArrowIcon />
                  </Link>
                )}
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {PILLARS.map((p, i) => (
            <SwingIn key={p.title} from={i === 0 ? "left" : "right"} className="h-full">
              <article className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 p-8 text-white shadow-lift md:p-10">
                <span aria-hidden="true" className="absolute -top-16 -right-16 size-56 rounded-full bg-white/10 blur-2xl" />
                <p className="relative font-mono text-xs tracking-[0.14em] text-brand-100 uppercase">{String(i + 3).padStart(2, "0")}</p>
                <h2 className="relative mt-3 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold text-white">{p.title}</h2>
                <p className="relative mt-4 text-lg leading-relaxed text-brand-50">{p.text}</p>
              </article>
            </SwingIn>
          ))}
        </div>
      </Section>

      <Section className="pt-0 md:pt-0">
        <ImageBand src="/images/photos/public-sector-service-center.webp" alt="Residents using self-service kiosks and an information desk in a government service center" kicker="Digital front door" caption="One connected place to find services, submit requests and check progress" />
      </Section>

      <Section id="public-sector-work" tone="tint" className="scroll-mt-20">
        <SectionHeading
          index="05"
          eyebrow="Client Success"
          title="Public Sector Experience in Action"
          lead="Explore how Enabled Analytics has helped government agencies modernize Salesforce applications, streamline processes, and address complex operational challenges."
        />
        <RevealGroup as="ul" className="grid gap-5 md:grid-cols-2">
          {FEATURED.map((f, i) => (
            <RevealItem as="li" key={f.slug} className="h-full">
              <article className="group/cs relative flex h-full gap-5 rounded-[1.5rem] border border-line bg-white p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift md:p-6">
                <div aria-hidden="true" className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 sm:size-24">
                  <span className="bg-grid absolute inset-0 opacity-20" />
                  <DynamicIcon name={CASE_ICON[f.slug] ?? "landmark"} className="relative size-9 text-white transition-transform duration-500 group-hover/cs:scale-110" strokeWidth={1.5} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="text-lg leading-snug font-bold">
                    <span className="font-mono text-sm font-medium text-brand-600">{String(i + 1).padStart(2, "0")}</span> {f.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-ink">{f.client}</p>
                  <p className="mt-2 leading-relaxed">{f.text}</p>
                  <Link href={`/case-studies/${f.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-700 after:absolute after:inset-0">
                    Read the case study <ArrowIcon className="transition-transform group-hover/cs:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 flex justify-center">
          <Button href="/case-studies#public-sector" size="lg">
            View All Public Sector Case Studies <ArrowIcon />
          </Button>
        </Reveal>
      </Section>

      <CTABanner eyebrow="Salesforce Summit Partner" title="Let’s discuss your priorities" lead="Whether you are addressing an immediate operational need or planning a broader modernization initiative, our team is ready to help." primary={{ label: "Talk with our team", href: "/contact" }} />
    </>
  )
}
