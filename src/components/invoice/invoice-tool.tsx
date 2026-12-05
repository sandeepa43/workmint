"use client";

import { PreviewFrame } from "@/components/preview-frame";
import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button, Field, PrintBar, Select, TextArea, TextInput } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { invoiceTitle, invoiceTotals, isInvoiceKind, type Invoice, type TaxMode } from "@/lib/invoice";
import { currencies, formatMoney, type Currency } from "@/lib/money";
import { createId } from "@/lib/utils";
import { useInvoiceStore } from "@/stores/invoice-store";
import { useProfileStore } from "@/stores/profile-store";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

const InvoicePreview = ({ invoice }: { invoice: Invoice }) => {
  const totals = invoiceTotals(invoice);
  const money = (value: number) => formatMoney(value, invoice.currency, 2);
  return (
    <article className="print-sheet min-h-[297mm] bg-white p-[12mm] text-[11pt] text-ink print:min-h-0">
      <header className="flex items-start justify-between gap-6 border-b border-ink pb-4">
        <div>
          <h2 className="font-display text-[26pt] leading-none">{invoiceTitle(invoice)}</h2>
          <p className="mt-2 text-[10pt] text-moss">{invoice.number || "No number yet"}</p>
        </div>
        <div className="text-right text-[10pt]">
          <p>Issued {invoice.issueDate || "—"}</p>
          <p>{invoice.kind === "quotation" ? "Valid until" : "Due"} {invoice.dueDate || "—"}</p>
        </div>
      </header>
      <div className="mt-5 grid grid-cols-2 gap-6 text-[10pt]">
        <div>
          <p className="text-[8pt] tracking-[0.14em] text-moss uppercase">From</p>
          <p className="mt-1 font-semibold">{invoice.fromName || "Your name"}</p>
          <p className="whitespace-pre-wrap text-moss">{[invoice.fromEmail, invoice.fromAddress, invoice.fromTaxId].filter(Boolean).join("\n")}</p>
        </div>
        <div>
          <p className="text-[8pt] tracking-[0.14em] text-moss uppercase">To</p>
          <p className="mt-1 font-semibold">{invoice.toName || "Client"}</p>
          <p className="whitespace-pre-wrap text-moss">{[invoice.toEmail, invoice.toAddress].filter(Boolean).join("\n")}</p>
        </div>
      </div>
      <table className="mt-6 w-full text-left text-[10pt]">
        <thead>
          <tr className="border-b border-ink">
            <th className="py-2 font-medium">Description</th>
            <th className="py-2 text-right font-medium">Qty</th>
            <th className="py-2 text-right font-medium">Rate</th>
            <th className="py-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item) => (
            <tr key={item.id} className="border-b border-line">
              <td className="py-2 pr-3">{item.description || "—"}</td>
              <td className="py-2 text-right">{item.quantity}</td>
              <td className="py-2 text-right">{money(item.rate)}</td>
              <td className="py-2 text-right">{money(item.quantity * item.rate)}</td>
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

  return (
    <ToolShell guide={guides.invoice} title={invoice.kind === "quotation" ? "Quotation" : undefined}>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.95fr)]">
        <div className="no-print grid gap-4">
          <fieldset>
            <legend className="text-sm font-medium">Document</legend>
            <div className="mt-2 flex gap-2">
              {(["invoice", "quotation"] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={invoice.kind === kind}
                  onClick={() => patch({ kind })}
                  className={invoice.kind === kind ? "rounded-full bg-ink px-4 py-2 text-sm text-paper" : "rounded-full border border-line bg-card px-4 py-2 text-sm"}
                >
                  {kind === "invoice" ? "Invoice" : "Quotation"}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={handleUseProfile}>
              Use my profile as sender
            </Button>
            <Button variant="secondary" onClick={handleToday}>
              Use today&apos;s dates
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Number" htmlFor="inv-number">
              <TextInput id="inv-number" value={invoice.number} onChange={(event) => patch({ number: event.target.value })} />
            </Field>
            <Field label="Currency" htmlFor="inv-currency">
              <Select id="inv-currency" value={invoice.currency} onChange={(event) => patch({ currency: event.target.value as Currency })}>
                {currencies.map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Issue date" htmlFor="inv-issue">
              <TextInput id="inv-issue" type="date" value={invoice.issueDate} onChange={(event) => patch({ issueDate: event.target.value })} />
            </Field>
            <Field label={invoice.kind === "quotation" ? "Valid until" : "Due date"} htmlFor="inv-due">
              <TextInput id="inv-due" type="date" value={invoice.dueDate} onChange={(event) => patch({ dueDate: event.target.value })} />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="From" htmlFor="inv-from">
              <TextInput id="inv-from" value={invoice.fromName} onChange={(event) => patch({ fromName: event.target.value })} />
            </Field>
            <Field label="From email" htmlFor="inv-from-email">
              <TextInput id="inv-from-email" value={invoice.fromEmail} onChange={(event) => patch({ fromEmail: event.target.value })} />
            </Field>
          </div>
          <Field label="From address" htmlFor="inv-from-address">
            <TextArea id="inv-from-address" value={invoice.fromAddress} onChange={(event) => patch({ fromAddress: event.target.value })} />
          </Field>
          <Field label="Tax ID or GSTIN" htmlFor="inv-tax-id" hint="Leave blank if you are not registered. Do not invent a number.">
            <TextInput id="inv-tax-id" value={invoice.fromTaxId} onChange={(event) => patch({ fromTaxId: event.target.value })} />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Bill to" htmlFor="inv-to">
              <TextInput id="inv-to" value={invoice.toName} onChange={(event) => patch({ toName: event.target.value })} />
            </Field>
            <Field label="Client email" htmlFor="inv-to-email">
              <TextInput id="inv-to-email" value={invoice.toEmail} onChange={(event) => patch({ toEmail: event.target.value })} />
            </Field>
          </div>
          <Field label="Client address" htmlFor="inv-to-address">
            <TextArea id="inv-to-address" value={invoice.toAddress} onChange={(event) => patch({ toAddress: event.target.value })} />
          </Field>
          <div className="grid gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">Line items</h2>
              <Button
                variant="secondary"
                onClick={() => patch({ items: [...invoice.items, { id: createId(), description: "", quantity: 1, rate: 0 }] })}
              >
                Add line
              </Button>
            </div>
            {invoice.items.map((item) => (
              <div key={item.id} className="grid gap-2 rounded-2xl border border-line bg-card p-3 sm:grid-cols-[1fr_80px_120px_auto]">
                <TextInput
                  aria-label="Description"
                  value={item.description}
                  placeholder="What you did"
                  onChange={(event) =>
                    patch({ items: invoice.items.map((entry) => (entry.id === item.id ? { ...entry, description: event.target.value } : entry)) })
                  }
                />
                <TextInput
                  aria-label="Quantity"
                  type="number"
                  min={0}
                  value={item.quantity}
                  onChange={(event) =>
                    patch({
                      items: invoice.items.map((entry) =>
                        entry.id === item.id ? { ...entry, quantity: Number(event.target.value) } : entry,
                      ),
                    })
                  }
                />
                <TextInput
                  aria-label="Rate"
                  type="number"
                  min={0}
                  value={item.rate}
                  onChange={(event) =>
                    patch({
                      items: invoice.items.map((entry) => (entry.id === item.id ? { ...entry, rate: Number(event.target.value) } : entry)),
                    })
                  }
                />
                <Button
                  variant="danger"
                  disabled={invoice.items.length === 1}
                  onClick={() => patch({ items: invoice.items.filter((entry) => entry.id !== item.id) })}
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Discount" htmlFor="inv-discount">
              <TextInput
                id="inv-discount"
                type="number"
                min={0}
                value={invoice.discountValue}
                onChange={(event) => patch({ discountValue: Number(event.target.value) })}
              />
            </Field>
            <Field label="Discount type" htmlFor="inv-discount-type">
              <Select
                id="inv-discount-type"
                value={invoice.discountType}
                onChange={(event) => patch({ discountType: event.target.value === "flat" ? "flat" : "percent" })}
              >
                <option value="percent">Percent</option>
                <option value="flat">Flat amount</option>
              </Select>
            </Field>
            <Field label="Tax %" htmlFor="inv-tax">
              <TextInput id="inv-tax" type="number" min={0} value={invoice.taxPercent} onChange={(event) => patch({ taxPercent: Number(event.target.value) })} />
            </Field>
          </div>
          <div className="flex flex-wrap gap-2">
            {[0, 5, 18].map((rate) => (
              <Button key={rate} variant="secondary" onClick={() => patch({ taxPercent: rate })}>
                {rate}%
              </Button>
            ))}
            <Button variant="secondary" onClick={() => patch({ taxMode: invoice.taxMode === "split" ? "single" : ("split" as TaxMode) })}>
              {invoice.taxMode === "split" ? "Showing CGST + SGST" : "Showing a single tax line"}
            </Button>
          </div>
          <p className="text-xs leading-5 text-moss">
            Same-state Indian GST is usually split into CGST and SGST. A client in another state is usually IGST, one line. This button only changes the label. It does not decide which one you owe.
          </p>
          <Field label="Payment details" htmlFor="inv-pay" hint="UPI, account number, IFSC, or a payment link.">
            <TextArea id="inv-pay" value={invoice.paymentDetails} onChange={(event) => patch({ paymentDetails: event.target.value })} />
          </Field>
          <Field label="Note" htmlFor="inv-notes">
            <TextArea id="inv-notes" value={invoice.notes} onChange={(event) => patch({ notes: event.target.value })} />
          </Field>
          <p className="text-sm font-medium" aria-live="polite">
            Total {formatMoney(totals.total, invoice.currency, 2)}
          </p>
        </div>
        <div className="lg:sticky lg:top-20">
          <PrintBar event="invoice_downloaded" />
          <PreviewFrame>
            <InvoicePreview invoice={invoice} />
          </PreviewFrame>
        </div>
      </div>
      <SavedNote />
    </ToolShell>
  );
};
