/**
 * Public Sector specialty landing pages (Jira EW-8, EW-9, EW-10).
 *
 * Copy is verbatim from the approved FINAL copy documents in the Website Redesign Content Hub
 * (SharePoint › Public Sector Specialty Landing Pages): GrantsMgmt_Copy_FINAL.docx (v7, approved 23 Nov 2026)
 * and LegTracking_Landing Page_Copy_FINAL.docx. Layout follows Mike's mockups in the same folders.
 * Grants Management was then revised per Jira EW-21 (16 Dec 2026): new introduction, unsupported
 * security and AI claims removed, new "Why Enabled Analytics" points without the illustration.
 * Legislative Tracking revised the same way per Jira EW-22 (17 Dec 2026), with its own button label.
 */
export type SolutionCard = { title: string; text: string; icon: string }

export type SpecialtyPage = {
  slug: string
  href: string
  /** Menu label and breadcrumb. */
  label: string
  /** One line for the Industries menu and the Public Sector page. */
  navText: string
  metaTitle: string
  metaDescription: string
  /** Case study focus area in lib/case-studies.ts. */
  focusArea: string
  /** Card icon on the Public Sector page. (The illustrated product panels were removed per Lisa, 17 Dec 2026: they could be mistaken for the real product.) */
  visual: "grants" | "legislative"
  hero: { eyebrow: string; title: string; lead: string }
  /** Label for the hero and closing buttons; defaults to "Request a demo". */
  cta?: string
  challenge: { title: string; items: { title: string; text: string }[] }
  solution: { title: string; items: SolutionCard[] }
  /** Without `title` the section is headed "Why Enabled Analytics". */
  why: { title?: string; items: { title: string; text: string }[] }
  caseStudies: { title: string; slugs: { slug: string; label: string }[] }
  closing: string
}

export const grantsManagement: SpecialtyPage = {
  slug: "grants-management",
  href: "/industries/public-sector/grants-management",
  label: "Grants Management",
  navText: "From application to closeout for state and local governments.",
  metaTitle: "Grants Management Application for State and Local Governments",
  metaDescription:
    "Enabled Analytics helps state and local government agencies design, implement, and modernize Salesforce grants management solutions. From application intake and reviews to awards, reporting, and closeout, we help organizations simplify administration, connect processes, and improve visibility across grant programs.",
  focusArea: "Grants Management",
  visual: "grants",
  hero: {
    eyebrow: "Grants Management Application for State and Local Governments",
    title: "More time working with your grantees. Less time tracking what's due.",
    lead: "Enabled Analytics helps state and local government agencies design, implement, and modernize Salesforce grants management solutions. From application intake and reviews to awards, reporting, and closeout, we help organizations simplify administration, connect processes, and improve visibility across grant programs.",
  },
  challenge: {
    title: "Each award brings its own requirements. Tracking them shouldn't depend on spreadsheets.",
    items: [
      { title: "Grant details spread across tools", text: "Applications, reviews, awards and reports often sit in separate systems, so the same details get entered more than once." },
      { title: "Reviews and approvals that are hard to follow", text: "Reviewer assignments, scores and sign-offs often move by email, making it hard to see where each application is waiting." },
      { title: "Requirements tracked apart from the grant", text: "Reporting deadlines, milestones and amendments sit in separate trackers that depend on manual updates." },
      { title: "Funding balances that are hard to report", text: "What's been paid, what remains and what's due on each funding source gets pieced together from payments to individual grantees." },
    ],
  },
  solution: {
    title: "A path for each program. Every requirement tied to its grant.",
    items: [
      { icon: "layers", title: "Multi-program management", text: "Each program's funding opportunities, eligibility criteria, forms and required documents, managed side by side without a separate system for each." },
      { icon: "globe", title: "Applicant and grantee portal", text: "Applicants and grantees submit applications, documents and reports, check status and see outstanding requirements." },
      { icon: "git", title: "Dynamic, multi-step routing", text: "Conditional, sequential or parallel paths for screening, reviews, scoring and award approvals that follow your lines of authority, with optional notifications at each step." },
      { icon: "calendar", title: "Payment schedules tied to deliverables", text: "Installment payments tied to each grant's milestones and required reports, with amendments tracked and reminders when items run overdue." },
      { icon: "database", title: "Funding source tracking", text: "Amounts awarded, paid, remaining and due on each grant, rolled up by program to the funding you received, with two-way financial system integration." },
      { icon: "chart", title: "Customizable dashboards", text: "Applications in review, upcoming deadlines, overdue reports, spending against program budgets and program results, for each team and for leadership." },
    ],
  },
  why: {
    items: [
      { title: "Public Sector Experience", text: "Experience implementing and modernizing Salesforce grants management solutions for state agencies and public education organizations." },
      { title: "Solutions Tailored to Your Programs", text: "Design and configure Salesforce solutions around grant programs, review processes, reporting requirements, and agency workflows." },
      { title: "Salesforce Engineering & Integration", text: "Connect grants management processes with existing systems and data while supporting maintainable, scalable solutions." },
    ],
  },
  caseStudies: {
    title: "Selected work from state and local teams.",
    slugs: [
      { slug: "state-developmental-disabilities-council-grants", label: "State-Level Developmental Disabilities Council" },
      { slug: "state-land-natural-resources-grants", label: "State-Level Land and Natural Resources Agency" },
      { slug: "state-emergency-communications-modernization", label: "State-Level Emergency Communications Agency" },
      { slug: "texas-school-district-grants-donations", label: "Top 15 U.S. City School District" },
    ],
  },
  closing: "Be ready when your next funding opportunity opens.",
}

