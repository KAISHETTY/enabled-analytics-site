/**
 * Copy from the "Website Redesign: Developer Handoff" (draft for review, 12 Nov 2026).
 * Four service offerings plus How We Deliver (the connective page, not a fifth
 * offering), the Industries landing page and the new homepage sections.
 */

export type Step = { title: string; text?: string }
export type Card = { title: string; text?: string; icon?: string }

export type Offering = {
  slug: string
  href: string
  /** Full service name, used in menus, cards, titles and breadcrumbs. */
  title: string
  icon: string
  image: string
  /** One-line card summary (homepage). */
  summary: string
  /** Card text on the Services overview. */
  overviewText: string
  metaDescription: string
  heroTitle: string
  heroLead: string
  overviewTitle: string
  /** Paragraphs are separated by a blank line. */
  overviewBody: string
  capabilitiesTitle: string
  capabilities: Card[]
  processTitle: string
  process: Step[]
  processText: string
  /** Show each process step's text on hover (inline on touch screens) instead of under the title. */
  processHover?: boolean
  /** "When it helps", "Example workflows", etc. */
  /** `heading` overrides the section title (eyebrow stays `title`); `list` shows a plain bulleted list instead of chips. */
  extra?: { title: string; heading?: string; note?: string; items: string[]; list?: boolean }
  /** Further short chip rows shown on the page (e.g. "What we connect"). */
  rows?: { title: string; items: string[] }[]
  why: string[]
  cta: string
  ctaHeading: string
}

const WHY_EA = ["Specialist engineering", "Industry understanding", "Reusable foundations", "Applied AI with purpose"]

