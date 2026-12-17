/**
 * Trust strip, company journey and Dreamforce feature.
 *
 * Sources: PR Newswire release, 7 Apr 2025 ("Enabled Analytics Expands Global
 * Reach with Strategic Merger of Ventas Consulting"), the enabledanalytics.com
 * site copy, and the Salesforce+ episode page. Items without a verified `href`
 * or `value` are listed in MISSING_CONTENT.md, and unverified badges stay hidden.
 */

/** Enabled Analytics consulting listing and the Discover Cloud app listing (supplied 2026-11-02). */
export const APPEXCHANGE_LISTING = "https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000IrGSWUA3"
/** The consulting listing opened on its Reviews tab (Jira EW-23; the ticket's chatgpt.com tracking tag left off). */
export const APPEXCHANGE_REVIEWS = `${APPEXCHANGE_LISTING}&tab=r`
export const DISCOVER_CLOUD_LISTING = "https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000IrHK0UAN"

export type TrustItem = {
  label: string
  value: string
  detail: string
  href?: string
  /** Visible link label, so the link is obvious on touch screens too. */
  cta?: string
  /** false = hidden until Enabled Analytics supplies the real profile/widget */
  verified: boolean
  kind: "partner" | "rating" | "certs" | "review"
  /** Shown in the homepage credibility strip (Summit, certifications, verified satisfaction only). */
  credibility?: boolean
}

export const trustItems: TrustItem[] = [
  // Confirmed by Enabled Analytics (2026-10-28). Links to AppExchange per the 2026-11-02 feedback.
  { kind: "partner", label: "Salesforce", value: "Summit Partner", detail: "Highest Salesforce consulting partner tier", href: APPEXCHANGE_LISTING, cta: "View on AppExchange", verified: true, credibility: true },
  { kind: "partner", label: "Salesforce", value: "ISV Partner", detail: "Builder of Discover Cloud", href: "/products", verified: true },
  { kind: "rating", label: "AppExchange", value: "4.95 / 5", detail: "Verified customer rating on Salesforce AppExchange", href: APPEXCHANGE_REVIEWS, cta: "View on AppExchange", verified: true, credibility: true },
  // TODO(EA): link to the Salesforce Trailblazer / Partner Finder profile.
  { kind: "certs", label: "Certified team", value: "500+", detail: "Verified Salesforce certifications", verified: true, credibility: true },
  // TODO(EA): add Clutch / G2 profile URLs + rating, then set verified: true.
  { kind: "review", label: "Clutch", value: "", detail: "Client reviews", verified: false },
  { kind: "review", label: "G2", value: "", detail: "Client reviews", verified: false },
]

export type Milestone = { when?: string; title: string; text: string; tag: string }

export const journey: Milestone[] = [
  {
    when: "August 2020",
    tag: "Origin",
    title: "Enabled Analytics is formed",
    text: "With a mission of helping businesses thrive by harnessing the power of Salesforce, and a vision of delivering world-class services and implementations.",
  },
  {
    tag: "Method",
    title: "Center of Excellence Teams",
    text: "Seasoned solution, technical and design architects come together as CoE teams that steer every implementation.",
  },
  {
    when: "January 2024",
    tag: "Product",
    title: "Discover Cloud launches",
    text: "Our own product: prebuilt data analytics scorecards that measure, benchmark and sustain the highest quality code.",
  },
  {
    when: "2025",
    tag: "Partnership",
    title: "Summit Partner & ISV Partner",
    text: "A Salesforce Summit Partner and an ISV partner, rated 4.95/5 on AppExchange, with 500+ Salesforce certifications.",
  },
  {
    when: "April 2025",
    tag: "Growth",
    title: "Ventas Consulting joins Enabled Analytics",
    text: "A strategic merger expands our global reach. Ventas founder Richard Gonzales joins as Chief Revenue Officer.",
  },
  {
    when: "Today",
    tag: "Reach",
    title: "Delivering across four regions",
    text: "Salesforce solutions across the USA, Singapore, Australia and India.",
  },
  {
    when: "Next",
    tag: "Agentic",
    title: "Expanding into Agentforce & Applied AI",
    text: "Enabled Analytics continues to expand its capabilities in Salesforce Agentforce and applied AI, helping clients evaluate and implement practical use cases using approved technologies and available platform capabilities.",
  },
]

export const dreamforce = {
  event: "Dreamforce 2026",
  series: "Trailblazer Community at Dreamforce 2026",
  title: "Deploy Military Planning Tactics for Salesforce Success",
  speaker: "Lisa Malmanger",
  description:
    "Bad requirements. Stalled decisions. Implementations that fall apart. Military frameworks solve these problems, no uniform needed. Get tools for mission-level clarity in your Salesforce projects.",
  duration: "17:15",
  url: "https://www.salesforce.com/plus/experience/dreamforce_2026/series/trailblazer_community_at_dreamforce_2026/episode/episode-s1e34",
  image: "https://wp.sfdcdigital.com/bxp/wp-content/uploads/sites/6/2026/09/df26-1953-Deploy-Military-Planning-Tactics-for-Salesforce-Success.png",
}
