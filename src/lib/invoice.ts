import type { Currency } from "@/lib/money";

export type LineItem = {
  id: string;
  description: string;
  quantity: number;
  rate: number;
};

export type InvoiceKind = "invoice" | "quotation";
export type DiscountType = "percent" | "flat";
export type TaxMode = "single" | "split";

export type Invoice = {
  kind: InvoiceKind;
  fromName: string;
  fromEmail: string;
  fromAddress: string;
  fromTaxId: string;
  toName: string;
  toEmail: string;
  toAddress: string;
  number: string;
  issueDate: string;
  dueDate: string;
  currency: Currency;
  items: LineItem[];
  discountType: DiscountType;
  discountValue: number;
  taxPercent: number;
  taxMode: TaxMode;
  notes: string;
  paymentDetails: string;
};

export const emptyInvoice = (): Invoice => ({
  kind: "invoice",
  fromName: "",
  fromEmail: "",
  fromAddress: "",
  fromTaxId: "",
  toName: "",
  toEmail: "",
  toAddress: "",
  number: "INV-001",
  issueDate: "",
  dueDate: "",
  currency: "INR",
  items: [{ id: "line-1", description: "", quantity: 1, rate: 0 }],
  discountType: "percent",
  discountValue: 0,
  taxPercent: 0,
  taxMode: "single",
  notes: "Thank you for the work together.",
  paymentDetails: "",
});

export const invoiceTotals = (invoice: Invoice) => {
  const subtotal = invoice.items.reduce((sum, item) => {
    const quantity = Number.isFinite(item.quantity) ? item.quantity : 0;
    const rate = Number.isFinite(item.rate) ? item.rate : 0;
    return sum + quantity * rate;
  }, 0);
  const rawDiscount =
    invoice.discountType === "percent" ? subtotal * (Math.max(0, invoice.discountValue) / 100) : Math.max(0, invoice.discountValue);
  const discount = Math.min(subtotal, rawDiscount);
  const afterDiscount = Math.max(0, subtotal - discount);
  const tax = afterDiscount * (Math.max(0, invoice.taxPercent) / 100);
  const total = afterDiscount + tax;
  return { subtotal, discount, afterDiscount, tax, halfTax: tax / 2, total };
};

export const invoiceTitle = (invoice: Invoice) => {
  if (invoice.kind === "quotation") return "Quotation";
  if (invoice.currency === "INR" && invoice.taxPercent > 0) return "Tax invoice";
  return "Invoice";
};

export const isInvoiceKind = (value: string | null): value is InvoiceKind =>
  value === "invoice" || value === "quotation";
