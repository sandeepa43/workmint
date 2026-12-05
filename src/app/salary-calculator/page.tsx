import { SalaryTool } from "@/components/salary/salary-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.salary.title,
  description: guides.salary.description,
  path: guides.salary.path,
});

const Page = () => <SalaryTool />;

export default Page;
