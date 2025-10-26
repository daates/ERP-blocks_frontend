import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-zinc-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-10">
      <div className="mx-auto max-w-8xl px-10 h-12 flex items-center justify-between">
        <div className="text-xl font-semibold text-zinc-900">ERP-Blocks</div>
        <nav className="flex items-center gap-3">
          <Link
            href="#login"
            className="text-xs sm:text-sm rounded-md border border-zinc-300 px-3 py-1.5 hover:bg-zinc-100"
          >
            Войти
          </Link>
        </nav>
      </div>
    </header>
  );
}
