## 01/12/2026 — Recebimento interceptado com ocorrência Não entregar (1.3.84)

A bipagem observada retornou HTTP 200, retcode 120508006, ER14 e etiqueta de tratativas. A versão anterior descartava essa resposta. O módulo agora confere o BR do pedido, o aviso e a tarefa. Antes de gravar, exige um único recebimento Single no LM Hub com horário próximo da bipagem, no rastreio do mesmo BR, e a ocorrência Não entregar correspondente no histórico. A ficha utiliza o horário e o operador do recebimento. A chave de ocorrência continua deduplicando o mesmo ciclo. O diagnóstico D permite recuperar uma bipagem ER14 a partir do JSON exportado quando a captura já saiu do histórico local. O registro central depende de confirmação da implantação na estação.

Na caixa, Não entregar e o resultado Cancelado da tratativa de endereço aparecem em vermelho, inclusive após reabrir o BR. Os testes de regressão de BUYER e de recuperação passaram. O caso foi reproduzido com os dois diagnósticos fornecidos, mantidos fora do repositório. A distribuição usa o catálogo SPX-DV. O Apps Script central e o da BUYER dispensam reimplantação.

## 30/11/2026 — Cabeçalho das ocorrências no Top 15

TOP e DRIVER usam 16 px. A altura dos cabeçalhos inclinados e a folga à direita acompanham o tamanho renderizado dos motivos em cada período, inclusive “Palavra-chave incorreta ou não informada”. O ajuste atua na apresentação da tabela. Reimplantar o Apps Script central na implantação existente.

## 30/11/2026 — Apresentação do Top 15

O Top 15 de Dia, Semana e Mês usa o cabeçalho TOP e exibe o nome completo do motorista com o ID à direita na mesma linha. A coluna acompanha a largura do conteúdo e a tabela permite rolagem horizontal. As linhas têm altura prevista de 31 px, com nomes e 3PL em 16 px, motivos inclinados em 14 px e quantidades por motivo em 15 px. Os testes de rankings por período e de leitura diária passaram. Para ativar o ajuste visual, publicar uma nova versão do Apps Script central na implantação existente do Dash.

## 25/11/2026 — Tempo de abertura do Dash e leitura do dia

No vídeo, a aba abre em 1,4 s, o painel aparece em 3,9 s e os 565 recebidos aparecem em 37,3 s. Foram cerca de 36 s da abertura aos totais. O cabeçalho indicava 20.409 registros e o Top 15 já estava ativo. A página exibia zeros durante a espera e ainda mostrava a mensagem de carregamento depois de apresentar os totais.

Ao abrir na visão de hoje, o Apps Script central consulta as colunas de data, horário de recebimento e estado. Em seguida busca os detalhes das linhas do dia e das pendências de qualquer data. A seleção percorre a base inteira nessas três colunas para localizar inclusive lançamentos fora de ordem. A tela mostra “…” até obter a resposta e “Atualizado.” ao concluir. Escolher outra data ou abrir o Top 15 semanal ou mensal carrega o histórico completo. O filtro de data continua usando o horário de recebimento no fuso de São Paulo.

Em teste com 20.409 linhas sintéticas, 565 recebidos do dia e 85 pendências, a abertura leu 69.137 células e entregou os 565 recebimentos. A leitura anterior consultava 285.726 células e enviava as 20.409 linhas. Registros de dias anteriores, recebimentos repetidos, virada de dia, pendências fora de ordem e o resultado dos rankings e filtros foram conferidos.

Na gravação da estação após a implantação, a aba do Dash abre em 0,53 s, o painel aparece em 2,87 s e os totais com “Atualizado.” aparecem em 7,53 s. Da abertura da aba aos totais foram 7,0 s, ante 35,9 s na gravação anterior. Do painel visível aos totais foram 4,7 s, ante 33,4 s. Na nova abertura, a base indicava 20.410 registros, 566 recebidos no dia, zero pendências do dia e de dias anteriores e dois operadores. Durante a consulta, os cartões exibiram reticências. A medição abrange a abertura na aba Dia.

A implantação central de `apps-script/recebimento-onhold-dados.gs` foi identificada na estação pela marca “leitura diária”. O identificador de sincronização do servidor continua 1.3.68 por compatibilidade com a extensão. A versão anterior do script central está no commit `d31c4e6d0d0cf659a0bbc4d0cdb4a33ad71e1da9`.

## 25/11/2026 — Top 15 do Dash

Os rankings do dia, da semana e do mês exibem até 15 motoristas por quantidade de recebimentos, relativos à data selecionada. Publicar o Apps Script central na implantação existente.

## 25/11/2026 — Confirmação de captura concorrente no Dash (1.3.83)

O fluxo de recebimento e a tratativa de endereço podem tentar salvar a mesma ocorrência ao mesmo tempo. A segunda tentativa agora aguarda a resposta da primeira. Assim o recibo local continua elegível para as tentativas da fila se a gravação falhar. Teste simulado com duas chamadas simultâneas conferiu uma única gravação por tentativa e o mesmo resultado para os dois chamadores, em falha e sucesso. A referência operacional anterior é a 1.3.82.

O rastreio apresentado tinha ocorrência às 15:36:39 de 23/11 e recebimento no hub às 14:42:05 de 24/11. A data de filtro esperada é 24/11. O rastreio documenta a cronologia, mas não contém a resposta da gravação histórica no Dash. Validação da 1.3.83 na estação pendente.

## 25/11/2026 — Carregamento do Dash e conferência de recebimentos

O Apps Script central passa a entregar o histórico em linhas compactas à página. O navegador cria as linhas da tabela apenas para a data escolhida e utiliza o histórico para calcular os rankings. O servidor lê a revisão antes de consultar os dados para que uma gravação durante a consulta seja percebida na atualização seguinte. A leitura da aba central continua integral. Em um teste simulado com duas datas, a tabela de cada dia e os contadores coincidiram com os da versão anterior. O tempo no SPX depende da implantação na estação.

Na conferência de 25/11, o recebimento de Return relatado às 14:58:27 apareceu na base central com o mesmo horário. O outro caso, de 24/11, foi localizado na BUYER, mas a pesquisa nas primeiras 50 mil linhas do Dash e do controle central não encontrou o BR. A causa histórica desse caso exige conferir os horários de ocorrência e recebimento no rastreio do SPX. O teste de sete recebimentos da 1.3.82 continua registrado abaixo.

## 25/11/2026 — Planilha BUYER de endereço, versão 1.3.82

O operador confirmou a regra histórica da seção “Integração com Google Sheets”. Quando a caixa oferece a tratativa de endereço e o SPX aceita o cancelamento manual ou automático (`cancel_eo_reason`, HTTP de sucesso e `retcode === 0`), o módulo envia o BR para a BUYER. Cada novo cancelamento real, inclusive do mesmo BR no mesmo dia, pode gerar outra linha. A bipagem, a consulta ao rastreio e o botão Confirmar seguem seus fluxos próprios.

Foi restaurado o módulo da 1.3.80, commit `fcc0d7c6672dab4aa34b30e3f5b493aaf4f841aa`, com a identificação de versão atualizada para distribuição. O envio direto usa `POST` com `{ br }` e `keepalive`. Esse formato é aceito pelo Apps Script original da BUYER e pelo receptor presente no repositório. A resposta do navegador em `no-cors` é opaca. A confirmação da gravação em produção é a linha na coluna do dia. O total filtrado por motivo no Dash representa recebimentos; a coluna BUYER registra cancelamentos.

Os recibos locais da experiência 1.3.81 permanecem disponíveis para conferência. Eles foram gerados pelo motivo no recebimento. Uma recuperação histórica exige conferir quais deles têm cancelamento confirmado. Teste de regressão em `tests/buyer-cancel.cjs` cobre cancelamento manual e automático, recusa, confirmação, releitura e novo cancelamento do mesmo BR.

Em 25/11/2026, após atualizar a implantação do Apps Script de endereço, o operador recebeu 7 BRs e conferiu os 7 na planilha BUYER. Em seguida, confirmou que os recebimentos desse teste também apareceram no Dashboard. A 1.3.82 (commit `14560c28bbddca03a77f311ff6964b5ee19463cb`), com o script de endereço publicado nessa data, passa a ser a referência testada para o envio após cancelamento.

> **DESCOBERTA PRIORITÁRIA — 18/11/2026, AT de Return e idioma:** leia [HANDOFF_2026-11-18_AT_RETURN_IDIOMA_PT_EN.md](HANDOFF_2026-11-18_AT_RETURN_IDIOMA_PT_EN.md) antes de mexer em busca de AT no rastreio. Evidência real do BR2659468678763: eventos 119/120 de `tracking_info` em inglês contêm `AT20261118D0T4N`, em português omitem ID; `Accept-Language` não resolveu; **TESTE REAL APROVADO:** com tela em português e ambos cookies `spx-admin-lang=en` + `spx-lang=en`, GET `tracking_info` retornou `AT20261118D0T4N` em inglês (eventos 119/120, HTTP 200). Os cookies isolados e a solução automática sem mutar sessão ainda NÃO foram validados. Sem mudança de código. Não copiar cookies/tokens nem associar AT de ciclo diferente. Catálogo conferido nesta documentação: 1.3.78.

> **Atualização prioritária — 18/11/2026, módulo 1.3.73:** usuário concluiu a investigação F12 e autorizou continuar a resolução. Ler [HANDOFF_2026-11-18_RETURN_AGENCIA_1.3.73.md](HANDOFF_2026-11-18_RETURN_AGENCIA_1.3.73.md) e [evidência com endpoints/payloads](diagnostics/EVIDENCIA_CONFERENCIA_AT_BR262413570263G.md). Regra: transportadora do motorista da ocorrência; AT é apoio, não substituir pelo motorista da última AT. Nova consulta por conferências somente para Return sem agência vinculada. Testes locais passaram; validação real ainda pendente. Apps Script e envio em massa inalterados nesta versão. Aviso antigo de pausa abaixo foi superado pela autorização explícita de 18/11, não é bloqueio atual.

> **Atualização prioritária — 17/11/2026:** usuário NÃO vai instalar a 1.3.72 por enquanto. Publicação no Git não significa validação real. Investigação AT/transportadora já foi feita anteriormente segundo o usuário; recuperar evidências antes de pedir nova coleta. Ler [HANDOFF_AT_TRANSPORTADORA_EVIDENCIAS.md](HANDOFF_AT_TRANSPORTADORA_EVIDENCIAS.md). Registrar próxima evidência com endpoint, payload, campos, vínculo BR/AT e fixture sanitizada. Não publicar novas correções operacionais até concluir esta investigação com o usuário.

> **ATENÇÃO — HANDOFF MAIS RECENTE (11/11/2026):** leia primeiro [`HANDOFF_2026-11-11_PENDENCIAS_RETURN_DASHBOARD.md`](HANDOFF_2026-11-11_PENDENCIAS_RETURN_DASHBOARD.md). Ele documenta problemas de integridade no vínculo `_SPX_DV_CONTROLE` → `Dados`, duplicidade do mesmo BR com um único recibo relatado, Return recebido sem data/3PL/Bairro na caixa, evento de 11/11 ausente na data do Dashboard e filtros que precisam acompanhar o conjunto filtrado. **Nenhuma correção de sistema foi autorizada neste registro.**

# PROJECT_CONTEXT — SPX-DV

Atualizado em: 2026-11-03
Repositório: RAlDE/spx-dv
Versão atual do módulo: 1.3.65
Estado: desenvolvimento incremental; envio em massa da 1.3.58 foi validado em ambiente real; 1.3.60 preserva a arquitetura ao vivo da 1.3.59 e reorganiza visualmente o Top 10 para leitura horizontal, com números brancos e destaque leve nos 3 primeiros; requer validação visual real.

## LEIA PRIMEIRO — estado operacional atual e handoff para nova conversa


### Handoff atual — resumo obrigatório para nova conversa (v1.3.57)
Se uma nova conversa for aberta, começar por este resumo antes de propor qualquer alteração:

- repositório correto: `RAlDE/spx-dv`; não misturar com SPX OnHold;
- versão alinhada atual: módulo `1.3.65`, `DASHBOARD_SYNC_GENERATION 1.3.65`, Apps Script build `1.3.65`, catálogo `1.3.65`;
- captura normal continua autoritativa por `POST /api/in-station/uni_receive/order` com `retcode=0`;
- exceção controlada: `Endereço não encontrado` entra no Dashboard somente após cancelamento confirmado, conforme v1.3.53;
- Dashboard atual possui Top 10, filtro por login com quantidade, busca geral e filtros por coluna dentro do próprio Dash;
- cabeçalho da caixa mostra **somente o código BR**; abaixo mostra `Recebido em`;
- o `Recebido em` visual vem do `tracking_info`: LMHub_Recebido posterior à última ocorrência do ciclo atual; se houver nova ocorrência sem novo recebimento, mostrar `—`;
- o `received_at` do Dashboard normal continua vindo do `receive_time` da API real, separado da informação visual do cabeçalho;
- Return no painel deve aparecer como `Motorista: NOME` + `ID: ID`; internamente continua Return e não recebe 3PL inventada;
- Bairro: geocoder é prioridade; se não resolver, usar **Bairro Principal** da Assignment Task da ocorrência; se ainda falhar, `Atualizar base`;
- envio atual do Dash é em massa: carrega controle uma vez, planeja linhas vazias em lote, grava C:G e I:J por matrizes, preserva A/B/H e linhas verdes, grava controle/status em blocos;
- em 03/11/2026 foram removidos diretamente da `_SPX_DV_DASHBOARD` todos os registros anteriores a 03/11, após confirmação do usuário de que a planilha já estava atualizada: 4.149 pendências antigas + 57 confirmados antigos; ficaram 1.379 registros de 03/11;
- o envio em massa da 1.3.58 foi confirmado pelo usuário em ambiente real: todos os dados chegaram corretamente à planilha em bloco;
- o parser de Bairro Principal/3PL da AT da 1.3.62 foi validado em ambiente real; 1.3.63–1.3.65 alteram geolocalização, recuperação de pendências, Return e persistência durável do recebimento confirmado; ainda exigem validação real antes de chamar a versão corrente de estável.

Esta seção é a fonte principal para retomar o projeto em uma conversa nova. O restante deste arquivo mantém o histórico cronológico das versões e decisões anteriores. Quando houver divergência entre uma seção antiga e este resumo, **prevalece o estado atual descrito aqui**, salvo se uma versão posterior documentar explicitamente uma nova mudança.

### Regra obrigatória antes de qualquer alteração
Antes de editar qualquer arquivo do SPX-DV:
1. reler este `PROJECT_CONTEXT.md` diretamente do GitHub;
2. buscar a versão atual de `modules/assistente-de-devolucoes/assistente.js`, `catalog.json` e, quando aplicável, `apps-script/recebimento-onhold-dados.gs`, `extension/manifest.json` e `extension/background.js`;
3. obter os SHAs atuais imediatamente antes de qualquer escrita;
4. preservar o comportamento já validado e fazer mudanças incrementais;
5. manter a versão do módulo e o `catalog.json` sincronizados;
6. registrar neste contexto o que foi alterado, o que foi apenas validado estaticamente e o que foi validado no SPX real;
7. **nunca chamar uma versão de estável sem validação real no SPX**.

Não misturar este repositório com **SPX OnHold**. SPX OnHold é outro projeto/repositório e possui regras próprias.

### Princípio central do recebimento
A arquitetura correta é:

`consulta/preview do BR -> recebimento real confirmado pelo SPX -> Dashboard/fila central -> revisão -> botão explícito Enviar X para a planilha -> aba Dados`

Regras que não podem ser quebradas:
- colar, digitar ou pressionar Enter no campo TN serve **somente para consulta/preview**;
- Enter/paste **não significa recebimento** e não pode criar ficha no Dashboard;
- o recebimento real é confirmado exclusivamente pela resposta de:
  `POST /api/in-station/uni_receive/order`
- somente considerar recebido quando `retcode = 0`;
- a resposta real fornece `data.task_operator` e `data.order_list[]` com `shipment_id` e `receive_time`;
- no fluxo normal, `received_at` deve vir do `receive_time` do próprio SPX;
- exceção controlada: `Endereço não encontrado` cancelado com sucesso segue a regra documentada na v1.3.53;
- o Dashboard recebe somente ocorrências realmente recebidas ou a exceção controlada de Endereço não encontrado após cancelamento confirmado;
- a aba `Dados` não recebe automaticamente por bip/Enter; a gravação é feita pelo botão explícito do Dashboard.

### Dashboard central e Apps Script
Web App atual:
`https://script.google.com/a/macros/shopee.com/s/AKfycbzVqz60x9ZBTt2dL83cxXaaHRMlqhEpU1r7AVlczQFmQSUdNGkyPUQcRsXzY17ImcbNOQ/exec`

Spreadsheet:
`14N5jvp164IpA_YRZlgnODhbogCr7rLAjJzuTCzyx4mY`

Aba oculta central:
`_SPX_DV_DASHBOARD`

Campos principais da fila:
- occurrence_key
- received_day
- received_at
- shipment_id
- reason
- driver_id
- driver_name
- agency
- neighborhood
- occurrence_timestamp
- flow
- operator_login
- status
- updated_at

O Dashboard deve manter:
- `Recebido em` antes do BR;
- Pedido/BR;
- Motivo do APP;
- Driver ID;
- Motorista;
- Transportadora 3PL;
- Bairro;
- Data da ocorrência;
- Login SPX;
- sem coluna técnica de Status na lista principal;
- Top 10 motoristas ofensores do dia;
- filtros/pesquisa por operador;
- pendências antigas visíveis e acionáveis;
- botão `Enviar X para a planilha`.

Retenção:
- recebidos do dia permanecem visíveis durante o dia, inclusive já enviados;
- na virada do dia, somente registros `confirmed` antigos podem ser removidos;
- pendentes/falhos/não confirmados **nunca** devem desaparecer automaticamente à meia-noite;
- limpeza manual remove somente já enviados/confirmados.

A aba `Dados` usa:
- C = Pedido/BR
- D = Motivo do APP
- E = Driver ID
- F = Motorista
- G = Transportadora 3PL
- I = Bairro
- J = Data da ocorrência
- A, B e H não devem ser alteradas;
- C controla ocupação da linha;
- linha verde é separador de lote e nunca recebe BR;
- entradas manuais devem ser preservadas;
- deduplicação autoritativa é BR + timestamp em `_SPX_DV_CONTROLE`.

Importante: editar `apps-script/recebimento-onhold-dados.gs` no GitHub **não publica o Web App**. Após qualquer alteração no Apps Script é necessário atualizar/reimplantar manualmente a mesma implantação, preservando a URL `/exec`.

### Histórico e regras de recomendação
Histórico base:
`GET /api/fleet_order/order/detail/recipient_info?shipment_id=<BR>&station_type=3`

Ocorrências:
`data.recipient.On_Hold`

Motivos válidos:
- endereço não encontrado
- palavra-chave incorreta ou não informada
- comércio fechado
- recusado por terceiros
- ausente

Motivos finais:
- não entregar
- mudança de endereço
- rejeitado pelo comprador

Recomendação:
- última ocorrência Fora de Rota -> `REALOCAR / FLEET`;
- qualquer motivo final -> `RETORNAR AO SOC`;
- 3 **dias distintos** com motivos válidos -> `RETORNAR AO SOC`;
- endereço pendente -> `TRATATIVA DE ENDEREÇO`;
- caso contrário -> `PROCESSAR PARA ENTREGA`.

Nunca transformar a regra de 3 dias distintos em 3 ocorrências.

### Fluxo normal x fluxo Return
Não misturar os ciclos.

Normal:
- `LMHub_Onhold`
- `Delivering`

Return:
- `Return_LMHub_Onhold` / UI `Retorno_LMHub_Em_Espera`
- `Return_LMHub_Returning` / UI `Retorno_LMHub_Retornando`

A primeira entrada real no Return marca a fronteira entre o ciclo normal antigo e o ciclo Return atual. Eventos posteriores de Return pertencem ao mesmo ciclo. Não usar códigos numéricos 128/124 como classificação global; eles já produziram falso positivo. A classificação Return deve continuar semântica/textual, usando os sinais reais do tracking.

A separação de ciclos foi validada no ambiente real na linha da v1.3.17.

Ocorrências legítimas no mesmo dia e com o mesmo motivo podem ser eventos distintos; não deduplicar por proximidade temporal.

### Motorista / Driver ID / Transportadora por ocorrência
A ocorrência normal é associada ao `Delivering`/Assignment Task imediatamente anterior.

O tracking contém mensagens como:
`Pedido adicionado à Assignment Task [AT...]`

A AT é consultada por:
`POST /spx_delivery/admin/assignment/assignment_task/search/v2`

Payload:
`{ assignment_task_id, pageno: 1, count: 20, search_type: 0 }`

A resposta fornece AT, motorista/Driver ID e agência/3PL. O módulo usa cache de AT e valida Driver ID. No painel, ocorrência sintética de Return deve aparecer no mesmo padrão visual dos demais cards, como `Motorista: NOME` e `ID: ID`, extraindo `[ID]NOME` quando necessário. Internamente o fluxo continua sendo Return e não se deve inventar 3PL/transportadora para ele.

### Bairro — arquitetura atual
A solução por exportação CSV foi uma etapa intermediária e **não é mais a fonte principal**.

Descoberta confirmada em ambiente real:
`GET /api/fleet_order/order/detail/trade_info?shipment_id=<BR>`

Para BR normal:
- usar `data.buyer_info.buyer_geo_lat`
- usar `data.buyer_info.buyer_geo_lng`
- corresponde ao localizador superior da tela de detalhe, destinatário/comprador.

Para BR Return:
- usar `data.seller_info.seller_geo_lat`
- usar `data.seller_info.seller_geo_lng`
- corresponde ao localizador inferior, remetente/vendedor.

Não usar:
- `data.return_info.return_dest_geo_lat/lng` quando vier `0,0`.

A validação da v1.3.38 confirmou em casos reais que o reverse geocoding retornou o bairro correto tanto no normal quanto no Return.

Conversão atual:
`trade_info -> latitude/longitude -> Web App ?view=geo -> Apps Script Maps.newGeocoder().reverseGeocode -> Bairro`

O geocoder recebe somente latitude/longitude arredondadas; não recebe BR, nome, telefone ou endereço. O SPX-DV não persiste/cacheia o resultado do Google Maps no Apps Script.

Fallback atual:
- fonte principal continua sendo `trade_info -> coordenadas -> ?view=geo -> reverse geocoding`;
- normal: a função geográfica ainda pode aproveitar a cache central antiga `_SPX_DV_BAIRROS`;
- desde a v1.3.54, se o resultado final vier vazio ou `Atualizar base`, tentar o **Bairro Principal** da mesma Assignment Task usada para obter motorista/3PL;
- o campo é detectado semanticamente na resposta de `assignment_task/search/v2` e anexado à ocorrência como `assignment_main_neighborhood`;
- Return continua sem usar `show_sensitive_data` nem qualquer campo sensível;
- se nenhuma fonte resolver, o valor operacional permanece `Atualizar base`;
- a exportação automática de Bairro está **DESLIGADA** (`NEIGHBOR_EXPORT_AUTO_ENABLED = false`);
- não criar tarefas de exportação de Bairro automaticamente.

A página `#/exceptionOnholdList`/exportação foi usada somente para investigar Bairro/Sort Code. Ela **nunca** deve ser usada como fonte de recebimento, `received_at`, status de recebimento ou Dashboard.

### Velocidade do Bairro — requisito operacional
O recebimento trabalha com muitos pacotes em sequência. O operador não pode ficar esperando Bairro.

Comportamento desejado:
- painel abre imediatamente;
- se o Bairro ainda não chegou, pode mostrar `Bairro: Consultando...`;
- o bip e o recebimento do SPX jamais podem ficar bloqueados pelo geocoder;
- o Bairro deve aparecer o mais próximo possível da abertura do painel.

Na v1.3.39 um vídeo real mostrou aproximadamente:
- novo BR em ~6,6 s do vídeo;
- painel com `Consultando...` em ~7,6 s;
- Bairro preenchido em ~9,4 s;
- cerca de 1,8 s entre painel visível e Bairro.

A v1.3.40 foi criada especificamente para reduzir esse atraso:
- `tracking_info` e `trade_info` começam imediatamente;
- assim que ambos chegam, o geocoding já começa;
- `recipient_info`, AT/3PL e demais cálculos continuam em paralelo;
- no recebimento real, o Bairro também começa antes do enriquecimento da AT;
- o resultado pré-carregado é reutilizado ao salvar no Dashboard para evitar uma segunda chamada na mesma captura.

**Situação atual:** v1.3.42 mantém a arquitetura/velocidade da 1.3.40, não usa campo sensível e, se nenhuma fonte resolver o Bairro, grava `Atualizar base` como valor operacional no Dashboard e em `Dados`. A 1.3.42 passou por validação estática/sintática e ainda requer validação real antes de ser chamada de estável.

### Fonte autoritativa por responsabilidade
Para evitar regressões, cada fonte tem um papel específico:

