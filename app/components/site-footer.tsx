import { Heart } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-emerald-700/40 bg-slate-950 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Chico Currículos. Todos os direitos reservados.</p>
        <p className="inline-flex items-center gap-1">
          Desenvolvido com atenção a UX <Heart className="h-4 w-4 text-emerald-400" />
        </p>
      </div>
    </footer>
  );
}
