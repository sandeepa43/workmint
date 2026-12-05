import { emptyInvoice, type Invoice } from "@/lib/invoice";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { browserStorage } from "@/stores/storage";

type InvoiceState = {
  invoice: Invoice;
  setInvoice: (invoice: Invoice) => void;
};

export const useInvoiceStore = create<InvoiceState>()(
  persist(
    (set) => ({
      invoice: emptyInvoice(),
      setInvoice: (invoice) => set({ invoice }),
    }),
    { name: "workmint-invoice", storage: browserStorage, skipHydration: true, version: 1 },
  ),
);
