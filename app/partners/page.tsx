import type { Metadata } from "next"
import Image from "next/image"
import { MapPin, Phone } from "lucide-react"
import { overview } from "@/lib/overview"
import { PageHero } from "@/components/ea/hero"
import { Section } from "@/components/ea/primitives"
import { SectionHeading } from "@/components/ea/section-heading"
import { CTABanner } from "@/components/ea/cta-banner"
import { RevealGroup, RevealItem } from "@/components/ea/reveal"
import { ArrowIcon } from "@/components/ea/button"

export const metadata: Metadata = {
  title: "Partners",
  description: "Enabled Analytics partners: Salesforce and Carahsoft.",
  alternates: { canonical: "/partners" },
}

type Partner = { name: string; logo: { src: string; width: number; height: number }; kicker: string; text: string; link: { label: string; href: string }; address?: string; phone?: string }

/** Partner page under About (Jira EW-5). Carahsoft's listing uses the copy, link and contact details Carahsoft supplied. */
const PARTNERS: Partner[] = [
  {
    name: "Salesforce",
    logo: { src: "/images/partners/salesforce.svg", width: 273, height: 191 },
    kicker: "Summit Consulting Partner · ISV Partner",
    text: overview.positioning,
    link: { label: "Visit Salesforce", href: "https://www.salesforce.com/" },
  },
  {
    name: "Carahsoft",
    logo: { src: "/images/partners/carahsoft.svg", width: 662, height: 130 },
    kicker: "Public Sector distribution partner",
    text: "Carahsoft is The Trusted IT Solutions Provider®, supporting Federal, State, Local Government, Education, Healthcare, and Private Sector industries. As the Master Aggregator™ for our vendor, reseller and integrator partners, we deliver solutions for Cybersecurity, FinOps, MultiCloud, DevSecOps, Artificial Intelligence, Human Capital, Legal & Courtroom Technology, Customer Experience & Engagement, and more. Carahsoft is consistently recognized by its partners as a top revenue producer and is listed annually among the industry's fastest growing firms by CRN, Inc., Forbes, Inc. 5000, and Washington Business Journal. Founded in 2004, Carahsoft is headquartered in Reston, VA.",
    link: { label: "Visit our Carahsoft microsite", href: "https://www.carahsoft.com/enabled-analytics?utm_source=enabled-analytics&utm_medium=referral&utm_campaign=enabled-analytics&utm_content=partner-presence" },
    address: "11493 Sunset Hills Rd Suite 100, Reston, VA 20190",
    phone: "(888) 662-2724",
  },
]

export default function PartnersPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Our Partners" lead="The partners we work with to bring Salesforce solutions to Public Sector and Commercial organizations." crumbs={[{ label: "About", href: "/about" }, { label: "Partners" }]} />

      <Section className="pt-6 md:pt-10">
        <SectionHeading index="01" eyebrow="Partners" title="Who we partner with" />
        <RevealGroup className="grid gap-6 lg:grid-cols-2">
          {PARTNERS.map((p) => (
            <RevealItem key={p.name} className="h-full">
              <article className="flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-8 shadow-soft md:p-10">
                <div className="flex h-24 items-center">
                  <Image src={p.logo.src} alt={`${p.name} logo`} width={p.logo.width} height={p.logo.height} className="h-auto max-h-20 w-auto max-w-[240px]" />
                </div>
                <p className="mt-6 font-mono text-xs tracking-[0.14em] text-brand-600 uppercase">{p.kicker}</p>
                <h2 className="mt-2 text-2xl font-bold">{p.name}</h2>
                <p className="mt-4 flex-1 leading-relaxed">{p.text}</p>
                {(p.address || p.phone) && (
                  <ul className="mt-6 space-y-2 text-[0.9375rem]">
                    {p.address && (
                      <li className="flex items-start gap-2">
                        <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-600" />
                        {p.address}
                      </li>
                    )}
                    {p.phone && (
                      <li className="flex items-center gap-2">
                        <Phone aria-hidden="true" className="size-4 shrink-0 text-brand-600" />
                        <a href={`tel:${p.phone.replace(/\D/g, "")}`} className="hover:text-brand-700">
                          {p.phone}
                        </a>
                      </li>
                    )}
                  </ul>
                )}
                <a href={p.link.href} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline">
                  {p.link.label} <ArrowIcon />
                </a>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <CTABanner title="Let’s connect" lead="Tell us about your project in brief and we’ll connect you to one of our specialists." primary={{ label: "Contact Us", href: "/contact" }} />
    </>
  )
}
