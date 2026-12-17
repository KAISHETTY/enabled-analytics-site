import type { Metadata } from "next"
import { getOffering } from "@/lib/offerings"
import { siteUrl } from "@/lib/site-config"
import { OfferingPage } from "@/components/story/offering-page"
import { JsonLd } from "@/components/seo/json-ld"

const o = getOffering("agentforce")

export const metadata: Metadata = {
  title: o.title,
  description: o.metaDescription,
  alternates: { canonical: o.href },
  openGraph: { title: o.title, description: o.metaDescription, images: [{ url: o.image }] },
  keywords: ["Agentforce partner", "Agentforce implementation", "Salesforce AI agents", "Applied AI", "Data 360"],
}

/** Agentforce & Applied AI: the Services offering page. Everything after Capabilities was removed per Jira EW-17 (16 Dec 2026). */
export default function AgentforcePage() {
  return (
    <>
      <OfferingPage o={o} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: o.title,
          description: o.metaDescription,
          provider: { "@type": "Organization", name: "Enabled Analytics", url: siteUrl },
          url: `${siteUrl}${o.href}`,
        }}
      />
    </>
  )
}
