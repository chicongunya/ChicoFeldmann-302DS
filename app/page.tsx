import Link from "next/link";
import { Badge } from "@/app/components/ui/badge";
import { Card } from "@/app/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-12 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
          <div className="space-y-6">
            <Badge variant="primary">Sistema de Currículos</Badge>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Organize candidaturas e crie currículos com gestão moderna e responsiva.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Uma interface dark com validação completa, campos dinâmicos e filtros em tempo real para acelerar a análise de perfis.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/sistema/paginas/curriculos" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                Ver currículos
              </Link>
              <Link href="/sistema/paginas/curriculos/novo" className="inline-flex items-center justify-center rounded-full border border-emerald-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-900">
                Cadastrar novo
              </Link>
            </div>
          </div>
          <div className="grid gap-4">
            <Card className="bg-emerald-950/80 text-white shadow-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-emerald-200">Experiência do usuário</p>
                  <h2 className="mt-3 text-2xl font-semibold">Interação fluida e acessível</h2>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-4">
                <div className="rounded-3xl bg-slate-800 p-3 text-emerald-200">01</div>
                <div>
                  <p className="text-sm font-semibold text-white">Formulários dinâmicos</p>
                  <p className="text-sm text-slate-300">Adicione experiências e formações de forma simples e escalável.</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-4">
                <div className="rounded-3xl bg-slate-800 p-3 text-emerald-200">02</div>
                <div>
                  <p className="text-sm font-semibold text-white">Validação reforçada</p>
                  <p className="text-sm text-slate-300">Yup e React Hook Form deixam os dados sempre consistentes.</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-3">
          {[
            { title: "Buscar rápido", detail: "Filtre currículos por nome ou cargo em tempo real." },
            { title: "Upload fake", detail: "Adicione imagens simuladas durante o cadastro." },
            { title: "Feedback instantâneo", detail: "Toasts exibem erros e confirmações com clareza." },
          ].map((item) => (
            <Card key={item.title} className="space-y-3">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-7 text-slate-300">{item.detail}</p>
            </Card>
          ))}
        </section>

        <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Comece agora</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Cadastre seu primeiro candidato em minutos</h2>
          </div>
          <Link href="/sistema/paginas/curriculos/novo" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
            Ir para cadastro
          </Link>
        </div>
      </section>
    </main>
  );
}
