import { SignatureTool } from "@/components/signature/signature-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.signature.title,
  description: guides.signature.description,
  path: guides.signature.path,
});

const Page = () => <SignatureTool />;

export default Page;
