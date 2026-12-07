import { ResumeBuilder } from "@/components/resume/resume-builder";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: "Edit your resume",
  description: "Edit the resume saved in this browser and download a text PDF.",
  path: "/resume-builder/edit",
  index: false,
});

const Page = () => (
  <Suspense fallback={<p className="px-6 py-16 text-moss">Opening your resume…</p>}>
    <ResumeBuilder />
  </Suspense>
);

export default Page;
