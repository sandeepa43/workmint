import { ColdEmailTool } from "@/components/letters/cold-email-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: guides.cold.title,
  description: guides.cold.description,
  path: guides.cold.path,
});

const Page = () => (
  <Suspense fallback={<p className="px-6 py-16 text-moss">Opening the cold email tool…</p>}>
    <ColdEmailTool />
  </Suspense>
);

export default Page;
