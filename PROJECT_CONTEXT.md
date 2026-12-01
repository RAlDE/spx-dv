## 30/11/2026 — Cabeçalho das ocorrências no Top 15

TOP e DRIVER usam 16 px. A altura dos cabeçalhos inclinados e a folga à direita acompanham o tamanho renderizado dos motivos em cada período, inclusive “Palavra-chave incorreta ou não informada”. O ajuste atua na apresentação da tabela. Reimplantar o Apps Script central na implantação existente.

# Dashboard: motivos e rankings — 17/11/2026

Somente apps-script/recebimento-onhold-dados.gs alterado. Cabeçalhos dos motivos deslocados para o interior das divisórias diagonais; espaço à direita evita corte do último motivo. Rankings diário, semanal (segunda a domingo) e mensal seguem a data selecionada em Recebimentos por data. Todos contam registros pelo dia de recebimento, mantendo o agrupamento de motorista e motivos existente. Outros filtros da tabela não alteram os rankings; os rankings seguem apenas a data. Recalcula após atualização automática dos dados. Protocol/build 1.3.68 preservado; revisão visual indicada em comentário no topo. Extensão continua 1.3.71.

Publicação Google não executada: usuário copia Raw e reimplanta mesma URL. Testes node tests/rankings.cjs passaram: períodos, virada de ano, vazio, Top 10, escape HTML; sintaxe GS e JS embutido válidas. Validação visual real pendente; Chromium local indisponível.

Diagnósticos Return recebidos: BR265562365941M exportado 16/11/2026 15:47:40, contém POST uni_receive/order retcode=0 journey_type=2 e receive_time=1794854834; central_send_confirmed para ocorrência 1794829781. BR266809938082M exportado 15/11/2026 05:15:32, contém reparo de registro existente Return_LMHub ocorrência 1794669028, driver 1204070, agência vazia, bairro Quinta dos Acorianos; sem POST original desse BR no buffer exportado. Não confundir ausência no buffer com ausência de recebimento. Arquivos limitados a 40 respostas e com descarte acumulado elevado (29392/10393). Não foram publicados dados pessoais nem JSON bruto no Git. Nenhuma correção operacional Return foi incluída nesta alteração; PR #1 continua separado.
