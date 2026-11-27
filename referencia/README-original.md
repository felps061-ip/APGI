# Assistente Império

**Guia prático para portabilidade | Grupo Império – Promotora de Crédito**

Aplicação web interna de consulta comercial e operacional de empréstimo consignado INSS. Centraliza regras de Finanto, Quali, iCRED e Happy para agilizar o pré-enquadramento de operações, reduzir erros de digitação e facilitar a consulta aos roteiros bancários.

> Uso interno e restrito. Esta ferramenta é um guia de pré-enquadramento, não um sistema bancário, simulador oficial ou garantia de aprovação de crédito.

## 1. Objetivo do projeto

Permitir que o vendedor identifique rapidamente:

- Quais instituições podem portar determinado contrato e quais possuem restrições.
- Quais espécies de benefício são atendidas por cada banco.
- Limites de idade, prazo, valor, saldo e parcela mínima.
- Exigências de parcelas pagas, troco, documentação e formalização.
- Regras de portabilidade pura, Port+Refin, margem livre e refinanciamento.
- O troco mínimo necessário para o enquadramento comercial.

Público: vendedores, supervisores e equipe operacional do Grupo Império. Idioma: português do Brasil. Valores em BRL.

## 2. Estado atual e arquivos

A versão de referência é a **completa**, não a versão leve. O arquivo HTML tem aproximadamente 18 MB (17.973.611 bytes na versão examinada), principalmente devido aos documentos e à logo em Base64.

| Arquivo | Finalidade |
|---|---|
| `assistente_imperio_completo_atualizado.html` | Aplicação funcional de referência |
| `assistente_imperio_completo_atualizado.md` | Mesmo código HTML dentro de um bloco Markdown `html` |
| `README.md` | Documentação do projeto e instruções de continuidade |
| `ROTEIRO OPERACIONAL FINANTO.pdf` | Roteiro Finanto, revisão de 18/11/2026 |
| `Quali_Resumo_Operacional 25-11.pdf` | Roteiro Quali, revisão de 25/11/2026 |
| `Roteiro-Operacional-INSS-iCred-V21-2.pdf` | Roteiro iCRED, V21, revisão de 19/05/2026 |
| `Roteiro_Operacional_INSS_EmprestimoConsignado_HAPPY_271026.pdf` | Roteiro Happy, V11, revisão de 27/10/2026 |
| `logo 13(5).png` | Logo oficial fornecida pelo Grupo Império |

Os arquivos acima devem ser colocados na pasta do projeto conforme disponibilidade. Os comunicados comerciais iCRED e Happy também são fontes das regras de bancos de origem; não estão necessariamente reproduzidos como arquivos independentes.

### Tecnologias atuais

- HTML, CSS e JavaScript puro (Vanilla JS), em um único arquivo.
- Estilos e scripts embutidos; sem frameworks, bibliotecas externas, Node.js ou processo de build obrigatório.
- Navegação por âncoras e tópicos expansíveis (`details`/`summary`).
- Dados de portabilidade e benefícios mantidos em arrays e objetos JavaScript.
- Sem backend, autenticação, API, banco de dados ou armazenamento persistente.
- Funciona localmente sem conexão, respeitando limitações do navegador para abertura/download de arquivos grandes.

### Como executar

1. Abra `assistente_imperio_completo_atualizado.html` no Chrome ou Edge.
2. Se houver apenas o arquivo Markdown, extraia seu conteúdo HTML, removendo somente as cercas externas do bloco de código, e salve como `.html`.
3. Opcionalmente, para desenvolvimento local, execute na pasta do projeto (requer Python):

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Abra `http://127.0.0.1:8000/assistente_imperio_completo_atualizado.html`. O servidor de desenvolvimento não deve ser exposto à internet.

## 3. Módulos e navegação

