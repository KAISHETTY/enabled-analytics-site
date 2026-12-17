import type { Metadata } from "next"
import { home, testimonials } from "@/lib/content"
import { PageHero } from "@/components/ea/hero"
import { Section } from "@/components/ea/primitives"
import { SectionHeading } from "@/components/ea/section-heading"
import { StatsCounter } from "@/components/ea/stats-counter"
import { TestimonialCard } from "@/components/ea/testimonial-slider"
import { CTABanner } from "@/components/ea/cta-banner"
import { Reveal } from "@/components/ea/reveal"

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What our clients say about Enabled Analytics, a Salesforce partner with a 4.9 CSAT score.",
  alternates: { canonical: "/testimonials" },
}

export default function TestimonialsPage() {
  return (
    <>
      <PageHero eyebrow="Client Success · Testimonials" title={home.testimonialsTitle} lead="Feedback from IT, sales, marketing and customer-success leaders we have partnered with." crumbs={[{ label: "Client Success", href: "/clients" }, { label: "Client Testimonials" }]} />

      <Section className="pt-6 md:pt-10">
        <Reveal>
          <StatsCounter stats={home.stats} variant="inline" />
        </Reveal>
      </Section>

      {/* Jira EW-24: the featured slider and the full list combined into one section. */}
      <Section tone="tint">
        <SectionHeading index="01" eyebrow="Client testimonials" title="What Our Clients Say" />
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
          {testimonials.map((t) => (
            <Reveal key={t.id}>
              <TestimonialCard t={t} full />
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABanner title="Let’s build on your Salesforce investment." lead="Talk with our team about your business needs and how Enabled Analytics can help." primary={home.cta.button} />
    </>
  )
}
