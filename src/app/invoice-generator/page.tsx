import { InvoiceTool } from "@/components/invoice/invoice-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: guides.invoice.title,
  description: guides.invoice.description,
  path: guides.invoice.path,
});

const Page = () => (
  <Suspense fallback={<p className="px-6 py-16 text-moss">Opening the invoice generator…</p>}>
    <InvoiceTool />
  </Suspense>
);

export default Page;
