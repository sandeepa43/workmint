"use client";

import { SavedNote, ToolShell } from "@/components/tool-shell";
import { track } from "@/lib/analytics";
import { guides } from "@/lib/guides";
import { Button, Select, TextArea, TextInput } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { invoiceTitle, invoiceTotals, isInvoiceKind, type Invoice } from "@/lib/invoice";
import { currencies, formatMoney, type Currency } from "@/lib/money";
import { createId } from "@/lib/utils";
import { useInvoiceStore } from "@/stores/invoice-store";
import { useProfileStore } from "@/stores/profile-store";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

const formatInvoiceDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "—";
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const InvoicePreview = ({ invoice }: { invoice: Invoice }) => {
  const totals = invoiceTotals(invoice);
  const money = (value: number) => formatMoney(value, invoice.currency, 2);
  const dueLabel = invoice.kind === "quotation" ? "Valid until" : "Due date";
  return (
    <article className="print-sheet bg-white p-[12mm] text-[11pt] text-ink print:p-0">
      <header className="flex items-start justify-between gap-10">
        <div className="max-w-[90mm]">
          <p className="text-[13pt] font-semibold">{invoice.fromName || "Your name"}</p>
          <p className="mt-1 whitespace-pre-wrap text-[10pt] leading-5 text-moss">{[invoice.fromEmail, invoice.fromAddress, invoice.fromTaxId].filter(Boolean).join("\n")}</p>
        </div>
        <div className="shrink-0 text-right">
          <h2 className="font-display text-[28pt] leading-none font-bold tracking-tight uppercase">{invoiceTitle(invoice)}</h2>
          <p className="mt-2 text-[11pt] text-moss"># {invoice.number || "—"}</p>
        </div>
      </header>
      <div className="mt-10 grid grid-cols-2 items-start gap-10 text-[10pt]">
        <div>
          <p className="text-moss">Bill to</p>
          <p className="mt-1 font-semibold">{invoice.toName || "Client"}</p>
          <p className="whitespace-pre-wrap leading-5 text-moss">{[invoice.toEmail, invoice.toAddress].filter(Boolean).join("\n")}</p>
        </div>
        <dl className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-baseline gap-y-1.5">
          <dt className="text-moss">Date</dt>
          <dd className="text-right">{formatInvoiceDate(invoice.issueDate)}</dd>
          <dt className="text-moss">{dueLabel}</dt>
          <dd className="text-right">{formatInvoiceDate(invoice.dueDate)}</dd>
        </dl>
      </div>
      <p className="mt-8 flex items-center justify-end gap-10 bg-[#f3f4f6] px-4 py-2.5 font-semibold print:[print-color-adjust:exact]">
        <span>Balance due</span>
        <span>{money(totals.total)}</span>
      </p>
      <table className="mt-6 w-full border-separate border-spacing-0 text-left text-[10pt]">
        <thead>
          <tr className="bg-ink text-white print:[print-color-adjust:exact]">
            <th className="rounded-l-md px-3 py-2 font-medium">Item</th>
            <th className="px-3 py-2 text-right font-medium">Quantity</th>
            <th className="px-3 py-2 text-right font-medium">Rate</th>
            <th className="rounded-r-md px-3 py-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item) => (
            <tr key={item.id}>
              <td className="border-b border-line px-3 py-2.5">{item.description || "—"}</td>
              <td className="border-b border-line px-3 py-2.5 text-right">{item.quantity}</td>
              <td className="border-b border-line px-3 py-2.5 text-right">{money(item.rate)}</td>
              <td className="border-b border-line px-3 py-2.5 text-right">{money(item.quantity * item.rate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 ml-auto w-[70mm] text-[10pt]">
        <Row label="Subtotal" value={money(totals.subtotal)} />
        {totals.discount > 0 ? <Row label="Discount" value={`− ${money(totals.discount)}`} /> : null}
        {invoice.taxPercent > 0 && invoice.taxMode === "split" ? (
          <>
            <Row label={`CGST (${invoice.taxPercent / 2}%)`} value={money(totals.halfTax)} />
            <Row label={`SGST (${invoice.taxPercent / 2}%)`} value={money(totals.halfTax)} />
          </>
        ) : null}
        {invoice.taxPercent > 0 && invoice.taxMode === "single" ? (
          <Row label={invoice.currency === "INR" ? `IGST (${invoice.taxPercent}%)` : `Tax (${invoice.taxPercent}%)`} value={money(totals.tax)} />
        ) : null}
        {invoice.taxPercent <= 0 ? <Row label="Tax (0%)" value={money(0)} /> : null}
        <p className="mt-2 flex justify-between border-t border-ink pt-2 font-semibold">
          <span>Total</span>
          <span>{money(totals.total)}</span>
        </p>
      </div>
      {invoice.paymentDetails ? (
        <div className="mt-8 text-[10pt]">
          <p className="text-[8pt] tracking-[0.14em] text-moss uppercase">Payment</p>
          <p className="mt-1 whitespace-pre-wrap">{invoice.paymentDetails}</p>
        </div>
      ) : null}
      {invoice.notes ? <p className="mt-6 text-[10pt] text-moss">{invoice.notes}</p> : null}
    </article>
  );
};

const Row = ({ label, value }: { label: string; value: string }) => (
  <p className="flex justify-between py-0.5">
    <span className="text-moss">{label}</span>
    <span>{value}</span>
  </p>
);

export const InvoiceTool = () => {
  const hydrated = useHydratedStores();
  const invoice = useInvoiceStore((state) => state.invoice);
  const setInvoice = useInvoiceStore((state) => state.setInvoice);
  const profile = useProfileStore((state) => state.profile);
  const params = useSearchParams();

  useEffect(() => {
    if (!hydrated) return;
    const kind = params.get("type");
    if (isInvoiceKind(kind)) setInvoice({ ...useInvoiceStore.getState().invoice, kind });
  }, [hydrated, params, setInvoice]);

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your saved invoice…</p>;

  const patch = (partial: Partial<Invoice>) => setInvoice({ ...invoice, ...partial });
  const totals = invoiceTotals(invoice);

  const handleUseProfile = () =>
    patch({
      fromName: profile.fullName,
      fromEmail: profile.email,
      fromAddress: [profile.location, profile.phone, profile.website].filter(Boolean).join("\n"),
    });

  const handleToday = () => {
    const today = new Date();
    const due = new Date(today);
    due.setDate(due.getDate() + 15);
    const iso = (date: Date) => date.toISOString().slice(0, 10);
    patch({ issueDate: iso(today), dueDate: iso(due) });
  };

  const handleDownload = () => {
    track("invoice_downloaded");
    window.print();
  };

  const sheetInput = "w-full border-0 bg-transparent px-0 py-1 text-sm text-ink outline-none placeholder:text-moss/70 focus:border-b focus:border-mint";
  const sheetArea = "min-h-16! w-full resize-y border-0 bg-transparent px-0 py-1 text-sm text-ink outline-none placeholder:text-moss/70 focus:border-b focus:border-mint";

  return (
    <ToolShell guide={guides.invoice} compact title={invoice.kind === "quotation" ? "Quotation" : undefined}>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
        <article className="no-print rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-8">
          <div className="grid items-start gap-8 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-moss uppercase">From</p>
              <TextInput className={sheetInput} aria-label="From" placeholder="Who is this from?" value={invoice.fromName} onChange={(event) => patch({ fromName: event.target.value })} />
              <TextInput className={sheetInput} aria-label="From email" placeholder="Email" value={invoice.fromEmail} onChange={(event) => patch({ fromEmail: event.target.value })} />
              <TextArea className={sheetArea} aria-label="From address" placeholder="Address" rows={2} value={invoice.fromAddress} onChange={(event) => patch({ fromAddress: event.target.value })} />
              <TextInput className={sheetInput} aria-label="Tax ID or GSTIN" placeholder="GSTIN, if you have one" value={invoice.fromTaxId} onChange={(event) => patch({ fromTaxId: event.target.value })} />
            </div>
            <div>
              <p className="font-display text-4xl font-extrabold tracking-tight sm:text-right">{invoiceTitle(invoice)}</p>
              <TextInput className={`${sheetInput} sm:text-right`} aria-label="Invoice number" value={invoice.number} onChange={(event) => patch({ number: event.target.value })} />
            </div>
          </div>
          <div className="mt-8 grid items-start gap-8 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-moss uppercase">Bill to</p>
              <TextInput className={sheetInput} aria-label="Bill to" placeholder="Client name" value={invoice.toName} onChange={(event) => patch({ toName: event.target.value })} />
              <TextInput className={sheetInput} aria-label="Client email" placeholder="Client email" value={invoice.toEmail} onChange={(event) => patch({ toEmail: event.target.value })} />
              <TextArea className={sheetArea} aria-label="Client address" placeholder="Client address" rows={2} value={invoice.toAddress} onChange={(event) => patch({ toAddress: event.target.value })} />
            </div>
            <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 sm:pt-6">
              <label htmlFor="inv-issue" className="text-sm text-moss">
                Date
              </label>
              <TextInput id="inv-issue" type="date" value={invoice.issueDate} onChange={(event) => patch({ issueDate: event.target.value })} />
              <label htmlFor="inv-due" className="text-sm text-moss">
                {invoice.kind === "quotation" ? "Valid until" : "Due date"}
              </label>
              <TextInput id="inv-due" type="date" value={invoice.dueDate} onChange={(event) => patch({ dueDate: event.target.value })} />
            </div>
          </div>
          <div className="mt-8">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-moss uppercase">Line items</p>
              <button type="button" className="text-sm font-semibold text-mint" onClick={() => patch({ items: [...invoice.items, { id: createId(), description: "", quantity: 1, rate: 0 }] })}>
                Add line
              </button>
            </div>
            <div className="grid grid-cols-[1fr_72px_96px_auto] gap-2 border-b border-ink pb-2 text-xs font-medium text-moss">
              <span>Description</span>
              <span className="text-right">Qty</span>
              <span className="text-right">Rate</span>
              <span className="sr-only">Remove</span>
            </div>
            {invoice.items.map((item) => (
              <div key={item.id} className="grid grid-cols-[1fr_72px_96px_auto] items-center gap-2 border-b border-line py-2">
                <TextInput aria-label="Description" placeholder="What you did" value={item.description} onChange={(event) => patch({ items: invoice.items.map((entry) => (entry.id === item.id ? { ...entry, description: event.target.value } : entry)) })} />
                <TextInput aria-label="Quantity" type="number" min={0} value={item.quantity} onChange={(event) => patch({ items: invoice.items.map((entry) => (entry.id === item.id ? { ...entry, quantity: Number(event.target.value) } : entry)) })} />
                <TextInput aria-label="Rate" type="number" min={0} value={item.rate} onChange={(event) => patch({ items: invoice.items.map((entry) => (entry.id === item.id ? { ...entry, rate: Number(event.target.value) } : entry)) })} />
                <button type="button" className="px-2 text-sm text-moss hover:text-ink disabled:opacity-40" disabled={invoice.items.length === 1} onClick={() => patch({ items: invoice.items.filter((entry) => entry.id !== item.id) })} aria-label="Remove line">
                  Remove
                </button>
              </div>
            ))}
          </div>
          <p className="mt-4 text-right text-lg font-semibold" aria-live="polite">
            Total {formatMoney(totals.total, invoice.currency, 2)}
          </p>
          <TextArea className="mt-6 min-h-16" aria-label="Payment details" placeholder="UPI, account number, or a payment link" value={invoice.paymentDetails} onChange={(event) => patch({ paymentDetails: event.target.value })} />
          <TextArea className="mt-3 min-h-16" aria-label="Note" placeholder="Note for the client" value={invoice.notes} onChange={(event) => patch({ notes: event.target.value })} />
        </article>
        <aside className="no-print grid gap-3 lg:sticky lg:top-20">
          <Button onClick={handleDownload}>Download PDF</Button>
          <p className="text-xs leading-5 text-moss">Opens the print dialog. Choose Save as PDF. Nothing is uploaded.</p>
          <div className="flex gap-2">
            {(["invoice", "quotation"] as const).map((kind) => (
              <button key={kind} type="button" aria-pressed={invoice.kind === kind} onClick={() => patch({ kind })} className={invoice.kind === kind ? "rounded-full bg-ink px-3 py-1.5 text-sm text-paper" : "rounded-full border border-line bg-card px-3 py-1.5 text-sm"}>
                {kind === "invoice" ? "Invoice" : "Quotation"}
              </button>
            ))}
          </div>
          <label className="text-xs text-moss" htmlFor="inv-currency">
            Currency
            <Select id="inv-currency" value={invoice.currency} onChange={(event) => patch({ currency: event.target.value as Currency })}>
              {currencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </Select>
          </label>
          <Button variant="secondary" onClick={handleUseProfile}>
            Use my profile
          </Button>
          <Button variant="secondary" onClick={handleToday}>
            Use today&apos;s dates
          </Button>
          <label className="text-xs text-moss" htmlFor="inv-tax">
            Tax %
            <TextInput id="inv-tax" type="number" min={0} value={invoice.taxPercent} onChange={(event) => patch({ taxPercent: Number(event.target.value) })} />
          </label>
          <div className="flex flex-wrap gap-2">
            {[0, 5, 18].map((rate) => (
              <button key={rate} type="button" className="rounded-lg border border-line bg-card px-3 py-1.5 text-sm" onClick={() => patch({ taxPercent: rate })}>
                {rate}%
              </button>
            ))}
          </div>
          <button type="button" className="text-left text-sm text-moss hover:text-ink" onClick={() => patch({ taxMode: invoice.taxMode === "split" ? "single" : "split" })}>
            {invoice.taxMode === "split" ? "Showing CGST + SGST" : "Showing a single tax line"}
          </button>
          <label className="text-xs text-moss" htmlFor="inv-discount">
            Discount
            <TextInput id="inv-discount" type="number" min={0} value={invoice.discountValue} onChange={(event) => patch({ discountValue: Number(event.target.value) })} />
          </label>
          <Select id="inv-discount-type" aria-label="Discount type" value={invoice.discountType} onChange={(event) => patch({ discountType: event.target.value === "flat" ? "flat" : "percent" })}>
            <option value="percent">Percent</option>
            <option value="flat">Flat amount</option>
          </Select>
        </aside>
      </div>
      <div className="hidden print:block">
        <InvoicePreview invoice={invoice} />
      </div>
      <SavedNote />
    </ToolShell>
  );
};
