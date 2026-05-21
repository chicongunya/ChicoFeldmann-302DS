"use client";

import Image from "next/image";
import { use, useEffect, useState } from "react";
import { ArrowLeft, Briefcase, Mail, Phone, ShieldCheck, User } from "lucide-react";
import Link from "next/link";
import { Card } from "@/app/components/ui/card";
import { findCurriculo, type Curriculo } from "@/lib/curriculos";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function CurriculoDetailsPage({ params }: Props) {
  const { id } = use(params);
  const [curriculo, setCurriculo] = useState<Curriculo | null>(null);

  useEffect(() => {
    setCurriculo(findCurriculo(id));
  }, [id]);

  if (!curriculo) {
    return (
      <main className="min-h-screen bg-slate-950 py-10 text-slate-100">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <Card className="p-8 text-center">
            <h1 className="text-2xl font-semibold text-white">Currículo não encontrado</h1>
            <p className="mt-3 text-slate-400">Verifique o ID ou retorne à lista de currículos.</p>
            <Link href="/sistema/paginas/curriculos" className="mt-6 inline-flex rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
              Voltar para lista
            </Link>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-8 px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Detalhes do currículo</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">{curriculo.nome}</h1>
          </div>
          <Link href="/sistema/paginas/curriculos" className="inline-flex items-center gap-2 rounded-full border border-emerald-700 bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
            <ArrowLeft className="h-4 w-4" /> Voltar
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[360px,1fr]">
          <Card className="space-y-6">
            <div className="flex items-center gap-4">
              <Image
                src={curriculo.foto}
                alt={curriculo.nome}
                width={96}
                height={96}
                className="rounded-3xl bg-slate-800 object-cover"
              />
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">{curriculo.cargo}</p>
                <h2 className="mt-2 text-xl font-semibold text-white">{curriculo.nome}</h2>
              </div>
            </div>
            <div className="space-y-3 text-sm text-slate-400">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-emerald-300" /> {curriculo.email}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-emerald-300" /> {curriculo.telefone}</p>
              <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-300" /> {curriculo.cpf}</p>
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="space-y-4">
              <h2 className="text-lg font-semibold text-white">Resumo profissional</h2>
              <p className="text-sm leading-7 text-slate-400">{curriculo.resumo}</p>
            </Card>

            <Card className="space-y-5">
              <div className="flex items-center gap-2 text-white">
                <Briefcase className="h-5 w-5 text-emerald-300" />
                <h3 className="text-lg font-semibold">Experiências profissionais</h3>
              </div>
              <div className="space-y-4">
                {curriculo.experiencias.map((item, index) => (
                  <div key={index} className="rounded-3xl border border-slate-700 bg-slate-950 p-4">
                    <p className="text-sm uppercase tracking-[0.15em] text-emerald-300">{item.periodo}</p>
                    <h4 className="mt-2 text-base font-semibold text-white">{item.cargo} - {item.empresa}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{item.descricao}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="space-y-5">
              <div className="flex items-center gap-2 text-white">
                <User className="h-5 w-5 text-emerald-300" />
                <h3 className="text-lg font-semibold">Formação acadêmica</h3>
              </div>
              <div className="space-y-4">
                {curriculo.formacoes.map((item, index) => (
                  <div key={index} className="rounded-3xl border border-slate-700 bg-slate-950 p-4">
                    <p className="text-sm uppercase tracking-[0.15em] text-emerald-300">{item.periodo}</p>
                    <h4 className="mt-2 text-base font-semibold text-white">{item.curso}</h4>
                    <p className="mt-1 text-sm text-slate-400">{item.instituicao}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-2 text-white">
                <User className="h-5 w-5 text-emerald-300" />
                <h3 className="text-lg font-semibold">Habilidades</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {curriculo.habilidades.map((skill) => (
                  <span key={skill} className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200">
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
