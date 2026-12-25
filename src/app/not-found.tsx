import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <p className="font-display text-7xl font-bold gold-text">404</p>
      <h1 className="font-display text-3xl font-bold mt-4">This page has moved out</h1>
      <p className="text-[#5b6b7a] mt-3">The address may be old, or the guide may still be in editorial production.</p>
      <div className="flex flex-wrap justify-center gap-3 mt-7">
        <Link href="/" className="bg-[#b98a2f] text-white font-semibold px-6 py-3 rounded-xl">Go home</Link>
        <Link href="/search/" className="border border-[#e5ddcb] font-semibold px-6 py-3 rounded-xl bg-white">Search guides</Link>
        <Link href="/sitemap/" className="border border-[#e5ddcb] font-semibold px-6 py-3 rounded-xl bg-white">Sitemap</Link>
      </div>
    </div>
  );
}
