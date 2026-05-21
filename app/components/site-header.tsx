"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, BookOpen, Home, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/sistema/paginas/curriculos", label: "Currículos", icon: BookOpen },
  { href: "/sistema/paginas/curriculos/novo", label: "Cadastrar", icon: PlusCircle },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-emerald-700/40 bg-emerald-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-emerald-500 text-slate-950">
            <ArrowRight className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">Chico Currículos</p>
            <p className="text-base font-semibold text-emerald-100">Gestão de candidaturas</p>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-2">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-emerald-400 text-slate-950"
                    : "text-emerald-200 hover:bg-emerald-900 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