| Menu | ID da seção | Função |
|---|---|---|
| Bancos | `inicio` | Exibir somente os nomes FINANTO, QUALI, iCRED e HAPPY |
| Quem porta? | `consulta` | Pesquisa por origem, filtro por destino e visualização resumida ou matriz |
| Guia por espécie | `beneficios` | Comparação de espécies de 01 a 99, por código/nome e instituição |
| Saldo e parcela mínima | `minimos` | Comparativo de mínimos financeiros e regras complementares |
| Regras dos Bancos | `politicas` | Resumo operacional das quatro instituições |
| Finanto · roteiro | `finanto` | Texto por página (29 páginas) e PDF incorporado |
| Quali · roteiro | `quali` | Texto por página (10 páginas) e PDF incorporado |
| iCRED · roteiro | `icred` | Guia detalhado, texto por página e PDF incorporado (17 páginas) |
| Happy · roteiro | `happy` | Guia detalhado, consulta de espécie, desembolso, idade e formalização |
| Calculadora | `calculo` | Troco mínimo exigido, com saldo e parcelas restantes |
| Checklist | `check` | Conferência de 11 itens antes da digitação, com contador e reinício |

O HTML atual contém os PDFs originais de Finanto, Quali e iCRED. A seção Happy contém o guia textual e tabelas, mas não contém um botão de download do PDF original. O roteiro Happy original está disponível como arquivo separado; incorporá-lo à versão completa é uma pendência, não uma funcionalidade já entregue.

## 4. Requisitos de interface e identidade visual

Preservar as decisões já aprovadas pelo Grupo Império:

- Nome: **Assistente Império**.
- Subtítulo: **Guia prático para portabilidade**.
- Logo oficial do leão coroado, branca sobre fundo escuro. Não redesenhar ou substituir por ícone genérico.
- Visual institucional em preto, branco e dourado, menu lateral fixo em telas grandes.
- Na abertura, apenas os nomes dos quatro bancos, sem indicadores ou textos adicionais nos cartões.
- Não restaurar o teste de conhecimento, a seção “Como ler o contrato”, o título antigo, datas de cabeçalho ou uma seção de referências visível sem solicitação.
- Manter a expressão “Regras dos Bancos” e usar “Faz” em vez de “Listada”.
- Não colocar símbolos `!`, `?`, `X` ou equivalentes antes dos rótulos de status; usar texto e cores.
- Datas de revisão presentes nos próprios documentos bancários devem permanecer intactas. Rastreabilidade das regras é necessária no código/dados, mesmo sem seção pública de referências.

### Paleta atual

| Uso | Cor |
|---|---|
| Fundo geral | `#F3F2EF` |
| Menu/cabeçalho | `#151515` |
| Dourado institucional | `#B99852` |
| Dourado claro | `#E3C68A` |
| Texto principal | `#202020` |
| Status positivo | fundo `#E1F3E8`, texto `#17633C` |
| Condição especial | fundo `#FFF0CC`, texto `#795200` |
| Bloqueio / desconhecido | fundo `#FBE5E5`, texto `#A51F2D` |

### Semântica dos status

| Código atual | Exibição | Interpretação |
|---|---|---|
| `yes` | Faz / regra geral expressa | Política prevê o atendimento, sujeito aos demais critérios |
| `warn` | Condição especial | Há exigência de idade, parcelas, extrato, prazo ou outra condição |
| `no` | Não porta / Não faz / Suspenso | Restrição expressa, conforme a mensagem |
| `unknown` | Não informado / Não confirmado | Informação ausente, contraditória ou dependente de confirmação |

**Desconhecido deve aparecer em vermelho, mas não significa recusa confirmada.** Não promover regras desconhecidas a verdes sem fonte autorizada. A aplicação atual usa regras gerais expressas de Finanto, Quali e Happy para bancos fora das listas de exceção; para iCRED, os demais bancos exigem consulta ao iFlow e participação na CIP.

## 5. Regras de negócio essenciais

As regras abaixo descrevem a versão atual do projeto. Conferir os roteiros antes de modificá-las e não tratar uma informação histórica ou comercial como se fosse uma aprovação vigente.

### 5.1 Portabilidade por banco de origem

