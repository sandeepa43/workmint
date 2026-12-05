import { absoluteUrl } from "@/lib/metadata";
import { site } from "@/lib/site";

export type Crumb = { name: string; href: string };
export type Step = { name: string; text: string };
export type Faq = { question: string; answer: string };

const context = "https://schema.org";

export const websiteSchema = () => ({
  "@context": context,
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
  publisher: { "@type": "Organization", name: site.name, url: site.url },
});

export const organizationSchema = () => ({
  "@context": context,
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
});

export const webAppSchema = (name: string, description: string, path: string) => ({
  "@context": context,
  "@type": "WebApplication",
  name,
  description,
  url: absoluteUrl(path),
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
});

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": context,
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.href),
  })),
});

export const faqSchema = (faqs: Faq[]) => ({
  "@context": context,
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

export const howToSchema = (name: string, description: string, steps: Step[]) => ({
  "@context": context,
  "@type": "HowTo",
  name,
  description,
  step: steps.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step.name,
    text: step.text,
  })),
});

export const articleSchema = (title: string, description: string, path: string, date: string) => ({
  "@context": context,
  "@type": "Article",
  headline: title,
  description,
  datePublished: date,
  dateModified: date,
  mainEntityOfPage: absoluteUrl(path),
  author: { "@type": "Organization", name: site.name, url: site.url },
  publisher: { "@type": "Organization", name: site.name, url: site.url },
});
