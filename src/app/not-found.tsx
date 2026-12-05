import Link from "next/link";

const NotFound = () => (
  <div className="mx-auto max-w-xl px-4 py-24 sm:px-6">
    <p className="text-sm font-medium text-mint">404</p>
    <h1 className="mt-2 font-display text-5xl text-ink">That page is not in the kit.</h1>
    <p className="mt-4 text-moss">The tool may have moved. The resume builder is a good place to start.</p>
    <Link href="/" className="mt-6 inline-flex rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper">
      Back to the tools
    </Link>
  </div>
);

export default NotFound;