| Origem | Finanto | Quali | iCRED | Happy |
|---|---|---|---|---|
| PAN | Acima de 12 pagas | 360 dias | 12 pagas | Acima de 12 pagas |
| C6 | Não porta | 360 dias | 12 pagas | Regra geral |
| Facta | Não porta | Não porta | 12 pagas + extrato do dia | Acima de 12 pagas |
| Daycoval | Acima de 12 pagas | 360 dias | Consultar iFlow/CIP | Regra geral |
| BRB | Código 925: original 84x ou 96x | Não porta | Extrato do dia | Não porta |
| Paraná | Não porta | Não porta | Não porta | Regra geral |
| Pine, Inbursa, QI | Não porta | Não porta | Não porta | Não porta |

- Finanto: regra geral de pelo menos 30 dias de contrato na data do retorno do saldo. Exceções acima de 12 pagas: PAN, Santander, Mercantil, Agibank, Daycoval e Parati/Meu Tudo. Bloqueios: Inbursa, QI, PicPay, Pine, BNP Paribas, Alfa, Facta, Safra, Paraná e C6.
- Quali: regra geral de zero pagas com mínimo de 30 dias de contrato; PAN, Daycoval e C6 exigem 360 dias. Manter a lista completa de bloqueios existente no código e conferir a página 5 do roteiro.
- iCRED: mínimo geral de uma parcela paga; PAN, Facta e C6 exigem 12 pagas segundo comunicado. Extrato atualizado do dia para Facta, Bari, Renner, Nubank, Original, CSF, Zema, BNP Paribas e BRB. Demais instituições: consulta ao iFlow e CIP, sem afirmar que porta automaticamente. Bloqueios: QI, Pine, Inbursa e Paraná.
- Happy: regra comercial de uma parcela paga, exceto PAN e Facta (acima de 12). Bloqueios comerciais: Pine, Inbursa, QI Tech e BRB. O roteiro entregue não contém a seção de portabilidade anunciada no índice.

Não confundir `12 pagas`, `acima de 12 pagas` e `360 dias de contrato`. Lista de bancos de desembolso é diferente da lista de bancos de origem. Contratos QI podem exigir identificação FIN/QUA/BYX e confirmação da mesa.

### 5.2 Saldo, parcela e troco mínimo

| Banco | Mínimo para Port+Refin | Parcela Port+Refin | Novo | Troco mínimo |
|---|---|---|---|---|
| Finanto | Saldo não informado | R$ 50 | Parcela R$ 20 | Maior entre R$ 100 e percentual aplicável |
| Quali | Saldo atual não confirmado | Não informada | Parcela R$ 20 | Maior entre R$ 100 e percentual aplicável |
| iCRED | R$ 3.000 financiados; sem saldo portado fixo | Não informada | R$ 1.200 financiados (não é parcela) | Piso R$ 100; observar mínimo financiado |
| Happy | R$ 3.000 de saldo no comunicado; não informado no roteiro | Não informada | Não informada | R$ 100 no roteiro e 5% no comunicado; confirmar aplicação conjunta |

Faixas Finanto: Essencial R$ 50–100, Select R$ 101–299, Prime acima de R$ 300. Não preencher lacunas das faixas sem confirmação. O histórico Quali cita R$ 2.000, mas a regra atual não confirma esse mínimo.

### 5.3 Calculadora — nunca confundir com troco real

Entradas atuais: saldo devedor (`saldo`) e parcelas restantes (`parc`). A calculadora usa o saldo informado como base simplificada e não calcula o valor que será efetivamente liberado ao cliente.

```text
Finanto:
  p < 56       => max(100, saldo * 0,05)
  56 <= p <=71 => max(100, saldo * 0,03)
  p = 72       => Consultar mesa (lacuna no roteiro)
  p > 72       => max(100, saldo * 0,02)

Quali:
  p <= 56      => max(100, saldo * 0,05)
  57 <= p <=71 => max(100, saldo * 0,03)
  p >= 72      => max(100, saldo * 0,02)

iCRED:
  max(100, 3000 - saldo)
  Cálculo simplificado para atender ao mínimo financiado.

Happy:
  saldo < 3000 => Saldo abaixo do mínimo comercial
  saldo >=3000 => max(100, saldo * 0,05)
  Critério conservador combinado, sujeito à confirmação da mesa.
```

