export type ExperienciaProfissional = {
  empresa: string;
  cargo: string;
  periodo: string;
  descricao: string;
};

export type FormacaoAcademica = {
  instituicao: string;
  curso: string;
  periodo: string;
};

export type Curriculo = {
  id: string;
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
  cpf: string;
  resumo: string;
  experiencias: ExperienciaProfissional[];
  formacoes: FormacaoAcademica[];
  habilidades: string[];
  foto: string;
};

const STORAGE_KEY = "chico-curriculos-v1";

const initialCurriculos: Curriculo[] = [
  {
    id: "1",
    nome: "Ana Beatriz Silva",
    cargo: "Desenvolvedora Front-end",
    email: "ana.silva@example.com",
    telefone: "(11) 99876-5432",
    cpf: "123.456.789-09",
    resumo:
      "Profissional focada em interfaces acessíveis e experientes em React, Next.js e desenvolvimento mobile-first.",
    experiencias: [
      {
        empresa: "Agência Pixel",
        cargo: "Front-end Developer",
        periodo: "03/2022 - 12/2023",
        descricao:
          "Implementação de painéis administrativos com React, acesso a APIs REST e otimização de performance.",
      },
      {
        empresa: "Startup Beta",
        cargo: "UI/UX Specialist",
        periodo: "01/2021 - 02/2022",
        descricao:
          "Criação de fluxos de navegação e prototipação de páginas responsivas com foco em conversão.",
      },
    ],
    formacoes: [
      {
        instituicao: "Universidade Paulista",
        curso: "Bacharelado em Sistemas de Informação",
        periodo: "2017 - 2020",
      },
    ],
    habilidades: ["React", "Next.js", "TypeScript", "Tailwind", "UX"],
    foto: "/avatar-placeholder.svg",
  },
  {
    id: "2",
    nome: "Bruno Costa",
    cargo: "Analista de Dados",
    email: "bruno.costa@example.com",
    telefone: "(21) 99865-4321",
    cpf: "987.654.321-00",
    resumo:
      "Especialista em análise de dados e visualização, com sólida experiência em BI e qualidade de dados.",
    experiencias: [
      {
        empresa: "DataHub",
        cargo: "Analista de BI",
        periodo: "05/2021 - 11/2023",
        descricao:
          "Criação de dashboards estratégicos e automação de relatórios usando ferramentas modernas.",
      },
    ],
    formacoes: [
      {
        instituicao: "Faculdade de Tecnologia",
        curso: "Tecnólogo em Análise de Sistemas",
        periodo: "2018 - 2020",
      },
    ],
    habilidades: ["Power BI", "SQL", "Python", "Storytelling"],
    foto: "/avatar-placeholder.svg",
  },
];

function isBrowser() {
  return typeof window !== "undefined";
}

export function getCurriculos(): Curriculo[] {
  if (!isBrowser()) {
    return initialCurriculos;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCurriculos));
    return initialCurriculos;
  }

  try {
    return JSON.parse(raw) as Curriculo[];
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCurriculos));
    return initialCurriculos;
  }
}

export function saveCurriculos(curriculos: Curriculo[]) {
  if (!isBrowser()) {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculos));
}

export function addCurriculo(curriculo: Curriculo) {
  const current = getCurriculos();
  const next = [curriculo, ...current];
  saveCurriculos(next);
  return next;
}

export function findCurriculo(id: string) {
  return getCurriculos().find((item) => item.id === id) ?? null;
}
