"use client";

import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Field, TextInput } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { formatMoney } from "@/lib/money";
import { defaultSalaryInput, estimateCtc, estimateHourly, professionalTaxPresets, type SalaryInput } from "@/lib/salary";
import { useDraftsStore } from "@/stores/drafts-store";
import { useState } from "react";

const inr = (value: number) => formatMoney(value, "INR", 0);

const Line = ({ label, value, hint }: { label: string; value: string; hint?: string }) => (
  <div className="flex items-baseline justify-between gap-4 border-b border-line py-2 text-sm">
    <div>
      <p>{label}</p>
      {hint ? <p className="text-xs text-moss">{hint}</p> : null}
    </div>
    <p className="font-medium tabular-nums">{value}</p>
  </div>
);

export const SalaryTool = () => {
  const hydrated = useHydratedStores();
  const salary = useDraftsStore((state) => state.salary);
  const setSalary = useDraftsStore((state) => state.setSalary);
  const [mode, setMode] = useState<"ctc" | "hourly">("ctc");

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening the calculator…</p>;

  const input: SalaryInput = { ...defaultSalaryInput, ...salary };
  const estimate = estimateCtc(input);
  const hourly = estimateHourly(input);
  const patch = (partial: Partial<SalaryInput>) => setSalary({ ...input, ...partial });

  return (
    <ToolShell guide={guides.salary}>
      <div className="no-print mb-6 flex gap-2" role="tablist" aria-label="Calculator">
        <button type="button" role="tab" aria-selected={mode === "ctc"} className={mode === "ctc" ? "rounded-full bg-ink px-4 py-2 text-sm text-paper" : "rounded-full border border-line bg-card px-4 py-2 text-sm"} onClick={() => setMode("ctc")}>
          Indian CTC
        </button>
        <button type="button" role="tab" aria-selected={mode === "hourly"} className={mode === "hourly" ? "rounded-full bg-ink px-4 py-2 text-sm text-paper" : "rounded-full border border-line bg-card px-4 py-2 text-sm"} onClick={() => setMode("hourly")}>
          Freelance rate
        </button>
      </div>

      {mode === "ctc" ? (
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-4">
            <Field label="Annual CTC" htmlFor="ctc" hint="The cost-to-company number on the offer, before you guess the in-hand.">
              <TextInput id="ctc" inputMode="numeric" value={input.ctc} onChange={(event) => patch({ ctc: Number(event.target.value) })} />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Basic, % of CTC" htmlFor="basic">
                <TextInput id="basic" type="number" min={0} max={100} value={input.basicPercent} onChange={(event) => patch({ basicPercent: Number(event.target.value) })} />
              </Field>
              <Field label="HRA, % of basic" htmlFor="hra">
                <TextInput id="hra" type="number" min={0} max={100} value={input.hraPercent} onChange={(event) => patch({ hraPercent: Number(event.target.value) })} />
              </Field>
            </div>
            <label className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                className="mt-1"
                checked={input.metro}
                onChange={(event) => patch({ metro: event.target.checked, hraPercent: event.target.checked ? 50 : 40 })}
              />
              <span>Metro city. This sets HRA to {input.metro ? "50" : "40"}% of basic and uses that rate for old-regime HRA exemption.</span>
            </label>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1" checked={input.pfCap} onChange={(event) => patch({ pfCap: event.target.checked })} />
              <span>Cap EPF at the ₹15,000 monthly wage ceiling. Leave this off if the offer calculates PF on full basic.</span>
            </label>
            <fieldset>
              <legend className="text-sm font-medium">Tax regime</legend>
              <div className="mt-2 flex gap-2">
                {(["new", "old"] as const).map((regime) => (
                  <button key={regime} type="button" aria-pressed={input.regime === regime} onClick={() => patch({ regime })} className={input.regime === regime ? "rounded-full bg-mint px-4 py-2 text-sm text-white" : "rounded-full border border-line bg-card px-4 py-2 text-sm"}>
                    {regime === "new" ? "New regime" : "Old regime"}
                  </button>
                ))}
              </div>
            </fieldset>
            <Field label="Professional tax, per year" htmlFor="pt" hint="Often ₹2,400 or ₹2,500. It varies by state. Choose none if your state does not levy it.">
              <select
                id="pt"
                className="w-full rounded-lg border border-line bg-card px-3 py-2 text-sm"
                value={String(input.professionalTax)}
                onChange={(event) => patch({ professionalTax: Number(event.target.value) })}
              >
                {professionalTaxPresets.map((preset) => (
                  <option key={preset.id} value={preset.annual}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </Field>
            {input.regime === "old" ? (
              <div className="grid gap-3">
                <Field label="Annual rent paid" htmlFor="rent" hint="Used only for a rough HRA exemption. Enter 0 if you do not pay rent.">
                  <TextInput id="rent" type="number" min={0} value={input.rent} onChange={(event) => patch({ rent: Number(event.target.value) })} />
                </Field>
                <Field label="Section 80C investments" htmlFor="80c" hint="Capped here at ₹1,50,000. Include EPF in this only if you want it counted.">
                  <TextInput id="80c" type="number" min={0} value={input.section80c} onChange={(event) => patch({ section80c: Number(event.target.value) })} />
                </Field>
                <Field label="Section 80D" htmlFor="80d" hint="Capped in this form at ₹1,00,000.">
                  <TextInput id="80d" type="number" min={0} value={input.section80d} onChange={(event) => patch({ section80d: Number(event.target.value) })} />
                </Field>
              </div>
            ) : null}
            <Field label="Hours you work in a week" htmlFor="hours" hint="Used only to show a rough value of one hour of take-home pay.">
              <TextInput id="hours" type="number" min={1} value={input.workHours} onChange={(event) => patch({ workHours: Number(event.target.value) })} />
            </Field>
          </div>
          <div className="rounded-3xl border border-line bg-card p-5" aria-live="polite">
            {estimate.valid ? (
              <>
                <p className="text-sm text-moss">Estimated monthly in-hand</p>
                <p className="mt-1 font-display text-5xl text-ink">{inr(estimate.monthlyInHand)}</p>
                <p className="mt-2 text-sm text-moss">
                  About {inr(estimate.hourlyFromTakeHome)} per hour of take-home pay, before you price freelance work. Effective tax is {(estimate.effectiveRate * 100).toFixed(1)}% of CTC.
                </p>
                <div className="mt-4">
                  <Line label="Basic" value={inr(estimate.basic)} />
                  <Line label="HRA" value={inr(estimate.hra)} />
                  <Line label="Special allowance" value={inr(estimate.special)} hint="What is left after basic, HRA, and employer PF." />
                  <Line label="Employer PF" value={inr(estimate.employerPf)} hint="Part of CTC. Not in this month’s bank credit." />
                  <Line label="Gross salary" value={inr(estimate.gross)} hint="CTC minus employer PF." />
                  <Line label="Employee PF" value={inr(estimate.employeePf)} hint="Deducted from pay. 12% of the same base." />
                  <Line label="Professional tax" value={inr(estimate.professionalTax)} />
                  <Line label="Standard deduction" value={inr(estimate.standardDeduction)} />
                  {input.regime === "old" ? <Line label="80C + 80D + HRA exemption" value={inr(estimate.section80c + estimate.section80d + estimate.hraExemption)} /> : null}
                  <Line label="Taxable income" value={inr(estimate.taxable)} />
                  <Line label="Tax from slabs" value={inr(estimate.slabTax)} />
                  <Line label="Rebate or marginal relief" value={inr(estimate.relief)} hint="Tax just above the rebate limit is held to the amount over the limit." />
                  <Line label="Surcharge" value={inr(estimate.surcharge)} hint="Applied above ₹50 lakh. Marginal relief on surcharge is not modeled." />
                  <Line label="Cess, 4%" value={inr(estimate.cess)} />
                  <Line label="Total income tax" value={inr(estimate.totalTax)} />
                  <Line label="Annual in-hand" value={inr(estimate.annualInHand)} />
                </div>
              </>
            ) : (
              <p className="text-danger">{estimate.message}</p>
            )}
            <p className="mt-4 text-xs leading-5 text-moss">
              New-regime slabs for tax year 2026–27: nil to ₹4 lakh, then 5%, 10%, 15%, 20%, 25%, and 30% above ₹24 lakh. Standard deduction for salary is ₹75,000. Rebate covers taxable income up to ₹12 lakh. Gratuity, variable pay, and bonus are not in this split. Confirm an offer with a chartered accountant or the Income Tax Department.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="grid gap-4">
            <Field label="Income you want in a year" htmlFor="target" hint="What you want before income tax. Tax is not taken out of this rate.">
              <TextInput id="target" type="number" min={0} value={input.targetIncome} onChange={(event) => patch({ targetIncome: Number(event.target.value) })} />
            </Field>
            <Field label="Business costs in a year" htmlFor="costs" hint="Software, an accountant, equipment. Added to the income before dividing by hours.">
              <TextInput id="costs" type="number" min={0} value={input.annualExpenses} onChange={(event) => patch({ annualExpenses: Number(event.target.value) })} />
            </Field>
            <Field label="Working weeks" htmlFor="weeks" hint="46 leaves room for leave and weeks with no client.">
              <TextInput id="weeks" type="number" min={1} max={52} value={input.billableWeeks} onChange={(event) => patch({ billableWeeks: Number(event.target.value) })} />
            </Field>
            <Field label="Hours you can bill in a week" htmlFor="billable" hint="25 is more honest than 40. The rest goes to sales, admin, and revisions.">
              <TextInput id="billable" type="number" min={1} value={input.billableHours} onChange={(event) => patch({ billableHours: Number(event.target.value) })} />
            </Field>
          </div>
          <div className="rounded-3xl border border-line bg-card p-5" aria-live="polite">
            <p className="text-sm text-moss">Hourly rate to quote</p>
            <p className="mt-1 font-display text-5xl">{hourly.billable > 0 ? inr(hourly.rate) : "—"}</p>
            <p className="mt-3 text-sm leading-6 text-moss">
              {inr(hourly.target)} across {hourly.billable.toLocaleString("en-IN")} billable hours. That is {input.billableWeeks} weeks at {input.billableHours} hours. A day rate at 5 billable hours is about {hourly.billable > 0 ? inr(hourly.rate * 5) : "—"}.
            </p>
          </div>
        </div>
      )}
      <div className="mt-6">
        <SavedNote />
      </div>
    </ToolShell>
  );
};