Não aplicar o piso de financiamento da iCRED como se fosse saldo mínimo devedor. Não substituir as fórmulas pelo cálculo Price, CET ou troco líquido sem solicitação e validação dos coeficientes oficiais.

### 5.4 Benefícios e idade

- Finanto: idade a partir de 22 anos; até 68 anos e 10 meses para 108x e portabilidade pura. Prazos menores para idades superiores devem ser confirmados por produto. Espécies de invalidez expressamente previstas: acima de 60 anos; espécie 32 não listada. BPC 87 não opera; 88 suspensa.
- Quali: Port+Refin entre 18 anos e 69 anos e 9 meses, até 108x, teto indicado de R$ 150 mil. Invalidez suspensa para Novo e Port+Refin; conferir divergências de idade e prazo do Novo.
- iCRED: 18 a 73 anos, 11 meses e 29 dias, até 108x conforme faixa etária. Limites de R$ 100 mil (18–61) a R$ 25 mil (69–73); prazos de 96x aos 70, 84x aos 71, 72x aos 72 e 60x aos 73. Invalidez: 55 a 59 anos e 11 meses com **mais de** 15 anos de benefício; 60+ sem exigência de tempo. Espécie 32 elegível sob condição no roteiro V21. Pensões: verificar duração e término da cota. BPC 87/88 não atendidos.
- Happy: idade geral de 21 a 69 anos, 11 meses e 29 dias, até 108x e R$ 100 mil. Tabela de prazos reduzidos prevê idades superiores, sujeitas à confirmação. Invalidez: 55–59 com **pelo menos** 15 anos de benefício; 60+ conforme demais critérios. Espécie 32 suspensa; espécie 54 aparece nas listas de atendidos e não atendidos, portanto é divergente. BPC 87/88 não atendidos.

Preservar os demais códigos de espécies e condições existentes nos dados do HTML. Não presumir que todos os números de 01 a 99 sejam espécies válidas ou atendidas. Códigos sem informação devem permanecer identificados como desconhecidos.

### 5.5 Produtos e formalização

- iCRED: não faz Port pura, não unifica parcelas; margem livre mínimo financiado de R$ 1.200 e prazo mínimo 36x; refin mínimo R$ 800 e uma parcela paga ou agregada. Redução de parcela apenas na margem negativa, condicionada aos requisitos de liberação. Formalização digital, RG/CNH físico em mãos, IN100 válida por 30 dias e PIX para conta do beneficiário. Não atende analfabetos nem representante legal.
- Finanto: margem negativa apenas no Port+Refin se coberta; evidência obrigatória no Novo; não atende analfabetos/representante legal. Port pura consta no roteiro, com redução igual ou superior a 1% no fluxo.
- Quali: margem negativa condicionada, unificação/agregação após port integrada e antes de concluir refin; não atende analfabetos/representante legal; restrições específicas de formalização 60+ em PB, AP, TO e RR.
- Happy: Port pura sem seguro disponível no roteiro; refin puro, seguro e representante legal suspensos. Atende analfabetos, com divergência entre exigência de assinaturas físicas no roteiro e comunicado comercial sem envio de físico. Confirmar procedimento. Não usar fluxo CIP com benefício bloqueado para dispensar autorização/desbloqueio exigidos.

## 6. Mapa técnico do código atual

| Identificador | Responsabilidade |
|---|---|
| `banks`, `no`, `special`, `all` | Destinos, bloqueios, condições e conjunto de origens |
| `state(x,i)` | Classificação de portabilidade por banco de origem/destino |
| `norm(x)` | Normalização de pesquisa (acentos e caixa) |
| `pill(v)` | Rótulo HTML do status |
| `render()` | Pesquisa, filtros e matriz de portabilidade |
| `fYes`, `f45`, `inv`, `qYes`, `q45`, `hYes`, `hPens`, `hNo`, `names` | Dados de espécies |
| `espState(n,i)` | Classificação da espécie por instituição, incluindo iCRED |
| `renderEsp()` | Pesquisa e filtros do guia de espécies |
| `beneficio()` | Consulta individual de espécie Happy |
| `money(x)`, `calc()` | Formatação BRL e cálculo de troco mínimo |
| `steps`, `progress()` | Itens e contador do checklist |
| `baixarIcred()` | Decodifica PDF em Base64, cria Blob e inicia download |