export const offerings: Offering[] = [
  {
    slug: "implementation",
    href: "/services/implementation",
    title: "Implementation & Transformation",
    icon: "rocket",
    image: "/images/photos/implementation-architecture.webp",
    summary: "Modernize business workflows through architecture, engineering, integrations, testing and launch readiness.",
    overviewText: "Design and modernize complete business workflows, from discovery and architecture through delivery, testing, adoption and production readiness.",
    metaDescription: "Implementation & Transformation from Enabled Analytics: workflow discovery, architecture, Salesforce engineering, integration, quality and launch readiness.",
    heroTitle: "From business problem to production-ready solution.",
    heroLead: "Modernize the workflow. Engineer the right solution. We help organizations design and deliver dependable Salesforce-based solutions that connect people, processes, data and systems.",
    overviewTitle: "Business outcomes first. Technology choices second.",
    overviewBody:
      "Every transformation begins with understanding how work happens today, where teams encounter challenges, and what success looks like. Enabled Analytics brings together business and solution architecture, Salesforce development, integration, data management, testing, and deployment expertise to design and deliver solutions aligned with business needs.",
    capabilitiesTitle: "What we bring",
    capabilities: [
      { title: "Workflow discovery & architecture", text: "Define needs, roles, outcomes and solution boundaries.", icon: "compass" },
      { title: "Engineering & integration", text: "Build connected Salesforce and enterprise capabilities.", icon: "cable" },
      { title: "Reusable patterns", text: "Use established design patterns, reusable components, and accelerators where appropriate to support efficient delivery.", icon: "recycle" },
      { title: "Quality & release readiness", text: "Support testing, security requirements, deployment planning, and user readiness to help prepare solutions for production.", icon: "shieldcheck" },
      { title: "Data migration & readiness", text: "Prepare, migrate, and validate data to support Salesforce implementations, integrations, and business operations.", icon: "database" },
    ],
    processTitle: "Delivery steps",
    process: [{ title: "Understand" }, { title: "Shape" }, { title: "Build" }, { title: "Validate" }, { title: "Launch" }, { title: "Transition & Support" }],
    processText: "We establish the business context, shape the architecture, engineer the solution, validate it against real workflows, launch with the right controls and support continuous improvement after go-live.",
    why: ["Reusable methods", "Industry context", "Data migration & readiness"],
    cta: "Discuss Your Transformation",
    ctaHeading: "Discuss your project",
  },
  {
    slug: "support",
    href: "/services/support",
    title: "Managed Support & Optimization",
    icon: "headset",
    image: "/images/photos/support-monitoring.webp",
    summary: "Keep platforms dependable while resolving issues, reducing technical debt and improving performance over time.",
    overviewText: "Keep your Salesforce environment running effectively while adapting to changing business needs. Our team provides ongoing support, enhancements, and technical guidance, including Salesforce release updates, technical debt considerations, and opportunities to improve existing functionality.",
    metaDescription: "Managed Support & Optimization from Enabled Analytics: platform operations, specialist engineering, proactive optimization and governance for Salesforce.",
    heroTitle: "Operate reliably. Improve continuously.",
    heroLead: "Operate reliably. Improve continuously. Keep your Salesforce ecosystem dependable while making it easier to maintain, adapt and scale.",
    overviewTitle: "Support that protects today and improves tomorrow.",
    overviewBody:
      "Enabled Analytics provides ongoing Salesforce support and engineering expertise to help organizations maintain, enhance, and adapt their Salesforce environments. Beyond resolving issues and completing requests, we provide technical guidance on Salesforce releases, technical debt, and opportunities to improve existing functionality. Our approach combines responsive support with proactive recommendations aligned with each client's business needs.",
    capabilitiesTitle: "What we support",
    capabilities: [
      { title: "Platform Support", text: "Address Salesforce issues, support requests, and maintenance needs to help keep business-critical functionality operating effectively.", icon: "headset" },
      { title: "Specialist Engineering", text: "Troubleshoot complex Salesforce, integration, and data challenges, and support enhancements as needed.", icon: "cable" },
      { title: "Proactive Optimization", text: "Identify recurring issues, technical debt considerations, and opportunities to improve existing functionality and business processes.", icon: "trending" },
      { title: "Salesforce Release Guidance", text: "Help clients understand relevant Salesforce seasonal releases, new features, and potential impacts to their environments.", icon: "calendar" },
      { title: "Technical Guidance & Collaboration", text: "Work with client teams to evaluate technical challenges, discuss recommendations, and support informed decisions about their Salesforce environment.", icon: "handshake" },
    ],
    processTitle: "Support and improvement cycle",
    process: [
      { title: "Onboard & Understand", text: "Understand the Salesforce environment, existing processes, known issues, and support expectations." },
      { title: "Support & Resolve", text: "Address support requests, troubleshoot issues, and resolve technical challenges." },
      { title: "Advise & Enhance", text: "Provide guidance on Salesforce releases, technical debt, and improvements; implement enhancements as agreed." },
      { title: "Adapt & Improve", text: "Adjust support priorities and recommend improvements as business needs and Salesforce capabilities evolve." },
    ],
    processText: "Our support approach combines day-to-day issue resolution with ongoing technical guidance. We work with client teams to understand their environment, address support needs, and identify opportunities for improvement.",
    processHover: true,
    why: WHY_EA,
    cta: "Talk About Managed Support",
    ctaHeading: "Connect with support",
  },
  {
    slug: "forward-deployed-engineering",
    href: "/services/forward-deployed-engineering",
    title: "Forward-Deployed Engineering",
    icon: "users",
    image: "/images/photos/staff-augmentation.webp",
    summary: "Bring experienced engineers close to evolving business problems, backed by Enabled Analytics’ wider specialist teams.",
    overviewText: "Bring experienced engineers closer to your business teams to understand complex challenges, evaluate solutions, and support implementation through deployment.",
    metaDescription: "Forward-Deployed Engineering from Enabled Analytics: experienced engineers embedded with your teams, backed by specialists in Salesforce, data, integration and AI.",
    heroTitle: "Engineering close to the problem.",
    heroLead: "Experienced engineers work closely with your business and technology teams to understand complex challenges, evaluate solutions, and provide hands-on engineering expertise aligned with your project needs.",
    overviewTitle: "Embedded context. Backed by specialist depth.",
    overviewBody:
      "Forward-Deployed Engineering brings technical expertise closer to the teams and processes it supports. Our engineers collaborate with business stakeholders, product owners, and technical teams to understand evolving challenges, evaluate solutions, and support hands-on delivery.\n\nDepending on project needs, they can collaborate with Enabled Analytics specialists across Salesforce architecture, development, data, integrations, testing, and DevOps.\n\nThe focus is on solving business and technical challenges, not simply adding resources.",
    capabilitiesTitle: "What this approach includes",
    capabilities: [
      { title: "Embedded Collaboration", text: "Work closely with business and technical teams to understand requirements, challenges, and changing priorities.", icon: "users" },
      { title: "Rapid Validation", text: "Evaluate approaches and develop prototypes when appropriate to help inform technical decisions.", icon: "zap" },
      { title: "Hands-On Engineering", text: "Contribute directly to solution architecture, development, integrations, testing, and implementation activities.", icon: "hammer" },
      { title: "Specialist Collaboration", text: "Bring in additional technical expertise from Enabled Analytics teams when needed and available within the engagement.", icon: "layers" },
    ],
    processTitle: "How it works",
    process: [
      { title: "Understand", text: "Collaborate with stakeholders to understand business needs, existing systems, and technical challenges." },
      { title: "Evaluate", text: "Explore potential solutions, using prototypes or proofs of concept when appropriate." },
      { title: "Validate", text: "Review proposed approaches with stakeholders to confirm technical feasibility and business alignment." },
      { title: "Engineer", text: "Design, develop, integrate, and test solutions based on agreed requirements and responsibilities." },
      { title: "Transition", text: "Share technical knowledge, documentation, and implementation context to support ongoing ownership and maintenance." },
    ],
    processText: "Start by working with stakeholders, test useful approaches, validate against real needs, engineer production-quality solutions and transfer knowledge as teams scale.",
    extra: {
      title: "When it helps",
      heading: "When Forward-Deployed Engineering Can Help",
      list: true,
      items: [
        "Complex Salesforce implementations or transformations.",
        "Evolving business requirements or technical challenges.",
        "New workflows, integrations, or application functionality.",
        "Cross-system challenges requiring specialized engineering.",
        "Projects requiring close collaboration between business and technical teams.",
      ],
    },
    why: WHY_EA,
    cta: "Discuss Your Engineering Needs",
    ctaHeading: "Start a discussion",
  },
  {
    slug: "agentforce",
    href: "/agentforce",
    title: "Agentforce & Applied AI",
    icon: "sparkles",
    image: "/images/photos/applied-ai.webp",
    summary: "Help clients evaluate and implement practical AI use cases using Salesforce Agentforce or other client-approved AI technologies, aligned with their business needs, security requirements, and existing systems.",
    overviewText: "Help organizations identify and implement practical AI use cases using Salesforce Agentforce or other approved AI technologies, aligned with business objectives, available capabilities, and security requirements.",
    metaDescription: "Agentforce & Applied AI from Enabled Analytics: trusted, governed AI agents and automations designed into real business workflows.",
    heroTitle: "Put trusted AI to work in real business workflows.",
    heroLead: "Put trusted AI to work in real business workflows. Move from AI ideas and demonstrations to secure, governed solutions designed for production.",
    overviewTitle: "Use cases grounded in the work, not technology for its own sake.",
    overviewBody:
      "We begin with a business workflow, the users involved and the outcome the organization needs. Enabled Analytics combines Agentforce, Salesforce, enterprise data, knowledge and integrations to help agents and automations take meaningful actions, with appropriate human oversight and operational controls.",
    capabilitiesTitle: "What we deliver",
    capabilities: [
      { title: "Discover & assess", text: "Select use cases based on value, feasibility, readiness and risk.", icon: "binoculars" },
      { title: "Design & integrate", text: "Connect agents with Salesforce flows, knowledge, data and enterprise systems.", icon: "cable" },
      { title: "Build & evaluate", text: "Test scenarios, edge cases and measurable outcomes.", icon: "hammer" },
      { title: "Govern & protect", text: "Design permissions, human approvals, security, exception handling and monitoring.", icon: "shieldcheck" },
      { title: "Operate & improve", text: "Observe performance, refine workflows and expand use responsibly.", icon: "trending" },
    ],
    processTitle: "Delivery steps",
    process: [{ title: "Discover" }, { title: "Assess" }, { title: "Design" }, { title: "Build" }, { title: "Validate" }, { title: "Operate" }],
    processText: "AI application depends on each customer’s policy, readiness and approval.",
    extra: {
      title: "Example workflows",
      note: "Illustrative examples, not completed client work.",
      items: ["Service case triage and knowledge-assisted resolution", "Sales and proposal preparation", "Order and service operations", "Government intake and program servicing", "Telecommunications support processes"],
    },
    rows: [
      { title: "What we connect", items: ["Salesforce workflows", "Data + knowledge", "Enterprise systems", "Human approvals"] },
      { title: "How trust is built in", items: ["Permissions", "Security", "Evaluation", "Monitoring", "Exception handling"] },
    ],
    why: WHY_EA,
    cta: "Discuss an AI Use Case",
    ctaHeading: "Discuss an AI use case",
  },
]

