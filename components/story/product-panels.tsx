import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Illustrated product views for the Public Sector specialty pages. They fill the mockups'
 * "VISUAL: product screenshot" and "VISUAL: dashboard screenshot" slots with sample data and
 * are labelled as illustrative. Swap in real Salesforce screenshots when they are available.
 */

function Frame({ title, caption, children, className }: { title: string; caption: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className={cn("relative", className)}>
      <div aria-hidden="true" className="absolute -inset-3 rotate-2 rounded-[1.75rem] bg-brand-100/60" />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-lift" role="img" aria-label={`Illustration: ${caption}`}>
        <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-brand-200" />
          <span className="size-2.5 rounded-full bg-brand-100" />
          <span className="size-2.5 rounded-full bg-brand-100" />
          <span className="ml-2 truncate font-mono text-[0.6875rem] tracking-[0.08em] text-ink-subtle uppercase">{title}</span>
        </div>
        <div aria-hidden="true" className="p-4 sm:p-5">
          {children}
        </div>
      </div>
      <figcaption className="relative mt-4 text-center text-sm text-ink-subtle">Illustrative view: {caption}</figcaption>
    </figure>
  )
}

function Pill({ children, tone = "brand" }: { children: React.ReactNode; tone?: "brand" | "ok" | "warn" | "muted" }) {
  const cls = {
    brand: "bg-brand-50 text-brand-700 ring-brand-100",
    ok: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    warn: "bg-amber-50 text-amber-700 ring-amber-100",
    muted: "bg-surface text-ink-muted ring-line",
  }[tone]
  return <span className={cn("inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold ring-1", cls)}>{children}</span>
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[0.625rem] font-semibold tracking-wide text-ink-subtle uppercase">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-ink">{value}</p>
    </div>
  )
}

function Bar({ label, value, max, tone = "bg-brand-500" }: { label: string; value: number; max: number; tone?: string }) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <span className="w-24 shrink-0 truncate text-ink-muted">{label}</span>
      <span className="h-2 flex-1 overflow-hidden rounded-full bg-brand-50">
        <span className={cn("block h-full rounded-full", tone)} style={{ width: `${Math.round((value / max) * 100)}%` }} />
      </span>
      <span className="w-8 text-right font-semibold text-ink">{value}</span>
    </div>
  )
}

function Stat({ value, label, tone = "text-brand-700" }: { value: string; label: string; tone?: string }) {
  return (
    <div className="rounded-xl bg-surface p-3">
      <p className={cn("font-heading text-xl font-extrabold", tone)}>{value}</p>
      <p className="mt-0.5 text-[0.6875rem] leading-tight text-ink-muted">{label}</p>
    </div>
  )
}