A ordem de índices atual é **Finanto, Quali, iCRED, Happy**. Não alterar sem revisar todos os arrays, filtros e funções dependentes.

## 7. Pontos de atenção e melhorias propostas

Estas são recomendações de desenvolvimento, não funcionalidades já implementadas.

### Prioridade 1 — Preservar e validar a versão completa

- Usar o HTML mais recente como baseline; não partir da versão leve ou recomeçar do zero.
- Fazer backup e comparar o código antes/depois de cada alteração.
- Preservar as informações e os arquivos originais; incluir o PDF Happy na versão completa, se autorizado.
- Revisar divergências com a mesa: Happy (mínimos, idade, espécie 54 e analfabetos), Quali (Novo, saldo e Port pura), Finanto (72 restantes e faixas de parcela).
- Revisar consistência de nomes e aliases dos bancos sem alterar restrições; por exemplo, Nubank/Nu Financeira, QI/QI Tech e BRB conforme código.

### Prioridade 2 — Organização para manutenção no Codex

O HTML é monolítico e contém grandes blocos Base64. Evitar enviar esses blocos repetidamente ao contexto do modelo. Se o responsável autorizar uma refatoração, separar lógica, dados e recursos mantendo paridade com a versão completa e uma distribuição offline integral.

Estrutura futura sugerida (não existente na versão atual):

```text
assistente-imperio/
├── README.md
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/app.js
│   └── img/logo-imperio.png
├── data/
│   ├── bancos.json
│   ├── portabilidade.json
│   ├── especies.json
│   └── regras.json
├── documentos/
│   ├── finanto.pdf
│   ├── quali.pdf
│   ├── icred.pdf
│   └── happy.pdf
├── tests/
└── dist/
    └── assistente-imperio-completo.html
```

Idealmente registrar internamente, por regra: banco, produto, condição, status, fonte/página, data de revisão e pendência de validação. Não duplicar regras inconsistentes entre a tabela, resumo e calculadora. A arquitetura sugerida é opcional; não substituir automaticamente a entrega completa por uma versão leve.

### Prioridade 3 — Experiência mobile e publicação privada

- A versão atual usa media queries em 480, 600 e 850 px; tabelas radar têm largura mínima de 650 px e rolagem horizontal. Ainda requer validação em aparelhos reais.
- Melhorar responsividade com menu retrátil, cards/tabelas legíveis, áreas de toque adequadas e pesquisa em destaque, preservando desktop.
- Para um link de acesso, hospedar preferencialmente em infraestrutura privada da empresa, com HTTPS e controle de acesso. O endereço `central.grupoimperiofinanceira.com.br` é uma sugestão, não uma URL publicada.
- Avaliar carregamento sob demanda de PDFs na versão hospedada, mantendo uma versão completa offline separada quando autorizada. O usuário já rejeitou substituir o arquivo completo por uma edição leve.
- Login individual, perfis de acesso, painel administrativo de atualização e histórico de alterações são possíveis evoluções, não requisitos implementados nem autorização para construir um backend sem aprovação.

## 8. Segurança, privacidade e governança

- Documentos bancários são de uso interno/restrito. Não publicar repositório público, arquivos ou rotas abertas sem autorização.
- Um HTML distribuído offline não possui controle de acesso real nem revogação. Não implementar falso login apenas em JavaScript.
- Em hospedagem futura, proteger também o acesso direto aos PDFs e arquivos de dados; autenticação apenas da interface não é suficiente.
- Não coletar CPF, telefone, número de benefício, extratos ou outros dados pessoais nesta versão. Não introduzir telemetria, rastreamento ou integrações externas sem necessidade e autorização.
- Não automatizar contratação, desbloqueio, anuência ou consultas bancárias a partir deste guia.
- Toda alteração comercial deve ser validada pelo responsável operacional antes de disponibilização aos vendedores.

