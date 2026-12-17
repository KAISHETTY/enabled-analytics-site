import type { Metadata } from "next"
import { team } from "@/lib/content"
import { siteUrl } from "@/lib/site-config"
import { PageHero } from "@/components/ea/hero"
import { Section } from "@/components/ea/primitives"
import { SectionHeading } from "@/components/ea/section-heading"
import { TeamCard } from "@/components/ea/team-card"
import { CTABanner } from "@/components/ea/cta-banner"
import { RevealGroup, RevealItem } from "@/components/ea/reveal"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = {
  title: "Leadership",
  description: "Meet the Executive Leadership and Senior Leadership of Enabled Analytics.",
  alternates: { canonical: "/team" },
}

export default function TeamPage() {
  return (
    <>
      <PageHero eyebrow="Leadership" title="Meet the people behind Enabled Analytics" lead="Our leadership team brings together Salesforce expertise, industry experience, and a commitment to helping clients solve complex business challenges. Together, they guide our strategy, technology, and delivery practices." crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]} />

      {team.groups.map((g, gi) => (
        <Section key={g.title} tone={gi % 2 === 0 ? "white" : "tint"}>
          <SectionHeading index={String(gi + 1).padStart(2, "0")} eyebrow="Leadership" title={g.title} />
          <RevealGroup className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {g.members.map((m, i) => (
              <RevealItem key={m.name}>
                <TeamCard member={m} priority={gi === 0 && i < 4} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      ))}

      <CTABanner title="Ready to work with our team?" lead="Tell us about your project in brief and we’ll connect you to one of our Salesforce experts." primary={{ label: "Contact Us", href: "/contact" }} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": team.groups.flatMap((g) =>
            g.members.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role, image: `${siteUrl}${m.image}`, sameAs: m.linkedin, worksFor: { "@id": `${siteUrl}/#organization` } }))
          ),
        }}
      />
    </>
  )
}
