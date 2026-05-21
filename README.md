# Chico Currículos

Aplicação de gestão e cadastro de currículos desenvolvida com Next.js App Router, Tailwind CSS e React Hook Form.

## Funcionalidades implementadas

- Landing page com apresentação do produto.
- Lista de currículos com filtro em tempo real por nome ou cargo.
- Detalhes do currículo em rota dinâmica.
- Formulário de cadastro completo com validação por Yup.
- Campos dinâmicos para experiências profissionais e formações acadêmicas.
- Persistência mockada em `localStorage`.
- Upload falso de imagem usando preview local.
- Feedback visual com toasts Sonner.

## Tecnologias

- Next.js 16
- React 19
- Tailwind CSS 4
- React Hook Form
- Yup
- react-input-mask-next
- Sonner
- lucide-react

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Estrutura principal

- `app/page.tsx`: landing page.
- `app/sistema/paginas/curriculos/page.tsx`: lista de currículos.
- `app/sistema/paginas/curriculos/[id]/page.tsx`: detalhes do candidato.
- `app/sistema/paginas/curriculos/novo/page.tsx`: formulário de cadastro.
- `lib/curriculos.ts`: dados mockados e persistência local.
