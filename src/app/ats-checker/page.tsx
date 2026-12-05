import { AtsTool } from "@/components/ats/ats-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.ats.title,
  description: guides.ats.description,
  path: guides.ats.path,
});

const Page = () => <AtsTool />;

export default Page;