- `POST /api/in-station/uni_receive/order` -> **recebimento real**.
- `recipient_info` -> histórico `On_Hold`.
- `tracking_info` -> ciclo normal/Return, eventos, ATs, contexto operacional e o `Recebido em` visual da caixa, associado à última ocorrência do ciclo atual.
- `assignment_task/search/v2` -> motorista/Driver ID/agência da ocorrência e fallback de Bairro Principal.
- `trade_info` -> coordenadas buyer/seller para Bairro.
- Apps Script `?view=geo` -> reverse geocoding das coordenadas para nome do Bairro.
- Dashboard + botão explícito -> única passagem operacional da fila para `Dados`.
- `exceptionOnholdList`/export -> somente investigação histórica de Sort Code/Bairro; **não usar para recebimento**.

### Endereço não encontrado
O cancelamento automático do modal `Interceptado no Meio do Caminho` continua:
`POST /api/in-station/admin/common_site/eha/cancel_eo_reason`

Parâmetros:
- `reason_id = ER40`
- `reason_desc = Onhold with Delivery Address Issue`

A integração antiga de planilha relacionada ao cancelamento deve ocorrer apenas após cancelamento real bem-sucedido. Desde a v1.3.53 existe uma exceção controlada para o Dashboard: se a ocorrência real for `Endereço não encontrado`, o módulo guarda o snapshot da ocorrência e somente após `cancel_eo_reason` retornar sucesso reutiliza `captureConfirmedOccurrenceToDashboard()`. Isso não autoriza aceitar genericamente `retcode != 0` como recebimento.

### Estado das versões mais recentes
- v1.3.17: separação Return validada em ambiente real.
- v1.3.18: abertura/reentrada nas rotas SPA de recebimento validada.
- v1.3.19+: enriquecimento por AT/3PL por ocorrência.
- v1.3.27: confiabilidade do envio antigo/Apps Script melhorada.
- v1.3.32: Dashboard central e reconciliação com `_SPX_DV_CONTROLE`.
- v1.3.36: recebimento real por `/uni_receive/order`, Dashboard como fila e envio explícito em lote para Dados.
- v1.3.37: diagnóstico das coordenadas buyer/seller.
- v1.3.38: reverse geocoding testado manualmente e retornou bairro correto em normal e Return.
- v1.3.39: Bairro geográfico passou a ser fonte operacional; vídeo real confirmou funcionamento, mas mostrou atraso visual perceptível.
- v1.3.40: geocoding antecipado/paralelo para reduzir esse atraso; teste real indicou velocidade operacional aceitável.
- v1.3.41: remove completamente o fallback de Bairro por `show_sensitive_data`.
- v1.3.42: se geolocalização/cache não resolverem o Bairro, usa `Atualizar base` como valor real e envia ao Dashboard/Dados.
- v1.3.43: adiciona hook mínimo em `document_start` para capturar o recebimento real antes do SPX guardar referências nativas de `fetch`/XHR; módulo principal continua em `document_idle`.
- v1.3.44: adiciona diagnóstico ponta a ponta da captura do Dashboard e fallback para extrair BR do body do POST quando a resposta de sucesso não trouxer `order_list`.
- v1.3.45: troca o `dashboard_upsert` central para JSONP com confirmação legível do Apps Script; remove a sincronização automática gigante via `dashboard_merge` e recupera apenas registros pendentes do dia, um a um.
- v1.3.46: remove qualquer replay automático da fila local ao entrar na tela ou abrir o Dashboard e encerra imediatamente JSONP inválido, evitando o ícone da aba em carregamento contínuo.
- v1.3.47: endurece a arquitetura central após auditoria: POST com dados no body + read-back por occurrence_key, health/capabilities do deploy, falha central propagada para retry, leitura do Dashboard sem lock, lock curto no upsert, captura única pelo receive-hook, migração local única e recuperação manual apenas da outbox nova.
- v1.3.48: mantém intacta a captura/gravação central validada e simplifica a camada visual: o servidor classifica os registros de hoje, o HTML usa essa classificação pronta e o botão Dash força recarga da versão atual.
- v1.3.49: elimina `google.script.run` do carregamento de dados do Dashboard; o `doGet(view=dashboard)` já entrega o HTML com o estado inicial embutido e as atualizações usam `dashboard_data` por JSONP.
- v1.3.50: renderiza no servidor os contadores, operadores e linhas de `Recebimentos de hoje`, para que os dados apareçam mesmo se o JavaScript do Dashboard falhar completamente.
- v1.3.51: tentativa de filtros server-side por navegação do Web App; causou regressão `script.google.com foi recusada` e foi substituída.
- v1.3.52: Top 10 e filtros ficam dentro do Dash; filtro por login com quantidade, busca geral e filtros por coluna, sem navegação externa.
- v1.3.53: inclui no Dashboard o caso especial de `Endereço não encontrado` após cancelamento automático/manual confirmado.
- v1.3.54: cabeçalho da caixa passa a mostrar código do BR + linha de recebimento; adiciona fallback Bairro Principal da AT e separação de identidade Return.
- v1.3.55: no painel, Return passa a exibir `Motorista: NOME` + `ID: ID`, no mesmo padrão visual dos pedidos normais.
- v1.3.56: `Recebido em` visual passa a ser reconstruído do `tracking_info`, usando o LMHub_Recebido posterior à ocorrência atual; novo ciclo invalida recebimento anterior.
- v1.3.57: remove somente o prefixo visual `BR:`; o cabeçalho mostra apenas o código BR e, abaixo, `Recebido em`.

### Próximo teste recomendado
A referência atual é **v1.3.57**. Antes de qualquer novo desenvolvimento, validar no SPX real os ajustes mais recentes já publicados no Git:

1. reimplantar o Apps Script 1.3.57 na **mesma implantação**, preservando a URL `/exec`;
2. desativar/ativar o módulo e confirmar v1.3.57;
3. abrir um BR já recebido e confirmar no cabeçalho apenas o código `BR...`, sem o prefixo `BR:`;
4. confirmar logo abaixo `Recebido em: <data/hora>` reconstruído do tracking;
5. usar um caso conhecido com `LMHub_Recebido / Single` posterior à ocorrência e conferir a data/hora;
6. testar um BR que tenha nova ocorrência após um recebimento antigo e confirmar que o horário antigo não é reutilizado;
7. testar Return no formato bruto `[ID]NOME` e confirmar `Motorista: NOME` + `ID: ID`;
8. testar Bairro: geocoder como prioridade e Bairro Principal da AT como fallback;
9. testar `Endereço não encontrado` com cancelamento confirmado e conferir entrada no Dashboard;
10. não chamar 1.3.57 de estável até esses testes reais passarem.

## Objetivo
Extensão Chrome modular usada no fluxo de recebimento/devoluções da SPX. O módulo principal exibe o histórico de tentativas de entrega de um BR, traduz os motivos, mostra motorista/ID/data/hora/foto e gera uma recomendação operacional. Também possui tratamento especial para "Endereço não encontrado".

## Estrutura principal
- `catalog.json`: catálogo/versionamento dos módulos.
- `extension/`: loader Chrome (Manifest V3).
- `modules/assistente-de-devolucoes/assistente.js`: módulo principal.
- `launcher/`: launcher do projeto.
- O módulo roda em `https://spx.shopee.com.br/*`.
- Rotas relevantes:
  - `#/generalReceiveTaskMgt/singleReceiveNew/`
  - `#/generalReceiveTaskOps/singleReceiveNew/`

## Fonte de histórico
Endpoint principal de histórico do BR:
`/api/fleet_order/order/detail/recipient_info?shipment_id=<BR>&station_type=3`

Os registros utilizados vêm de `data.recipient.On_Hold`.

## Tradução e apresentação
Exemplos importantes:
- Cannot find address → Endereço não encontrado
- Recipient unavailable for parcel → Ausente
- Recipient change location → Mudança de endereço
- Reject - Buyers change their mind → Rejeitado pelo comprador
- Office closed → Comércio fechado

A caixa "Rastreio do pedido" mostra a versão ao lado do título. Motorista e ID aparecem em linhas separadas. A caixa é movível e continua rolável mesmo quando o modal SPX está aberto.

## Cores dos motivos
- Motivos considerados válidos para contagem operacional: azul.
- "Mudança de endereço" e "Rejeitado pelo comprador": vermelho.
- Demais motivos: verde.
A cor é aplicada apenas ao selo arredondado do motivo.

## Regras de recomendação
Motivos válidos:
- endereço não encontrado
- palavra-chave incorreta ou não informada
- comércio fechado
- recusado por terceiros
- ausente

Motivos finais:
- não entregar
- mudança de endereço
- rejeitado pelo comprador

Regras principais:
- Última ocorrência "Fora de rota" → REALOCAR / FLEET.
- Qualquer motivo final, ou 3 dias distintos com motivos válidos → RETORNAR AO SOC.
- Endereço pendente → TRATATIVA DE ENDEREÇO.
- Caso contrário → PROCESSAR PARA ENTREGA.

IMPORTANTE: a regra é 3 DIAS DISTINTOS com motivos válidos, não simplesmente 3 ocorrências.

## Endereço não encontrado — cancelamento automático
Quando a ocorrência mais recente é "Endereço não encontrado" e existem os botões de tratativa, o módulo observa o modal SPX "Interceptado no Meio do Caminho". Quando o modal aparece, o cancelamento é disparado automaticamente por:
`POST /api/in-station/admin/common_site/eha/cancel_eo_reason`

Parâmetros principais:
- `reason_id = ER40`
- `reason_desc = Onhold with Delivery Address Issue`

Depois do cancelamento concluído:
- o estado visual passa para "Cancelado";
- o selo "Cancelado" permanece visível mesmo após releitura do BR dentro da janela de sessão prevista;
- o foco retorna para permitir continuar a bipagem sem precisar clicar manualmente no campo.

## Integração com Google Sheets
A partir da versão 1.3.7/1.3.8, após um cancelamento concluído de "Endereço não encontrado", o módulo envia o BR para um Google Apps Script ligado à planilha operacional.

Regra obrigatória:
- Apenas bipar o BR NÃO envia nada.
- O envio ocorre somente depois de um cancelamento concluído.
- O mesmo BR PODE ser registrado várias vezes no mesmo dia se houver novos cancelamentos reais (ex.: manhã e tarde).
- Não existe trava de duplicidade no módulo.
- Se o BR for bipado novamente sem existir novo cancelamento, não deve gerar novo registro.

Na planilha, o Apps Script:
- escolhe a aba do mês corrente;
- encontra a coluna da data em formato dd/MM na linha 1;
- considera que os BRs começam na linha 3;
- grava sempre abaixo do último BR preenchido naquela coluna;
- não altera fórmulas, cores, validações nem formatação condicional.

## Versionamento recente
- 1.2.9: melhoria de rolagem/z-index com modal SPX aberto.
- 1.3.2: correção da exibição da versão ao lado do título.
- 1.3.3: cores dos motivos.
- 1.3.4: cancelamento automático de "Endereço não encontrado".
- 1.3.5: tentativa inicial de persistência do "Cancelado".
- 1.3.6: persistência corrigida usando sessionStorage.
- 1.3.7: integração inicial com a planilha.
- 1.3.8: removida a trava que impedia registrar o mesmo BR novamente; cada novo cancelamento concluído pode gerar novo registro.

## Cuidados para futuras alterações
- Não alterar o comportamento do SPX OnHold; é outro projeto/repositório.
- Não modificar regras de recomendação sem confirmação explícita.
- Não transformar 3 dias distintos em 3 ocorrências.
- Não enviar BR para planilha apenas por bipagem/leitura.
- Não bloquear repetição do mesmo BR quando houver novo cancelamento real.
- Manter o fluxo de bipagem rápido, sem exigir clique no campo após cancelamento.
- Antes de editar, conferir a versão atual de `assistente.js` e `catalog.json` e manter os dois sincronizados.
- Este arquivo é documentação apenas e não participa da execução da extensão.

## Atualização 1.3.9 — abertura automática da caixa
Ao entrar em uma das rotas de recebimento `generalReceiveTaskMgt/singleReceiveNew` ou `generalReceiveTaskOps/singleReceiveNew`, após validação de acesso, a caixa 'Rastreio do pedido' aparece imediatamente com 'Aguardando leitura do BR...', mesmo antes da primeira bipagem. Aceita as rotas com ou sem barra final. Ao bipar, o comportamento existente de consulta permanece. A regra de cancelamento e o envio à planilha não foram alterados. Sintaxe verificada antes de publicar; confirmação em ambiente real pendente.


## Atualização 1.3.10 — ocorrência atual em BRs de retorno
Corrigido o caso em que BRs já em fluxo de retorno continuavam usando uma ocorrência antiga do histórico On_Hold como motivo vigente, especialmente motivos finais em vermelho como "Mudança de endereço" e "Rejeitado pelo comprador".

Agora o módulo também consulta o tracking atual. Se existir um evento mais recente "Retorno_LMHub_Em_Espera" / "Return_LMHub_Onhold", ele é acrescentado como ocorrência "ATUAL DO RETORNO" e passa a ser a referência para a recomendação. O histórico antigo continua visível, mas deixa de determinar a decisão quando pertence a um ciclo anterior.

Exemplo validado pela regra esperada: ocorrência antiga "Rejeitado pelo comprador" em 28/09 + evento atual de retorno em 07/10 07:48 com motivo "Fora de Rota" => o motivo vigente deve ser "Fora de Rota" e a recomendação deve ser "REALOCAR / FLEET".

A versão 1.3.9 (abertura automática ao entrar no recebimento) foi preservada. Sintaxe do JavaScript validada antes da publicação. Teste real no SPX ainda pendente.


## Atualização 1.3.11 — leitura ampla do retorno atual
A correção 1.3.10 não localizou o evento real em alguns BRs porque a SPX pode entregar "Retorno_LMHub_Em_Espera" fora de `data.tracking_list` ou com campos de horário diferentes.

Na 1.3.11, a busca percorre recursivamente todos os objetos da resposta de `tracking_info` e reconhece:
- `Retorno_LMHub_Em_Espera`
- `Return_LMHub_Onhold` / `Return_LMHub_On_Hold`

Também aceita timestamp em `timestamp`, `ctime`, `event_time`, `create_time`, `created_at`, `created_time`, `event_timestamp`, `update_time`, `time`, `date` e `datetime`, inclusive datas em texto.

O motivo atual é extraído de mensagens como `Devolução em espera: [Fora de Rota]`. Foi feito teste local com estrutura equivalente à imagem enviada: evento 07/10/2026 07:48, motivo "Fora de Rota", operador ROQUE DA CRUZ FERREIRA FILHO, com extração correta.

O histórico antigo permanece visível, mas a ocorrência de retorno mais recente deve ser adicionada como "ATUAL DO RETORNO" e controlar a recomendação. Abertura automática da 1.3.9 permanece preservada.


## Atualização 1.3.12 — corte do histórico pelo último Delivering
Após teste real, 1.3.10 e 1.3.11 ainda deixavam visíveis ocorrências antigas de ciclos anteriores, inclusive anteriores à entrada do pacote no ciclo atual do hub.

Na 1.3.12, o SPX-DV passa a usar a mesma estratégia validada no projeto SPX OnHold:
- varre recursivamente o `tracking_info` do próprio BR;
- identifica eventos `Delivering` pelo nome textual ou pelo código interno `2` em campos de status/state;
- seleciona o Delivering mais recente;
- usa a data/hora desse evento como início do ciclo atual;
- filtra `data.recipient.On_Hold` para mostrar e considerar apenas ocorrências com `ctime` igual ou posterior a esse corte.

Assim, ocorrências anteriores à última saída em rota deixam de aparecer e deixam de influenciar a recomendação. Se nenhum Delivering for localizado, o módulo preserva o comportamento anterior como fallback.

A lógica existente de cancelamento de endereço, Google Sheets, AutoAdd, cores e regra dos 3 dias distintos não foi alterada. Sintaxe validada e teste local de corte entre ciclo antigo e ciclo atual passou; validação no SPX real ainda pendente.


## Regra de trabalho do projeto — preservar o planejamento original
O desenvolvimento do SPX-DV deve ser incremental. Alterações futuras devem preservar o comportamento, as regras e o fluxo já planejados/validados, adicionando apenas novas necessidades sem reinterpretar silenciosamente a lógica existente.

Antes de qualquer mudança que possa alterar uma regra operacional já definida:
- comparar a proposta com o planejamento atual deste documento;
- sinalizar explicitamente qualquer divergência antes de editar o código;
- apontar riscos de cortar dados válidos, mudar recomendação, alterar fluxo ou criar efeitos colaterais;
- preferir extensões/aditivos à lógica existente em vez de substituições;
- quando houver incerteza sobre o significado de um evento/campo da SPX, primeiro diagnosticar/varrer a fonte real e só depois implementar a regra;
- não considerar uma versão “estável” até haver validação real no SPX.

Correção de entendimento sobre 1.3.12:
- usar o último `Delivering` como início do ciclo NÃO equivale necessariamente a identificar a entrada do pacote no nosso hub;
- portanto, a 1.3.12 não deve ser usada como base conceitual para filtrar ocorrências até que o evento exato de entrada/retorno no hub seja identificado;
- o objetivo original permanece: ocultar apenas ocorrências anteriores à entrada do BR no nosso hub e manter todas as ocorrências válidas do ciclo atual dentro do hub.


## Estados equivalentes — fluxo normal x fluxo de retorno
Regra confirmada pela operação:
- Fluxo normal do BR:
  - `LMHub_Onhold` = OnHold normal no hub.
  - `Delivering` = saiu para entrega.
- Fluxo de retorno:
  - `Return_LMHub_Onhold` = OnHold do BR já no fluxo de retorno.
  - `Return_LMHub_Returning` = equivalente ao `Delivering` dentro do fluxo de retorno; indica que o BR saiu na rota de retorno.

Esses estados NÃO devem ser misturados entre os fluxos.
Para BR de retorno, a fronteira entre histórico antigo e ciclo atual é a entrada em `Return_LMHub_Onhold`. Ocorrências anteriores a essa entrada pertencem ao ciclo normal anterior e não devem aparecer nem influenciar a análise atual do retorno.
Após essa fronteira, movimentações `Return_LMHub_Onhold` / `Return_LMHub_Returning` pertencem ao ciclo atual de retorno.
Não usar `Delivering` normal como marcador de ciclo em BR de retorno.


## Atualização 1.3.13 — separação correta entre BR normal e BR de retorno
A 1.3.12 foi substituída porque usava o último `Delivering` como corte, o que poderia apagar ocorrências válidas do mesmo ciclo.

Regra implementada na 1.3.13:
- BR normal:
  - `LMHub_Onhold` / `Delivering`;
  - não recebe corte de histórico por status de retorno;
  - mantém a regra original do módulo.
- BR de retorno:
  - a PRIMEIRA entrada em `Return_LMHub_Onhold` marca a passagem do fluxo normal para o fluxo de retorno;
  - ocorrências anteriores a essa entrada ficam fora da análise atual;
  - depois desse ponto, `Return_LMHub_Returning` e novas entradas em `Return_LMHub_Onhold` continuam no MESMO ciclo de retorno;
  - portanto, novas entradas em `Return_LMHub_Onhold` NÃO reiniciam o corte.
- A recomendação deixou de fazer um segundo corte por `current_return`; ela trabalha com toda a lista já filtrada do ciclo correto, preservando inclusive a contagem de 3 dias distintos dentro do retorno atual.
- A lógica de endereço usa a última ocorrência real de OnHold do ciclo atual, e não o marcador sintético de retorno.

Validação local:
- cenário normal sem `Return_LMHub_Onhold`: nenhuma ocorrência é cortada;
- cenário de retorno com `Return_LMHub_Onhold` em t=300, `Return_LMHub_Returning` em t=400 e novo `Return_LMHub_Onhold` em t=500: o corte permanece em t=300 e ocorrências t=350, 450 e 550 são preservadas.
- Sintaxe JavaScript validada.
- Validação real no SPX ainda pendente.


## Atualização 1.3.14 — leitura do status real visto no SPX
A validação real da 1.3.13 falhou no BR BR260544875792V: o painel ainda exibiu ocorrências antigas de 28/09 e 30/09, enquanto o histórico real do pedido mostrava uma ocorrência de retorno em 10/10/2026 10:28:09.

No histórico visual do SPX, o estado apareceu como:
- `Retorno_LMHub_Em_Espera`
- mensagem: `Devolução em espera: [Comércio Fechado]`

Também foram vistos estados do fluxo de retorno como:
- `Retorno_LMHub_Retornando`
- `Retorno_LMHub_Atribuindo`
- `Retorno_Atribuido_LMHub`
- `Retorno_Recebido_LMHub`

Conclusão: no ambiente real, o equivalente operacional de `Return_LMHub_Onhold` aparece como `Retorno_LMHub_Em_Espera`, e o equivalente de `Return_LMHub_Returning` aparece como `Retorno_LMHub_Retornando`.

A 1.3.14 passa a:
- reconhecer `Retorno_LMHub_Em_Espera`, `Return_LMHub_Onhold` e `Return_LMHub_On_Hold` como o mesmo tipo de ocorrência de retorno;
- varrer recursivamente todos os objetos do `tracking_info`, sem depender de um único campo fixo;
- localizar horário também por nomes alternativos de campos de tempo;
- extrair o motivo diretamente da mensagem real, por exemplo `Devolução em espera: [Comércio Fechado]`;
- usar a primeira ocorrência desse tipo como fronteira entre o histórico normal antigo e o ciclo de retorno atual;
- preservar todas as ocorrências de retorno posteriores dentro do mesmo ciclo;
- mostrar a mais recente como `ATUAL DO RETORNO` e as anteriores do mesmo ciclo como `OCORRÊNCIA DO RETORNO`;
- deixar de exibir/considerar ocorrências normais anteriores à entrada no retorno.

Teste local com o padrão exato observado na tela passou: `Retorno_LMHub_Em_Espera` -> `Comércio Fechado`.
Sintaxe validada. Validação real da 1.3.14 ainda pendente.


## Atualização 1.3.15 — diagnóstico da fonte real do histórico Return
A 1.3.14 continuou exibindo o histórico antigo no teste real, embora a tela de detalhes do pedido mostrasse claramente `Retorno_LMHub_Em_Espera` com a mensagem `Devolução em espera: [Comércio Fechado]`.

Decisão: não alterar novamente a regra funcional sem antes identificar a fonte real da informação.

A 1.3.15 é uma versão de diagnóstico:
- não muda as regras de recomendação;
- não muda o filtro funcional da 1.3.14;
- instala captura passiva de respostas `fetch` e `XMLHttpRequest` em páginas do domínio SPX;
- funciona também fora da tela de recebimento, inclusive na página individual de detalhes do pedido;
- procura respostas relacionadas ao BR ou que contenham sinais de retorno, como:
  - `Retorno_LMHub_Em_Espera`
  - `Return_LMHub_Onhold`
  - `Retorno_LMHub_Retornando`
  - `Return_LMHub_Returning`
  - `Devolução em espera`
  - `Comércio Fechado`
- registra endpoint, tamanho da resposta, BR da página, sinais encontrados e campos relevantes da resposta;
- armazena o diagnóstico em `localStorage`, permitindo capturar na aba de detalhes e consultar na aba de recebimento;
- adiciona botão `i` no cabeçalho da caixa do SPX-DV para abrir o diagnóstico.

Objetivo da validação:
1. atualizar para 1.3.15 e recarregar o SPX;
2. abrir o detalhe de um BR Return em que a timeline mostre `Retorno_LMHub_Em_Espera`;
3. aguardar o histórico carregar;
4. voltar à tela de recebimento e bipar o mesmo BR;
5. abrir o botão `i`;
6. usar o endpoint e os campos capturados para implementar a leitura definitiva, sem novas suposições.

Sintaxe JavaScript validada. Validação real pendente.


## Atualização 1.3.16 — mapeamento real dos status Return no tracking_info
O diagnóstico 1.3.15 identificou a fonte correta no ambiente real:
`/api/fleet_order/order/detail/tracking_info?shipment_id=<BR>`

No BR BR264020490470K, a resposta real trouxe:
- `status: 128`
- `message: "Devolução em espera: [Comércio Fechado]"`
- `on_hold_reason: "Comércio Fechado"`
- `operator: ...`
- `timestamp: ...`

Também apareceu um evento subsequente com:
- `status: 124`
- mensagem `Pedido em devolução ao vendedor`

Mapeamento operacional confirmado pelo diagnóstico:
- `128 = Retorno_LMHub_Em_Espera / Return_LMHub_Onhold`
- `124 = Retorno_LMHub_Returning / Retorno_LMHub_Retornando`

A 1.3.16 deixa de depender do texto `Retorno_LMHub_Em_Espera` para reconhecer a ocorrência do retorno e passa a reconhecer diretamente `status 128` no objeto real do tracking_info. O motivo é lido prioritariamente de `on_hold_reason`, com fallback para a mensagem `Devolução em espera: [motivo]`.

A regra de ciclo permanece:
- a primeira ocorrência status 128 inicia o ciclo Return;
- tudo anterior é histórico normal antigo e deve ficar fora da caixa/análise atual;
- status 124 não reinicia o ciclo;
- um novo status 128 posterior continua no mesmo ciclo e representa nova ocorrência do retorno.

Sintaxe validada e teste local reproduzindo o objeto real do diagnóstico passou. Validação real da 1.3.16 ainda pendente.


## Atualização 1.3.17 — remove falso positivo de status numérico e isola diagnóstico por BR
O teste real da 1.3.16 mostrou duas falhas importantes:
1. `status 128` não é identificador exclusivo de `Retorno_LMHub_Em_Espera`. No BR BR264020490470K, um objeto com status 128 representava a mensagem `Não havia pacotes para coletar`, gerando uma ocorrência falsa na caixa.
2. O diagnóstico estava exibindo uma requisição de outro BR anterior (BR260544875792V), porque os registros de localStorage não estavam sendo filtrados de forma estrita pelo BR atual.

