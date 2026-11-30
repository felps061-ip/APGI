# Relatório de migração — APGI 2.0

## Alterações realizadas

- aplicação migrada para React, TypeScript e Vite;
- design system com tokens semânticos, modo claro, escuro e automático;
- layout corporativo com menu lateral recolhível, cabeçalho, breadcrumb e pesquisa Ctrl+K;
- rotas para início, bancos, portabilidade, espécies, mínimos, regras, comparação, calculadoras, checklist, favoritos, histórico e configurações;
- modo consulta e modo aprendizado;
- dados e fórmulas centralizados em TypeScript;
- páginas legadas, documentos e referências preservados no build;
- configuração IIS incluída para atualização direta das rotas;
- testes unitários e Playwright adicionados.

## Funcionalidades preservadas

- Banco / Roteiro;
- Quem porta? e matriz completa;
- Guia por espécie;
- Saldo e parcela mínima;
- Regras dos Bancos;
- calculadoras de troco e do cidadão;
- checklist operacional;
- documentos originais e conteúdo legado.

## Novas funcionalidades

- comparador de bancos;
- pesquisa global por atalhos, bancos, origens e espécies;
- favoritos e histórico local;
- temas claro/escuro/automático;
- modo consulta/aprendizado;
- menu recolhível e experiência responsiva;
- cópia do resultado da calculadora do cidadão.

## Testes realizados

- `npm run lint`;
- `npm run test`: 5 testes unitários;
- `npm run test:e2e`: navegação, tema, consulta crítica, calculadora e capturas visuais;
- `npm run build`: build de produção validado;
- inspeção visual em 1366 × 768 e 390 × 844, nos temas claro e escuro.

## Pendências operacionais

- validar com a mesa as divergências descritas em `AUDIT.md`;
- fornecer o PDF original da Happy, se autorizado;
- homologar o conteúdo com usuários operacionais antes da publicação;
- configurar autenticação e autorização reais na infraestrutura, caso o ambiente publicado exija controle de acesso.

## Entrega

Execute `npm install`, `npm run build` e publique todo o diretório `dist/`. Para desenvolvimento, use `npm run dev`.
