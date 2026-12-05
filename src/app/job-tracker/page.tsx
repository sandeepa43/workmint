import { JobTracker } from "@/components/jobs/job-tracker";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.jobs.title,
  description: guides.jobs.description,
  path: guides.jobs.path,
});

const Page = () => <JobTracker />;

export default Page;