Correção da 1.3.17:
- remove a regra `status 128 => Return_LMHub_Onhold`;
- um objeto só é tratado como ocorrência Return quando:
  - contém o nome textual `Return_LMHub_Onhold` / `Retorno_LMHub_Em_Espera`, ou
  - a mensagem contém explicitamente `Devolução em espera: ...`, ou
  - há `on_hold_reason` junto com linguagem explícita de devolução/retorno no mesmo objeto;
- `Não havia pacotes para coletar` não é mais reconhecido como Return OnHold;
- o diagnóstico passa a extrair o BR diretamente do parâmetro `shipment_id` da requisição e exibir somente registros compatíveis com o BR atual da caixa.

Validação local:
- falso positivo `status 128 + Não havia pacotes para coletar` => rejeitado;
- evento real `Devolução em espera: [Comércio Fechado]` => reconhecido;
- sintaxe JavaScript validada.

Observação importante:
Os códigos numéricos 128/124 observados anteriormente não devem ser tratados como mapeamento global confiável. A classificação funcional deve se basear na semântica real do evento/resposta.


## Validação real da 1.3.17
Teste real em 13/10/2026 confirmou que a separação do ciclo Return passou a funcionar:
- ocorrências antigas anteriores ao fluxo de retorno deixaram de aparecer;
- o motivo atual `Comércio Fechado` foi lido corretamente do tracking do retorno;
- o painel passou a mostrar apenas ocorrências do ciclo Return atual;
- a recomendação resultou em `PROCESSAR PARA ENTREGA`, coerente com apenas um dia válido de tentativa no ciclo atual.

Observação para próxima revisão:
- no BR testado apareceram duas entradas `Comércio Fechado` no mesmo dia (10/10/2026 11:32:25 e 11:33:06), com o mesmo operador;
- validação do usuário: são duas ocorrências operacionais reais, portanto ambas devem permanecer visíveis;
- não aplicar deduplicação automática entre ocorrências do mesmo motivo/dia apenas por proximidade de horário.


## Atualização 1.3.18 — abrir automaticamente ao entrar em Recebimento unitário
Problema observado em vídeo real: ao navegar pelo menu `Entrada → Recebimento` e clicar em `Recebimento unitário`, o SPX entrava em `#/generalReceiveTaskOps/singleReceiveNew/<RT>`, mas a caixa do SPX-DV não reaparecia automaticamente.

A 1.3.18 torna a detecção de rota mais robusta:
- mantém suporte a `hashchange`;
- adiciona `popstate`;
- adiciona observação da URL a cada 250 ms para cobrir navegação SPA/pushState do próprio SPX;
- ao entrar em qualquer rota `singleReceiveNew`, força `collapsed = false`;
- recria a caixa imediatamente com `Aguardando leitura do BR...`;
- ao sair e entrar novamente em Recebimento unitário, a caixa deve abrir novamente;
- uma autorização já validada dentro da mesma sessão SPA é reaproveitada; em recarga completa a validação é refeita;
- evita instalar múltiplos listeners de Enter ao alternar entre telas.

Não houve alteração nas ocorrências, fluxo Return, recomendação, AutoAdd, cancelamento de endereço ou integração com planilha.

Sintaxe JavaScript validada. Validação real no SPX ainda pendente.


## Validação real da 1.3.18
Teste real confirmado pelo usuário em 15/10/2026:
- ao navegar por `Entrada → Recebimento → Recebimento unitário`, a caixa do SPX-DV voltou a abrir automaticamente;
- a abertura ocorre antes da primeira bipagem, com o estado de espera;
- o ajuste de navegação SPA funcionou no ambiente real.

A 1.3.18 passa a ser a referência validada também para o comportamento de abertura automática no recebimento unitário.


## Atualização 1.3.19 — transportadora por ocorrência
Necessidade confirmada pelo usuário: cada ocorrência deve mostrar a transportadora do motorista correspondente à AT daquela tentativa, e não uma transportadora geral do BR.

Fonte real confirmada em 21/10/2026:
- `tracking_info?shipment_id=<BR>` traz a sequência operacional do BR;
- antes de cada saída em rota (`status: 2` / Delivering), o histórico traz eventos como `Pedido adicionado à Assignment Task [AT...]`;
- a tela `#/delivery-assignment/list` consulta:
  `POST /spx_delivery/admin/assignment/assignment_task/search/v2`;
- payload confirmado:
  `{ assignment_task_id, pageno: 1, count: 20, search_type: 0 }`;
- a resposta traz diretamente:
  - `assignment_task_id`;
  - `driver_id`;
  - `driver_name`;
  - `agency` (Agência 3PL / transportadora);
  - `agency_id`.

Implementação:
- percorre cronologicamente o `tracking_info`;
- mantém a AT mais recente observada antes de cada Delivering;
- liga cada ocorrência normal de OnHold à saída em rota anterior;
- prioriza correspondência pelo ID do motorista da ocorrência;
- consulta o `search/v2` apenas para as ATs únicas encontradas;
- usa cache em memória para não repetir a mesma consulta de AT;
- antes de exibir a Agência 3PL, valida o ID do motorista retornado pela AT quando ambos os IDs estão disponíveis;
- mostra em cada card normal:
  - Motorista;
  - ID;
  - Transportadora.
- se a AT foi localizada mas a Agência 3PL não puder ser obtida, mostra `Transportadora: Não localizada`.
- ocorrências sintéticas do fluxo Return continuam exibindo `Operador` e não recebem uma transportadora inventada.

Teste local:
- cenário baseado no BR real com três ciclos:
  - AT20261016BAEPX → motorista 2308746;
  - AT20261018BEGXJ → motorista 174601;
  - AT20261020BHHQR → motorista 2169742;
- cada ocorrência foi associada à AT correta.
- sintaxe JavaScript validada.

A lógica de recomendação, regra dos 3 dias, Return, cancelamento de endereço, planilha, AutoAdd e abertura automática da 1.3.18 não foi alterada.
Validação real no SPX da transportadora por ocorrência ainda pendente.


## Atualização 1.3.20 — 3PL ao lado do motorista
A lógica da v1.3.19 foi preservada integralmente. Foi alterada apenas a apresentação visual:
- removido o texto `Transportadora:`;
- o valor de `agency` passa a aparecer na mesma linha do motorista;
- o ID continua na linha seguinte;
- quando a agência não é localizada, nenhum texto extra é mostrado.

Exemplo:
`Motorista: TIAGO PIRES TRINDADE — SPXOWNFLEET`
`ID: 2169742`

Nenhuma alteração na associação ocorrência → AT → Agência (3PL), Return, recomendação, AutoAdd, endereço, planilha ou abertura automática.
Sintaxe JavaScript validada. Validação visual real no SPX pendente.


## Preparação da automação da aba Dados
Em 21/10/2026 o usuário liberou o início da automação da planilha:
https://docs.google.com/spreadsheets/d/14N5jvp164IpA_YRZlgnODhbogCr7rLAjJzuTCzyx4mY/edit
Aba alvo: `Dados`.

Regras confirmadas:
- enviar somente a ocorrência atual que está sendo recebida naquele momento;
- não reenviar o histórico inteiro do BR;
- se o mesmo BR for bipado novamente sem uma nova ocorrência pendente, não criar nova linha;
- colunas preenchidas pela automação:
  - C Pedido;
  - D Motivo do APP;
  - E Driver ID;
  - F Motorista;
  - G Transportadora 3PL;
  - I BAIRRO;
  - J Data da ocorrência;
- A, B e H não são preenchidas pela automação;
- C é a referência de ocupação: se C tiver valor, pular para a próxima linha;
- fórmulas existentes nas células de destino podem ser sobrescritas por dados reais;
- entradas manuais devem ser preservadas;
- linha verde representa fim de um recebimento/lote, nunca recebe BR; o lote seguinte começa abaixo dela;
- bairro:
  - fluxo LMHub normal → `buyer_addr_district` (Bairro do Comprador);
  - fluxo Return_LMHub → `seller_addr_district` (Bairro do Vendedor);
- endpoint confirmado para revelar bairro sensível:
  `GET /api/fleet_order/order/detail/show_sensitive_data?shipment_id=<BR>&data_field=<campo>`;
- resposta: `data.data_detail`.

Foi criado `apps-script/recebimento-onhold-dados.gs` com o Web App receptor da planilha.
Ele já implementa:
- gravação somente em C,D,E,F,G,I,J;
- preservação de A,B,H;
- coluna C como ocupação;
- reconhecimento de linha verde;
- proteção contra concorrência;
- deduplicação exata por BR + timestamp da ocorrência usando nota em C;
- preservação de entradas manuais;
- preenchimento apenas de campos conhecidos.

O módulo principal permanece em v1.3.20 até o Web App ser implantado e sua URL ser adicionada. Isso evita publicar uma integração incompleta.
Próximo passo obrigatório: implantar o Apps Script como Web App e obter a URL `.../exec`. Depois ligar o SPX-DV ao endpoint e publicar a próxima versão para teste real.


## Atualização 1.3.21 — envio automático para aba Dados
Web App implantado pelo usuário:
`https://script.google.com/a/macros/shopee.com/s/AKfycbzVqz60x9ZBTt2dL83cxXaaHRMlqhEpU1r7AVlczQFmQSUdNGkyPUQcRsXzY17ImcbNOQ/exec`

A extensão passou a enviar automaticamente somente a ocorrência atual recebida para a aba `Dados`.

Payload enviado:
- `shipment_id`
- `reason`
- `driver_id`
- `driver_name`
- `agency`
- `neighborhood`
- `occurrence_timestamp`
- `flow`

Bairro:
- LMHub normal → `buyer_addr_district`;
- Return_LMHub → `seller_addr_district`;
- fonte: `/api/fleet_order/order/detail/show_sensitive_data`;
- valor: `data.data_detail`.

Proteção contra histórico antigo:
- a última ocorrência visível é candidata;
- se não existe estado posterior ao OnHold, ela continua pendente e pode ser enviada;
- se o próprio bip do Recebimento já gerou o próximo estado, a ocorrência ainda é aceita quando essa mudança aconteceu até 5 minutos do scan;
- se existe mudança posterior antiga, o BR é tratado como não pendente e não é enviado;
- o Web App também deduplica por BR + timestamp da ocorrência.

Teste local com o tracking real do BR de três ocorrências:
- última ocorrência: Palavra-chave em 1792503229;
- próximo estado real: LMHub em 1792612152;
- scan 2s após esse estado → elegível, representando o recebimento naquele momento;
- scan 15min depois → não elegível;
- cenário ainda pendente sem estado posterior → elegível.

A v1.3.21 preserva painel, Return, recomendação, regra dos 3 dias, endereço, planilha antiga de cancelamento, AutoAdd e navegação da v1.3.20.
Validação real da nova gravação na aba Dados ainda pendente.


## Atualização 1.3.22 — correção de BRs válidos não enviados
Em 22/10/2026 o usuário reportou que vários BRs bipados no Recebimento unitário, com ocorrência válida visível no painel, não estavam chegando à aba `Dados`.

Caso observado:
- BR `BR268328614230Y`;
- ocorrência visível: `Endereço não encontrado`;
- data/hora: 22/10/2026 08:28:43;
- motorista: EDUARDO EDSON FLORES;
- ID: 1732584;
- 3PL: SPXOWNFLEET;
- BR não encontrado na faixa atual da aba Dados após o bip.

Causa identificada na v1.3.21:
- `occurrenceIsReceivableNow()` tratava QUALQUER evento posterior no `tracking_info` como encerramento da ocorrência;
- o tracking contém eventos informativos que não mudam o estado operacional (AT, auditoria, endereço etc.);
- isso gerava falsos negativos e bloqueava envios válidos.

Correção v1.3.22:
- adicionada `nodeEndsPendingOnhold()`;
- somente mudanças reais de ciclo encerram a pendência:
  - nova saída em rota / Delivering;
  - Delivered;
  - Return_LMHub_Returning / equivalente semântico;
  - recebimento/entrada operacional em LMHub;
- eventos meramente informativos deixam de bloquear;
- continua válida a janela de até 5 minutos quando a própria leitura no Recebimento acabou de gerar a mudança de estado.

A planilha foi inspecionada diretamente:
- o BR do caso não estava presente em `Dados!C258800:C258932`;
- as linhas disponíveis possuem fórmulas em D,E,F,G,I,J;
- isso não impede a automação, pois a regra de ocupação continua sendo o valor visível da coluna C.

Sintaxe JavaScript validada. Validação real da v1.3.22 pendente.


## Atualização 1.3.23 — todo BR recebido com ocorrência vai para Dados
Regra operacional simplificada após validação com o usuário:
- se o BR foi bipado no Recebimento unitário e o SPX-DV encontrou ocorrência no ciclo atual, enviar para a aba Dados;
- enviar somente a ocorrência mais recente do ciclo atual;
- não tentar mais inferir se a ocorrência continua pendente a partir de eventos posteriores do tracking_info;
- essa inferência da 1.3.21/1.3.22 gerava falsos negativos e deixava BRs válidos fora da planilha;
- a mesma ocorrência continua protegida contra duplicação pelo Web App usando BR + timestamp;
- uma ocorrência nova do mesmo BR terá timestamp diferente e poderá gerar nova linha.

Bairro e demais campos permanecem iguais:
- LMHub normal → buyer_addr_district;
- Return_LMHub → seller_addr_district;
- grava somente C,D,E,F,G,I,J;
- A,B,H permanecem intocadas;
- linha verde e coluna C continuam controlando a posição de gravação.


## Otimização do Web App — sem deduplicação e sem notas
Em 22/10/2026 o usuário decidiu remover a deduplicação do Web App da aba Dados.

Nova regra:
- cada recebimento enviado pelo SPX-DV gera uma nova linha;
- não pesquisar BR antigo na aba Dados;
- não gravar nota `SPX-DV:BR|timestamp` na coluna C;
- a extensão continua enviando somente a ocorrência mais recente do ciclo atual;
- a posição continua respeitando linha verde e coluna C.

Otimizações no arquivo `apps-script/recebimento-onhold-dados.gs`:
- removido `findExistingOccurrenceRow_`;
- removido `notePrefix`;
- removido `setNote`;
- removida busca com TextFinder sobre a coluna C;
- C:G agora são gravadas em um único `setValues`;
- I:J são gravadas em um único `setValues`;
- H continua intocada;
- busca pela próxima linha livre passou a ler A e C em blocos de 50 linhas, reduzindo chamadas ao Google Sheets;
- A, B e H continuam preservadas;
- sintaxe do Apps Script validada.

Observação operacional:
o Web App já implantado não é atualizado automaticamente quando o arquivo GitHub muda. É necessário copiar novamente o conteúdo atualizado para o projeto Apps Script e criar uma nova versão da mesma implantação para manter a URL `/exec`.


## Correção do Web App — duplicidade e linhas apagadas
Em 22/10/2026 o teste real mostrou dois efeitos da versão sem deduplicação:
1. rebipar o mesmo BR com a mesma ocorrência criava uma nova linha;
2. ao excluir linhas já usadas, o ponteiro persistido continuava adiante e deixava os espaços apagados sem reaproveitamento.

Correção aplicada em `apps-script/recebimento-onhold-dados.gs`:
- deduplicação voltou usando chave `BR + occurrence_timestamp`;
- não usa mais notas na coluna C;
- controle fica na aba técnica oculta `_SPX_DV_CONTROLE`;
- essa aba guarda chave da ocorrência, linha de Dados e data/hora de registro;
- a aba é criada automaticamente e ocultada;
- a busca por duplicidade ocorre somente nessa aba técnica, não nas 258 mil linhas de Dados;
- `findWritableRow_` volta a procurar desde o início do lote atual para reaproveitar linhas apagadas;
- nova linha verde encontrada atualiza o início do lote;
- A, B e H seguem intocadas;
- C:G e I:J continuam sendo gravadas em bloco;
- sintaxe validada.

Observação:
ocorrências gravadas durante a janela temporária sem deduplicação não possuem chave anterior na nova aba técnica. A proteção passa a ser confiável para registros feitos após a implantação desta correção.


## Atualização 1.3.24 — envio da planilha não é cancelado pelo próximo bip
Em 22/10/2026 o usuário reportou que alguns BRs recebidos com ocorrência não entravam na planilha na primeira leitura e só apareciam após bipar novamente.

Casos observados:
- BR final `89N`: recebido no SPX, não apareceu na planilha;
- BR final `98M`: não entrou na primeira leitura, entrou após novo recebimento/bip.

Causa confirmada no código da v1.3.23:
- `loadShipment()` usa `currentRequest` e `currentShipment` para cancelar o processamento do painel quando chega um novo BR;
- o envio à planilha acontecia dentro desse mesmo fluxo, somente depois de histórico, tracking, AT/3PL e bairro;
- se o operador bipasse o próximo BR antes de tudo terminar, o BR anterior era interrompido e nunca chegava ao Web App.

Correção v1.3.24:
- envio para a aba Dados foi separado do ciclo visual do painel;
- cada bip agenda `processDataSheetScan(shipmentId)`;
- essa tarefa não depende de `currentShipment` nem de `currentRequest`;
- um novo bip pode trocar o painel sem cancelar o envio do BR anterior;
- a tarefa independente busca histórico, tracking, AT/3PL, bairro e envia a ocorrência mais recente;
- `enrichAttemptsWithAssignmentAgency` aceita execução sem guarda de versão quando chamada pela fila independente;
- o envio antigo dentro de `loadShipment()` foi removido para evitar duas tentativas paralelas desnecessárias;
- Web App e sua URL não mudaram;
- deduplicação no Apps Script por BR + timestamp continua ativa.

Sintaxe JavaScript validada. Validação real pendente.


## Atualização 1.3.25 — trava local por BR + timestamp
Após validação com o usuário, a extensão passou a reaproveitar a ideia operacional do fluxo de cancelamento de endereço para evitar reenvio da mesma ocorrência.

Regra:
- chave local = `BR + occurrence_timestamp`;
- mesma ocorrência no mesmo BR → envia uma vez;
- rebip da mesma ocorrência → não envia de novo;
- mesmo BR com nova ocorrência, mesmo motivo ou motivo diferente, mas novo timestamp → envia normalmente.

Implementação:
- novo estado em `sessionStorage`: `spxdv:data-sheet-occurrences-v1`;
- retenção local de 24h apenas para evitar reenvios na sessão;
- novo `Set` em memória para ocorrências em voo, evitando dois POSTs simultâneos quando dois bips acontecem muito próximos;
- a ocorrência é marcada como enviada somente depois que o fetch ao Web App é aceito pelo navegador;
- em falha de fetch, a reserva em voo é liberada para permitir nova tentativa;
- o Apps Script continua como segunda proteção, deduplicando `BR + timestamp` entre sessões/recargas.

A fila independente da v1.3.24 permanece:
- um novo bip não cancela o envio do BR anterior.

Sintaxe JavaScript validada. Validação real pendente.


## Atualização 1.3.26 — planilha só dispara no Enter do SPX TN
Em 22/10/2026 o usuário identificou que apenas colar um BR no campo de Recebimento, sem confirmar o recebimento, já fazia o BR chegar à planilha.

Causa:
- `checkShipment()` era chamado pelo monitor a cada 300ms;
- qualquer mudança no valor do campo SPX TN podia chamar `queueDataSheetScan()`;
- portanto "campo mudou" estava sendo usado como se fosse "recebimento submetido".

Correção:
- `checkShipment(submitted = false)` agora separa atualização do painel e submissão;
- monitor, carregamento inicial e simples colagem chamam `checkShipment()` sem envio;
- somente Enter chama `checkShipment(true)`;
- o Enter só é aceito quando o próprio campo SPX TN está focado/alvo;
- colar/digitar BR sem Enter pode atualizar o painel, mas não envia à planilha;
- Enter em outro botão/modal não dispara envio;
- fila independente da v1.3.24 permanece;
- trava local BR + timestamp da v1.3.25 permanece;
- Apps Script não mudou.

Verificação:
- sintaxe JavaScript passou;
- busca no código confirmou que a única chamada de `queueDataSheetScan(value)` está dentro de `if (submitted)`;
- chamadas automáticas `checkShipment()` e `setInterval(checkShipment, 300)` continuam com submitted=false.

Validação real no SPX ainda pendente.


## Atualização 1.3.27 — confiabilidade do envio para a planilha
Em 26/10/2026 o usuário reportou que o painel mostrava praticamente todos os BRs com ocorrência, mas somente parte deles aparecia na planilha.

Diagnóstico confirmado:
1. o painel e a planilha usam fluxos diferentes;
2. o painel apenas lê e mostra os dados;
3. a planilha fazia uma segunda coleta independente após o Enter e dependia de histórico, tracking, AT/3PL, bairro e Web App;
4. essa segunda coleta era de tentativa única;
5. o POST ao Apps Script usa `no-cors`, então o navegador não consegue ler a resposta real do servidor;
6. a extensão marcava localmente a ocorrência como enviada mesmo sem confirmação legível do Apps Script;
7. a aba oculta `_SPX_DV_CONTROLE` mostrou ocorrências diferentes registradas na mesma `dados_row`, provando sobrescrita de linhas na aba Dados.

Exemplos reais vistos no controle oculto:
- mais de uma occurrence_key apontando para `252897`;
- mais de uma occurrence_key apontando para `252898`;
- mais de uma occurrence_key apontando para `252901`;
- mais de uma occurrence_key apontando para `252902`.

Correções:
### Extensão v1.3.27
- remove estado persistente de "já enviado" em sessionStorage;
- mantém apenas trava temporária em memória para dois envios simultâneos da mesma ocorrência;
- deduplicação definitiva permanece no Apps Script por BR + timestamp;
- `queueDataSheetScan` agora tenta novamente automaticamente em 1200ms, 2500ms e 5000ms quando a coleta não consegue concluir;
- próximo bip não cancela essas tentativas;
- envio continua restrito ao Enter no campo SPX TN.

### Apps Script
- `SpreadsheetApp.flush()` antes de escolher a linha;
- `SpreadsheetApp.flush()` imediatamente após gravar C:G e I:J;
- confirmação de que a coluna C realmente contém o BR esperado antes de registrar a occurrence_key;
- novo flush antes de liberar o lock;
- objetivo: impedir duas execuções sequenciais de enxergarem a mesma linha como vazia e uma sobrescrever a outra.

A atualização do arquivo Apps Script no GitHub exige nova implantação manual no projeto Google Apps Script para entrar em produção.


## Atualização 1.3.28 — início da fila e Dashboard de Recebimento
Em 27/10/2026 foi iniciada a nova arquitetura operacional inspirada no padrão visual de dashboard analisado, sem substituir ainda o envio automático da v1.3.27.

Alterações:
- adicionada a chave local `spxdv:dashboard-queue-v1`;
- a mesma ficha já preparada para a aba Dados passa a ser salva também na fila do Dashboard;
- chave da ficha continua sendo `BR + occurrence_timestamp`, permitindo nova ocorrência real do mesmo BR sem duplicar a mesma ocorrência;
- o armazenamento preserva registros não confirmados mesmo após a virada do dia; confirmados antigos poderão ser limpos automaticamente quando o fluxo de confirmação estiver ativo;
- botão `Dash` adicionado ao cabeçalho da caixa;
- o Dashboard abre em aba própria, com tema escuro e tabela na mesma ordem da planilha:
  - Pedido;
  - Motivo do APP;
  - Driver ID;
  - Motorista;
  - Transportadora 3PL;
  - BAIRRO;
  - Data da ocorrência;
  - Status;
- o Dashboard mostra capturados hoje, registros na fila, confirmados e pendentes antigos, além de pesquisa;
- o bairro passa a ser consultado também para exibição na caixa:
  - LMHub normal → `buyer_addr_district`;
  - Return_LMHub → `seller_addr_district`;
- removido o traço visual entre Motorista e 3PL. Exemplo atual:
  `Motorista: ALEX DOS SANTOS OLIVEIRA SPXOWNFLEET`;
- o envio automático existente para a aba Dados foi preservado nesta versão para permitir validar primeiro captura, bairro e Dashboard sem alterar de uma vez o fluxo crítico de produção.

Próxima etapa planejada após validação real:
- substituir o envio individual/automático pelo envio em lote iniciado pelo botão do Dashboard;
- obter confirmação real do Apps Script antes de marcar registros como confirmados;
- somente então remover registros confirmados na virada do dia.


## Atualização 1.3.29 — limpeza manual segura e tema preto/laranja
Em 27/10/2026, após validação real da v1.3.28 com captura rápida de BRs, bairro na caixa e registros aparecendo no Dashboard, foram feitos ajustes de operação e aparência sem alterar a lógica de captura.

Regras de retenção confirmadas:
- todos os registros do dia permanecem visíveis no Dashboard, inclusive depois de confirmados;
- na virada do dia, registros confirmados do dia anterior podem ser removidos automaticamente;
- registros ainda pendentes nunca são apagados apenas pela virada do dia;
- adicionado botão `Limpar confirmados` para limpeza manual;
- a limpeza manual remove somente registros confirmados do dia atual;
- registros capturados/pendentes não são apagados pelo botão;
- antes de limpar, o Dashboard pede confirmação e informa quantos registros serão removidos.

