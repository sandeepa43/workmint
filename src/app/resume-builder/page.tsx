import { ResumeBuilder } from "@/components/resume/resume-builder";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: guides.resume.title,
  description: guides.resume.description,
  path: guides.resume.path,
});

const Page = () => (
  <Suspense fallback={<p className="px-6 py-16 text-moss">Opening the resume builder…</p>}>
    <ResumeBuilder />
  </Suspense>
);

export default Page;
