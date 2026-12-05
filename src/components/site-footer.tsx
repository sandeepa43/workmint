import Link from "next/link";

const links = [
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/privacy-policy#terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

export const SiteFooter = () => (
  <footer className="no-print">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-8 text-sm text-moss sm:px-6">
      <Link href="/" className="font-extrabold tracking-tight text-mint">
        workmint.
      </Link>
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="hover:text-ink">
          {link.label}
        </Link>
      ))}
    </div>
  </footer>
);
