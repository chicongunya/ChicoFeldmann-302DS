"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { getCurriculos, type Curriculo } from "@/lib/curriculos";

export default function CurriculosPage() {
  const [query, setQuery] = useState("");
  const [curriculos, setCurriculos] = useState<Curriculo[] | null>(null);

  useEffect(() => {
    setCurriculos(getCurriculos());
  }, []);

  const filteredCurriculos = useMemo(
    () =>
      curriculos?.filter((item) =>
        [item.nome, item.cargo].some((value) =>
          value.toLowerCase().includes(query.toLowerCase()),
        ),
      ) ?? [],
    [curriculos, query],
  );

  return (
    <main className="min-h-screen bg-slate-950 py-10 text-slate-100">
      <div className="mx-auto max-w-7xl space-y-8 px-6 lg:px-10">
        <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Lista de Currículos</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Perfis disponíveis</h1>
            <p className="mt-2 text-sm text-slate-400">Filtre por nome ou cargo e localize o histórico completo de cada candidato.</p>
          </div>
          <Link href="/sistema/paginas/curriculos/novo" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
            Adicionar novo
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr,320px]">
          <div className="space-y-6">
            {curriculos === null ? (
              <Card className="text-slate-300">Carregando currículos...</Card>
            ) : filteredCurriculos.length === 0 ? (
              <Card className="text-slate-300">Nenhum currículo encontrado para a busca atual.</Card>
            ) : (
              filteredCurriculos.map((item) => (
                <Card key={item.id} className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">{item.cargo}</p>
                      <h2 className="mt-2 text-xl font-semibold text-white">{item.nome}</h2>
                    </div>
                    <Link
                      href={`/sistema/paginas/curriculos/${item.id}`}
                      className="text-sm font-semibold text-emerald-300 transition hover:text-emerald-100"
                    >
                      Ver detalhes →
                    </Link>
                  </div>
                  <p className="text-sm leading-7 text-slate-400">{item.resumo}</p>
                </Card>
              ))
            )}
          </div>

          <aside className="space-y-6">
            <Card className="space-y-4">
              <div className="flex items-center gap-3">
                <Search className="h-5 w-5 text-emerald-300" />
                <p className="font-semibold text-white">Busca em tempo real</p>
              </div>
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Nome ou cargo"
                className="w-full"
              />
              <p className="text-sm leading-6 text-slate-400">Os resultados são atualizados automaticamente enquanto você digita.</p>
            </Card>
          </aside>
        </div>
      </div>
    </main>
  );
}