Layout:
- fundo geral alterado para preto;
- cards e painel principal passaram para tons quase pretos;
- cabeçalho principal recebeu borda e sombra laranja discreta;
- cabeçalho da área de recebimentos e cabeçalhos da tabela receberam realces/sombras laranja;
- botões receberam contorno laranja discreto;
- funcionalidade, ordem das colunas e dados da v1.3.28 foram preservados.

O envio automático legado continua preservado nesta etapa. O botão de envio em lote e a confirmação real do Apps Script continuam como próxima fase.


## Atualização 1.3.30 — login SPX por recebimento na fila geral da máquina
Em 27/10/2026 foi confirmada a regra operacional de que a Dashboard representa o recebimento geral do dia no mesmo computador/perfil do navegador, mesmo quando houver troca de conta SPX.

Implementação:
- a fila continua única por máquina/perfil; trocar de login SPX não cria outra fila;
- o login vigente no momento do Enter é consultado pela fonte já usada para validação:
  `/api/admin/basicserver/current_user/basic_info`;
- o e-mail retornado em `data.email` passa a ser salvo na ficha como `operator_login`;
- a consulta do login é refeita na submissão para que uma troca de conta no mesmo navegador seja refletida nos próximos recebimentos;
- falha temporária nessa consulta usa o último login conhecido da sessão como fallback;
- Dashboard ganhou coluna `Login SPX`;
- Dashboard ganhou card `Operadores hoje`;
- Dashboard ganhou filtro `Todos os operadores` / login específico;
- pesquisa textual também considera o login;
- registros criados antes da v1.3.30 permanecem preservados e aparecem como `Não identificado` por não possuírem o campo histórico.

A identificação do login é informativa e não separa a fila. Outro computador/perfil continua tendo armazenamento local independente.


## Atualização 1.3.31 — Dashboard persistente, horário de recebimento, Top 10 e pendentes clicáveis
Em 28/10/2026 o teste real mostrou que a fila baseada somente em `localStorage` podia aparecer separada após troca/abertura de login SPX. Para reduzir a dependência da sessão do portal, a fila principal do Dashboard foi movida para `IndexedDB`.

### Fila e migração
- banco local: `spxdv-dashboard-v1`;
- store: `records`;
- chave continua `BR + occurrence_timestamp`;
- o banco é independente de `localStorage.clear()` do portal;
- ao iniciar o módulo, registros antigos existentes em `spxdv:dashboard-queue-v1` são mesclados automaticamente;
- em re-bip da mesma ocorrência, são preservados o primeiro login e o primeiro horário de recebimento;
- fallback para localStorage permanece apenas se IndexedDB falhar;
- registros confirmados antigos podem ser limpos na virada do dia;
- pendentes continuam preservados.

Observação: IndexedDB é compartilhado entre logins SPX dentro do mesmo perfil/origem do Chrome. Perfis diferentes do Chrome ou janelas anônimas continuam tendo armazenamento separado.

### Data/hora do recebimento
- o horário é capturado exatamente no Enter do campo SPX TN;
- novo campo interno: `received_at`;
- nova coluna `Recebido em` aparece antes de `Pedido`;
- `Data da ocorrência` continua mostrando o timestamp real da ocorrência OnHold e não foi substituída.

### Top 10 motoristas ofensores
- novo painel `Top 10 motoristas ofensores do dia`;
- ranking pela quantidade de ocorrências recebidas no dia;
- mostra posição, nome, Driver ID e quantidade;
- registros sem motorista identificável não entram no ranking.

### Visualização de pendentes
- card `Na fila` é clicável e mostra somente registros do dia ainda não confirmados;
- card `Pendentes antigos` é clicável e mostra pendentes preservados de dias anteriores;
- card `Capturados hoje` retorna para a visão completa;
- aviso de pendentes antigos orienta clicar no card;
- filtros de operador e pesquisa continuam ativos em cada visão.

A lógica de captura de BR, bairro, motorista, 3PL, login SPX, Return, recomendação e envio automático legado não foi alterada.


## Atualização 1.3.32 — Dashboard central no Apps Script
Em 28/10/2026 ficou confirmado em teste real que localStorage e IndexedDB não garantem uma fila única quando operadores usam ambientes/perfis de navegador separados. A arquitetura do Dashboard foi então movida para armazenamento central no mesmo Web App do Apps Script usado pela aba Dados.

### Regra central
- a fila do Dashboard deixa de depender do armazenamento do login/perfil SPX;
- todos os módulos que usam a mesma URL do Web App passam a alimentar a mesma fila central;
- isso integra logins diferentes e também computadores diferentes que usem esta mesma implantação;
- a chave continua sendo `BR + occurrence_timestamp`;
- reenvio da mesma ocorrência atualiza a mesma ficha e não cria duplicidade;
- o primeiro `received_at` e o primeiro `operator_login` são preservados.

### Aba técnica central
Nova aba oculta:
`_SPX_DV_DASHBOARD`

Campos:
- occurrence_key
- received_day
- received_at
- shipment_id
- reason
- driver_id
- driver_name
- agency
- neighborhood
- occurrence_timestamp
- flow
- operator_login
- status
- updated_at

### Status / confirmação
- ao receber a ficha, ela entra como `captured` (pendente);
- o fluxo legado de gravação na aba Dados continua ativo;
- quando o próprio Apps Script confirma a gravação em Dados, a mesma occurrence_key é marcada como `confirmed`;
- se a ocorrência já existia em Dados por deduplicação, também é marcada como confirmada no Dashboard;
- se a gravação falhar, a ficha permanece pendente;
- desta forma, o Dashboard passa a ter confirmação real no servidor sem depender da resposta legível pelo navegador.

### Dashboard Web
O próprio Web App agora atende:
`?view=dashboard`

A página mostra:
- Recebido em (antes do BR);
- Pedido;
- Motivo do APP;
- Driver ID;
- Motorista;
- Transportadora 3PL;
- Bairro;
- Data da ocorrência;
- Login SPX;
- Status.

Também inclui:
- Capturados hoje;
- Na fila;
- Confirmados;
- Pendentes antigos;
- Operadores hoje;
- Top 10 motoristas ofensores do dia;
- filtro por operador;
- pesquisa;
- card Na fila clicável;
- card Pendentes antigos clicável;
- card Capturados hoje para voltar à visão geral;
- botão Limpar confirmados;
- atualização automática a cada 5 segundos.

### Migração
Ao iniciar a v1.3.32, os registros ainda presentes na fila local são enviados em lote para a fila central. Isso permite reunir dados que estavam separados entre ambientes antigos assim que cada ambiente for aberto com a nova versão.

### Implantação obrigatória
A alteração do arquivo `apps-script/recebimento-onhold-dados.gs` no GitHub NÃO atualiza a implantação já publicada. Antes de ativar a v1.3.32 em produção, é obrigatório:
1. copiar o código atualizado para o projeto Google Apps Script;
2. criar uma nova versão da mesma implantação Web App;
3. manter a mesma URL `/exec`;
4. somente depois desativar/ativar o módulo para carregar a v1.3.32.

A v1.3.32 ainda precisa de validação real no SPX e no Web App antes de ser considerada estável.


## Hotfix 1.3.32 — normalização de data no Dashboard central
Em 28/10/2026, após a primeira implantação real da fila central, a aba oculta `_SPX_DV_DASHBOARD` foi criada corretamente e passou a receber registros. A inspeção ao vivo confirmou 181 fichas gravadas, inclusive registros recentes e alguns já marcados como `confirmed`.

Falha identificada:
- a coluna `received_day` era gravada como texto `yyyy-MM-dd`;
- o Google Sheets convertia automaticamente esse valor para uma célula real do tipo DATE;
- `getValues()` devolvia um objeto `Date`;
- o código usava `clean_(value)`, gerando uma representação textual diferente de `yyyy-MM-dd`;
- com isso, o Dashboard não encontrava registros do dia atual e aparecia vazio, embora os BRs estivessem gravados.

Correção:
- adicionada `normalizeDashboardDay_()`;
- objetos `Date`, serial numérico e texto de data são normalizados para `yyyy-MM-dd` em `America/Sao_Paulo`;
- `dashboardRecordFromRow_`, limpeza automática de confirmados antigos e limpeza manual de confirmados passam a usar a normalização;
- nenhuma ficha existente é apagada ou regravada por este hotfix.

Este hotfix exige nova versão da mesma implantação do Apps Script. A URL `/exec` deve permanecer a mesma.


## Hotfix visual/operacional 1.3.32 — fluxo simples e pendência real
Em 28/10/2026 o Dashboard central foi validado com dados reais, mas a exibição de estados técnicos `captured` / `confirmed` deixou a operação confusa e visualmente instável.

Diagnóstico ao vivo:
- `_SPX_DV_DASHBOARD` continha 191 registros;
- 15 estavam como `confirmed`;
- 176 estavam como `captured`;
- 28 dos 176 `captured` já existiam em `_SPX_DV_CONTROLE`, portanto já haviam sido gravados em Dados e estavam apenas com o status central desatualizado.

Correções:
- `getDashboardData()` agora reconcilia automaticamente a fila central com `_SPX_DV_CONTROLE`;
- qualquer occurrence_key já registrada na planilha passa para `confirmed` no servidor;
- a visão principal não mostra mais coluna Status;
- removido o card Confirmados;
- `Capturados hoje` foi renomeado para `Recebidos hoje`;
- `Na fila` foi renomeado para `Pendências`;
- um registro novo só aparece como pendência operacional após 30 segundos sem confirmação, evitando o efeito visual `Pendente -> Confirmado` durante o processamento normal;
- `Pendentes antigos` continua preservado e clicável;
- botão `Limpar confirmados` foi renomeado para `Limpar já enviados`, mantendo a mesma proteção: só remove registros confirmados;
- o Top 10, data/hora de recebimento, login SPX, filtros e fila central permanecem inalterados.

Objetivo: o fluxo normal deve ser visualmente simples — BR entra e aparece na lista. Status técnico só interessa quando existe uma exceção real.


## Ajuste visual do Top 10 — matriz por motivo e seção recolhível
Em 28/10/2026 o Top 10 do Dashboard central foi redesenhado com base na referência visual enviada pelo usuário.

Novo formato:
- colunas fixas: Ranking, Driver, 3PL e Total;
- após Total, cada motivo de ocorrência vira uma coluna;
- somente motivos com quantidade maior que zero entre os Top 10 são exibidos;
- motivos sem ocorrência no Top 10 não ocupam espaço;
- cada linha mostra a quantidade daquele motivo para o motorista;
- células sem quantidade ficam vazias;
- motivos são ordenados pela quantidade total no Top 10;
- cabeçalhos dos motivos são inclinados para aproximar a leitura da referência;
- Driver exibe também o Driver ID;
- 3PL permanece visível;
- Total mostra a quantidade total de ocorrências do motorista no dia;
- o cabeçalho do Top 10 ganhou uma seta para recolher/expandir toda a matriz;
- a alteração é somente visual/analítica do Dashboard e não modifica captura, fila, deduplicação ou escrita na aba Dados.


## Atualização 1.3.33 — diagnóstico da fonte de Bairro via Sort Code
Objetivo exclusivo: identificar a fonte técnica do campo `Sort Code Name` usado pela página `#/exceptionOnholdList` e pela exportação. Essa página NÃO deve ser usada como fonte de recebimento, status de recebimento ou data de recebimento.

Evidência fornecida:
- exportação CSV da página com 1.643 registros e coluna `Sort Code Name`;
- o BR aparece em `Order ID` e `SLS Tracking Number`;
- a investigação busca descobrir a API/lista/exportação que fornece o Sort Code sem depender do endpoint sensível `show_sensitive_data`.

A 1.3.33 adiciona diagnóstico passivo somente para essa investigação:
- reconhece a rota `#/exceptionOnholdList`;
- captura fetch/XHR da própria origem durante carga da lista e exportação;
- procura sinais `Sort Code Name`, `sort_code_name`, `sortCodeName`, `sort_code`, bairro/district/neighborhood e BRs;
- registra endpoint, método, body, Content-Type, Content-Disposition, trecho da resposta e campos relevantes;
- mantém os registros apenas em localStorage técnico `spxdv:neighborhood-network-diag-v1`;
- adiciona botão flutuante `Bairro diag` somente nessa rota, com opções Copiar/Limpar/Fechar;
- nenhuma informação capturada nessa versão altera o Bairro operacional;
- nenhuma lógica de recebimento, Dashboard, recomendação, planilha ou Return é alterada.

Validação necessária:
1. carregar a 1.3.33;
2. abrir Tratativa de exceção > Detalhes de ocorrências (`#/exceptionOnholdList`);
3. atualizar/pesquisar a lista;
4. fazer uma exportação como no vídeo;
5. abrir `Bairro diag`;
6. copiar o diagnóstico e enviar para análise.


## Atualização 1.3.34 — captura de metadados da tarefa de exportação do Bairro
O diagnóstico 1.3.33 confirmou no ambiente real:
- criação da exportação por `POST /api/in-station/uni_receive/on_hold/list/export`;
- consulta da tarefa por `/spxdata/api/export_platform/export_task/list_for_portal`;
- no schema da exportação, `buyer_addr_district` é mapeado exatamente para `Sort Code Name`;
- a API normal `/api/in-station/uni_receive/on_hold/list` não expõe `buyer_addr_district`.

A 1.3.34 continua exclusivamente diagnóstica e passa a registrar:
- resposta completa (curta) da criação da exportação;
- campos da tarefa relacionados a task/file/url/download/result/status/name/path/object/OSS/COS/bucket/export/link/key;
- URLs e nomes de arquivos CSV/XLS/XLSX encontrados dentro da resposta;
- exibição desses campos no modal `Bairro diag` e inclusão no conteúdo copiado.

Objetivo: descobrir a referência final do arquivo gerado para então implementar a leitura do `buyer_addr_district` por BR sem consumir `show_sensitive_data`.

A página `exceptionOnholdList` continua proibida como fonte de recebimento/data/status do Dashboard.


## Atualização 1.3.35 — captura do link assinado da exportação do Bairro
O diagnóstico real da 1.3.34 confirmou:
- criação da exportação retorna `task_id`;
- quando concluída, a tarefa passa a `export_status=2` e recebe `file_name` no formato `mms://...`;
- em seguida o portal chama `GET /spxdata/api/export_platform/export_task/get_signed_download_url?source=fms&task_id=<id>`.

A 1.3.35 registra especificamente a resposta desse endpoint de link assinado e extrai seus campos técnicos (url/file/path/result/download etc.) para o `Bairro diag`.

Objetivo: obter a URL temporária do CSV e validar a leitura automática de `buyer_addr_district` (Sort Code Name) por BR, sem download manual e sem usar `exceptionOnholdList` para recebimento.


## Atualização 1.3.36 — recebimento real como fonte da Dashboard + Bairro por Sort Code + envio explícito em lote
Em 28/10/2026 um HAR real da tela `singleReceiveNew` identificou a chamada autoritativa de recebimento:
`POST /api/in-station/uni_receive/order`.

A resposta real observada retorna `retcode=0`, `data.task_operator` e `data.order_list[]` com `shipment_id` e `receive_time`. A partir da 1.3.36:
- colar/digitar/pressionar Enter no campo TN continua sendo apenas consulta/preview;
- Enter NÃO cria mais ficha no Dashboard;
- a ficha só é criada quando a resposta real de `/api/in-station/uni_receive/order` retorna sucesso;
- `received_at` usa o `receive_time` devolvido pelo próprio SPX;
- `operator_login` prioriza `data.task_operator`;
- a captura confirmada monta motivo, motorista, Driver ID, 3PL, fluxo e ocorrência e salva SOMENTE na fila central;
- o POST legado sem `action` no Apps Script também deixou de gravar automaticamente na aba `Dados`.

### Envio explícito para Dados
O Dashboard passou a ser a fila de revisão:
- registros com status `captured` significam aguardando envio, não erro temporário;
- não existe mais grace period de 30 segundos para considerar pendência;
- botão `Enviar X para a planilha` envia todos os registros ainda não confirmados, incluindo pendentes antigos;
- somente após esse envio o Apps Script grava C:G e I:J em `Dados`, registra a chave BR+timestamp em `_SPX_DV_CONTROLE` e marca a ficha como `confirmed`;
- duplicidades já presentes em `_SPX_DV_CONTROLE` são apenas reconciliadas como confirmadas;
- pendências antigas continuam preservadas na virada do dia;
- limpeza manual continua removendo somente registros já enviados/confirmados.

### Bairro via Sort Code Name
A investigação da exportação de `#/exceptionOnholdList` confirmou:
- `buyer_addr_district` é exportado como `Sort Code Name`;
- criação: `POST /api/in-station/uni_receive/on_hold/list/export`;
- conclusão consultada em `/spxdata/api/export_platform/export_task/list_for_portal`;
- URL temporária obtida em `/spxdata/api/export_platform/export_task/get_signed_download_url`;
- a URL assinada vem em `data.download_url` e é temporária.

Na 1.3.36:
- o módulo pode disparar uma atualização da exportação em lote, com cooldown de 10 minutos;
- quando a tarefa conclui, envia a URL assinada para o Apps Script;
- o Apps Script baixa o CSV no servidor, mantém somente `BR + Sort Code Name` e descarta nome, telefone e endereço;
- cache central em aba oculta `_SPX_DV_BAIRROS`;
- fichas normais LMHub sem Bairro são enriquecidas automaticamente pela cache;
- o módulo consulta a cache central por JSONP para exibir Bairro sem consumir `show_sensitive_data`;
- para `Return_LMHub`, a exportação conhecida não fornece `seller_addr_district`; por isso o endpoint sensível permanece somente como fallback de Return.

A página `exceptionOnholdList` e suas datas/status NÃO são usadas como fonte de recebimento. Ela serve exclusivamente como fonte técnica da base de Bairro.

### Validação obrigatória da 1.3.36
Esta versão passou apenas por validação estática/sintática. Antes de considerar estável:
1. atualizar e reimplantar o Apps Script mantendo a mesma URL `/exec`;
2. desativar/ativar o módulo para carregar a 1.3.36;
3. colar um BR sem receber e confirmar que NÃO aparece no Dashboard;
4. receber um BR de verdade e confirmar que aparece no Dashboard com horário do SPX;
5. aguardar a atualização de Bairro e confirmar `Sort Code Name` no Dashboard/painel;
6. confirmar que nada foi gravado em `Dados` automaticamente;
7. clicar `Enviar X para a planilha` e validar a gravação correta em C,D,E,F,G,I,J;
8. validar deduplicação e preservação de pendentes antigos.


## Atualização 1.3.37 — diagnóstico de geolocalização comprador/vendedor
Em 28/10/2026 um vídeo real confirmou que a tela:
`#/orderDetail/<BR>/sender_info?originUrl=%2ForderTracking&module=hubDeliveryManagement&stationType=HUB`
exibe duas fontes de geolocalização na seção `Informações comprador/vendedor`.

Regra operacional observada:
- fluxo LMHub normal: usar o localizador superior, ligado ao destinatário/comprador;
- fluxo Return_LMHub: usar o localizador inferior, ligado ao remetente/vendedor.

Ao clicar no ícone do localizador, o próprio SPX abre um mapa no ponto das coordenadas exibidas pela página. Isso indica que latitude/longitude já estão disponíveis no frontend antes da abertura do mapa.

A 1.3.37 é diagnóstica e NÃO usa geolocalização como Bairro ainda:
- adiciona captura passiva de fetch/XHR somente na rota `orderDetail/.../sender_info`;
- procura pares latitude/longitude em campos JSON e em strings de resposta;
- registra somente endpoint, body técnico limitado, paths dos campos e coordenadas detectadas;
- evita copiar nome, telefone e endereço como parte do diagnóstico;
- adiciona botão flutuante `Geo diag` nessa rota para visualizar/copiar o resultado;
- o diagnóstico não altera recebimento, Dashboard, recomendação, planilha ou fluxo Return.

Para evitar poluir a lista de tarefas do SPX durante a investigação:
- a geração automática da exportação de Bairro foi pausada na 1.3.37;
- a cache já existente de bairros continua podendo ser consultada;
- nenhuma nova tarefa de exportação é criada automaticamente por falta de Bairro nesta versão.

Validação necessária:
1. carregar a 1.3.37;
2. abrir um BR normal em Detalhe do pedido > Informações comprador/vendedor;
3. abrir `Geo diag` e copiar o diagnóstico;
4. repetir com um BR Return;
5. comparar os endpoints/paths e confirmar qual campo corresponde ao localizador superior e ao inferior;
6. somente depois implementar conversão lat/lng -> Bairro.


## Atualização 1.3.38 — validação lat/lng -> Bairro
Em 28/10/2026 o diagnóstico v1.3.37 confirmou a fonte de geolocalização:
`GET /api/fleet_order/order/detail/trade_info?shipment_id=<BR>`.

Campos confirmados:
- LMHub normal / destinatário: `data.buyer_info.buyer_geo_lat` + `buyer_geo_lng`;
- Return_LMHub / remetente: `data.seller_info.seller_geo_lat` + `seller_geo_lng`;
- `data.return_info.return_dest_geo_lat/lng` veio `0,0` nos casos observados e deve ser ignorado.

A v1.3.38 adiciona uma validação controlada de reverse geocoding:
- Apps Script: novo `GET ?view=geo&lat=...&lng=...&callback=...`;
- usa `Maps.newGeocoder().setLanguage('pt-BR').setRegion('br').reverseGeocode(...)`;
- o geocoder recebe apenas lat/lng arredondados a 5 casas; não recebe BR, nome, telefone ou endereço;
- não persiste coordenadas;
- usa CacheService por 6 horas para coordenadas repetidas;
- candidatos de Bairro são coletados por prioridade: `sublocality_level_1`, `neighborhood`, `sublocality`, `administrative_area_level_4`, `administrative_area_level_3`;
- módulo: cada par de coordenadas no `Geo diag` recebe botão `Testar bairro`, exibindo o candidato e até 5 classificações retornadas.

Esta versão ainda NÃO substitui a fonte operacional de Bairro e não grava o resultado geográfico em Dashboard/Dados.
A exportação automática de Bairro continua pausada.

Validação necessária:
1. atualizar/reimplantar o Apps Script preservando o mesmo `/exec`;
2. carregar o módulo 1.3.38;
3. abrir BR com `trade_info` e clicar `Geo diag`;
4. testar `buyer_info` em BR normal e `seller_info` em Return;
5. comparar o bairro retornado com `Sort Code Name`/bairro conhecido em vários BRs;
6. somente após consistência real, migrar `fetchOccurrenceNeighborhood` para `trade_info -> reverse geocoding`.


## Atualização 1.3.39 — Bairro operacional por geolocalização do trade_info
Validação real da 1.3.38 confirmou que o reverse geocoding retornou o bairro correto tanto para:
- BR normal usando `data.buyer_info.buyer_geo_lat/lng`;
- BR Return usando `data.seller_info.seller_geo_lat/lng`.

A 1.3.39 passa a usar essa fonte operacionalmente:
- fonte principal: `GET /api/fleet_order/order/detail/trade_info?shipment_id=<BR>`;
- LMHub normal: coordenadas do comprador/destinatário;
- Return_LMHub: coordenadas do vendedor/remetente;
- `return_dest_geo_lat/lng = 0,0` continua ignorado;
- lat/lng -> Bairro via `GET ?view=geo&lat=...&lng=...` no Web App Apps Script;
- a caixa de recebimento não espera o geocoder para renderizar: mostra `Bairro: Consultando...` e atualiza o texto quando a resposta chega;
- Return também passa a exibir Bairro na caixa;
- recebimento real continua reconhecido exclusivamente por `POST /api/in-station/uni_receive/order` com `retcode=0`;
- captura do Dashboard ocorre em background, portanto o scanner/recebimento do SPX não fica bloqueado pela resposta do geocoder;
- exportação automática de Bairro continua desligada;
- fallback temporário: fluxo normal pode usar a cache central antiga; Return pode usar `seller_addr_district` via `show_sensitive_data` somente se trade_info/geocoder falharem;
- o resultado do geocoder não é persistido/cacheado pelo SPX-DV no Apps Script.

Ainda requer validação real antes de considerar estável:
1. BR normal na caixa deve mostrar `Consultando...` e depois o bairro correto;
2. BR Return deve fazer o mesmo usando seller_geo;
3. bip/recebimento deve continuar fluido mesmo se o geocoder demorar;
4. recebimento real deve criar Dashboard com bairro;
5. envio em lote do Dashboard deve levar o mesmo bairro para Dados.


## Atualização 1.3.40 — geocoding antecipado para reduzir tempo visual do Bairro
Após vídeo real da 1.3.39, o painel apareceu com `Bairro: Consultando...` e o bairro chegou depois. A análise mostrou que o reverse geocoding só começava após parte da montagem de histórico/AT/3PL.

A 1.3.40 reorganiza somente a ordem das chamadas:
- `tracking_info` e `trade_info` são iniciados imediatamente;
- assim que ambos chegam, o fluxo normal/Return já é conhecido e o reverse geocoding começa;
- `recipient_info`, enriquecimento de AT/3PL e demais cálculos seguem em paralelo;
- a prévia do painel não precisa aguardar o Bairro;
- o recebimento real também inicia o Bairro antes do enriquecimento de AT e reaproveita esse resultado na captura do Dashboard, evitando uma segunda chamada de geocoding dentro da mesma captura;
- fonte permanece `trade_info`: buyer_geo para LMHub normal e seller_geo para Return;
- Apps Script não foi alterado nesta versão;
- exportação automática continua desligada.

