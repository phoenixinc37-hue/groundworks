import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "GroundWorks",
  description: "Land Development Tracker",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white min-h-screen">
        <div className="flex min-h-screen">
          <nav className="w-56 border-r border-white/10 p-6 flex flex-col gap-2 fixed h-full">
            <div className="mb-6">
              <h1 className="text-lg font-bold text-white">GroundWorks</h1>
              <p className="text-xs text-white/40">Land Development Tracker</p>
            </div>
            <NavLink href="/">Dashboard</NavLink>
            <NavLink href="/projects">Projects</NavLink>
            <NavLink href="/budget">Budget</NavLink>
            <NavLink href="/contacts">Contacts</NavLink>
            <NavLink href="/notes">Notes</NavLink>
          </nav>
          <main className="ml-56 flex-1 p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-white/60 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 text-sm transition-colors">
      {children}
    </Link>
  );
}
