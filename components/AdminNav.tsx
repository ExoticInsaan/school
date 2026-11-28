"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = { href: string; label: string };

// The pill of the page you are on is filled in, so you always know where you are.
export default function AdminNav({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <nav className="sticky top-[68px] z-20 border-b border-indigo-100 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2 text-sm font-semibold sm:px-4">
        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 transition ${
                  active ? "bg-indigo-900 text-white shadow" : "text-indigo-900 hover:bg-indigo-100"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
        <form action="/auth/signout" method="post" className="shrink-0">
          <button className="whitespace-nowrap rounded-full border border-indigo-300 px-4 py-2 text-indigo-900 hover:bg-indigo-900 hover:text-white">
            Sign out
          </button>
        </form>
      </div>
    </nav>
  );
}