## 9. Testes de aceitação para o Codex

Não existe suíte automatizada na versão atual. Antes de entregar modificações, testar pelo menos:

| Caso | Resultado esperado |
|---|---|
| Pesquisa C6 | Finanto não porta; Quali 360 dias; iCRED 12 pagas; Happy regra geral |
| Pesquisa Facta | Finanto/Quali não portam; iCRED 12 pagas + extrato; Happy acima de 12 |
| Pesquisa Pine | Nenhum dos quatro porta |
| Origem sem regra nominal iCRED | Consultar iFlow/CIP; vermelho, não verde |
| Filtros de destino | Retornar apenas estados positivos/condicionais; desconhecidos excluídos |
| Pesquisa sem acentos, ex. Parana | Encontrar Paraná |
| Espécie 41/42 | Faz nos quatro bancos |
| Espécie 32 | Finanto não informado; Quali suspenso; iCRED condição especial; Happy suspenso |
| Espécie 54 na Happy | Divergência a confirmar, em vermelho |
| Saldo R$ 10.000 e 65 restantes | Finanto R$ 300; Quali R$ 300; iCRED R$ 100; Happy R$ 500 |
| Saldo R$ 10.000 e 56 restantes | Finanto R$ 300; Quali R$ 500 |
| Saldo R$ 10.000 e 72 restantes | Finanto Consultar; Quali R$ 200 |
| Saldo R$ 2.800 e prazo válido | iCRED R$ 200 no cálculo simplificado; Happy abaixo do mínimo comercial |
| Saldo zero/negativo, prazo vazio, fora de 1–108 ou fracionário | Rejeitar entrada; melhorar validação de inteiros e números finitos se necessário |
| Checklist | Contador de 0 a 11 e botão de reinício funcionando |
| Navegação e PDFs | Todas as âncoras funcionam; documentos incorporados íntegros |
| Desktop e mobile | Sem sobreposição de controles; filtros e botões usáveis |
| Offline | Versão completa funciona sem depender de servidor/CDN externo |

Os resultados acima são critérios esperados, não evidência de que foram executados em navegador. Validar sintaxe, console, interação e casos-limite; relatar testes efetivamente realizados. Não anunciar uma funcionalidade concluída sem verificá-la.

## 10. Instruções para o Codex

Ao receber este projeto:

1. Leia este README e examine o arquivo `assistente_imperio_completo_atualizado.html` antes de propor qualquer alteração. O arquivo `.md` contém o mesmo código, não uma aplicação diferente.
2. Identifique a estrutura, os dados e as funções descritas acima. Não imprima grandes strings Base64 no contexto; use busca pontual ou scripts de inspeção.
3. Trate os PDFs e as orientações comerciais autorizadas como fontes das regras. Se houver conflito ou informação ausente, sinalize e não invente.
4. Preserve o comportamento, a identidade visual, a navegação e a versão completa. Não remova módulos, PDFs, espécies ou regras sem autorização expressa.
5. Faça alterações incrementais, limitadas ao pedido do responsável. Não migre para framework, crie banco de dados ou introduza serviços externos por conta própria.
6. Teste os módulos modificados e as funcionalidades relacionadas; confira a interface desktop/mobile quando houver navegador disponível.
7. Entregue o código atualizado, instruções de execução e um resumo de arquivos alterados, testes, decisões e pendências. Não declare publicação em produção sem acesso e confirmação.
8. Quando nenhuma mudança específica tiver sido solicitada, primeiro apresente um diagnóstico da arquitetura, dos riscos e um plano de evolução; não reescreva o projeto automaticamente.

## 11. Propriedade e uso

Material destinado ao Grupo Império e aos colaboradores autorizados. Não há licença open source definida para este projeto. Os documentos originais e marcas de instituições financeiras permanecem sujeitos às condições de uso dos respectivos titulares.