export const getOffering = (slug: string) => offerings.find((o) => o.slug === slug)!

export const servicesOverview = {
  heroTitle: "Engineering-led services from idea through ongoing operations.",
  heroLead:
    "We start by understanding your business processes and goals, then bring together the right combination of industry experience, Salesforce architecture, development, data, and integration expertise. From implementation and modernization to ongoing support and optimization, our teams help organizations build and maintain solutions that meet their evolving business needs.",
  coreTitle: "The right expertise for every stage.",
  crossTitle: "One approach, connected capabilities.",
  crossBody:
    "Our delivery approach brings together the expertise each project needs, from business architecture and Salesforce engineering to data, integrations, testing, security, and operational support. We apply proven methods and reusable components where appropriate, tailoring each solution to the client's requirements.",
  crossChips: ["Industry", "Architecture", "Salesforce", "Data", "AI", "Testing", "Operations"],
  approachBody: "Reuse the proven. Engineer the unique. Our delivery approach combines industry understanding, Salesforce expertise, and disciplined engineering to build solutions tailored to each organization's needs.",
}

export const howWeDeliver = {
  href: "/services/how-we-deliver",
  title: "How We Deliver",
  heroTitle: "Reuse the proven. Engineer the unique.",
  heroLead: "Reuse the proven. Engineer the unique. Our delivery model combines industry understanding, disciplined engineering and appropriate AI to turn business priorities into solutions that last.",
  overviewTitle: "One team around the business outcome.",
  overviewBody:
    "We combine the right specialists across business architecture, Salesforce, data, integration, security, QA, DevOps, AI and ongoing operations. Proven methods and accelerators provide a starting point; our engineers design and build the parts that are unique to each organization.",
  principles: [
    { title: "Start with the workflow", text: "Define outcomes and understand user needs.", icon: "route" },
    { title: "Bring the right specialists", text: "Assemble connected architecture and engineering disciplines.", icon: "users" },
    { title: "Reuse responsibly", text: "Apply proven assets while protecting customer and Enabled Analytics IP.", icon: "recycle" },
    { title: "Keep people accountable", text: "Use AI with customer approval and human review.", icon: "handshake" },
    { title: "Engineer for operations", text: "Include quality, security, adoption and maintainability from the start.", icon: "shieldcheck" },
  ] as Card[],
  framework: [{ title: "Understand" }, { title: "Shape" }, { title: "Build" }, { title: "Validate" }, { title: "Launch" }, { title: "Operate & Improve" }] as Step[],
  builtIn: ["Quality", "Security", "Adoption", "Maintainability", "Operational readiness"],
  cta: "Start a Conversation",
}

