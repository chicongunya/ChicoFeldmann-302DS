"use client";

import Image from "next/image";
import { useState } from "react";
import { useFieldArray, useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "sonner";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";
import { MaskedInput } from "@/app/components/masked-input";
import { addCurriculo, type Curriculo } from "@/lib/curriculos";

function createUniqueId() {
  return crypto.randomUUID?.() ?? Math.random().toString(36).slice(2);
}

const formSchema = yup.object({
  nome: yup.string().required("Nome obrigatório").min(3, "Nome deve ter pelo menos 3 caracteres"),
  cargo: yup.string().required("Cargo obrigatório").min(3, "Cargo deve ter pelo menos 3 caracteres"),
  email: yup.string().required("E-mail obrigatório").email("Formato de e-mail inválido"),
  telefone: yup
    .string()
    .required("Telefone obrigatório")
    .matches(/\(\d{2}\) \d{5}-\d{4}/, "Telefone inválido"),
  cpf: yup
    .string()
    .required("CPF obrigatório")
    .matches(/\d{3}\.\d{3}\.\d{3}-\d{2}/, "CPF inválido"),
  resumo: yup.string().required("Resumo obrigatório").min(30, "Resumo deve ter ao menos 30 caracteres"),
  experiencias: yup
    .array()
    .of(
      yup.object({
        empresa: yup.string().required("Empresa obrigatória"),
        cargo: yup.string().required("Cargo obrigatório"),
        periodo: yup.string().required("Período obrigatório"),
        descricao: yup.string().required("Descrição obrigatória").min(20, "Descreva a experiência com mais detalhes"),
      }),
    )
    .min(1, "Adicione ao menos uma experiência"),
  formacoes: yup
    .array()
    .of(
      yup.object({
        instituicao: yup.string().required("Instituição obrigatória"),
        curso: yup.string().required("Curso obrigatório"),
        periodo: yup.string().required("Período obrigatório"),
      }),
    )
    .min(1, "Adicione ao menos uma formação"),
  habilidades: yup.string().required("Habilidades obrigatórias").min(5, "Informe ao menos uma habilidade"),
});

type FormValues = yup.InferType<typeof formSchema>;

const defaultValues: FormValues = {
  nome: "",
  cargo: "",
  email: "",
  telefone: "",
  cpf: "",
  resumo: "",
  experiencias: [
    { empresa: "", cargo: "", periodo: "", descricao: "" },
  ],
  formacoes: [{ instituicao: "", curso: "", periodo: "" }],
  habilidades: "",
};

export default function NovoCurriculoPage() {
  const [imagePreview, setImagePreview] = useState<string>("/avatar-placeholder.svg");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: yupResolver(formSchema),
    defaultValues,
    mode: "onBlur",
  });

  const experienciasField = useFieldArray({ control, name: "experiencias" });
  const formacoesField = useFieldArray({ control, name: "formacoes" });

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      setImagePreview("/avatar-placeholder.svg");
      return;
    }
    setImagePreview(URL.createObjectURL(file));
  }

  function showValidationError(schemaErrors: Record<string, unknown>) {
    const firstError = Object.values(schemaErrors).find((value) => typeof value === "object" && value !== null && "message" in value) as { message?: string } | undefined;
    if (firstError?.message) {
      toast.error(firstError.message);
    }
  }

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      const novo: Curriculo = {
        id: createUniqueId(),
        nome: values.nome,
        cargo: values.cargo,
        email: values.email,
        telefone: values.telefone,
        cpf: values.cpf,
        resumo: values.resumo,
        experiencias: values.experiencias ?? [],
        formacoes: values.formacoes ?? [],
        habilidades: (values.habilidades ?? "").split(",").map((item) => item.trim()).filter(Boolean),
        foto: imagePreview || "/avatar-placeholder.svg",
      };

      addCurriculo(novo);
      toast.success("Currículo cadastrado com sucesso!");
      reset(defaultValues);
      setImagePreview("/avatar-placeholder.svg");
    } catch {
      toast.error("Não foi possível salvar o currículo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-8 px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Novo currículo</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Preencha o cadastro completo</h1>
          </div>
          <Link href="/sistema/paginas/curriculos" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
            <ArrowLeft className="h-4 w-4" /> Voltar
          </Link>
        </div>

        <form
          className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]"
          onSubmit={handleSubmit(onSubmit, showValidationError)}
        >
          <div className="space-y-6">
            <Card className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="nome">Nome</Label>
                  <Input id="nome" {...register("nome")} />
                  {errors.nome && <p className="mt-2 text-sm text-rose-500">{errors.nome.message}</p>}
                </div>
                <div>
                  <Label htmlFor="cargo">Cargo desejado</Label>
                  <Input id="cargo" {...register("cargo")} />
                  {errors.cargo && <p className="mt-2 text-sm text-rose-500">{errors.cargo.message}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" {...register("email")} />
                  {errors.email && <p className="mt-2 text-sm text-rose-500">{errors.email.message}</p>}
                </div>
                <div>
                  <Label htmlFor="telefone">Telefone</Label>
                  <Controller
                    name="telefone"
                    control={control}
                    render={({ field }) => (
                      <MaskedInput
                        id="telefone"
                        mask="(99) 99999-9999"
                        {...field}
                      />
                    )}
                  />
                  {errors.telefone && <p className="mt-2 text-sm text-rose-500">{errors.telefone.message}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="cpf">CPF</Label>
                  <Controller
                    name="cpf"
                    control={control}
                    render={({ field }) => (
                      <MaskedInput
                        id="cpf"
                        mask="999.999.999-99"
                        {...field}
                      />
                    )}
                  />
                  {errors.cpf && <p className="mt-2 text-sm text-rose-500">{errors.cpf.message}</p>}
                </div>
                <div>
                  <Label htmlFor="resumo">Resumo profissional</Label>
                  <Textarea id="resumo" {...register("resumo")} />
                  {errors.resumo && <p className="mt-2 text-sm text-rose-500">{errors.resumo.message}</p>}
                </div>
              </div>
            </Card>

            <Card className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">Experiência profissional</p>
                  <p className="text-sm text-slate-400">Adicione uma ou mais experiências dinamicamente.</p>
                </div>
                <Button type="button" variant="secondary" size="sm" onClick={() => experienciasField.append({ empresa: "", cargo: "", periodo: "", descricao: "" })}>
                  <Plus className="mr-2 h-4 w-4" /> Adicionar
                </Button>
              </div>
              <div className="space-y-6">
                {experienciasField.fields.map((item, index) => (
                  <div key={item.id} className="rounded-3xl border border-slate-700 bg-slate-950 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-semibold text-white">Experiência {index + 1}</p>
                      <Button type="button" variant="ghost" size="sm" onClick={() => experienciasField.remove(index)}>
                        <Trash2 className="h-4 w-4" /> Remover
                      </Button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor={`experiencias.${index}.empresa`}>Empresa</Label>
                        <Input id={`experiencias.${index}.empresa`} {...register(`experiencias.${index}.empresa` as const)} />
                      </div>
                      <div>
                        <Label htmlFor={`experiencias.${index}.cargo`}>Cargo</Label>
                        <Input id={`experiencias.${index}.cargo`} {...register(`experiencias.${index}.cargo` as const)} />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor={`experiencias.${index}.periodo`}>Período</Label>
                        <Controller
                          control={control}
                          name={`experiencias.${index}.periodo` as const}
                          render={({ field }) => (
                            <MaskedInput
                              id={`experiencias.${index}.periodo`}
                              mask="99/9999 - 99/9999"
                              {...field}
                            />
                          )}
                        />
                      </div>
                      <div className="col-span-full">
                        <Label htmlFor={`experiencias.${index}.descricao`}>Descrição</Label>
                        <Textarea id={`experiencias.${index}.descricao`} {...register(`experiencias.${index}.descricao` as const)} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">Formação acadêmica</p>
                  <p className="text-sm text-slate-400">Registre pelo menos um curso ou certificação.</p>
                </div>
                <Button type="button" variant="secondary" size="sm" onClick={() => formacoesField.append({ instituicao: "", curso: "", periodo: "" })}>
                  <Plus className="mr-2 h-4 w-4" /> Adicionar
                </Button>
              </div>
              <div className="space-y-6">
                {formacoesField.fields.map((item, index) => (
                  <div key={item.id} className="rounded-3xl border border-slate-700 bg-slate-950 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-semibold text-white">Formação {index + 1}</p>
                      <Button type="button" variant="ghost" size="sm" onClick={() => formacoesField.remove(index)}>
                        <Trash2 className="h-4 w-4" /> Remover
                      </Button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor={`formacoes.${index}.instituicao`}>Instituição</Label>
                        <Input id={`formacoes.${index}.instituicao`} {...register(`formacoes.${index}.instituicao` as const)} />
                      </div>
                      <div>
                        <Label htmlFor={`formacoes.${index}.curso`}>Curso</Label>
                        <Input id={`formacoes.${index}.curso`} {...register(`formacoes.${index}.curso` as const)} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor={`formacoes.${index}.periodo`}>Período</Label>
                      <Controller
                        control={control}
                        name={`formacoes.${index}.periodo` as const}
                        render={({ field }) => (
                          <MaskedInput
                            id={`formacoes.${index}.periodo`}
                            mask="99/9999 - 99/9999"
                            {...field}
                          />
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <aside className="space-y-6">
            <Card className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-white">Imagem do candidato</p>
                <p className="text-sm leading-6 text-slate-400">Upload fake de imagem. Selecione um arquivo apenas para simulação.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 p-4">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  width={720}
                  height={260}
                  className="h-52 w-full rounded-3xl object-cover"
                />
              </div>
              <input type="file" accept="image/*" onChange={handleFileChange} className="w-full text-sm text-slate-300" />
            </Card>

            <Card className="space-y-5">
              <div>
                <Label htmlFor="habilidades">Habilidades</Label>
                <Input id="habilidades" {...register("habilidades")} placeholder="React, Next.js, TypeScript" />
                {errors.habilidades && <p className="mt-2 text-sm text-rose-500">{errors.habilidades.message}</p>}
              </div>
              <div className="space-y-2 rounded-3xl bg-slate-900 p-4 text-sm text-slate-300">
                <p className="font-semibold text-white">Dica</p>
                <p>Separe as habilidades com vírgulas para facilitar o armazenamento e a leitura.</p>
              </div>
              <Button type="submit" disabled={!isValid || isSubmitting}>
                {isSubmitting ? "Enviando..." : "Salvar currículo"}
              </Button>
            </Card>
          </aside>
        </form>
      </div>
    </main>
  );
}