Objetivo de validação real:
- reduzir ou eliminar o tempo visível em `Bairro: Consultando...`;
- manter o bip/recebimento sem qualquer espera adicional;
- confirmar que normal e Return continuam retornando o bairro correto;
- confirmar que Dashboard/Dados continuam recebendo o mesmo bairro após recebimento real.


## Atualização 1.3.41 — remoção total do fallback sensível de Bairro
Solicitação operacional: não consultar mais o endpoint sensível para completar Bairro.

Mudanças:
- removido do módulo o fallback por `/api/fleet_order/order/detail/show_sensitive_data?data_field=seller_addr_district`;
- `show_sensitive_data` deixa de ser usado operacionalmente pelo módulo para Bairro;
- a fonte principal permanece `trade_info -> buyer_geo/seller_geo -> Apps Script reverse geocoding`;
- no fluxo normal, a cache central antiga `_SPX_DV_BAIRROS` ainda pode ser usada como fallback não sensível;
- no Return, se o geocoder não resolver, Bairro fica vazio;
- na caixa de recebimento, Bairro vazio é exibido como `Atualizar base`;
- `Atualizar base` é somente texto de interface e **não é enviado como valor de Bairro para Dashboard ou Dados**;
- exportação automática continua desligada;
- Apps Script não foi alterado nesta versão.

Validação:
- sintaxe JavaScript validada;
- `assistente.js` não contém mais referência a `show_sensitive_data`;
- validação real no SPX ainda pendente antes de chamar a versão de estável.


## Atualização 1.3.42 — Atualizar base como valor operacional de Bairro
Correção de entendimento da 1.3.41:
- `Atualizar base` não é apenas texto visual;
- se `trade_info -> geocoder` não retornar Bairro e, no fluxo normal, a cache antiga também não tiver valor, o módulo retorna literalmente `Atualizar base`;
- esse valor entra no payload `neighborhood`, aparece no Dashboard e é gravado normalmente na coluna I de `Dados` quando o lote for enviado;
- a expectativa operacional continua sendo que isso seja raro, pois a geolocalização validada deve resolver o Bairro correto na maioria dos casos;
- não foi reintroduzido `show_sensitive_data`;
- exportação automática continua desligada;
- Apps Script não precisou ser alterado.

Validação:
- sintaxe JavaScript validada;
- `assistente.js` continua sem referência a `show_sensitive_data`;
- validação real no SPX ainda pendente.


## Atualização 1.3.43 — correção da captura real antes do carregamento do SPX
Em 29/10/2026 foi relatado que nenhum BR recebido no dia apareceu no Dashboard, apesar de o painel/preview funcionar normalmente.

Diagnóstico no código:
- o recebimento real depende da observação da resposta de `POST /api/in-station/uni_receive/order`;
- essa observação estava dentro do módulo principal `assistente.js`;
- o catálogo registrava o módulo principal em `document_idle`;
- embora rode em `world: MAIN`, nesse momento o aplicativo SPX já pode ter capturado/guardado referências nativas de `fetch` antes da extensão sobrescrevê-las;
- isso pode fazer o painel funcionar normalmente, mas impedir que a chamada real de recebimento passe pelo interceptor instalado tarde;
- o fato operacional observado foi **zero BR no Dashboard**, compatível com essa falha de captura.

Correção:
- novo arquivo `modules/assistente-de-devolucoes/receive-hook.js`;
- o hook roda em `document_start`, `world: MAIN`;
- intercepta exclusivamente respostas de `POST /api/in-station/uni_receive/order` via `fetch` e `XMLHttpRequest`;
- respostas capturadas antes do carregamento do módulo principal ficam em buffer curto no `window`;
- o módulo principal permanece em `document_idle` para não antecipar a UI/DOM;
- `assistente.js` instala uma ponte que consome o buffer e eventos do hook e reaproveita `handleRealReceiveResponse`;
- a deduplicação existente por BR + segundo de recebimento continua protegendo contra dupla captura caso o interceptor antigo também enxergue a mesma resposta;
- nenhuma regra de Bairro, Dashboard, Dados, Return ou recomendação foi alterada;
- Apps Script não foi alterado.

Para ativar a mudança no Chrome:
1. desativar o módulo no popup da extensão;
2. ativar novamente;
3. isso força o loader a registrar os dois scripts e recarregar as abas SPX;
4. conferir que a versão exibida é 1.3.43;
5. fazer um recebimento real e verificar o Dashboard.

Validação:
- sintaxe do hook e do módulo principal validada estaticamente;
- validação real do recebimento e Dashboard ainda pendente;
- não chamar 1.3.43 de estável até confirmar pelo menos um recebimento real.


## Atualização 1.3.44 — diagnóstico ponta a ponta do Dashboard + fallback pelo body
Após teste real da v1.3.43, o SPX mostrou claramente `Recebido com sucesso`, o painel do SPX-DV carregou os dados do BR, porém o Dashboard permaneceu zerado. Portanto o problema não é Bairro, ordenação ou carregamento visual do painel; está na cadeia `recebimento real -> captura -> fila local -> Web App central`.

A v1.3.44 adiciona diagnóstico técnico temporário para localizar exatamente a etapa de falha:
- o hook em `document_start` registra se carregou e se conseguiu sobrescrever `fetch` e `XMLHttpRequest`;
- registra os POSTs vistos em `/api/in-station/*`;
- usa `PerformanceObserver` como evidência adicional das URLs requisitadas pela página;
- registra quantas vezes o endpoint exato `POST /api/in-station/uni_receive/order` foi interceptado;
- registra retcode, quantidade de orders e se havia body de requisição;
- o módulo principal registra as etapas `bridge_event`, `receive_response_seen`, `receive_success_recognized`, `receive_queued`, `process_start`, `process_occurrence_ready`, `local_saved`, `central_send_start` e `central_send_resolved/error`;
- o painel ganhou botão `D` para abrir `DIAGNÓSTICO DO DASHBOARD`, com Copiar/Limpar/Voltar.

Robustez adicional:
- se a resposta `retcode=0` não trouxer `data.order_list[]`, o módulo tenta extrair BR(s) do body do próprio POST de recebimento;
- o fallback aceita JSON, URLSearchParams e busca recursiva por campos relacionados a shipment/tracking/order/TN/SLS;
- nesse caso o sucesso do endpoint continua sendo obrigatório; Enter/paste isolado continua sem criar Dashboard;
- o horário usa `receive_time` da resposta quando existir; sem esse campo, usa o instante da resposta como fallback;
- deduplicação BR + segundo continua ativa.

O objetivo desta versão é que um único próximo recebimento real permita distinguir:
1. hook não carregou;
2. endpoint mudou/não foi visto;
3. resposta foi vista mas não reconhecida;
4. BR foi reconhecido mas falhou ao montar ocorrência;
5. fila local salvou mas envio central falhou;
6. envio central resolveu e o problema está no Apps Script/Dashboard.

Para o teste:
1. desativar/ativar o módulo para garantir que hook + módulo principal estejam registrados;
2. confirmar v1.3.44;
3. fazer um recebimento real;
4. se o BR não aparecer no Dashboard, clicar `D` no painel e usar `Copiar` (ou enviar captura do diagnóstico);
5. não alterar mais a arquitetura antes de ler esse diagnóstico.

Validação:
- sintaxe do hook e do módulo principal validada;
- validação real ainda pendente;
- não chamar v1.3.44 de estável.


## Atualização 1.3.45 — confirmação real do upsert central via JSONP
O diagnóstico da v1.3.44 mostrou com clareza que a cadeia local estava funcionando:
- hook carregado;
- `POST /api/in-station/uni_receive/order` interceptado;
- `retcode=0`;
- 1 order reconhecida;
- BR enfileirado;
- ocorrência montada com Bairro;
- ficha salva localmente;
- chamada central disparada.

O problema restante estava entre navegador e Web App central. O evento `central_send_resolved` não era prova de gravação porque o envio usava `fetch(..., { mode: 'no-cors' })`. Nesse modo, redirecionamento/login/resposta opaca podem resolver a Promise sem permitir saber se `doPost` executou e gravou a ficha.

Correção da v1.3.45:
- novo endpoint de leitura/gravação controlada no Apps Script:
  `GET ?view=dashboard_upsert&payload=<json>&callback=<jsonp>`;
- a gravação usa o mesmo `normalizeDashboardRecord_`, `upsertDashboardRecord_`, lock e `SpreadsheetApp.flush()`;
- o servidor responde em JSONP com:
  - `ok`;
  - `occurrence_key`;
  - `status`;
  - `received_day`;
  - `received_at`;
- o módulo passa a considerar sincronização central concluída somente quando recebe `ok:true`;
- diagnóstico passa a registrar `central_send_confirmed` ou `central_send_error`;
- o envio live de uma ocorrência não usa mais `no-cors` para `dashboard_upsert`.

Recuperação local:
- removida a tentativa automática de `dashboard_merge` com toda a fila local, que no diagnóstico tentou enviar 467 registros e falhou com `Failed to fetch`;
- a recuperação automática passa a considerar somente registros pendentes do dia corrente;
- esses registros são enviados individualmente por `dashboard_upsert` confirmado;
- isso evita URL/body gigante e evita reintroduzir em massa registros legados de dias anteriores cuja origem pode não corresponder ao recebimento real atual.

Importante:
- o Apps Script mudou nesta versão;
- atualizar o arquivo no GitHub **não atualiza a implantação**;
- é obrigatório copiar/reimplantar a nova versão no mesmo Web App, preservando a URL `/exec`;
- depois, desativar/ativar o módulo para carregar a v1.3.45.

Validação esperada:
1. após redeploy do Apps Script e carga da v1.3.45, o registro local do teste da v1.3.44 pode ser reenviado automaticamente se pertencer ao dia atual e estiver pendente;
2. um novo recebimento real deve gerar `central_send_confirmed`;
3. o BR deve aparecer no Dashboard sem depender de refresh manual;
4. somente depois disso testar o envio em lote para `Dados`.

Validação técnica:
- sintaxe do módulo e do Apps Script validada estaticamente;
- validação real ainda pendente;
- não chamar v1.3.45 de estável.


## Atualização 1.3.46 — remover replay automático e loading contínuo
Após o teste da v1.3.45, o Dashboard ainda não exibiu os BRs e o ícone da aba ficou em looping de carregamento.

Causa encontrada no módulo:
- `syncLocalDashboardToCentral()` era chamado automaticamente ao iniciar a tela de recebimento;
- a mesma função era chamada novamente ao abrir o Dashboard;
- se existissem muitos registros locais do dia, o módulo enviava vários JSONPs sequenciais;
- cada JSONP podia esperar até 9 segundos caso o Web App não chamasse o callback;
- isso mantinha a página em estado de carregamento por tempo prolongado e interferia no uso normal do SPX.

Correção:
- removido o replay automático da fila local ao iniciar o módulo;
- removido o replay automático ao clicar em `Dash`;
- a fila local continua preservada e a migração local continua disponível;
- recebimentos novos continuam sendo enviados individualmente após confirmação real do SPX;
- `sendDashboardUpsertJsonp` agora encerra imediatamente quando o recurso termina de carregar sem executar o callback JSONP;
- com isso, uma implantação antiga/redirecionamento/resposta incompatível não deixa o ícone da aba girando por vários segundos;
- Apps Script não mudou nesta versão; continua sendo necessário que a implantação contenha o endpoint `view=dashboard_upsert` adicionado na 1.3.45.

Teste recomendado:
1. garantir que o Apps Script da 1.3.45+ esteja reimplantado na mesma URL `/exec`;
2. desativar/ativar o módulo e confirmar v1.3.46;
3. recarregar a tela SPX e verificar que a aba não permanece em loading;
4. fazer um único recebimento real;
5. abrir o diagnóstico `D`;
6. esperar `central_send_confirmed`;
7. confirmar o BR no Dashboard.

Validação:
- sintaxe do módulo validada;
- validação real ainda pendente;
- não chamar v1.3.46 de estável.


## Atualização 1.3.47 — auditoria aprofundada da cadeia de recebimento/Dashboard
Motivação: após as versões 1.3.43–1.3.46, o usuário pediu uma revisão completa para antecipar falhas antes de novos testes, pois surgiram problemas que as validações anteriores não haviam previsto.

### Evidência real já obtida
O diagnóstico da v1.3.44 comprovou no SPX real:
- o hook em `document_start` carregou;
- `fetch` e XHR foram patchados;
- `POST /api/in-station/uni_receive/order` foi visto via XHR;
- resposta veio com `retcode=0`;
- `data.order_list` trouxe 1 pedido;
- BR `BR261688874664Y` foi reconhecido;
- operador `italo.soares@shopee.com` foi capturado;
- ocorrência foi montada;
- Bairro `Pedreiras` foi resolvido;
- registro foi salvo localmente;
- o antigo envio central apenas “resolveu” por `no-cors`, sem prova de gravação.

Isso isolou o problema no trecho navegador -> Web App central, não na captura do SPX nem na montagem da ficha.

### Falhas de arquitetura encontradas na auditoria
1. **Falso sucesso central:** `saveDashboardRecord()` salvava localmente, disparava `sendCentralDashboard()` com `void` e retornava sucesso mesmo se o Web App falhasse.
2. **Propagação quebrada:** `captureConfirmedOccurrenceToDashboard()` ignorava o retorno de `saveDashboardRecord()` e sempre retornava `true`.
3. **JSONP com ficha inteira na URL:** a 1.3.45/1.3.46 usava GET/JSONP mutável com login/motorista/agência no query string, sujeito a limite de URL e exposição desnecessária.
4. **Leitura competindo com escrita:** `getDashboardData()` usava `ScriptLock`, fazia cleanup/reconcile e era chamado pelo Dashboard a cada 5 s, podendo bloquear os upserts de vários operadores.
5. **Polling sobreposto:** não havia trava de requisição em andamento no HTML do Dashboard.
6. **Duas capturas da mesma resposta:** o hook novo e o diagnóstico de rede antigo chamavam `handleRealReceiveResponse`; a deduplicação segurava, mas havia trabalho duplicado.
7. **Lock longo em concorrência:** o doPost aguardava até 30 s pelo lock; durante envio de lote para Dados isso podia criar fila/timeout de recebimentos novos.
8. **Migração local repetida:** a fila legacy podia ser migrada novamente a cada recarga; com centenas de registros isso podia atrasar um recebimento novo.
9. **Falha silenciosa após todos os retries:** a ficha ficava local, porém sem aviso claro ao operador.
10. **Replay legado perigoso:** versões anteriores chegaram a tentar sincronizar centenas de registros locais antigos; isso não pode voltar.

### Arquitetura 1.3.47
Fluxo central:
`retcode=0 do SPX -> montar ficha -> salvar outbox local -> health do Web App -> POST dashboard_upsert com JSON no body -> GET/JSONP dashboard_check apenas com occurrence_key -> somente então central_send_confirmed`

Regras:
- o POST continua levando os dados no body; a ficha não vai mais na URL;
- novo `GET ?view=health&callback=...` informa build/capabilities do deploy ativo;
- novo `GET ?view=dashboard_check&occurrence_key=...&callback=...` confirma que a ocorrência realmente existe na aba central;
- `central_send_confirmed` só existe depois desse read-back;
- deploy antigo/incompatível gera `central_health_error`, evitando teste às cegas;
- falha central retorna `false` e mantém a fila de retry ativa;
- após esgotar retries, registro continua local e aparece aviso visual `Dashboard pendente: <BR>. Use D > Reenviar novos.`;
- a chave é removida de `confirmedReceiveSeen` no esgotamento para não bloquear uma futura nova tentativa;
- botão `D -> Reenviar novos` reenviará no máximo 10 registros e **somente** registros marcados com `sync_generation = 1.3.47` e `central_sync = pending`; não toca nos centenas de registros legacy;
- não há replay automático ao abrir tela nem ao abrir Dash.

Concorrência:
- `doPost`/upsert usa `tryLock(1200)`; se outro processo estiver ocupando o lock, falha rápido e o módulo faz retry/read-back em vez de ficar 30 s bloqueado;
- leitura `getDashboardData()` não usa mais ScriptLock e não executa cleanup/reconcile no polling;
- HTML do Dashboard impede chamadas `getDashboardData()` sobrepostas;
- receive-hook é a única fonte que chama `handleRealReceiveResponse`; o interceptor genérico antigo continua apenas para diagnósticos de Return/Geo.

Migração local:
- adicionada chave `spxdv:dashboard-migration-v2-done`;
- registros legacy já existentes no IndexedDB não são regravados;
- migração é marcada como concluída após sucesso;
- os 467 registros antigos observados anteriormente não são enviados automaticamente ao servidor.

### O que ainda NÃO foi implementado de propósito
O usuário definiu uma nova regra futura para o Dashboard, mas pediu primeiro validar a entrada central:
- histórico por **mês calendário** (01 até 30/31), não janela móvel de 30 dias;
- única pendência é “ainda não enviado para Dados”;
- enviados devem permanecer no Dashboard e ficar verdes;
- se houver pendentes de ontem, eles devem ser enviados antes dos de hoje;
- dias diferentes não podem ser misturados em `Dados`;
- a linha verde da planilha continua marcando a virada do dia;
- se virar o mês com pendência do último dia, ela deve permanecer até ser enviada.

**Essas regras ainda não estão implementadas na v1.3.47.** Não alterar retenção/envio por dia até primeiro confirmar que os recebimentos reais entram corretamente no Dashboard central.

### Limitação que continua existindo
`sendPendingDashboardToData()` ainda usa lock global durante o envio de lote. A 1.3.47 protege o recebimento novo com lock curto + retry + outbox local, mas a regra definitiva de prioridade por dia/linha verde será redesenhada depois da validação da entrada no Dashboard.

### Validação técnica
- sintaxe de `assistente.js`, `receive-hook.js` e Apps Script validada;
- módulo principal/catalog/Apps Script devem ficar em 1.3.47;
- `show_sensitive_data` continua ausente;
- exportação automática de Bairro continua desligada;
- validação real no SPX ainda pendente;
- não chamar v1.3.47 de estável.


## Validação real 1.3.47 — entrada central confirmada ponta a ponta
Em 29/10/2026 a v1.3.47 foi validada no SPX real para a cadeia de entrada no Dashboard.

Evidência observada no diagnóstico:
- hook carregado com `fetch patch=true`, `XHR patch=true` e PerformanceObserver ativo;
- 2 chamadas ao endpoint real `POST /api/in-station/uni_receive/order` foram vistas;
- uma chamada retornou `retcode=120508006` para `BR265006408196I`, com mensagem de pedido interceptado/Tratativas; o módulo registrou `receive_response_not_success` e **não criou ficha**, como esperado;
- a chamada seguinte retornou `retcode=0` com 1 order;
- BR recebido: `BR265987435609F`;
- operador capturado: `italo.soares@shopee.com`;
- `received_at=1793303552000` veio da resposta real de recebimento;
- ocorrência usada: `occurrence_timestamp=1793295589`;
- Bairro resolvido: `Centro`;
- etapas confirmadas: `bridge_event -> receive_response_seen -> receive_success_recognized -> receive_queued -> process_start -> process_occurrence_ready -> local_saved -> central_send_start -> central_health_ok(build 1.3.47) -> central_send_confirmed`;
- `central_send_confirmed` retornou `occurrence_key=BR265987435609F|1793295589`, `status=captured` e `build=1.3.47`;
- portanto o POST central ocorreu e o read-back posterior encontrou a ocorrência no servidor.

Conclusão:
- captura real pelo endpoint SPX: **validada**;
- rejeição de `retcode != 0`: **validada**;
- montagem da ficha/Bairro: **validada neste caso**;
- gravação central + read-back: **validada**;
- build ativo do Web App 1.3.47: **validado**.

Ainda pendente antes de chamar a versão inteira de estável:
- confirmar visualmente o mesmo BR no HTML do Dashboard;
- testar vários recebimentos rápidos em sequência;
- testar simultaneamente outro login/perfil alimentando o mesmo Dashboard;
- validar ordem cronológica sob concorrência;
- só depois testar o envio em lote para `Dados`;
- regras futuras de histórico mensal e prioridade por dia ainda não foram implementadas.

Observação sobre logs antigos:
- entradas `local_resync_done`/reenvios com horário anterior ao carregamento do hook atual pertencem a testes/versões anteriores persistidos no diagnóstico e não fazem parte deste fluxo real das 19:52.


## Atualização 1.3.48 — simplificação da leitura visual do Dashboard
Após a v1.3.47 confirmar no SPX real que o BR `BR265987435609F` foi gravado na aba central e encontrado pelo read-back, a investigação foi separada em duas responsabilidades:
1. entrada/gravação central;
2. leitura/renderização do HTML do Dashboard.

A comparação com o código antigo mostrou que a renderização sempre foi simples e muito parecida com a atual; a complexidade surgiu principalmente ao trocar a origem da captura para o recebimento real. Como a cadeia de gravação já foi validada, a v1.3.48 não altera essa arquitetura.

Mudanças:
- `getDashboardData()` passa a calcular no servidor o dia efetivo de cada registro usando `received_at` como fonte principal;
- o servidor devolve explicitamente `today_records` e `old_pending`;
- o navegador deixa de depender exclusivamente de `received_day === today` para decidir quais BRs aparecem em “Recebidos hoje”;
- o Dashboard mostra no cabeçalho o build ativo e quantos registros o servidor devolveu;
- o botão `Dash` abre a mesma janela com parâmetros `build=<versão>&_=<timestamp>`, forçando navegação/reload mesmo quando uma aba com o mesmo nome já estava aberta;
- `central_health_ok` agora exige que o build publicado seja exatamente igual à geração do módulo;
- `dashboard_check` passa a devolver `received_day`, `today` e `visible_today`;
- `central_send_confirmed` registra esses campos no diagnóstico.

Objetivo:
- manter o caminho de gravação robusto da 1.3.47;
- voltar a deixar a exibição do Dashboard simples e autoritativa do lado do servidor;
- eliminar dois riscos de invisibilidade: classificação de dia divergente no cliente e reutilização de HTML antigo numa aba nomeada já aberta.

Teste recomendado:
1. reimplantar o Apps Script 1.3.48 na mesma URL `/exec`;
2. desativar/ativar o módulo e confirmar v1.3.48;
3. clicar `Dash` novamente para forçar recarga;
4. confirmar no cabeçalho do Dashboard `servidor 1.3.48`;
5. verificar se os registros já gravados aparecem, especialmente `BR265987435609F`;
6. em novo recebimento, confirmar no diagnóstico `central_send_confirmed` com `visible_today=true`.

Validação:
- a captura/gravação central da 1.3.47 continua sendo a base e já possui validação real;
- a simplificação visual 1.3.48 passou por validação estática/sintática;
- validação visual real ainda pendente;
- não chamar 1.3.48 de estável antes desse teste.


## Atualização 1.3.49 — Dashboard com dados embutidos no HTML
Motivação: mesmo após a v1.3.47 comprovar que as ocorrências realmente existiam na aba central e a v1.3.48 simplificar a classificação de “hoje”, o usuário relatou que o Dashboard continuava sem qualquer informação, antes e depois de novos recebimentos.

Auditoria específica da página:
- `doGet(view=dashboard)` já usava `HtmlService`, portanto o HTML em si estava sendo servido corretamente;
- o JavaScript embutido no `dashboardHtml_()` foi extraído e validado separadamente; não havia erro de sintaxe;
- a fragilidade restante era o carregamento de dados depender de `google.script.run.getDashboardData()` somente depois que a página já tinha aberto.

Correção:
- `doGet(view=dashboard)` chama `getDashboardData()` no próprio servidor antes de gerar a página;
- o resultado é embutido no HTML como `INITIAL_DATA`;
- o estado inicial do Dashboard passa a ser `state.data = INITIAL_DATA`;
- a primeira renderização ocorre imediatamente por `render()`, sem depender de chamada assíncrona posterior;
- se `getDashboardData()` falhar na geração, o erro é embutido e exibido no próprio Dashboard;
- criado `GET ?view=dashboard_data&callback=...` para atualizações posteriores por JSONP;
- o polling de 5 s e o botão Atualizar usam `dashboard_data`, não `google.script.run`;
- o `health` anuncia `dashboard_data:true`;
- o módulo 1.3.49 exige build 1.3.49 e capability `dashboard_data`.

Consequência operacional:
- abrir o Dashboard já deve mostrar os registros existentes na base central;
- não é necessário bipar outro BR para testar a exibição;
- se a página abrir sem registros na 1.3.49, ela deve pelo menos mostrar no cabeçalho o build/quantidade ou um erro explícito de carregamento;
- isso reduz drasticamente a dependência do bridge interno do HtmlService para a parte mais básica: mostrar dados.

Validação técnica:
- sintaxe do Apps Script validada;
- JavaScript contido dentro do `<script>` do Dashboard validado separadamente;
- captura real `/uni_receive/order` e read-back central não foram alterados;
- validação visual real ainda pendente;
- não chamar 1.3.49 de estável antes do teste.