/** Grant record: payment schedule, required reports and funding source balance. */
export function GrantRecordPanel({ caption }: { caption: string }) {
  const payments = [
    { label: "Installment 1", when: "Paid · Jan 15", tone: "ok" as const, amount: "$60,000" },
    { label: "Installment 2", when: "Due · Apr 15", tone: "brand" as const, amount: "$60,000" },
    { label: "Installment 3", when: "On Q3 report", tone: "muted" as const, amount: "$60,000" },
  ]
  return (
    <Frame title="Grant record" caption={caption}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[0.6875rem] font-semibold text-brand-600">GRANT-2026-0142</p>
          <p className="font-heading text-lg leading-tight font-bold text-ink">Community Inclusion Program</p>
        </div>
        <Pill tone="ok">Active</Pill>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 border-y border-line py-3">
        <Field label="Awarded" value="$180,000" />
        <Field label="Paid" value="$60,000" />
        <Field label="Remaining" value="$120,000" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-bold text-ink">Payment schedule</p>
          <ul className="space-y-2">
            {payments.map((p) => (
              <li key={p.label} className="flex items-center justify-between gap-2 rounded-lg border border-line px-2.5 py-2 text-xs">
                <span>
                  <span className="block font-semibold text-ink">{p.label}</span>
                  <span className="text-ink-subtle">{p.when}</span>
                </span>
                <Pill tone={p.tone}>{p.amount}</Pill>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-bold text-ink">Required reports</p>
            <ul className="space-y-1.5 text-xs">
              <li className="flex items-center justify-between gap-2"><span className="text-ink-muted">Q1 progress report</span><Pill tone="ok">Received</Pill></li>
              <li className="flex items-center justify-between gap-2"><span className="text-ink-muted">Q2 progress report</span><Pill tone="warn">Due in 5 days</Pill></li>
              <li className="flex items-center justify-between gap-2"><span className="text-ink-muted">Final report</span><Pill tone="muted">Not started</Pill></li>
            </ul>
          </div>
          <div className="rounded-xl bg-brand-50 p-3">
            <p className="text-[0.625rem] font-semibold tracking-wide text-brand-700 uppercase">Funding source balance</p>
            <p className="mt-1 font-heading text-lg font-extrabold text-ink">$2.4M of $3.1M</p>
            <span className="mt-2 block h-2 overflow-hidden rounded-full bg-white"><span className="block h-full w-[77%] rounded-full bg-brand-500" /></span>
          </div>
        </div>
      </div>
    </Frame>
  )
}

/** Grants dashboard: upcoming deadlines, overdue reports and spending by program. */
export function GrantsDashboardPanel({ caption }: { caption: string }) {
  return (
    <Frame title="Grants dashboard" caption={caption}>
      <div className="grid grid-cols-3 gap-2">
        <Stat value="38" label="Applications in review" />
        <Stat value="12" label="Deadlines this month" />
        <Stat value="4" label="Overdue reports" tone="text-amber-600" />
      </div>
      <p className="mt-5 mb-2 text-xs font-bold text-ink">Spending by program</p>
      <div className="space-y-2">
        <Bar label="Community Inclusion" value={72} max={100} />
        <Bar label="Water Quality" value={54} max={100} />
        <Bar label="Emergency 911" value={88} max={100} />
        <Bar label="School Enrichment" value={35} max={100} />
      </div>
      <p className="mt-5 mb-2 text-xs font-bold text-ink">Upcoming deadlines</p>
      <ul className="divide-y divide-line text-xs">
        <li className="flex justify-between py-1.5"><span className="text-ink-muted">Q2 report · Water Quality</span><span className="font-semibold text-ink">Apr 30</span></li>
        <li className="flex justify-between py-1.5"><span className="text-ink-muted">Milestone 3 · Emergency 911</span><span className="font-semibold text-ink">May 12</span></li>
      </ul>
    </Frame>
  )
}

/** Bill record: versions, routing status and fiscal impact. */
export function BillRecordPanel({ caption }: { caption: string }) {
  const routing = [
    { step: "Government relations", state: "Assigned", tone: "ok" as const },
    { step: "Program review", state: "Complete", tone: "ok" as const },
    { step: "Fiscal estimate", state: "In progress", tone: "brand" as const },
    { step: "Final approval", state: "Waiting", tone: "muted" as const },
  ]
  return (
    <Frame title="Bill record" caption={caption}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[0.6875rem] font-semibold text-brand-600">HB 1024 · 2027 Regular Session</p>
          <p className="font-heading text-lg leading-tight font-bold text-ink">Relating to agency reporting requirements</p>
        </div>
        <Pill tone="warn">Fiscal note due in 2 days</Pill>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        <Pill tone="muted">Introduced</Pill>
        <Pill tone="muted">Committee substitute</Pill>
        <Pill tone="brand">Engrossed · current</Pill>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-2 text-xs font-bold text-ink">Routing</p>
          <ol className="space-y-2">
            {routing.map((r, i) => (
              <li key={r.step} className="flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-full bg-brand-600 text-[0.625rem] font-bold text-white">{i + 1}</span>
                  <span className="text-ink-muted">{r.step}</span>
                </span>
                <Pill tone={r.tone}>{r.state}</Pill>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl bg-brand-50 p-3">
          <p className="text-[0.625rem] font-semibold tracking-wide text-brand-700 uppercase">Fiscal impact</p>
          <p className="mt-1 font-heading text-lg font-extrabold text-ink">$1.2M</p>
          <p className="text-[0.6875rem] text-ink-muted">Biennium estimate · 4 positions</p>
          <div className="mt-3 space-y-1.5 text-[0.6875rem]">
            <div className="flex justify-between"><span className="text-ink-muted">Personnel</span><span className="font-semibold text-ink">$880K</span></div>
            <div className="flex justify-between"><span className="text-ink-muted">Systems</span><span className="font-semibold text-ink">$320K</span></div>
          </div>
        </div>
      </div>
    </Frame>
  )
}

/** Legislative dashboard: workloads, status and overdue actions. */
export function LegislativeDashboardPanel({ caption }: { caption: string }) {
  return (
    <Frame title="Legislative dashboard" caption={caption}>
      <div className="grid grid-cols-3 gap-2">
        <Stat value="146" label="Bills tracked" />
        <Stat value="31" label="Reviews in progress" />
        <Stat value="6" label="Overdue actions" tone="text-amber-600" />
      </div>
      <p className="mt-5 mb-2 text-xs font-bold text-ink">Workload by team</p>
      <div className="space-y-2">
        <Bar label="Government relations" value={24} max={30} />
        <Bar label="Finance" value={18} max={30} />
        <Bar label="Legal" value={11} max={30} />
        <Bar label="Programs" value={15} max={30} />
      </div>
      <p className="mt-5 mb-2 text-xs font-bold text-ink">Overdue actions</p>
      <ul className="divide-y divide-line text-xs">
        <li className="flex justify-between py-1.5"><span className="text-ink-muted">SB 311 · fiscal estimate</span><span className="font-semibold text-amber-600">1 day late</span></li>
        <li className="flex justify-between py-1.5"><span className="text-ink-muted">HB 877 · legal review</span><span className="font-semibold text-amber-600">2 days late</span></li>
      </ul>
    </Frame>
  )
}
