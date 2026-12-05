import { BioTool } from "@/components/letters/bio-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.bio.title,
  description: guides.bio.description,
  path: guides.bio.path,
});

const Page = () => <BioTool />;

export default Page;