## Atualização 1.3.50 — renderização server-side do Dashboard
Evidência visual recebida na 1.3.49:
- página abre com todo o layout;
- cabeçalho permanece em `carregando servidor...`;
- métricas continuam em zero;
- tabela permanece vazia;
- isso prova que o HTML está chegando ao navegador, mas o JavaScript da página não está completando a inicialização/renderização;
- o usuário também relatou aumento no tempo de abertura porque a 1.3.49 passou a consultar a planilha antes de entregar o HTML.

Decisão:
- não mexer novamente na captura real do SPX nem no read-back central, já validados;
- tornar a visualização independente do JavaScript do navegador.

Mudanças:
- `dashboardHtml_()` agora recebe os dados já lidos e gera no servidor:
  - texto `servidor <build> · base X · hoje Y`;
  - total de recebidos hoje;
  - total pendente de hoje;
  - pendentes antigos;
  - operadores do dia;
  - opções iniciais do filtro de operador;
  - todas as linhas da tabela `Recebimentos de hoje`;
  - aviso de erro/pêndencia quando aplicável;
- o botão Atualizar também possui `href` real para recarregar a página, então continua funcional mesmo se JS falhar;
- o JavaScript permanece apenas como camada de interação/polling/filtros, não como requisito para enxergar os BRs;
- validação estática continua incluindo separadamente o JavaScript contido no `<script>` do HTML.

Teste:
1. reimplantar o Apps Script 1.3.50 na mesma URL `/exec`;
2. desativar/ativar o módulo 1.3.50;
3. abrir o Dashboard sem bipar nada;
4. o cabeçalho deve mostrar imediatamente `servidor 1.3.50 · base X · hoje Y`;
5. se `base > 0`, as linhas de hoje devem estar visíveis mesmo que o JS continue quebrado;
6. verificar especificamente o BR `BR265987435609F`, já confirmado anteriormente na base central.

Validação:
- captura real e gravação central continuam baseadas na 1.3.47 validada;
- Apps Script e JavaScript embutido passaram validação sintática;
- renderização visual real da 1.3.50 ainda pendente.


## Atualização 1.3.51 — Top 10 e filtros independentes do JavaScript
Evidência real da v1.3.50 em 29/10/2026:
- o Dashboard finalmente exibiu os dados da base central;
- cabeçalho mostrou `servidor 1.3.50 · base 900 · hoje 744`;
- foram identificadas 156 pendências de dias anteriores e 3 operadores no dia;
- as linhas de recebimento apareceram corretamente;
- porém o Top 10 permaneceu vazio e o filtro de operador abriu normalmente como controle HTML, mas não alterou a tabela;
- isso confirmou que a renderização server-side funciona e que o JavaScript da página continua não executando no ambiente real.

Decisão da v1.3.51:
- não alterar captura do SPX, gravação central, read-back ou fluxo de recebimento já validado;
- o Top 10 passa a ser calculado e renderizado integralmente no servidor junto com o HTML;
- abrir/fechar o Top 10 usa o elemento HTML nativo `<details>/<summary>`, sem JavaScript;
- filtro de operador e pesquisa passam a usar formulário GET do próprio Dashboard;
- o servidor filtra as linhas antes de entregar o HTML;
- o filtro exibe a quantidade `X de Y` para deixar claro quantas linhas correspondem ao critério;
- o botão `Limpar filtro` retorna à lista completa;
- o JavaScript existente permanece apenas como melhoria opcional para atualização/interação quando disponível, não como requisito para Top 10 e filtros.

Teste recomendado:
1. copiar/reimplantar o Apps Script 1.3.51 mantendo a mesma URL `/exec`;
2. desativar/ativar o módulo e confirmar 1.3.51;
3. abrir o Dashboard sem bipar nada;
4. confirmar que o Top 10 já aparece preenchido ao carregar a página;
5. clicar no cabeçalho do Top 10 e confirmar que abre/fecha sem depender de script;
6. escolher um operador, clicar `Filtrar` e confirmar que a tabela recarrega apenas com esse login;
7. testar a busca por BR, motorista, 3PL, Bairro e motivo;
8. usar `Limpar filtro` para voltar aos 744 registros do dia observados no teste da 1.3.50.

Validação técnica:
- sintaxe completa do Apps Script validada;
- JavaScript embutido extraído e validado separadamente;
- validação real da interface 1.3.51 ainda pendente;
- não chamar 1.3.51 de estável antes do teste real.


## Atualização 1.3.52 — filtros locais completos dentro do Dash e correção da regressão 1.3.51
Evidência real da v1.3.51 em 29/10/2026:
- os dados continuaram chegando corretamente ao Dashboard;
- porém os controles da página não responderam como esperado;
- ao acionar alguns controles, o navegador exibiu `A conexão com script.google.com foi recusada`;
- a causa foi a tentativa da v1.3.51 de usar navegação/formulário do próprio Web App para aplicar filtros;
- essa abordagem foi descartada.

Decisão da v1.3.52:
- manter Top 10 e todos os filtros exclusivamente dentro do próprio Dashboard;
- não alterar captura `/uni_receive/order`, upsert central, read-back, fila local ou lógica validada do recebimento;
- remover a navegação de filtros para `script.google.com`;
- remover `<base target="_top">` introduzido na 1.3.51;
- o Top 10 continua calculado/renderizado no servidor e abre/fecha por `<details>/<summary>` nativo;
- o filtro de login passa a atuar localmente nas linhas já renderizadas;
- cada opção de login mostra sua quantidade de recebimentos, por exemplo `login@shopee.com (123)`;
- ao lado do seletor existe contador do login selecionado;
- adicionado filtro geral para pesquisar simultaneamente Pedido, Motivo, Driver ID, Motorista, 3PL, Bairro, Data e Login;
- adicionada segunda linha no cabeçalho da tabela com filtro individual para cada uma das 9 colunas;
- filtros podem ser combinados e a tela mostra `Mostrando X de Y`;
- botão `Limpar filtros` apenas limpa os controles locais e nunca navega para outra URL;
- botão Atualizar usa `window.location.reload()`, sem construir URL externa;
- JavaScript do Dashboard foi reduzido: não recebe mais uma cópia inteira dos registros em `INITIAL_DATA`, não reconstrói Top 10 nem tabela e não faz polling de 5 segundos;
- isso reduz a superfície de falha que nas versões anteriores podia derrubar todos os controles da interface.

Ações operacionais:
- `Enviar para a planilha` e `Limpar já enviados` continuam usando as funções server-side já existentes via `google.script.run`;
- a v1.3.52 apenas adiciona proteção para mostrar erro na própria tela caso o bridge do HtmlService não esteja disponível;
- a lógica de escrita em Dados não foi alterada nesta versão.

Validação técnica:
- sintaxe completa do Apps Script validada antes do commit;
- JavaScript embutido do Dashboard extraído e validado separadamente antes do commit;
- sintaxe do módulo principal validada;
- validação real do Dashboard 1.3.52 ainda pendente;
- não chamar 1.3.52 de estável antes do teste real.

Teste recomendado:
1. copiar/reimplantar o Apps Script 1.3.52 mantendo a mesma implantação e URL `/exec`;
2. desativar/ativar o módulo e confirmar 1.3.52;
3. abrir o Dash sem bipar novo BR;
4. confirmar que o Top 10 aparece e abre/fecha;
5. confirmar as quantidades ao lado de cada login no seletor;
6. escolher um login e verificar filtro instantâneo, sem recarregar a página;
7. testar o filtro geral;
8. testar filtros individuais de Pedido, Motivo, Driver ID, Motorista, 3PL, Bairro, datas e Login;
9. combinar dois ou mais filtros e conferir `Mostrando X de Y`;
10. usar `Limpar filtros` e confirmar retorno de todas as linhas do dia.


## Atualização 1.3.53 — Endereço não encontrado cancelado também entra no Dashboard
Evidência real após a v1.3.52:
- o Dashboard passou a exibir corretamente as informações e os filtros;
- foi identificado que nem todos os BRs recebidos apareciam;
- especificamente, ocorrências de **Endereço não encontrado** que entram na tratativa e são canceladas automaticamente não estavam sendo gravadas no Dashboard.

### Causa
O fluxo normal do Dashboard é deliberadamente alimentado somente quando:
`POST /api/in-station/uni_receive/order -> retcode=0`.

No caso especial de Endereço não encontrado:
- o SPX pode responder ao recebimento com `retcode != 0` por causa do pedido interceptado/Tratativas;
- o módulo então abre a tratativa e executa `cancel_eo_reason`;
- quando esse cancelamento era concluído, o código apenas:
  - marcava o BR como cancelado na sessão;
  - enviava o BR para a integração antiga de endereço;
- esse caminho não chamava `captureConfirmedOccurrenceToDashboard()`;
- portanto a ocorrência nunca entrava na fila central do Dash.

### Regra da v1.3.53
A regra geral **não muda**:
- `retcode != 0` continua NÃO sendo aceito genericamente como recebimento;
- o fluxo normal continua dependendo de `retcode=0`.

Exceção controlada:
- enquanto `loadShipment()` monta o painel, se a última ocorrência real for **Endereço não encontrado** e existir tratativa pendente, o módulo guarda em memória um snapshot dessa ocorrência:
  - occurrence timestamp real;
  - motorista/Driver ID;
  - 3PL já enriquecida;
  - informação de fluxo;
  - trade_info para resolução de Bairro;
  - horário da bipagem (`scanUnix`);
- esse snapshot não é enviado ao Dash nesse momento;
- somente depois que `cancel_eo_reason` retorna sucesso o módulo chama `captureCancelledAddressToDashboard()`;
- essa função valida novamente que o motivo do snapshot é realmente `Endereço não encontrado`;
- então reutiliza `captureConfirmedOccurrenceToDashboard()`, preservando:
  - mesma occurrence_key `BR|timestamp`;
  - IndexedDB/outbox local;
  - deduplicação;
  - health do Web App;
  - POST central;
  - read-back `dashboard_check`;
  - Bairro;
  - login do operador;
- o campo `received_at` usa o horário da bipagem que iniciou a tratativa, e não o horário posterior do fim do cancelamento.

A mesma correção foi aplicada ao botão manual **Cancelar** da tratativa de endereço, pois ele usa o mesmo endpoint e tinha o mesmo buraco.

### Diagnóstico novo
Foram adicionadas etapas:
- `address_cancel_dashboard_missing_snapshot`;
- `address_cancel_dashboard_wrong_reason`;
- `address_cancel_dashboard_start`;
- `address_cancel_dashboard_confirmed`;
- `address_cancel_dashboard_pending`.

Se a gravação central falhar depois do cancelamento:
- a ficha já terá sido salva na fila local pelo fluxo existente;
- o operador recebe o aviso `Dashboard pendente: <BR>. Use D > Reenviar novos.`;
- o replay continua restrito à geração atual, sem tocar registros legacy.

### O que NÃO foi alterado
- captura normal `/uni_receive/order`;
- regra `retcode=0` para recebimentos normais;
- receive-hook;
- lógica do cancelamento automático;
- integração antiga `sendCancelledAddressToSheet()`;
- Apps Script de gravação, exceto bump de build para compatibilidade do health;
- filtros/Top 10 da v1.3.52;
- envio em lote para Dados.

### Validação técnica
- sintaxe do `assistente.js` validada antes do commit;
- sintaxe do Apps Script validada antes do commit;
- módulo, Apps Script e catálogo alinhados em 1.3.53;
- validação real do caso Endereço não encontrado ainda pendente;
- não chamar 1.3.53 de estável antes desse teste.

### Teste recomendado
1. reimplantar o Apps Script 1.3.53 na mesma implantação e URL `/exec`;
2. desativar/ativar o módulo e confirmar 1.3.53;
3. bipar um BR cuja última ocorrência seja **Endereço não encontrado** e que acione o cancelamento automático;
4. confirmar que a tratativa continua cancelando normalmente;
5. abrir o Dash e localizar o mesmo BR;
6. confirmar Motivo = `Endereço não encontrado`, motorista, Driver ID, 3PL, Bairro e login;
7. se não aparecer, abrir `D` e procurar as etapas `address_cancel_dashboard_*`.


## Atualização 1.3.54 — cabeçalho BR/recebimento, fallback Bairro Principal e operador Return
Solicitações operacionais:
- remover o texto `Shipment ID` da caixa **Rastreio do pedido**;
- exibir o BR diretamente;
- abaixo do BR, mostrar data e hora do recebimento;
- se a fonte geográfica atual não resolver Bairro, usar como fallback o **Bairro Principal** da mesma resposta de Assignment Task usada para obter a transportadora/3PL;
- ajustar a apresentação de ocorrências Return que vinham como `Operador: [2900390]SCHAIANE DE LIMA WERNER`.

### Cabeçalho da caixa
Antes:
`Shipment ID: BR...`

Agora:
- `BR: BR...`;
- logo abaixo: `Recebido em: dd/mm/aaaa hh:mm:ss`;
- o horário é preenchido somente quando existe confirmação operacional:
  - fluxo normal: usa `receive_time` retornado por `POST /api/in-station/uni_receive/order`;
  - caso especial Endereço não encontrado/cancelamento: usa o `received_at` já preservado pelo fluxo 1.3.53;
- enquanto ainda não existe confirmação, o campo mostra `—`;
- isso não transforma preview/Enter em recebimento.

### Bairro Principal como fallback
A fonte principal continua inalterada:
`trade_info -> coordenadas buyer/seller -> Apps Script ?view=geo -> reverse geocoding`.

Nova prioridade de fallback:
1. Bairro resolvido pelo geocoder;
2. se o resultado estiver vazio ou for `Atualizar base`, tentar o **Bairro Principal** da AT correspondente à ocorrência;
3. para fluxo normal, a cache central antiga continua disponível dentro da função geográfica atual;
4. se nenhuma fonte resolver, permanece `Atualizar base`.

Implementação:
- a mesma resposta de `POST /spx_delivery/admin/assignment/assignment_task/search/v2` usada para Agência/3PL agora também procura semanticamente o campo da coluna **Bairro Principal**;
- são reconhecidas chaves equivalentes contendo:
  - `bairro + principal/main/primary`;
  - `neighborhood/neighbourhood + principal/main/primary`;
  - `district + principal/main/primary`;
- o valor é anexado à ocorrência como `assignment_main_neighborhood`;
- o fallback é aplicado tanto na exibição do painel quanto no payload que segue para Dashboard/Dados;
- não é feita nova chamada de rede para esse fallback;
- não reativa exportação CSV nem `show_sensitive_data`.

### Return — operador no mesmo padrão visual
Antes, quando o tracking trazia:
`[2900390]SCHAIANE DE LIMA WERNER`

a caixa mostrava tudo junto:
`Operador: [2900390]SCHAIANE DE LIMA WERNER`.

Agora o módulo separa a identidade:
- `Operador: SCHAIANE DE LIMA WERNER`;
- `ID: 2900390`.

A ocorrência continua semanticamente sendo **Operador de Return**, não motorista:
- não inventar transportadora para Return;
- não preencher driver/3PL no payload central de ocorrência sintética Return;
- a alteração é visual/estrutural no painel.

### O que NÃO foi alterado
- confirmação normal por `retcode=0`;
- regra especial 1.3.53 de Endereço não encontrado;
- receive-hook;
- Dashboard/filtros/Top 10;
- lógica de recomendação;
- separação Normal x Return;
- escrita em Dados;
- deduplicação.

### Validação técnica
- sintaxe do `assistente.js` validada antes do commit;
- sintaxe do Apps Script validada;
- Apps Script recebe apenas bump de build para manter o `health` compatível;
- módulo, Apps Script e catálogo alinhados em 1.3.54;
- validação real no SPX ainda pendente;
- não chamar 1.3.54 de estável antes do teste real.

### Teste recomendado
1. reimplantar o Apps Script 1.3.54 na mesma implantação e URL `/exec`;
2. desativar/ativar o módulo e confirmar 1.3.54;
3. bipar um BR normal e confirmar no cabeçalho:
   - `BR: <BR>`;
   - `Recebido em: <data/hora>` após confirmação real;
4. testar um caso em que o geocoder não resolva Bairro e conferir se aparece o Bairro Principal da AT;
5. abrir um BR Return cujo operador venha no formato `[ID]NOME` e conferir:
   - `Operador: NOME`;
   - `ID: ID`.


## Atualização 1.3.55 — Return exibido como Motorista no painel
Correção de entendimento da v1.3.54:
- o usuário confirmou que, na caixa **Rastreio do pedido**, ocorrências Return não devem aparecer como `Operador`;
- devem seguir o mesmo padrão visual dos pedidos normais.

Agora, quando o tracking Return traz:
`[2900390]SCHAIANE DE LIMA WERNER`

o painel mostra:
- `Motorista: SCHAIANE DE LIMA WERNER`;
- `ID: 2900390`.

A separação do valor bruto `[ID]NOME` continua sendo feita pela lógica introduzida na 1.3.54.

Importante:
- esta mudança é de apresentação do card Return;
- o fluxo interno continua classificado como Return;
- não foi adicionada 3PL/transportadora inventada para ocorrência sintética Return;
- não foi alterada a captura, Dashboard, deduplicação, recomendação, Bairro ou envio para Dados.

Validação técnica:
- sintaxe do `assistente.js` validada antes do commit;
- Apps Script recebe somente bump de build para compatibilidade do `health`;
- módulo, Apps Script e catálogo alinhados em 1.3.55;
- validação real no SPX ainda pendente.


## Atualização 1.3.56 — data/hora de recebimento derivada do tracking
Necessidade confirmada pelo usuário:
- a linha `Recebido em` da caixa **Rastreio do pedido** não pode depender apenas da sessão atual de recebimento;
- ela deve aparecer também quando o BR for consultado depois;
- a fonte visual deve ser o próprio `tracking_info`;
- deve representar o recebimento correspondente à ocorrência atual;
- se o BR sair para rota novamente, gerar outra ocorrência e depois for recebido outra vez, o cabeçalho deve mudar para esse recebimento mais novo.

Exemplo real informado:
- ocorrência: `03/11/2026 11:41:47`;
- evento posterior no tracking: `03/11/2026 17:00:25 — LMHub_Recebido — Single`;
- o cabeçalho deve mostrar `Recebido em: 03/11/2026 17:00:25`.

### Regra implementada
Ao carregar qualquer BR:
1. o módulo identifica a última ocorrência visível do ciclo atual;
2. usa o timestamp dessa ocorrência como fronteira;
3. percorre cronologicamente o `tracking_info`;
4. procura eventos LMHub de recebimento posteriores à ocorrência;
5. usa o recebimento mais recente encontrado depois daquela ocorrência;
6. se não houver recebimento posterior, o cabeçalho mostra `—`.

Isso impede usar um recebimento de um ciclo anterior.

Se existir:
`ocorrência A -> recebimento A -> nova rota -> ocorrência B`

o recebimento A deixa de valer para a ocorrência B. Só volta a aparecer data/hora quando existir:
`ocorrência B -> recebimento B`.

### Reconhecimento do evento
A detecção é semântica e aceita variantes reais no tracking, incluindo:
- `LMHub_Recebido`;
- `LM Hub_Recebido`;
- equivalentes `Received`;
- mensagens do tipo `Pedido chegou ao Last Mile Hub para entrega`.

Não depende apenas de código numérico de status.

### Persistência visual
- ao abrir um BR antigo, o horário é reconstruído novamente pelo tracking;
- não depende de `localStorage` ou de a aba ter ficado aberta;
- ao receber um BR na sessão atual, o módulo faz algumas releituras leves de `tracking_info` para capturar o novo evento assim que o SPX o publicar;
- Endereço não encontrado/cancelamento também dispara essa atualização leve.

### Separação de responsabilidades
Importante:
- o `Recebido em` **visual da caixa** passa a ser derivado do tracking;
- o `received_at` enviado ao **Dashboard central** continua seguindo a regra autoritativa já existente do recebimento real:
  - fluxo normal: `receive_time` de `POST /api/in-station/uni_receive/order`;
  - exceção controlada de Endereço não encontrado: regra documentada na 1.3.53;
- portanto esta versão não altera a confirmação de recebimento nem a entrada no Dashboard.

### O que NÃO foi alterado
- regra `retcode=0` do recebimento normal;
- exceção 1.3.53 de Endereço não encontrado;
- Dashboard;
- filtros/Top 10;
- Bairro Principal;
- apresentação Motorista no Return;
- recomendação;
- deduplicação;
- envio para Dados.

### Validação técnica
- sintaxe do `assistente.js` validada antes do commit;
- Apps Script recebe somente bump de build para manter o health compatível;
- módulo, Apps Script e catálogo alinhados em 1.3.56;
- validação real do tracking ainda pendente;
- não chamar 1.3.56 de estável antes do teste real.

### Teste recomendado
1. reimplantar Apps Script 1.3.56 mantendo a mesma URL `/exec`;
2. atualizar o módulo para 1.3.56;
3. abrir o BR mostrado no exemplo depois de ele já estar recebido;
4. confirmar `Recebido em: 03/11/2026 17:00:25`;
5. testar um BR com nova ocorrência posterior ao último recebimento e confirmar que o horário antigo não é reutilizado;
6. depois do novo recebimento, confirmar que o cabeçalho passa para o novo LMHub_Recebido.


## Atualização 1.3.57 — remover prefixo BR: do cabeçalho
Ajuste visual solicitado:
- na caixa **Rastreio do pedido**, não mostrar o texto `BR:` antes do código;
- mostrar somente o próprio código do pedido, por exemplo `BR123...`;
- manter `Recebido em: <data/hora>` logo abaixo;
- nenhuma lógica de rastreio, recebimento, Dashboard, Return, Bairro ou Dados foi alterada.

Validação técnica:
- sintaxe do `assistente.js` validada;
- Apps Script recebe apenas bump de build para compatibilidade do health;
- módulo, Apps Script e catálogo alinhados em 1.3.57;
- validação visual real ainda pendente.


## Atualização 1.3.58 — envio em massa do Dashboard + limpeza das pendências antigas

Solicitação operacional:
- o botão do Dash deve enviar muitos BRs como um bloco, equivalente ao efeito de copiar uma tabela inteira e colar de uma vez, e não ficar processando célula por célula/BR por BR;
- limpar as pendências antigas porque a aba Dados já foi atualizada manualmente;
- deixar no Dashboard somente as pendências de 03/11/2026.

### Limpeza real executada antes da mudança de código
Leitura direta da aba oculta `_SPX_DV_DASHBOARD` confirmou:
- 5.585 registros totais antes da limpeza;
- 4.149 pendências antigas;
- 57 registros antigos já confirmados;
- 1.379 pendências de 03/11/2026;
- 0 confirmados de 03/11 no momento da leitura.

Distribuição das pendências antigas:
- 28/10: 38;
- 29/10: 747;
- 30/10: 813;
- 31/10: 1.137;
- 01/11: 790;
- 02/11: 624.

Como o usuário confirmou que Dados já estava atualizado, foram removidas as linhas anteriores a 03/11 da fila central.
Verificação pós-limpeza:
- 1.379 registros restantes;
- 1.379 de 03/11/2026;
- 0 registros antigos.

Essa foi uma limpeza operacional explícita solicitada pelo usuário, não uma mudança automática da regra histórica de retenção.

### Causa da lentidão antiga
`sendPendingDashboardToData()` processava cada ficha individualmente e fazia várias chamadas ao Google Sheets para cada BR:
- busca individual de duplicidade;
- busca de linha gravável;
- escrita C:G;
- escrita I:J;
- `SpreadsheetApp.flush()`;
- leitura de confirmação da coluna C;
- gravação individual no controle;
- alteração individual de status no Dashboard.

### Novo envio em massa
A função continua `sendPendingDashboardToData()`, mas agora:
1. carrega as chaves de `_SPX_DV_CONTROLE` uma única vez;
2. carrega a cache de Bairro uma única vez;
3. classifica duplicados/válidos/falhas em memória;
4. recalcula o início do lote pelo último separador verde;
5. localiza todas as linhas vazias necessárias em scans de blocos;
6. agrupa destinos consecutivos;
7. grava C:G por matriz e I:J por matriz para cada grupo consecutivo;
8. confirma a coluna C do grupo em uma leitura única;
9. grava o controle em bloco;
10. atualiza os status do Dashboard em blocos consecutivos.

### Regras preservadas
- C continua sendo a referência de ocupação;
- linha verde continua sendo separador e nunca recebe BR;
- nova linha verde encontrada durante o scan invalida vagas anteriores;
- entradas manuais com C preenchida são preservadas;
- A, B e H não são escritas;
- duplicidade continua sendo occurrence_key BR + timestamp via `_SPX_DV_CONTROLE`;
- filtros, Top 10, tracking, Return, Bairro e regras de recebimento não foram alterados.

### Interface
O botão passa a exibir `Enviar X em massa`.

### Validação
- sintaxe do Apps Script validada antes do commit;
- sintaxe do módulo validada;
- módulo, sync generation, Apps Script e catálogo alinhados em 1.3.58;
- a limpeza da fila antiga foi validada diretamente na planilha;
- o envio em massa ainda requer teste real pelo botão do Dashboard;
- não chamar 1.3.58 de estável antes desse teste.


### Regra de colagem em massa — equivalente a Ctrl+Shift+V
Confirmação operacional do usuário:
- o envio em massa deve equivaler a **colar somente valores** (`Ctrl+Shift+V`);
- não deve copiar formatação de origem;
- não deve limpar ou substituir cores, bordas, validações, largura de coluna, filtros ou demais configurações da aba `Dados`;
- a escrita deve alterar apenas o conteúdo das células-alvo em C:G e I:J;
- A, B e H permanecem intocadas;
- não usar `copyPaste`/cópia completa de células para esse fluxo;
- manter `setValues()` como mecanismo de escrita em massa, pois ele grava os valores sem transportar formatação.

