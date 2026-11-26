import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-extrabold text-[#232a34] mb-4">404</h1>
      <h2 className="text-xl font-semibold text-[#232a34] mb-4">Page Not Found</h2>
      <p className="text-[#64707e] mb-8">
        Sorry, we could not find the page you are looking for. It may have been
        moved or removed.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-[#076a50] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#055540] transition-colors"
      >
        Go Back Home
      </Link>
    </div>
  );
}