export type IndustryLink = { slug: string; href: string; title: string; icon: "landmark" | "radio" | "building"; text: string; link: string }

export const industryLinks: IndustryLink[] = [
  { slug: "public-sector", href: "/industries/public-sector", title: "Public Sector", icon: "landmark", text: "Modernize grants, constituent services and government workflows with secure, maintainable Salesforce solutions.", link: "Explore Public Sector" },
  { slug: "telecommunications", href: "/industries/telecommunications", title: "Telecommunications", icon: "radio", text: "Connect complex product, sales, order and service processes with Salesforce Communications Cloud and related technologies.", link: "Explore Telecommunications" },
  { slug: "commercial", href: "/industries/commercial", title: "Commercial", icon: "building", text: "Improve customer-facing and operational workflows across sales, service, data and connected business systems.", link: "Explore Commercial" },
]

export const industriesLanding = {
  heroTitle: "Industry expertise that strengthens delivery.",
  heroLead: "Every industry has its own operating realities. Enabled Analytics combines specialist engineering with practical industry knowledge to modernize workflows and support long-term operations.",
  why: [
    { title: "Real-world workflows", icon: "route" },
    { title: "Regulatory needs", icon: "shieldcheck" },
    { title: "Connected systems", icon: "cable" },
    { title: "Lasting outcomes", icon: "trending" },
  ] as Card[],
}

export const homeCopy = {
  label: "Salesforce Summit Partner | Engineering-led transformation",
  heading: "Industry-specific Salesforce solutions, engineered to scale.",
  lead: "Enabled Analytics helps commercial and public sector organizations modernize, integrate, and improve essential business processes. We combine specialist engineering, industry experience, and reusable accelerators to deliver Salesforce solutions built for long-term success. Where appropriate, we help clients integrate AI using their approved technologies and capabilities.",
  differentiators: [
    { title: "Specialist engineering", text: "Architecture, Salesforce, data, integration, and quality engineering expertise brought together around the problem.", icon: "cpu" },
    { title: "Industry understanding", text: "Experience with the workflows, stakeholders and operating realities of Public Sector and Telecommunications organizations.", icon: "landmark" },
    { title: "Reusable foundations", text: "Reusable frameworks, patterns, and accelerators help us reduce rework, accelerate delivery, and tailor solutions to each client's needs.", icon: "recycle" },
    { title: "Applied AI with purpose", text: "Where clients have approved AI capabilities, we help identify practical use cases and integrate AI into business workflows with appropriate security, governance, and human oversight.", icon: "sparkles" },
  ] as Card[],
  industriesTitle: "Experience that starts with your industry.",
  industriesLead: "Technology works best when it reflects how your organization operates. Explore our industry experience and the business workflows we help modernize.",
  servicesTitle: "From transformation to continuous improvement.",
}
