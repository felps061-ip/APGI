# Auditoria do projeto original

## Inventário

- 13 páginas HTML operacionais, além da aplicação monolítica de referência;
- 3 módulos JavaScript: regras e matriz, calculadora do cidadão e menu;
- 1 folha CSS compartilhada;
- 3 PDFs originais: Finanto (29 páginas), Quali (10) e iCRED (17);
- 1 logotipo institucional preservado;
- guias textuais de Finanto, Quali, iCRED e Happy;
- matriz de portabilidade, guia de espécies, comparação de mínimos, regras, duas calculadoras e checklist de 11 itens.

## Regras críticas preservadas

- matriz de origem/destino, incluindo bloqueios, condições e estados não informados;
- espécies de 01 a 99, sem converter ausência de informação em regra negativa;
- fórmulas percentuais e pisos da calculadora de troco;
- fórmula de prestações fixas da calculadora do cidadão;
- mínimos de saldo, parcela, financiamento e troco mantidos como conceitos separados;
- documentos originais e páginas legadas preservados.

## Problemas encontrados

- dados, DOM e regras de negócio misturados em JavaScript minificado;
- navegação duplicada em todas as páginas;
- grande volume de conteúdo exposto simultaneamente;
- status “não faz” e “não informado” com comunicação visual insuficientemente distinta;
- ausência de suíte automatizada;
- dependência de HTML monolítico de referência com blocos binários extensos;
- PDF original da Happy ausente.

## Divergências registradas

- Happy: saldo mínimo, troco mínimo, espécie 54 e fluxo de analfabetos possuem fontes conflitantes;
- Quali: histórico menciona saldo de R$ 2.000,00, mas a regra atual não o confirma;
- Finanto: 72 parcelas restantes e lacunas entre faixas exigem confirmação;
- iCRED: bancos fora das listas nominais dependem de iFlow e participação na CIP;
- o PDF Happy não fazia parte do material recebido.

Nenhuma dessas divergências foi corrigida silenciosamente.
