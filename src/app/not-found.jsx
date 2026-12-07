import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-mono uppercase tracking-widest text-[#06D6A0] mb-3">
        404 — Page Not Found
      </p>
      <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#E6FBF6] mb-4">
        Scene <em className="italic text-[#06D6A0]">Missing</em>
      </h1>
      <p className="text-sm text-[#8AA49E] max-w-md mb-8">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-[#070A09] bg-[#06D6A0] hover:bg-[#09D5A0] px-7 py-3.5 rounded transition-all"
      >
        Back to Home
      </Link>
    </main>
  );
}
