# VORTEX TUNE — Site Oficial

Landing page institucional e consultiva da **VORTEX TUNE** (`@vortextune.gg`) — engenharia de performance para PCs e Notebooks competitivos (CS2, Valorant e Fortnite), com foco em **1% Low**, **Frame-Time (ms)**, **Input Lag** e redução térmica.

## Stack
- **Vite 6** + **React 19** + **TypeScript**
- **Lucide Icons** + sistema visual proprietário **Esports Tactical** (`#0A0B0E`, `#14161D`, `#FF3B1D`, `#D9FF00`, `#00E676`, `#FF2A4B`)
- **Osciloscópio interativo de Frame-Time** em `<canvas>` (Antes vs. Depois)
- **Modal gerador de Ticket de Diagnóstico Gratuito** integrado diretamente ao WhatsApp e Direct

## Estrutura Principal
- `src/config/brand.ts` — Configuração central de WhatsApp, redes sociais, benchmarks, planos e FAQ
- `src/components/` — Seções modulares (`HeroSection`, `TelemetryMonitor`, `ProblemSection`, `AuthoritySection`, `GamesAndNotebookSection`, `PlansSection`, `CompetitorMatrixSection`, `ProcessSection`, `SocialSection`, `FaqSection`, `DiagnosisModal`, `FooterSection`)
- `src/styles/` — Design tokens e estilos responsivos (`tokens.css`, `global.css`, `sections.css`)
- `public/assets/` — Emblema oficial HD, renders 3D de hardware, notebook e logos oficiais dos jogos

## Rodando Localmente
```bash
npm install
npm run dev
```

## Build de Produção (Vercel / Netlify / Cloudflare Pages)
```bash
npm run build
```
O pacote final otimizado é gerado na pasta `dist/`.
