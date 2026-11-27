# Assistente Império — versão local

Abra `index.html` no Chrome ou Edge. Todas as páginas, estilos, scripts, logo e os três PDFs extraídos do arquivo original estão nesta pasta e não exigem conexão. Os links para o Banco Central e para o crédito institucional exigem internet. Alternativamente, na pasta deste projeto execute `python -m http.server 8000 --bind 127.0.0.1` e acesse `http://127.0.0.1:8000/`.

O arquivo integral de referência e o README recebido estão em `referencia/`. Preserve-os. O PDF original da Happy não estava incorporado ao arquivo fornecido e não foi adicionado. As datas, regras, dúvidas e divergências bancárias devem ser verificadas com a mesa operacional antes do uso; não foram atualizadas nesta versão.

Cada opção do menu possui uma página HTML própria. A calculadora do cidadão é independente da calculadora de troco e usa a fórmula de prestações fixas com capitalização mensal, sem tarifas, seguro ou CET. Para calcular, preencha três campos e deixe um vazio. Valores e prazos fracionários podem precisar de ajuste na prática. A simulação não representa aprovação ou proposta de crédito.

## Estrutura

- `index.html` e demais arquivos `.html`: páginas do guia.
- `assets/css/styles.css`: estilos compartilhados.
- `assets/js/app.js`: regras e funções do guia original; `interface.js`: menu; `cidadao.js`: simulação financeira.
- `assets/img/`: logo extraída do original.
- `documentos/`: roteiros Finanto, Quali e iCRED extraídos dos dados incorporados.
- `referencia/`: aplicação completa original e README original.

O material é restrito. Esta versão estática não tem autenticação e deve permanecer local até que a empresa configure proteção real para todas as páginas, dados e documentos no servidor. A presença de um menu ou de um endereço privado não fornece controle de acesso.