export const legislativeTracking: SpecialtyPage = {
  slug: "legislative-tracking",
  href: "/industries/public-sector/legislative-tracking",
  label: "Legislative Tracking",
  navText: "Every bill from first alert to approved response.",
  metaTitle: "Legislative Tracking Application for Government Agencies",
  metaDescription:
    "Enabled Analytics helps government agencies implement and modernize Salesforce solutions for legislative tracking, bill analysis, fiscal impact assessments, and approval workflows. We connect legislative information with agency processes to help teams coordinate reviews, track deadlines, and prepare informed responses.",
  focusArea: "Legislative Tracking",
  visual: "legislative",
  hero: {
    eyebrow: "Legislative Tracking Application for Government Agencies",
    title: "More time shaping your agency's response. Less time coordinating it.",
    lead: "Enabled Analytics helps government agencies implement and modernize Salesforce solutions for legislative tracking, bill analysis, fiscal impact assessments, and approval workflows. We connect legislative information with agency processes to help teams coordinate reviews, track deadlines, and prepare informed responses.",
  },
  cta: "Discuss Your Legislative Tracking Needs",
  challenge: {
    title: "Session moves fast. Your review process shouldn't run on email.",
    items: [
      { title: "Alerts aren't assignments", text: "Your legislative alerts flag the bills that matter, but turning each one into an assigned review still happens by hand." },
      { title: "Status that's hard to keep current", text: "Your reviews, approvals and deadlines are spread across email and spreadsheets that depend on manual updates." },
      { title: "Bills that change as they move", text: "Each new version can need its own analysis, connected to the ones before it." },
      { title: "Fiscal timelines that compress", text: "Tight legislative deadlines can leave limited time for teams to assess program impacts, estimate costs, and coordinate fiscal responses." },
    ],
  },
  solution: {
    title: "The right path for every bill, from intake to approved response.",
    items: [
      { icon: "database", title: "Legislative Data Integration", text: "Connect bill information, updates, and versions from legislative data sources through supported integrations or file feeds." },
      { icon: "git", title: "Assignment & Review Routing", text: "Route bills to appropriate teams for review, impact assessment, and follow-up based on agency workflows." },
      { icon: "layers", title: "Bill & Version Tracking", text: "Organize legislative bills and versions while maintaining relevant analysis and review information." },
      { icon: "history", title: "Historical Bill Research", text: "Provide access to prior-session bill information and analyses where historical data is available." },
      { icon: "calculator", title: "Fiscal Impact & Notes", text: "Support fiscal impact assessments, cost estimates, and preparation of fiscal notes aligned with agency requirements." },
      { icon: "checkcircle", title: "Approval Workflows", text: "Configure review and approval steps that reflect agency responsibilities and decision-making processes." },
      { icon: "chart", title: "Dashboards & Reporting", text: "Provide visibility into bill assignments, review status, deadlines, workloads, and legislative impacts." },
      { icon: "shieldcheck", title: "Security & Access Controls", text: "Configure Salesforce permissions and access based on agency roles and security requirements." },
    ],
  },
  why: {
    title: "Legislative experience backed by Salesforce expertise",
    items: [
      { title: "Experience with Government Workflows", text: "Our experience includes legislative tracking and fiscal analysis solutions for state agencies across transportation, public safety, and education." },
      { title: "Solutions Designed Around Agency Needs", text: "We work with agencies to design Salesforce solutions that support their legislative review processes, organizational structures, approval requirements, and reporting needs." },
      { title: "Salesforce Engineering & Integration", text: "Our teams combine solution architecture, development, integration, and workflow automation expertise to support legislative operations and existing agency systems." },
    ],
  },
  caseStudies: {
    title: "How other agencies put it to work.",
    slugs: [
      { slug: "state-transportation-legislative-tracking", label: "Large State Transportation Agency" },
      { slug: "state-public-safety-legislative-tracking", label: "Large State Public Safety Agency" },
      { slug: "state-education-legislative-tracking", label: "Large State Education Agency" },
    ],
  },
  closing: "Be ready before the gavel drops.",
}

export const publicSectorSolutions = [grantsManagement, legislativeTracking]
