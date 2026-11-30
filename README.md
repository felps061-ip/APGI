# APGI 2.0 — Assistente Império

Central interna de consulta, aprendizado e inteligência operacional de crédito do Grupo Império, com foco em portabilidade e crédito consignado. A aplicação foi reestruturada em React e preserva os roteiros, documentos e regras da versão estática original.

## Stack

- React, TypeScript e Vite;
- Tailwind CSS com componentes locais inspirados no padrão shadcn/ui;
- React Router e Lucide React;
- Vitest para regras e cálculos;
- Playwright para navegação e inspeção visual;
- CSS Variables para temas claro, escuro e automático.

## Pré-requisitos e execução

- Node.js 20 ou superior;
- npm 10 ou superior.

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run test
npm run test:e2e
```

O servidor local padrão do Vite informa o endereço no terminal. O build de produção é gerado em `dist/`.

## Arquitetura

- `src/App.tsx`: layout global, rotas e páginas;
- `src/data/apgi.ts`: regras operacionais, espécies, matriz de portabilidade, mínimos e fórmulas;
- `src/styles/index.css`: tokens, temas e responsividade;
- `tests/`: testes unitários e Playwright;
- `documentos/`: PDFs originais preservados;
- `legacy/` e páginas HTML na raiz: versão anterior preservada;
- `docs/`: auditoria e relatório de migração;
- `web.config`: fallback de rotas para IIS/Windows Server.

## Temas e preferências

O tema pode ser claro, escuro ou automático. Tema, modo de conteúdo, estado do menu, favoritos, histórico e checklist são salvos no `localStorage`. Nenhum dado pessoal de cliente deve ser inserido ou armazenado.

## Atualização de regras

Atualize `src/data/apgi.ts`, mantendo identificadores estáveis, status explícitos e a rastreabilidade para o documento original. Não transforme informação ausente em autorização ou recusa. Divergências devem permanecer sinalizadas até validação operacional.

Para incluir uma instituição, adicione sua definição em `banks`, regras de portabilidade, espécies e mínimos, depois crie ou ajuste a rota correspondente. Documentos devem permanecer em `documentos/` e ser vinculados na definição do banco.

## Calculadoras

As fórmulas ficam em `src/data/apgi.ts`. Antes de alterá-las, atualize os casos de referência em `tests/business-rules.test.ts` e valide os resultados contra a versão original.

## Hospedagem no Windows Server

1. Execute `npm ci` e `npm run build`.
2. Publique todo o conteúdo de `dist/` no diretório do site no IIS.
3. Instale/habilite o módulo URL Rewrite do IIS.
4. Preserve o `web.config` gerado no diretório publicado.
5. Configure HTTPS e controle de acesso no servidor. A interface não substitui autenticação real.

O `web.config` redireciona rotas React inexistentes fisicamente para `index.html`, mantendo PDFs e arquivos estáticos acessíveis diretamente.

## Segurança

O conteúdo é interno e restrito. Não publique o repositório ou `dist/` em ambiente público sem autorização. Não há backend, telemetria ou autenticação fictícia. Não armazene CPF, telefone, benefício, extratos ou outros dados sensíveis no navegador.

Consulte `docs/AUDIT.md` e `docs/MIGRATION_REPORT.md` para inventário, divergências, testes e decisões da migração.
