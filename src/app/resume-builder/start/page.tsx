import { ResumeStart } from "@/components/resume/resume-start";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Start your resume",
  description: "Answer a few questions, upload a resume if you have one, pick a template, and edit it in the browser.",
  path: "/resume-builder/start",
  index: false,
});

const Page = () => <ResumeStart />;

export default Page;