Observação:
- se uma célula-alvo possuir fórmula, a gravação de um valor substitui o conteúdo daquela célula, como já ocorria no fluxo anterior e conforme a regra existente do projeto;
- fora das células efetivamente preenchidas, nenhuma configuração da planilha deve ser alterada.


## Atualização 1.3.59 — Dashboard ao vivo, abertura leve e pós-envio sem reload

### Evidência real da 1.3.58
O usuário confirmou em ambiente real que o envio em massa funcionou e que a planilha recebeu todos os dados corretamente em bloco. O mecanismo de escrita em massa da 1.3.58 fica preservado.

Problemas observados:
- Dash demora para abrir;
- Dash aberto não acompanha recebimentos novos sem F5;
- após envio em massa, a página ficou branca por causa de `window.location.reload()` e só voltou com F5 manual.

### Solução 1.3.59
- `doGet(view=dashboard)` entrega primeiro uma casca visual leve, sem bloquear a abertura lendo toda a fila;
- a página carrega os dados atuais por `getDashboardLiveState()`;
- revisão central em ScriptProperties: `SPX_DV_DASHBOARD_REVISION_V1`;
- upserts e mudanças de status tocam a revisão;
- cliente verifica somente a revisão a cada 2,5 s;
- somente se a revisão mudou, baixa/renderiza os dados completos;
- ao voltar para a aba, verifica a revisão;
- Atualizar, Enviar em massa e Limpar deixam de usar `window.location.reload()`;
- após enviar/limpar, os componentes são atualizados na própria página;
- filtros atuais são preservados e reaplicados sobre as novas linhas.

### Regras preservadas
- captura real e exceção Endereço não encontrado;
- envio em massa validado da 1.3.58;
- somente valores / equivalente a Ctrl+Shift+V;
- C:G e I:J, preservando A/B/H;
- linha verde, entradas manuais e deduplicação;
- Bairro, Return, tracking, Top 10 e filtros.

### Validação
- Apps Script e módulo passaram na validação de sintaxe;
- módulo, sync generation, Apps Script e catálogo alinhados em 1.3.59;
- validação real da atualização ao vivo ainda pendente.

### Teste
1. reimplantar Apps Script 1.3.59 na mesma /exec;
2. atualizar módulo para 1.3.59;
3. abrir Dash e confirmar abertura da estrutura antes dos dados;
4. manter Dash aberto enquanto novos BRs são recebidos e conferir atualização sem F5;
5. testar filtros durante atualização;
6. enviar em massa e confirmar que a página não fica branca;
7. testar Atualizar sem navegação completa.


## Atualização 1.3.60 — redesign do Top 10

Ajuste visual aprovado pelo usuário antes da implementação:
- remover cabeçalhos de ocorrências inclinados/verticais;
- deixar cada nome de ocorrência em leitura horizontal, com quebra natural em 2 ou mais linhas dentro da própria coluna;
- deixar os nomes das ocorrências em branco;
- deixar o valor de Total em branco;
- deixar os números das ocorrências em branco e negrito;
- usar laranja apenas como detalhe visual de borda/identidade;
- destacar somente a célula de Ranking dos 3 primeiros com vermelho bem leve, sem pintar a linha inteira.

### Implementação
- cabeçalho do Top 10 usa fundo escuro uniforme e borda superior discreta laranja;
- colunas de ocorrência passam a ter aproximadamente 112–145 px, com texto centralizado e quebra de linha;
- removido `transform: rotate(-52deg)`;
- `.reason-count` agora usa branco;
- `.total-col` agora usa branco;
- `.reason-head>span` agora usa branco;
- os 3 primeiros recebem classe `top-three-rank` apenas na célula Ranking;
- o destaque usa vermelho translúcido leve, mantendo o número branco;
- Driver, ID e 3PL mantêm o padrão existente.

### O que NÃO mudou
- cálculo do Top 10;
- motivos e contagens;
- Dashboard ao vivo da 1.3.59;
- filtros;
- envio em massa;
- captura/recebimento;
- Bairro/Return/tracking;
- planilha Dados.

### Validação
- sintaxe do Apps Script validada;
- sintaxe do módulo validada;
- módulo, sync generation, Apps Script e catálogo alinhados em 1.3.60;
- validação visual real ainda pendente.


## Atualização 1.3.61 — Bairro Principal e Agência (3PL) diretamente da AT do tracking

### Evidência do vídeo correto
BR: `BR266776089724S`.

No pedido:
- Geolocalização útil do recebedor: `-`;
- painel SPX-DV mostrava `Bairro: Atualizar base`;
- Agência/3PL não aparecia.

No tracking:
- `Pedido em processamento na Assignment Task [AT20261102C36Z9]`;
- `Pedido adicionado à Assignment Task [AT20261102C36Z9]`.

Na tela `Entrega > Atribuição de Entrega`, pesquisando a AT:
- Agência (3PL): `SPXOWNFLEET`;
- Cidade: `Penha`;
- Bairro Principal: `Gravata`;
- motorista: `[4453118] DIEGO RODRIGUES ANTUNES`.

Regra confirmada:
- sem geolocalização válida do destinatário, usar Bairro Principal da AT ligada à ocorrência;
- Agência (3PL) deve vir da mesma AT.

### Causa
O código exigia que, após encontrar a referência da AT no tracking, algum evento fosse reconhecido como `Delivering`. A referência explícita da AT podia ser perdida.
Também havia parser rígido para `response.data.list`/campo `agency`, e divergência de motorista podia descartar Agência e Bairro.

### Correção
- referência explícita `Assignment Task [AT...]` passa a ser válida por si só;
- Delivering continua sendo usado quando existir, mas não é obrigatório;
- busca da AT aceita list/rows/items/data e busca recursiva;
- Agência extraída semanticamente de agency/agência/3PL;
- Bairro Principal extraído de Bairro Principal, main/primary district e sort code name quando aplicável;
- divergência de motorista não apaga Agência/Bairro;
- diagnósticos: `assignment_lookup_resolved`, `assignment_lookup_empty`, `assignment_lookup_error`.

### Resultado esperado para o BR de teste
`BR266776089724S` / `AT20261102C36Z9`:
- Transportadora/3PL: `SPXOWNFLEET`;
- Bairro: `Gravata` se a geolocalização do destinatário estiver indisponível.

### Preservado
- geocoder continua prioritário quando há coordenadas válidas;
- Dashboard ao vivo;
- envio em massa;
- Return;
- tracking Recebido em;
- Top 10;
- captura normal e exceção Endereço não encontrado.

### Validação
- sintaxe do módulo validada;
- sintaxe do Apps Script validada;
- versões alinhadas em 1.3.61;
- validação real da AT ainda pendente.


## Atualização 1.3.62 — Bairro Principal aninhado na resposta da AT

### Evidência real da 1.3.61
Teste real com `BR266776089724S`:
- módulo 1.3.61 carregado;
- Motorista correto;
- Agência/3PL correta: `SPXOWNFLEET`;
- Bairro ainda aparecia como `Atualizar base`.

Isso confirma que tracking -> AT e seleção da linha da AT estão corretos. O problema restante é somente a leitura do campo Bairro Principal.

### Correção
O parser anterior percorria objetos recursivamente, mas avaliava apenas a chave folha. Em estruturas como `main_district: { name: "Gravata" }`, ele via apenas `name`.

A 1.3.62 adiciona `assignmentPrimitiveEntriesWithPath()`, preservando o caminho completo de propriedades aninhadas.

Prioridade do Bairro:
1. Bairro Principal explícito;
2. main/primary/principal district/neighborhood;
3. main/primary sort code;
4. sort code name;
5. main/primary area/zone/region aninhado;
6. district/neighborhood name como fallback controlado.

São excluídos de propósito caminhos de cidade/city/município, station/estação/hub, agency/agência e driver/motorista, para não confundir `Penha` com `Gravata`.

Se ainda não houver Bairro, o diagnóstico `assignment_lookup_resolved` passa a registrar `neighborhood_candidates` com caminhos/valores relacionados para identificar o campo real sem nova adivinhação.

### Resultado esperado
`BR266776089724S` / `AT20261102C36Z9`:
- 3PL: `SPXOWNFLEET`;
- Bairro: `Gravata`.

### Preservado
- 3PL validada na 1.3.61;
- geocoder quando houver coordenadas válidas;
- Dashboard ao vivo;
- envio em massa;
- Top 10;
- Return;
- tracking Recebido em;
- captura normal e Endereço não encontrado.

### Validação
- sintaxe do módulo validada;
- sintaxe do Apps Script validada;
- versões alinhadas em 1.3.62;
- validação real concluída no mesmo BR: 3PL e Bairro Principal apareceram corretamente no painel.


### Validação real concluída — Bairro/3PL AT 1.3.62

Confirmação do usuário em ambiente real:
- `BR266776089724S` carregado com a 1.3.62;
- Agência/3PL exibida corretamente: `SPXOWNFLEET`;
- Bairro Principal exibido corretamente: `Gravata`;
- deixou de aparecer `Atualizar base` nesse caso;
- portanto o fluxo tracking -> AT -> Agência + Bairro Principal está validado para o caso de referência sem geolocalização útil.

Decisão:
- preservar o parser de caminho aninhado introduzido na 1.3.62;
- não voltar à dependência exclusiva de geolocalização;
- não reintroduzir a regra que descartava Agência/Bairro por divergência de motorista;
- sem bump de versão, pois esta atualização registra apenas evidência de validação real, sem alteração de código.


## Atualização 1.3.63 — geolocalização confiável + busca de bairro próximo

### Problema observado
O reverse geocoding podia retornar valores que não são bairros reais, como `Casa 11`, porque a regra antiga priorizava `sublocality_level_1` antes de `neighborhood` e aceitava o primeiro componente sem validar o nome.

### Regra solicitada
- havendo latitude/longitude válida, procurar um bairro real na coordenada;
- se não houver, verificar bairros próximos;
- rejeitar rótulos de unidade/endereço interno;
- evitar `Atualizar base` quando existe uma alternativa geográfica útil;
- preservar Bairro Principal da AT como fallback confiável.

### Nova resolução geográfica
1. `neighborhood` na coordenada exata: confiança alta;
2. sem neighborhood exato, procurar em quatro direções a 120 m;
3. se necessário, ampliar para 300 m;
4. bairro repetido em pelo menos duas direções: confiança média (`nearby_consensus`);
5. sublocality/resultado próximo isolado: baixa confiança;
6. área administrativa: último fallback geográfico de baixa confiança.

O Google documenta reverse geocoding como estimativa da localização endereçável mais próxima; por isso a busca próxima usa consenso em vez de aceitar cegamente um único ponto.

### Anti-falso-bairro
Rejeitar automaticamente padrões como:
- Casa 11;
- Apto 12;
- Bloco A;
- Lote 5;
- Quadra 7;
- Torre B;
- Unidade 3;
- números isolados.

### Integração com AT
O módulo preserva `source` e `confidence`:
- geo alta/média: usa o bairro geográfico;
- base central: mantém como fallback confiável;
- geo baixa: se houver Bairro Principal da AT, a AT substitui;
- geo baixa sem AT: usa o melhor resultado geográfico em vez de `Atualizar base`;
- `Atualizar base` fica apenas para falha total/indisponibilidade/zero resultados de todas as fontes.

### Diagnóstico
Evento `geo_neighborhood_lookup` registra source, confidence, bairro e candidatos com tipo/distância.

### Evidência preservada
1.3.62 validada em ambiente real no `BR266776089724S`:
- 3PL `SPXOWNFLEET`;
- Bairro Principal `Gravata`.

### Validação
- sintaxe do módulo validada;
- sintaxe do Apps Script validada;
- versões alinhadas em 1.3.63;
- busca espacial e filtro anti-`Casa 11` ainda requerem validação real.


## Atualização 1.3.64 — recuperar diferença do Dashboard + dados reais de Return

### Evidência central em 03/11/2026
Leitura direta de `_SPX_DV_DASHBOARD`:
- 1.379 registros centrais;
- 1.357 `LMHub`;
- 22 `Return_LMHub`;
- os 22 Returns estavam com `driver_name` vazio;
- 192 registros estavam sem Agência/3PL;
- 417 registros ainda continham `Atualizar base`;
- último `received_at` central observado: 03/11/2026 17:23:01;
- atualização central mais recente observada: aproximadamente 18:59.
O usuário informou 1.409 recebimentos no SPX/outra base, diferença de 30 em relação ao central.

### Recuperação das pendências
Antes, `syncLocalDashboardToCentral()` só aceitava pendências cuja `sync_generation` fosse exatamente a versão atual. Uma pendência local criada durante troca de build/rede podia ser ignorada depois do próximo bump.

A 1.3.64:
- recupera registros `central_sync=pending` de **hoje**, independentemente da geração original;
- nunca ressuscita automaticamente dias anteriores;
- ao entrar no Recebimento, tenta reenviar até 50 pendências de hoje;
- mantém deduplicação por `occurrence_key`;
- registra a geração original no diagnóstico.

Se parte dos 30 faltantes estiver salva localmente nos navegadores que fizeram os recebimentos, a atualização/reabertura do Recebimento pode recuperar essas fichas.

### Return
Causa dos campos vazios:
o payload zerava `driver_id`, `driver_name` e `agency` sempre que `return_occurrence=true`.

Nova regra:
- Motorista do Return usa `return_operator_id` + `return_operator_name`, já validados para o painel visual;
- Agência/3PL só é preenchida quando uma AT anterior à ocorrência puder ser compatibilizada pelo mesmo driver ID;
- sem vínculo real, 3PL permanece vazia; não inventar;
- Bairro Principal dessa AT compatível também fica disponível como fallback.

Caso de referência visto no central:
`BR267968453158B` está como `Return_LMHub`, Bairro `Volta Grande`, mas motorista/3PL vazios na versão anterior.

### Reparação segura de linhas já existentes
Ao abrir um BR:
- consulta simples continua sem criar recebimento;
- módulo calcula a `occurrence_key` e consulta `dashboard_check`;
- somente se a ocorrência já existir no central, faz upsert de reparo;
- pode corrigir Motorista/3PL/Bairro;
- preserva received_at/status/operador já existentes.

Assim, reabrir `BR267968453158B` na 1.3.64 pode reparar a linha já existente.

### Correções recentes de Bairro/3PL no Dashboard
- registros novos passam a usar os dados corrigidos;
- registros antigos não mudam sozinhos;
- na 1.3.64, consultar um BR que já está no central permite reparar sua linha sem criar ficha nova.

### Preservado
- normal somente após POST real com retcode=0;
- Endereço não encontrado conforme regra já validada;
- envio em massa;
- dedupe;
- Top 10;
- Dashboard ao vivo;
- geolocalização 1.3.63.

### Validação
- sintaxe módulo: OK;
- sintaxe Apps Script: OK;
- versões alinhadas em 1.3.64;
- recuperação dos 30, Return no Dash e reparo de linha existente ainda requerem teste real.


## Atualização 1.3.65 — recibo durável imediato do recebimento real

### Diagnóstico quantitativo fechado do usuário
Vídeo real em 03/11/2026:
- RT de `italo.soares`: 132 pedidos recebidos no SPX;
- planilha BUYER - ENDEREÇO NÃO ENCONTRADO: seleção final de 42 BRs;
- esperado para o usuário: 132 + 42 = 174;
- Dashboard central de `italo.soares@shopee.com`: 163.

Leitura direta do Dashboard central:
- 42 = Endereço não encontrado;
- 121 = demais motivos;
- portanto Endereço não encontrado está completo;
- faltam exatamente **11 recebimentos normais**: 132 - 121.

### Janela de perda encontrada
O hook percorre todos os itens de `data.order_list[]`.
A falha podia ocorrer depois do `retcode=0`:
`saveDashboardRecord()` só era chamado após tracking, trade_info, recipient_info, ocorrência, AT/driver, bairro e payload.

Se o histórico ainda não mostrasse a ocorrência dentro dos retries, `processConfirmedReceive()` retornava false e nenhum registro local bruto existia para recuperação posterior.

### Correção 1.3.65
No instante do `retcode=0`:
1. cada item de `order_list[]` gera imediatamente um recibo local em `spxdv:confirmed-receive-inbox-v1`;
2. contém receive_key, shipment_id, operator_login, received_at e received_day;
3. a persistência ocorre antes de histórico/AT/bairro;
4. o recibo só é removido quando a ocorrência é confirmada no Dashboard central.

### Recuperação automática
- replay da inbox ao entrar no Recebimento;
- replay a cada 60 s enquanto a tela estiver aberta;
- retry inicial adicional de 10 s;
- somente recibos de hoje entram no replay automático;
- recibos com mais de 3 dias são limpos;
- dedupe preservado.

### Diagnóstico
Novos eventos:
- `receive_receipt_persisted`;
- `receive_receipt_completed`;
- `receive_inbox_replay_queued`;
- `receive_inbox_replay_empty`;
- `receive_capture_exhausted` inclui `durable_receipt`.

O diagnóstico copiado inclui a inbox de hoje.

### Limitação retroativa
Os 11 normais já perdidos antes da 1.3.65 não podem surgir dessa inbox porque ela ainda não existia.
Para recuperá-los é necessário comparar a lista dos 132 BRs do RT com os 121 normais existentes no Dashboard.

### Preservado
- entrada normal somente com retcode=0 real;
- digitar/colar/Enter não cria ficha;
- Endereço não encontrado;
- Return 1.3.64;
- geolocalização 1.3.63;
- envio em massa;
- Dashboard ao vivo/Top 10;
- dedupe.

### Validação
- sintaxe módulo OK;
- sintaxe Apps Script OK;
- versões alinhadas em 1.3.65;
- persistência/replay durável requer teste real.


## Atualização 1.3.66 — reconciliação automática de Bairro/3PL (04/11/2026)

### Evidências reais
- O usuário confirmou no SPX real que TODOS os 440 BRs do dia chegaram ao Dashboard pela captura 1.3.65, sem faltantes. Essa captura e o hook foram preservados.
- BR265784941401Y tinha 3PL vazia e "Atualizar base"; no painel constavam SPXOWNFLEET e Espinheiros. Reabrir o BR corrigiu a mesma linha no Dashboard.
- BR2653319195509 tinha 3PL vazia e "Atualizar base"; no painel constavam SPXOWNFLEET e Ressacada. Reabrir o BR corrigiu a mesma linha no Dashboard.
- Causa técnica: dashboard_check na 1.3.65 confirmava ocorrência pela chave sem verificar 3PL/Bairro; o reparo do painel não era agendado para fichas já capturadas com enriquecimento incompleto.

### Correção da 1.3.66
- Apps Script dashboard_check passa a retornar agency e neighborhood. O cliente valida os valores efetivamente persistidos em vez de confiar somente na ocorrência; diagnósticos central_send_confirmed incluem fields_verified.
- Servidor não sobrescreve bairro já válido com "Atualizar base"; a fila local também preserva valores enriquecidos.
- Reconciliação automática em tela de recebimento somente para registros de hoje, já sincronizados localmente, cuja 3PL (normal) ou Bairro faltem. Rodadas de até 2 itens a cada 45 s, início após 18 s, alerta antecipado se novo BR incompleto; backoff até 15 min para evitar sobrecarga.
- Reconsulta tracking, trade_info e recipient_info e reutiliza AT/Google/Bairro Principal já existentes. Em modo de reconciliação, SOMENTE chama repairExistingDashboardOccurrence, que exige occurrence_key já existente no servidor: não pode registrar recebimentos por consulta.
- Atualiza o espelho local após confirmar valores no servidor 1.3.66. Return continua sem 3PL inventada.
- Compatibilidade temporária do cliente novo com health do servidor 1.3.65 permite atualizar os módulos PRIMEIRO e o Apps Script DEPOIS, na mesma implantação e URL /exec. A versão antiga da extensão não reconhece build novo: atualizar operadores antes da reimplantação.

### Preservado e pendente
- Sem mudanças no receive-hook.js, regra retcode=0, inbox durável, cancelamento Endereço não encontrado, deduplicação, envio em massa da 1.3.58, fórmulas/cor/colunas A/B/H, Return, Top 10 ou filtros.
- Versões MODULE_VERSION, DASHBOARD_SYNC_GENERATION, SPX_DV_BUILD e catálogo alinhadas em 1.3.66.
- Validação: sintaxe JS e Apps Script, parse do catálogo, inspeção das invariantes. Teste no SPX REAL ainda pendente; não chamar esta versão de estável.
- Após atualizar e reimplantar, validar reparo automático de BR existente sem reabri-lo; examinar dashboard_enrichment_retry, dashboard_enrichment_repair_sent e central_send_confirmed(fields_verified=true); conferir ausência de BR duplicado, contagens e envio em massa.

 
## Atualização 1.3.67 — Dashboard histórico, filtros, pendências antigas e proteção na virada do dia (05/11/2026)

### Incidente real e auditoria
- Após a virada de 04 para 05/11, o Dashboard exibiu "hoje 0", pendências antigas e erro de LockService no envio em massa. A filtragem por data escondia os registros anteriores; não constitui prova de perda.
- Consulta direta da planilha mostrou envio efetivo de 112 ocorrências, cruzando ocorrência_key na aba _SPX_DV_DASHBOARD, controle _SPX_DV_CONTROLE e BR gravado na aba Dados: 112/112 consistentes. Destas, 107 pertenciam a 04/11 e 5 a 03/11. Esse é um recorte de conferência, não a conciliação completa de todos os 440 BRs.
- 4 dessas 112 estavam sem 3PL e 1 tinha "Atualizar base"; não declarar resolvido retroativamente. A primeira consulta ao Dashboard e a aba Dados estavam mudando durante o processamento. Não presumir perda nem duplicar.
- O Apps Script 1.3.66 usava cleanupOldConfirmedDashboard_ para excluir antigos já confirmados ao iniciar o envio em massa. Na 1.3.67, a limpeza foi desativada, e o botão de remoção física foi substituído por ocultação local. Registros antigos excluídos ANTES dessa mudança não reaparecem automaticamente.

### Alterações
- Histórico por data no Dashboard, mantendo as linhas de dias anteriores para consulta. A tabela passa a ter coluna Status com Enviado, Pendente e Cancelado da fila. Top 10 continua calculado somente para hoje.
- Filtros por coluna agora exibem valores distintos presentes na data selecionada, quantidade e opção (Vazio); filtro geral e por operador preservados.
- Motivos do Top 10 recebem cabeçalhos diagonalmente inclinados (apenas motivos).
- Pendências de dias anteriores clicáveis; painel lista BRs e permite selecionar até 100 por vez para retirar da fila, mediante confirmação. Servidor valida dia anterior, status capturado e ausência da occurrence_key no controle de envio. Isso NÃO cancela pedidos no SPX nem exclui dados na aba Dados ou registros atuais. Status cancelled é persistente e não participa do envio em massa.
- Envio em massa mantém a mesma lógica das matrizes C:G / I:J, separadores verdes e preservação A/B/H; lock passou a informar ocupação sem esperar 30 s e sem reportar sucesso falso. Deduplicação pela aba técnica mantida.
- Rotina antiga clearConfirmedDashboard agora recusa exclusão física para qualquer página antiga. O botão "Ocultar enviados" filtra visualmente no navegador.
- Captura do SPX com retcode=0 e inbox durável 1.3.65 não foram alteradas. Reconciliação de Bairro e 3PL 1.3.66 preservada. Compatibilidade do módulo com build servidor 1.3.65, 1.3.66 e 1.3.67 durante transição.

### Implantação e validação
- Alinhar MODULE_VERSION, DASHBOARD_SYNC_GENERATION, SPX_DV_BUILD e catálogo em 1.3.67.
- Verificação sintática local de JS e Apps Script, inclusive trecho JavaScript embutido no HTML. Validação REAL no SPX e Apps Script ainda pendente.
- Implantar atualizando a extensão primeiro e depois o mesmo Apps Script /exec. Não tocar em operações "Enviar em massa" enquanto o servidor antigo estiver ativo.
- Testar primeiro somente visualização histórica e filtros; confirmar que os status e contagens permanecem corretos. Cancelamentos antigos exigem aprovação explícita na interface. Testar um envio posterior pequeno e comparar controle + Dados, nunca repetir lote sem conciliação.

### Ajuste final de recuperação e testes de segurança
- A reconciliação 1.3.67 passa a considerar até dois dias anteriores (três dias incluindo hoje), com o limite de até dois registros por rodada. Evita que a virada da meia-noite encerre a recuperação de um BR capturado na véspera e ainda pendente.
- Se o servidor já registra a ocorrência como `confirmed`, a rotina não altera apenas o Dashboard: um reparo isolado poderia divergir da linha já enviada a Dados. Diagnóstico: `dashboard_enrichment_already_sent_requires_data_review`. Corrigir essa situação exigirá conciliação específica de Dados/controle; não adivinhar valores.
- Proteção de cancelamento simulada com quatro registros: antigo pendente cancelado, antigo já registrado no controle reconhecido como enviado, recebimento de hoje intacto e antigo confirmado intacto. Resultado: 1 cancelado, 1 confirmado, 2 protegidos.
- Teste de geração de HTML com registros fictícios de hoje e de ontem passou: data histórica, lista de pendências, filtro de vazio e CSS diagonal presentes; JavaScript embutido passou no parser.
- Nenhum cancelamento real, exclusão, envio em massa ou alteração de célula foi realizado na planilha durante a implementação 1.3.67. Testes reais ainda pendentes, inclusive compatibilidade do Apps Script 1.3.67 na implantação /exec.


