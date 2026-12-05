import { ResignationTool } from "@/components/letters/resignation-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.resignation.title,
  description: guides.resignation.description,
  path: guides.resignation.path,
});

const Page = () => <ResignationTool />;

export default Page;
