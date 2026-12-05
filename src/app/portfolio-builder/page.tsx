import { PortfolioTool } from "@/components/portfolio/portfolio-tool";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.portfolio.title,
  description: guides.portfolio.description,
  path: guides.portfolio.path,
});

const Page = () => <PortfolioTool />;

export default Page;
