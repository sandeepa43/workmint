import { CoverLetterTool } from "@/components/letters/cover-letter-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.cover.title,
  description: guides.cover.description,
  path: guides.cover.path,
});

const Page = () => <CoverLetterTool />;

export default Page;
