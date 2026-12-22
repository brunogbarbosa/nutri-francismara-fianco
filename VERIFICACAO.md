# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente sem erros antes da entrega.
- Prints do hero em desktop (1440×900) e mobile (390×844) gerados e inspecionados visualmente.
- A suíte completa de interface (Chromium, axe, capturas responsivas) roda no GitHub Actions via `.github/workflows/verify.yml`, com `scripts/verify-site.cjs` já adaptado aos dados da Francismara Fianco (foto do hero, link de contato da bio, Instagram e âncora `#francismara`).
- Pendência: WhatsApp de agendamento não confirmado nas fontes públicas; CTAs apontam para o link de contato da bio (bio.site/francismarafianco) até a confirmação do número.
