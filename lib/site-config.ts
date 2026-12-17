import { howWeDeliver, industryLinks, offerings } from "@/lib/offerings"
import { publicSectorSolutions } from "@/lib/public-sector-solutions"

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.enabledanalytics.com").replace(/\/$/, "")

/** `children` are sub-pages shown indented under their parent (e.g. Public Sector › Grants Management, Jira EW-8). */
export type NavLink = { label: string; href: string; description?: string; children?: NavLink[] }
/** The sky card (summit illustration) beside each menu's links. */
export type NavFeature = { kicker: string; title: string; cta?: string; href?: string }
export type NavItem = { label: string; href?: string; children?: NavLink[]; feature?: NavFeature }

/** Top navigation per the 12 Nov 2026 handoff: Services | Industries | Apps & Accelerators | Client Success | About. "Contact Us" is the header's primary button. */
export const mainNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      ...offerings.map((o) => ({ label: o.title, href: o.href, description: o.summary })),
      { label: howWeDeliver.title, href: howWeDeliver.href, description: "One delivery model across every service." },
    ],
    feature: { kicker: "Services", title: "Engineering-led services from idea through ongoing operations", cta: "All services", href: "/services" },
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      ...industryLinks.map((l) => ({
        label: l.title,
        href: l.href,
        description: l.text,
        children: l.slug === "public-sector" ? publicSectorSolutions.map((p) => ({ label: p.label, href: p.href, description: p.navText })) : undefined,
      })),
    ],
    feature: { kicker: "Industries", title: "Industry expertise that strengthens delivery", cta: "Explore Our Industries", href: "/industries" },
  },
  {
    label: "Apps & Accelerators",
    href: "/products",
    children: [
      { label: "Discover Cloud", href: "/products", description: "Our AppExchange product: prebuilt code-quality scorecards." },
    ],
    feature: { kicker: "ISV partner", title: "Discover Cloud on AppExchange", cta: "Explore Discover Cloud", href: "/products" },
  },
  {
    label: "Client Success",
    href: "/clients",
    children: [
      { label: "Clients", href: "/clients", description: "Organizations that trust Enabled Analytics." },
      { label: "Case Studies", href: "/case-studies", description: "Challenge → Solution → Result stories." },
      { label: "Client Testimonials", href: "/testimonials", description: "What our clients say about us." },
    ],
    feature: { kicker: "Client success", title: "Ready to be our next success story?", cta: "Contact Us", href: "/contact" },
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Company", href: "/about", description: "Our story, history and locations." },
      { label: "Leadership", href: "/team", description: "Executive Leadership and Senior Leadership." },
      { label: "Partners", href: "/partners", description: "Salesforce and Carahsoft." },
      { label: "Careers", href: "/careers", description: "No open roles at the moment." },
    ],
    feature: { kicker: "Leadership", title: "Meet the team behind Enabled Analytics", cta: "Meet our leadership", href: "/team" },
  },
]
