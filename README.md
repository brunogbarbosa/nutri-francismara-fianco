# Francismara Fianco | Nutricionista em Vitória/ES

Site editorial de Francismara Fianco (@francismarafianco), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta o emagrecimento sem terrorismo nutricional, o atendimento personalizado, o processo de agendamento, respostas a dúvidas e o link de contato. Vitória/ES.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- TODO WhatsApp: o número de agendamento não estava exposto nas fontes públicas (o link da bio é o agregador bio.site/francismarafianco, que só exibia "E-book Receitas - EM BREVE"). Os CTAs apontam para esse link de contato até o número ser confirmado; ao confirmar, preencher `phone`/`displayPhone` em `lib/site.ts`.
- Pós-graduada em Nutrição Clínica Funcional (VP), emagrecimento sem terrorismo nutricional e atendimento personalizado conforme declarados na bio do Instagram; cidade Vitória/ES conforme o nome do perfil.
- CRN, modalidade de atendimento (presencial/online), endereço e valores não confirmados — não afirmados no site.
- Paleta extraída das fotos e artes da profissional (verde-oliva profundo, sálvia e creme) — interpretação visual, não é identidade oficial dela.
- Monograma "FF" criado para este site; substituir pelo logo oficial se ela tiver um.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: WhatsApp, CRN, endereço, modalidades de atendimento e textos antes da divulgação oficial.
