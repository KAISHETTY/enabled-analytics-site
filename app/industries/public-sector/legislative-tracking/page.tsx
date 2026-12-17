import type { Metadata } from "next"
import { legislativeTracking as page } from "@/lib/public-sector-solutions"
import { SpecialtyLanding } from "@/components/story/specialty-landing"

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: page.href },
}

export default function LegislativeTrackingPage() {
  return <SpecialtyLanding page={page} />
}
