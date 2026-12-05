import { InterviewTool } from "@/components/interview/interview-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.interview.title,
  description: guides.interview.description,
  path: guides.interview.path,
});

const Page = () => <InterviewTool />;

export default Page;
