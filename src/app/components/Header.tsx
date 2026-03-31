import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-black/10 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-base font-semibold">
          Devices Details
        </Link>

        <nav className="text-sm text-black/70">
          <Link href="/" className="underline">
            Products
          </Link>
        </nav>
      </div>
    </header>
  );
}