## Atualização 1.3.68 — Return: coordenadas do vendedor, 3PL por AT, filtros pesquisáveis e Top 10 (05/11/2026)

### Evidência e conferência real de 05/11
- Vídeo do usuário (SPX-DV 1.3.67): BR262430125984G aparece na caixa como Return, com motivo Motorista desistiu da rota, Driver ID 4166242, Bairro "Atualizar base", sem 3PL; o campo "Recebido em" aparece como "--" nesse trecho. Isso NÃO comprova retcode=0, e consulta não pode criar recebimento.
- BR264815622911L aparece no vídeo com histórico de ocorrências. Busca direta na planilha encontrou esse BR na aba Dados, linha 265723, com SPXOWNFLEET e Santa Regina; ele NÃO foi encontrado na aba _SPX_DV_DASHBOARD nem na aba _SPX_DV_CONTROLE. Não gerar nova ocorrência sem confirmação real e conciliação.
- BR262430125984G não foi encontrado no Dashboard, na _SPX_DV_CONTROLE nem na coluna C de Dados até a última linha consultada. É necessário verificar os diagnósticos de receive-hook / inbox no computador que bipou.
- Na aba _SPX_DV_DASHBOARD, 904 ocorrências foram lidas: 896 LMHub confirmados, 8 Return_LMHub confirmados. Nove registros estavam sem 3PL: oito Return e um normal. Essa é a evidência do problema de enriquecimento do Return, sem generalização de que a API sempre fornece uma AT compatível.
- Usuário confirmou que envio em massa dos registros presentes no Dashboard está funcionando. Não foi alterado.

### Implementação
- SPX-DV 1.3.68 lê coordenadas somente do VENDEDOR no Return (seller_info e wrappers trade_info/order_info com chaves explícitas de geolocalização); no fluxo normal continua usando buyer_info. Se não há coordenadas do vendedor, registra return_seller_geo_missing. Prioridade Google geocoder e depois Bairro Principal da AT permanece.
- Tracking reconhece referências explícitas de assignment_task_id sem depender só do texto "Assignment Task". Identidade do Return pode aproveitar ID de motorista/operador explicitamente presente no mesmo evento; não herda de outra rota.
- 3PL do Return permanece condicionada a vínculo verdadeiro entre AT anterior e Driver ID do próprio Return. Na ausência, registra return_agency_no_matching_at; nunca atribui 3PL de outro motorista. Busca da AT não aceita primeira linha se contém ID de AT conflitante. Consultas AT parciais não ficam presas no cache definitivo.
- A caixa Rastreio do pedido passa a mostrar 3PL do Return quando há vínculo confirmado. Recomposição automática de registros do Dashboard verifica 3PL vazia também em Return; pode tentar corrigir registros existentes confirmados, sem criar ocorrência por visualização.
- O reparo confirmado envia flags somente no caminho repairExistingDashboardOccurrence. Apps Script 1.3.68 pode completar G de Dados APENAS quando: payload marca reparo real, agência é vinculada à AT, status do Dashboard é confirmed, occurrence_key existe em _SPX_DV_CONTROLE, BR da coluna C e Driver ID da coluna E são iguais aos da ocorrência, e G está vazia. Se G já tiver valor ou dados divergirem, não altera. Não escreve outras células ou repete envio em massa.
- dashboard_check aceita check_data_agency=1 e informa data_agency_verified/data_agency após ler controle e Dados. A extensão verifica valor efetivamente gravado em G para considerar reparo confirmado no servidor 1.3.68. Clientes 1.3.68 aceitam health 1.3.65/1.3.66/1.3.67 durante atualização gradual, mas sincronização completa de Dados requer Apps Script 1.3.68.
- Filtros de todas as colunas ganharam pop-up com campo de pesquisa e opções dos valores existentes na data selecionada, incluindo (Vazio), preservando o filtro local.
- Top 10 com largura mais compacta para Ranking, Driver, 3PL, Total, colunas dos motivos verticalmente alinhadas com seus valores; textos dos motivos verticais/legíveis, sem girar as demais colunas.
- Não alterados receive-hook.js, regra retcode=0, inbox durável, tratamento do cancelamento Endereço não encontrado, controle de deduplicação, envio em massa e separadores/colunas A/B/H.

### Testes e limites
- JS módulo, Apps Script e JS embutido no Dashboard passaram em parser; HTML foi gerado com ocorrência fictícia contendo menu pesquisável e cabeçalhos verticais.
- tradeInfoCoordinates foi testado com seller_geo direto, seller_info aninhado e ausência de seller (não usa buyer no Return).
- Simulação de reparo da célula G: escreveu uma única célula quando controle/BR/driver correspondiam e G estava vazia; recusou BR/driver divergente, G preenchida, falta de vínculo, status não confirmado e ausência de controle.
- Nenhuma consulta de preview criou BR; nenhum dado real foi alterado ou reenviado pelo assistente durante a implementação.
- Testes reais no SPX continuam PENDENTES. Não declarar 1.3.68 estável até confirmar ambos os modos (Return e normal), a fonte de coordenadas do vendedor e a correspondência da AT, mais readback G e contagens.
- Ordem de implantação: primeiro módulo 1.3.68 nos operadores, depois atualizar mesma implantação Apps Script /exec 1.3.68. Evitar envio em massa durante troca. O BR262430125984G NÃO deve ser inserido sem recibo retcode=0 ou evidência SPX; BR264815622911L já existe em Dados e exige conciliação antes de novo registro.


### Ajuste visual posterior na 1.3.68 — Top 10 com linhas diagonais (05/11/2026)
- Referência visual recebida: matriz de motivos com rótulos inclinados a 45° e divisórias inclinadas paralelas que chegam até a mesma separação vertical da respectiva contagem.
- Corrigido apenas o CSS de `.ranking-table .reason-head` no Apps Script: substituída a escrita vertical (`writing-mode:vertical-rl`) por rótulos diagonais (`rotate(-45deg)`) e divisórias diagonais (`skewX(-45deg)`). A primeira borda de cada motivo nasce na borda esquerda de sua coluna e a última borda fecha o grupo de motivos.
- Mantidas as larguras compactas de Ranking, Driver, 3PL, Total e das colunas de motivos; corpo do Top 10, cálculo de motivos e contagens permanecem inalterados.
- Sem alteração no módulo, receive-hook, catálogo, Dashboard de recebimentos, filtros, operações de captura, Return ou envio em massa. **SPX_DV_BUILD continua 1.3.68** para não quebrar a verificação de compatibilidade das extensões 1.3.68 em uso.
- Apps Script e JavaScript embutido no HTML passaram na verificação de sintaxe; inspeção visual REAL após reimplantar na mesma URL /exec continua pendente.


## Atualização 1.3.69 — leitura do evento de recebimento Return + diagnóstico sem mudança de captura (05/11/2026)

### Problema observado
- BR262430125984G: tela SPX-DV 1.3.68 mostrava "Recebido em: —" apesar da linha do tempo SPX exibir "Retorno_Recebido_LMHub" em 05/11/2026 às 11:37:17. A ocorrência Return OnHold era 04/11/2026 às 20:13:35.
- Confirmado no código: nodeRepresentsLmHubReceived reconhecia "lmhub_recebido" e "last_mile_hub_received", mas NÃO a ordem invertida "retorno_recebido_lmhub". Isso explica a ausência do horário na caixa, se o status estiver presente em tracking_info.
- Importante: o evento de rastreio não equivale por si só ao recibo retcode=0 de POST /api/in-station/uni_receive/order. Não criar recebimento no Dashboard por consulta/status histórico. Confirmar captura separadamente pelos diagnósticos de receive-hook/inbox.

### Mudanças no módulo 1.3.69
- Status explícitos aceitos para EXIBIR "Recebido em" após a última ocorrência: retorno_recebido_lmhub, retorno_lmhub_recebido, return_received_lmhub, return_lmhub_received. Permanecem os status anteriores do LMHub normal. Não aceitar Retornando/Em_Espera/Devolução_Falhou ou eventos anteriores à ocorrência.
- Evento de diagnóstico return_tracking_received_visible registra o horário do tracking e esclarece que ele NÃO disparou captura do Dashboard.
- assignmentTaskId mantém prioridade histórica do formato [AT...] e reconhece ID explícito sem colchetes em mensagem "Assignment Task AT..."; ID exige caractere numérico para evitar inferir AT a partir de palavras. Sem ID real, não preencher 3PL.
- Quando não é possível montar a relação AT/Return, registra return_assignment_cycles_missing (quantidade de marcadores e NOMES de campos, sem conteúdo sensível) ou return_assignment_ids_missing.
- A ausência de coordenadas do vendedor no trade_info registra return_seller_geo_missing com nomes de campos geográficos disponíveis, SEM registrar o endereço ou coordenadas. Google primeiro e Bairro Principal da AT no fallback não mudam.
- MODULE_VERSION e catálogo = 1.3.69. DASHBOARD_SYNC_GENERATION = 1.3.68 e Apps Script SPX_DV_BUILD = 1.3.68, de propósito: alteração só do módulo. **Não reimplantar Apps Script por esta mudança.**
- receive-hook.js, regra retcode=0, inbox durável, confirmação central, envio em massa, histórico, Top 10 e cancelamentos antigos não foram alterados.

### Validação estática / riscos
- Sintaxe JavaScript do módulo verificada.
- Seis cenários sintéticos testaram recebimento Return depois da ocorrência, Retornando falso, recebimento antes da ocorrência falso, LMHub normal preservado, evento filho e evento ausente. Todos passaram.
- Quatro cenários de AT: ID entre colchetes, ID sem colchetes com marcador "Assignment Task", ausência de ID, ID fora de um marcador. Todos passaram.
- Pendentes REAIS: validar no SPX se Retorno_Recebido_LMHub é reconhecido a partir do tracking_info do mesmo BR. A 3PL e Bairro do Return NÃO foram comprovadamente corrigidos: precisam dos eventos return_assignment_cycles_missing, assignment_lookup_resolved/empty, return_agency_no_matching_at, return_seller_geo_missing, geo_neighborhood_lookup. Não atribuir 3PL pela identidade do motorista isolada nem bairro por geografia aproximada.
- Não inserir BR262430125984G no Dashboard a partir de tracking_info. Se o recebimento foi operacionalmente concluído, requer evidência do hook retcode=0 ou conciliação explícita com SPX antes da recuperação. 


## Registro de incidentes e handoff de 11/11/2026 — SEM ALTERAÇÃO DE CÓDIGO

**Arquivo de continuidade prioritário:** [HANDOFF_2026-11-11_PENDENCIAS_RETURN_DASHBOARD.md](HANDOFF_2026-11-11_PENDENCIAS_RETURN_DASHBOARD.md).

O usuário apresentou novas evidências na versão do módulo **1.3.69** (Apps Script **1.3.68**) e pediu **apenas documentação para a próxima conversa com raciocínio mais alto**, sem publicar correções agora.

1. **P0 deduplicação e vínculo temporal:** BR261747784244S mostra dois registros `confirmed` com o mesmo `received_at = 10/11 04:56:03`, mas dois motivos/ocorrências. Uma ocorrência é **10/11 08:46:52**, posterior ao recebimento. **Esclarecimento posterior do usuário:** ele **removeu manualmente a duplicidade na aba Dados**, nas proximidades das linhas 270471/270472. Portanto, os desencontros entre `_SPX_DV_CONTROLE` e o conteúdo atual dessas linhas **não provam erro original do algoritmo de gravação**; podem resultar da intervenção manual, cujo tipo (exclusão de linhas ou limpeza de células) não foi especificado. O problema das **duas ocorrências no Dashboard associadas ao mesmo horário de recebimento** permanece sem causa demonstrada. Proibido reenviar/apagar/reparar automaticamente sem conciliação e plano aprovado.
2. **P1 Return de 11/11:** BR267073684559J tem `Retorno_Recebido_LMHub` às **06:28:06** (vídeo), Dashboard confirmou recebimento às **06:28:06**, mas a caixa 1.3.69 mostra `Recebido em: —`, 3PL vazia e `Bairro: Atualizar base`. Central já possui bairro Quinta dos Acorianos e `Dados` tem 3PL SPXOWNFLEET, mas central 3PL vazia. Não adivinhar a origem dessa divergência.
3. **P1 recebimento de 11/11 não refletido:** BR267803637465O tem evento Return recebido às **11:55:32** (vídeo), mas nenhuma linha central na data 11/11 durante a leitura. As duas linhas/controles existentes pertencem a **08 e 09/11**; a pesquisa de 11/11, portanto, não comprova inexistência histórica. Evento de rastreio não substitui `retcode=0`.
4. **P2 filtros em cascata:** após filtrar para 5 resultados, os menus das outras colunas devem mostrar apenas valores correspondentes ao conjunto atual (excluindo a própria coluna no cálculo para preservar opções), com pesquisa interna, `(Vazio)`, contagens e seleção persistente.

**Risco de requisito conflitante:** o usuário pede mostrar na caixa apenas ocorrências já recebidas, mas `PROJECT_MASTER_CONTEXT.md` exige preservar as ocorrências legítimas do ciclo Return no histórico visual. Na próxima conversa esclarecer a distinção *histórico mostrado* versus *registro enviado ao Dashboard* antes de modificar a caixa.

**Estado após este registro:** módulo e catálogo continuam 1.3.69; geração Dashboard e Apps Script continuam 1.3.68; receive-hook e planilha não foram alterados. O novo handoff contém horários, chaves, linhas, consultas realizadas, riscos, hipóteses e plano de teste. A investigação real das causas e a implementação aguardam autorização posterior.


### Esclarecimento posterior — remoção manual de duplicidade em Dados (11/11/2026)

O usuário esclareceu que **removeu manualmente a duplicidade em Dados**, referindo-se às linhas **270471 e 270472**. A interpretação anterior de que a divergência dessas duas linhas por si só confirmava um erro de escrita do sistema estava **excessivamente conclusiva**. A leitura mostra apenas o estado **depois** da intervenção manual, portanto não permite reconstruir o estado anterior. É indispensável distinguir **erro de geração de chaves duplicadas/associação temporal** (continua em aberto no Dashboard) de **deslocamento ou apagamento manual de linhas** (natureza exata não confirmada). O handoff atualizado `HANDOFF_2026-11-11_PENDENCIAS_RETURN_DASHBOARD.md` é a referência prioritária. Nenhum código ou registro operacional foi alterado nesta revisão documental.


## 18/11/2026 — 1.3.74: AT da rota somente na caixa
- Solicitação: acrescentar a AT da rota às informações existentes da caixa para todos os BRs, incluindo recebimentos anteriores e futuros. Não adicionar ao Dashboard.
- Cada cartão normal e Return exibe `AT da rota`, usando `assignment_task_id` já associado à própria ocorrência. Normal usa a associação do rastreio; Return usa o enriquecimento já existente (rastreio ou conferência com motorista e período compatíveis).
- Aplica-se também aos BRs antigos quando consultados novamente; não exige novo recebimento nem migração. Sem AT resolvida, mostra `Não identificada`. Não garante resolução quando a fonte SPX não fornece vínculo suficiente.
- Preservados transportadora, motorista, ID, bairro, motivos, horários, fotos e ações. Nenhuma mudança em consultas, associação temporal, captura, Dashboard, Apps Script, envio ou deduplicação.
- Base GitHub conferida: 1de17ada166a86540f8a5b2385af9439e01a839b. Rascunho local preexistente em outra pasta não foi incorporado (removia transportadora e adicionava AT no cabeçalho).
- Validação: sintaxe e testes locais existentes de AT, Return, agência por conferência e guarda de recebimento. Validação real no SPX pendente.


## Auditoria 25/11/2026 — divergência na planilha BUYER (sem alteração de código)

**Pedido e regra explicitados pelo usuário em 25/11:** os registros da planilha `BUYER -ENDEREÇO NÃO ENCONTRADO` devem corresponder aos **BRs efetivamente recebidos, associados à tratativa exibida na caixa da extensão com as ações Cancelar / Confirmar**. Não é permitido copiar indiscriminadamente todos os BRs do Dashboard que possuem texto de motivo "Endereço não encontrado", nem presumir que somente possuir esse motivo equivale a recebimento ou cancelamento concluído. O histórico do projeto também contém a regra original de integração após sucesso de `cancel_eo_reason`, enquanto instruções posteriores solicitaram registro imediato no recebimento. **Verificar a combinação operacional exata de recebimento/ação com o usuário se necessário antes de mudar o gate.** Proteger os fluxos já validados.

**Bases consultadas somente em leitura, 25/11/2026 (America/Sao_Paulo):**
- Planilha central de recebimentos: aba `_SPX_DV_DASHBOARD`, registros com `received_day = 2026-11-25` e motivo exato "Endereço não encontrado": **70 BRs únicos**, todos `confirmed`. **70/70** tinham chave de controle e correspondiam à linha efetivamente registrada com mesmo BR, Driver ID e motivo na aba `Dados`. Envio em massa central **NÃO** está faltando esses registros.
- Planilha de endereços fornecida pelo usuário: `BUYER -ENDEREÇO NÃO ENCONTRADO`, aba `NOVEMBRO 2026`, coluna **Y**, cabeçalho `25/11`, valor de contagem `Y2 = 34`. Em `Y3:Y36` há **34 BRs diferentes** sem duplicações.
- **Interseção dos 70 com os 34 = 30**. Assim, **40** BRs com motivo "Endereço não encontrado" no Dashboard de hoje **não** estão na coluna Y e **4** da coluna Y não fazem parte desse motivo no Dashboard de 25/11. Os quatro extras têm como motivo de hoje **dois Ausente, um Fora de Rota e um Palavra-chave incorreta ou não informada**. Isso NÃO demonstra que são inserções erradas: podem ter outro evento de endereço no fluxo, ainda não verificado.
- Aba de controle da planilha de endereços `_SPX_ENDERECO_RECIBOS` (A:E): somente **3 registros de recibo OK** além do cabeçalho, todos para a coluna 25 de NOVEMBRO 2026, embora existam 34 BRs nessa coluna. Não supor que os demais 31 foram escritos por este mesmo caminho de recibo; fonte não comprovada. Apps Script vinculado a essa segunda planilha não foi inspecionado e **pode ter outra lógica**.

**Investigação do código do módulo atual no Git:** `MODULE_VERSION = 1.3.81`, catálogo 1.3.81; o Apps Script da fila central mantém `SPX_DV_BUILD = 1.3.68` (diferença conhecida e não tratada como causa).
- Em `processConfirmedReceive`, quando o recebimento pelo hook é processado e `currentOccurrence` tem motivo "Endereço não encontrado", é criado um recibo em `localStorage` `spxdv:address-receipt:` e chamado `syncAddressReceipt(key)`. Esse recibo é criado antes do envio central; só ocorre nesse fluxo se a ocorrência for identificada.
- Em `captureCancelledAddressToDashboard`, após `cancel_eo_reason` ser concluído e o snapshot ser validado como "Endereço não encontrado", o BR pode entrar na fila do Dashboard, **mas a função não cria o recibo específico para a planilha BUYER**. Hipótese de desvio entre fontes: cancelamento real pode alimentar central sem alimentar segunda integração.
- Em `syncAddressReceipt`, a instrução `if (status?.key !== receiptKey) return;` faz a chamada encerrar sem POST quando o pré-check não devolve a chave exata; sem confirmação do contrato real do segundo Apps Script, isso é outro ponto de possível interrupção, não uma causa comprovada para os 40. `no-cors` não garante gravação; somente o read-back real confirma.
- A planilha BUYER **não é** a aba `Dados` da planilha central, e os dois endpoints Apps Script são distintos. Não misturar os sistemas de confirmação. Falha no envio em massa da planilha central foi descartada para esses 70 na auditoria em leitura.

**Plano mínimo de validação para próxima implementação:**
1. Antes de reenviar, obter o código/contrato `view=receipt` e POST do Apps Script responsável pela planilha BUYER, com foco na aba `_SPX_ENDERECO_RECIBOS`; verificar quando cria linha, quando devolve `key` e quando sinaliza `ok`. Não deduzir protocolo apenas pelas três linhas de controle.
2. Conferir, para os **40** não presentes e os **4** adicionais, a presença de **confirmação real de recebimento** e o estado da tratativa da caixa (`Cancelar`/`Confirmar`); cruzar com `receive_key`, recibo `retcode=0`, `cancel_eo_reason` e os diagnósticos `address_cancel_dashboard_*`, `address_sheet_pending`.
3. Projetar uma **única fila durável e idempotente** de envio da planilha BUYER para cada operação realmente elegível, preservando BRs em dias diferentes e evitando novas linhas por simples consulta ou exibição de ocorrência. Conciliar a regra histórica de enviar após cancelamento com a exigência mais recente do usuário: **somente os recebidos elegíveis na caixa**.
4. Somente após teste local e concordância sobre critérios, corrigir fonte(s) de disparo e handshake do servidor. Para recuperar registros históricos, montar **prévia exata de elegíveis ausentes**, jamais inserir automaticamente os 40 em lote.
5. Não alterar o envio em massa C:G/I:J da planilha central, seu controle, Return, UI de filtros ou hook que já funcionam. Testar os dois fluxos, retorno/normal e diferentes dias sem duplicar.

**Estado da investigação:** somente leituras e documentação; **nenhum valor, célula, script executável, versão de módulo ou implantação alterados**. Os contadores 70/34 e a interseção 30 são um retrato da leitura do dia 25/11 e podem mudar com novas recepções.


## 06/12/2026 — DV 1.3.85

Transportando para SP (149) identifica a rota do ponto de coleta. Caixa e Dashboard priorizam o bairro principal da AT correspondente quando preenchido e sem conflito de motorista. Sem bairro válido, preservam a consulta geográfica e, se necessário, Atualizar base. Cidade e agrupamento não comprovam bairro. Sem migração histórica ou mudança no Apps Script. Testes locais em tests/service-point.cjs e regressões de recebimento, BUYER, AT e Return. Validação no portal pendente. Base anterior 9974a7710bf0026dd9bdf35e9949bc3377c7951e.


## Dashboard 1.3.69 — 06/12/2026
TOP 15 diário, semanal e mensal com títulos a 60 graus, margem calculada e escala conforme a janela. Alteração visual no Apps Script de recebimento. Atualizar a implantação existente. Sintaxe e geometria verificadas, validação visual no portal pendente. Extensão permanece 1.3.85.

Dashboard 1.3.70 amplia apenas as laterais do painel TOP 15 em telas largas, com margem de 20 px. Mantém o ajuste interno anterior. Atualizar a implantação existente.


## 07/12/2026 — servidor 1.3.71
A aba técnica chegou à última linha disponível. Foram acrescentadas 5.000 linhas vazias. O upsert agora verifica a capacidade antes de inserir e expande em blocos de 100. Testes de capacidade e leitura diária passaram. Atualizar a implantação existente e conferir recebimentos pendentes com o SPX. Sem alteração na extensão ou cancelamento.

## 07/12/2026 — extensão 1.3.86
O diagnóstico confirmou central_health_error antes do POST com servidor 1.3.71. A lista fixa encerrava em 1.3.68. A ocupação da última linha era um risco independente e a expansão isolada não resolveu o incidente. A extensão valida a família 1.3 e capacidades, mantém conferências de campos e Dados, e retenta pendências locais do dia em lotes de até 50 a cada minuto na tela ativa. Sem alteração do servidor 1.3.71. Testes locais passaram. Conferir recuperação em cada perfil de recebimento antes da virada do dia e comparar com SPX. Não limpar armazenamento. Base anterior dad11c207e57a0bafbb15306be34b7d857ca6799.

## 16/12/2026 — Dashboard 1.3.72 e assistente 1.3.87

Em Recebimentos por data, Copiar dados usa uma cópia local da data selecionada, ordenada pelo recebimento crescente. A janela permite escolher pendentes ou todos, inclusive enviados e cancelados. Os demais filtros não restringem a cópia. Para preservar Situação, copiar C a G e I a J e colar na mesma linha inicial da aba Dados. A opção C a J inclui H vazia e exige linhas inteiramente vazias. Data da ocorrência em dd-MM-yyyy no fuso de São Paulo. Sem envio, confirmação, alteração de status ou registro de controle na cópia. Conferir duplicidade antes de enviar em massa após colagem manual.
O cabeçalho da caixa espelha a decisão do rodapé e limpa o aviso durante a troca de BR. Sem alteração da regra de decisão, cancelamento ou sincronização.
Testes locais em tests/copy-and-header.cjs e nas demais suítes. Validação visual no portal e da área de transferência real pendente. Atualizar a implantação existente de recebimento e o módulo. Base anterior 536b747aecad4b604a6fc0a73bb57c1b4864e864.

## 16/12/2026 — Dashboard 1.3.73
A janela de cópia passa a exibir diretamente apenas Copiar C a J. Permanecem a data selecionada, a escolha de pendentes ou todos e a coluna H vazia. Colar em linhas vazias a partir de C. Testes de cópia, leitura diária, filtros, ranking e cabeçalho passaram localmente. Atualizar somente a implantação de recebimento. Extensão 1.3.87 preservada.
