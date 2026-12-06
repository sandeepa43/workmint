import { ArticleLayout, JsonLd } from "@/components/seo/blocks";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import Link from "next/link";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Privacy", href: "/privacy-policy" },
];

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Kitlume handles the documents you create. They stay in this browser.",
  path: "/privacy-policy",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout crumbs={crumbs} kicker="Privacy" title="Your documents stay here." lede="Creating a resume, a letter, or an invoice does not upload it to a Kitlume server.">
      <div className="grid gap-4 leading-7 text-moss">
        <p>
          Kitlume keeps your profile, resumes, letters, invoices, and job applications in local storage on this device. There is no account. The workspace page is marked so search engines should not index it, and your documents are not separate public URLs.
        </p>
        <p>
          Download PDFs through your browser print dialog, and download the portfolio as an HTML file. Those files live wherever you save them. If you clear this site’s data, the saved profile goes with it. Export the JSON from the profile page if you want a backup.
        </p>
        <p>
          Uploading a resume or a LinkedIn export reads the file in this browser. It is not sent to Kitlume. Continue with LinkedIn sends you to LinkedIn to approve access. This app then asks LinkedIn for the fields they return and saves them in this browser. It does not keep the LinkedIn token. The letter and bio tools fill sentences from the details you typed. They do not send your writing to an AI provider.
        </p>
        <p>
          Advertising is off until a publisher ID is configured. When it is on, one display ad can appear on guides, examples, and the homepage. It does not appear in the resume, letter, or invoice editors, and it is not placed in a downloaded PDF. The ad script loads only after you choose Allow ads. That choice is stored in this browser. Clearing site data resets it. The text of a resume or an invoice is not sent to the advertising network.
        </p>
        <p>
          If a Google Analytics measurement ID is configured, the site can record that a tool was opened, a template was chosen, or a file was downloaded. Those events are not allowed to include a name, an email, or the contents of a resume, letter, or invoice.
        </p>
        <p>The salary calculator is an estimate. It is not a filing, and it is not advice.</p>
        <h2 id="terms" className="mt-4 text-2xl font-extrabold tracking-tight text-ink">
          Terms
        </h2>
        <p>
          The tools are free to use. You keep the documents you create. Do not use the calculators as a tax filing. The full terms are on the{" "}
          <Link href="/terms" className="font-semibold text-mint">
            terms page
          </Link>
          .
        </p>
      </div>
    </ArticleLayout>
  </>
);

export default Page;
