(() => {
  'use strict';

  const APP_MARKER = 'spxdvAssistantActive';
  const MODULE_VERSION = '1.3.87';
  const PANEL_ID = 'spxdv-attempt-panel';
  const TOGGLE_ID = 'spxdv-attempt-toggle';
  const AUTOADD_ID = 'spxdv-autoadd-notice';
  const NOTICE_ID = 'spxdv-access-notice';
  const STYLE_ID = 'spxdv-assistant-style';
  const ROUTES = ['#/generalReceiveTaskMgt/singleReceiveNew/', '#/generalReceiveTaskOps/singleReceiveNew/'];
  const REQUIRED_ALIASES = ['RESOLVE_EO', 'CANCEL_EO_REASON'];
  const ADDRESS_REASON_ID = 'ER40';
  const ADDRESS_REASON_DESC = 'Onhold with Delivery Address Issue';
  const POSITION_KEY = 'spxdv:attempt-panel-position';
  const AUTOADD_OPERATOR = 'Admin(Polygon Auto Add)';
  const AUTOADD_RETRY_DELAYS = [0, 1200, 1800, 2500, 3200];
  const SHEET_WEBAPP_URL = 'https://script.google.com/a/macros/shopee.com/s/AKfycbyYCiRSUK7r5kPeI19TFUkfgYr7WR2aCFCGMOJiZiY4rZPWu3j2eppuuMjK6pFAn_bS/exec';
  const ONHOLD_DATA_WEBAPP_URL = 'https://script.google.com/a/macros/shopee.com/s/AKfycbzVqz60x9ZBTt2dL83cxXaaHRMlqhEpU1r7AVlczQFmQSUdNGkyPUQcRsXzY17ImcbNOQ/exec';
  const RETURN_DIAG_KEY = 'spxdv:return-network-diag-v1';
  const NEIGHBOR_DIAG_KEY = 'spxdv:neighborhood-network-diag-v1';
  const NEIGHBOR_DIAG_BUTTON_ID = 'spxdv-neighborhood-diag-button';
  const NEIGHBOR_DIAG_MODAL_ID = 'spxdv-neighborhood-diag-modal';
  const GEO_DIAG_KEY = 'spxdv:geo-network-diag-v1';
  const GEO_DIAG_BUTTON_ID = 'spxdv-geo-diag-button';
  const GEO_DIAG_MODAL_ID = 'spxdv-geo-diag-modal';
  const NEIGHBOR_EXPORT_AUTO_ENABLED = false;
  const NEIGHBOR_EXPORT_REFRESH_KEY = 'spxdv:neighborhood-export-refresh-v1';
  const NEIGHBOR_EXPORT_REFRESH_MS = 10 * 60 * 1000;
  const NEIGHBOR_EXPORT_ORDER_ACCOUNTS = '51,9,81,8,82,38,62,63,10,11,50,52,13,26,56,45,59,2,41,32,24,76,16,65,33,35,22,53,37,12,44,74,75,4,80,40,25,31,85,64,7,83,28,29,39,5,48,54,6,49,70,73,67,43,55,1,23,14,21,17,3,27,18,66,30,46,71,47,42,69,68,34,36';
  const ASSIGNMENT_SEARCH_URL = 'https://spx.shopee.com.br/spx_delivery/admin/assignment/assignment_task/search/v2';
  const DASHBOARD_QUEUE_KEY = 'spxdv:dashboard-queue-v1';
  const DASHBOARD_WINDOW_NAME = 'spxdv-receiving-dashboard';
  const DASHBOARD_DB_NAME = 'spxdv-dashboard-v1';
  const DASHBOARD_DB_STORE = 'records';
  const RECEIVE_DIAG_STORAGE_KEY = 'spxdv:receive-dashboard-diag-v1';
  const RECEIVE_INBOX_KEY = 'spxdv:confirmed-receive-inbox-v1';
  const DASHBOARD_SYNC_GENERATION = '1.3.68';
  const DASHBOARD_MIGRATION_DONE_KEY = 'spxdv:dashboard-migration-v2-done';
  let dashboardDbPromise = null;
  let dashboardMigrationPromise = null;
  let centralHealthCache = { checkedAt: 0, ok: false, build: '' };
  let receiveInboxReplayTimer = null;
  let dashboardEnrichmentTimer = null;
  let dashboardEnrichmentStartTimer = null;
  let dashboardEnrichmentWakeTimer = null;
  let dashboardEnrichmentRunning = false;
  const dashboardEnrichmentRetryAt = new Map();

  if (document.documentElement.dataset[APP_MARKER] === 'true') return;
  document.documentElement.dataset[APP_MARKER] = 'true';

  const translations = new Map([
    ['cannot find address', 'Endereço não encontrado'],
    ['disaster', 'Chuva forte / Desastres naturais'],
    ['do not deliver', 'Não entregar'],
    ['incorrect/ missing verification', 'Palavra-chave incorreta ou não informada'],
    ['incorrect/missing verification', 'Palavra-chave incorreta ou não informada'],
    ['insufficient time', 'Motorista não teve tempo de entregar'],
    ['insufficient vehicle capacity', 'Não coube no veículo'],
    ['office closed', 'Comércio fechado'],
    ['parcel damaged, cannot attempt', 'Item danificado'],
    ['parcel damaged', 'Item danificado'],
    ['damaged parcel', 'Item danificado'],
    ['parcel lost', 'Item perdido'],
    ['lost parcel', 'Item perdido'],
    ['recipient change location', 'Mudança de endereço'],
    ['recipient reject', 'Recusado por terceiros'],
    ['recipient unavailable for parcel', 'Ausente'],
    ['reject - buyers change their mind', 'Rejeitado pelo comprador'],
    ['risky area of delivery', 'Área de risco'],
    ['robbery/assault', 'Roubo/Assalto'],
    ['robbery attempt', 'Tentativa de roubo/assalto'],
    ['attempted robbery/assault', 'Tentativa de roubo/assalto'],
    ['theft', 'Roubo/Assalto'],
    ['unforeseen circumstances', 'Motorista desistiu da rota'],
    ['vehicle breakdown', 'Problemas Mecânicos'],
    ['wrongly assigned', 'Fora de Rota'],
    ['out of route', 'Fora de Rota'],
    ['out of the route', 'Fora de Rota'],
    ['driver gave up on the route', 'Motorista desistiu da rota'],
    ['app/internet failure', 'Problemas com internet/app'],
    ['address incorrect', 'Endereço incorreto'],
    ['incorrect address', 'Endereço incorreto'],
    ['incomplete address', 'Endereço incompleto'],
    ['customer unreachable', 'Não foi possível contatar o destinatário'],
    ['recipient unreachable', 'Não foi possível contatar o destinatário'],
    ['customer not at home', 'Destinatário ausente'],
    ['recipient not at home', 'Destinatário ausente'],
    ['customer refused', 'Recusado pelo destinatário'],
    ['recipient refused', 'Recusado pelo destinatário'],
    ['customer requested reschedule', 'Destinatário solicitou reagendamento'],
    ['delivery rescheduled', 'Entrega reagendada'],
    ['bad weather', 'Condições climáticas adversas'],
    ['traffic jam', 'Congestionamento'],
    ['road blocked', 'Via bloqueada'],
    ['no access to location', 'Sem acesso ao local'],
    ['accident', 'Acidente'],
    ['driver accident', 'Acidente com o motorista'],
    ['security issue', 'Problema de segurança'],
    ['cash on delivery issue', 'Problema no pagamento na entrega'],
    ['incorrect otp', 'Código de confirmação incorreto'],
    ['missing otp', 'Código de confirmação não informado']
  ]);
  const validReasons = new Set([
    'endereco nao encontrado',
    'palavra-chave incorreta ou nao informada',
    'comercio fechado',
    'recusado por terceiros',
    'ausente'
  ]);
  const finalReasons = new Set(['nao entregar', 'mudanca de endereco', 'rejeitado pelo comprador']);

  let currentShipment = '';
  let currentRequest = 0;
  let authorized = false;
  let monitor = null;
  let collapsed = false;
  let diagnosticView = false;
  let lastObservedUrl = location.href;
  let shipmentKeyListenerInstalled = false;
  let currentOperatorLogin = '';
  let neighborhoodExportRefreshPromise = null;
  const autoCancelledAddress = new Set();
  const assignmentAgencyCache = new Map();
  const confirmedReceiveSeen = new Set();
  const CANCELLED_ADDRESS_KEY = 'spxdv:cancelled-address-v1';
  const dashboardOccurrenceInFlight = new Map();
  const addressDashboardSnapshots = new Map();
  const receivedAtByShipment = new Map();
  const latestOccurrenceByShipment = new Map();
  const RECEIVE_CAPTURE_RETRY_DELAYS = [600, 1400, 2800, 5000, 10000];

  function readCancelledAddressState() {
    try {
      const raw = JSON.parse(sessionStorage.getItem(CANCELLED_ADDRESS_KEY) || '{}');
      const now = Date.now();
      const clean = {};
      for (const [shipmentId, timestamp] of Object.entries(raw || {})) {
        if (now - Number(timestamp || 0) < 30 * 60 * 1000) clean[shipmentId] = Number(timestamp);
      }
      sessionStorage.setItem(CANCELLED_ADDRESS_KEY, JSON.stringify(clean));
      return clean;
    } catch {
      return {};
    }
  }

  function markAddressCancelled(shipmentId) {
    if (!shipmentId) return;
    const state = readCancelledAddressState();
    state[shipmentId] = Date.now();
    try { sessionStorage.setItem(CANCELLED_ADDRESS_KEY, JSON.stringify(state)); } catch {}
  }

  function isAddressCancelled(shipmentId) {
    if (!shipmentId) return false;
    return Boolean(readCancelledAddressState()[shipmentId]);
  }

  function dataSheetOccurrenceKey(shipmentId, occurrenceTimestamp) {
    const shipment = String(shipmentId || '').trim().toUpperCase();
    const timestamp = Math.floor(Number(occurrenceTimestamp || 0));
    return shipment && timestamp ? shipment + '|' + timestamp : '';
  }

  function saoPauloDay(value = Date.now()) {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date(Number(value) || Date.now()));
  }

  function readLegacyDashboardQueue() {
    try {
      const parsed = JSON.parse(localStorage.getItem(DASHBOARD_QUEUE_KEY) || '{}');
      const store = parsed && typeof parsed === 'object' ? parsed : {};
      if (!store.records || typeof store.records !== 'object' || Array.isArray(store.records)) store.records = {};
      return store;
    } catch {
      return { records: {} };
    }
  }

  function openDashboardDb() {
    if (dashboardDbPromise) return dashboardDbPromise;
    dashboardDbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DASHBOARD_DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(DASHBOARD_DB_STORE)) {
          db.createObjectStore(DASHBOARD_DB_STORE, { keyPath: 'key' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Falha ao abrir o banco do Dashboard.'));
    });
    return dashboardDbPromise;
  }

  function dashboardDbRequest(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Falha no banco do Dashboard.'));
    });
  }

  async function dashboardDbGetAll() {
    const db = await openDashboardDb();
    const tx = db.transaction(DASHBOARD_DB_STORE, 'readonly');
    return await dashboardDbRequest(tx.objectStore(DASHBOARD_DB_STORE).getAll());
  }

  async function dashboardDbGet(key) {
    const db = await openDashboardDb();
    const tx = db.transaction(DASHBOARD_DB_STORE, 'readonly');
    return await dashboardDbRequest(tx.objectStore(DASHBOARD_DB_STORE).get(key));
  }

  async function dashboardDbPut(record) {
    const db = await openDashboardDb();
    const tx = db.transaction(DASHBOARD_DB_STORE, 'readwrite');
    await dashboardDbRequest(tx.objectStore(DASHBOARD_DB_STORE).put(record));
    return true;
  }

  async function dashboardDbDelete(key) {
    const db = await openDashboardDb();
    const tx = db.transaction(DASHBOARD_DB_STORE, 'readwrite');
    await dashboardDbRequest(tx.objectStore(DASHBOARD_DB_STORE).delete(key));
  }

  function isUsefulNeighborhood(value) {
    const name = String(value || '').trim();
    return Boolean(name && normalize(name) !== 'atualizar base');
  }

  function dashboardNeedsEnrichment(record) {
    // Tanto LMHub normal quanto Return devem ter 3PL resolvida pela AT correta.
    // Na ausência de vínculo real do Return, não inventamos a agência.
    return !isUsefulNeighborhood(record?.neighborhood) ||
      !String(record?.agency || '').trim();
  }

  function mergeDashboardRecord(previous, incoming) {
    const now = Date.now();
    const receivedAt = Number(previous?.received_at || incoming?.received_at || incoming?.captured_at || now);
    return {
      ...(previous || {}),
      ...(incoming || {}),
      key: String(incoming?.key || previous?.key || ''),
      shipment_id: String(incoming?.shipment_id || previous?.shipment_id || '').trim().toUpperCase(),
      operator_login: String(previous?.operator_login || incoming?.operator_login || '').trim().toLowerCase(),
      received_at: receivedAt,
      received_day: String(previous?.received_day || incoming?.received_day || saoPauloDay(receivedAt)),
      captured_at: Number(previous?.captured_at || incoming?.captured_at || receivedAt),
      agency: String(incoming?.agency || previous?.agency || '').trim(),
      neighborhood: isUsefulNeighborhood(incoming?.neighborhood)
        ? String(incoming.neighborhood).trim()
        : String(previous?.neighborhood || incoming?.neighborhood || '').trim(),
      updated_at: now,
      status: String(previous?.status || incoming?.status || 'captured')
    };
  }

  function ensureDashboardMigration() {
    if (dashboardMigrationPromise) return dashboardMigrationPromise;

    dashboardMigrationPromise = (async () => {
      try {
        if (localStorage.getItem(DASHBOARD_MIGRATION_DONE_KEY) === '1') return;
      } catch {}

      const legacy = Object.values(readLegacyDashboardQueue().records || {}).filter(Boolean);
      if (!legacy.length) {
        try { localStorage.setItem(DASHBOARD_MIGRATION_DONE_KEY, '1'); } catch {}
        return;
      }

      const existing = await dashboardDbGetAll();
      const byKey = new Map(existing.map(item => [String(item?.key || ''), item]));

      for (const record of legacy) {
        const key = String(record?.key || dataSheetOccurrenceKey(record?.shipment_id, record?.occurrence_timestamp)).trim();
        if (!key || byKey.has(key)) continue;

        const merged = mergeDashboardRecord(null, { ...record, key });
        await dashboardDbPut(merged);
        byKey.set(key, merged);
      }

      try { localStorage.setItem(DASHBOARD_MIGRATION_DONE_KEY, '1'); } catch {}
    })().catch(error => {
      console.warn('[SPX-DV] Migração do Dashboard não concluída', error);
      try { localStorage.removeItem(DASHBOARD_MIGRATION_DONE_KEY); } catch {}
    });

    return dashboardMigrationPromise;
  }

  async function readDashboardQueue() {
    try {
      await ensureDashboardMigration();
      const records = await dashboardDbGetAll();
      const today = saoPauloDay();
      const result = {};
      for (const record of records) {
        if (!record?.key) continue;
        if (record.status === 'confirmed' && record.received_day && record.received_day !== today) {
          await dashboardDbDelete(record.key);
          continue;
        }
        result[record.key] = record;
      }
      return { version: 2, records: result };
    } catch (error) {
      console.warn('[SPX-DV] IndexedDB indisponível; usando fila local antiga', error);
      return readLegacyDashboardQueue();
    }
  }


  function readConfirmedReceiveInbox() {
    try {
      const parsed = JSON.parse(localStorage.getItem(RECEIVE_INBOX_KEY) || '{}');
      const records = parsed && typeof parsed === 'object' ? parsed : {};
      const clean = {};
      const now = Date.now();

      for (const [key, record] of Object.entries(records)) {
        if (!record || typeof record !== 'object') continue;
        const receivedAt = Number(record.received_at || record.created_at || 0);
        if (!receivedAt || now - receivedAt > 3 * 24 * 60 * 60 * 1000) continue;
        clean[key] = record;
      }

      if (Object.keys(clean).length !== Object.keys(records).length) {
        localStorage.setItem(RECEIVE_INBOX_KEY, JSON.stringify(clean));
      }

      return clean;
    } catch {
      return {};
    }
  }

  function writeConfirmedReceiveInbox(records) {
    try {
      localStorage.setItem(RECEIVE_INBOX_KEY, JSON.stringify(records || {}));
      return true;
    } catch {
      return false;
    }
  }

  function persistConfirmedReceiveReceipt(receiveKey, shipmentId, operatorLogin, receivedAt) {
    const key = String(receiveKey || '').trim();
    const shipment = String(shipmentId || '').trim().toUpperCase();
    if (!key || !shipment) return false;

    const timestamp = Number(receivedAt || Date.now());
    const records = readConfirmedReceiveInbox();
    const previous = records[key] && typeof records[key] === 'object' ? records[key] : {};

    records[key] = {
      ...previous,
      receive_key: key,
      shipment_id: shipment,
      operator_login: String(operatorLogin || previous.operator_login || '').trim().toLowerCase(),
      received_at: Number(previous.received_at || timestamp),
      received_day: String(previous.received_day || saoPauloDay(timestamp)),
      created_at: Number(previous.created_at || Date.now()),
      last_seen_at: Date.now()
    };

    const saved = writeConfirmedReceiveInbox(records);
    if (saved) {
      receiveDiagPush('receive_receipt_persisted', {
        shipment_id: shipment,
        receive_key: key,
        received_at: records[key].received_at
      });
    }
    return saved;
  }

  function removeConfirmedReceiveReceipt(receiveKey) {
    const key = String(receiveKey || '').trim();
    if (!key) return false;

    const records = readConfirmedReceiveInbox();
    if (!records[key]) return true;
    delete records[key];
    return writeConfirmedReceiveInbox(records);
  }

  function confirmedReceiveInboxToday(limit = 50) {
    const today = saoPauloDay();
    return Object.values(readConfirmedReceiveInbox())
      .filter(record => {
        if (!record || typeof record !== 'object') return false;
        const receivedAt = Number(record.received_at || 0);
        const day = String(record.received_day || (receivedAt ? saoPauloDay(receivedAt) : ''));
        return day === today;
      })
      .sort((a, b) => Number(a.received_at || 0) - Number(b.received_at || 0))
      .slice(0, Math.max(1, Math.min(100, Number(limit) || 50)));
  }

  function replayConfirmedReceiveInbox(limit = 50) {
    const records = confirmedReceiveInboxToday(limit);
    if (!records.length) {
      receiveDiagPush('receive_inbox_replay_empty', { day: saoPauloDay() });
      return 0;
    }

    let queued = 0;
    records.forEach(record => {
      const shipmentId = String(record?.shipment_id || '').trim().toUpperCase();
      const receiveKey = String(record?.receive_key || '').trim();
      if (!shipmentId || !receiveKey || confirmedReceiveSeen.has(receiveKey)) return;

      confirmedReceiveSeen.add(receiveKey);
      queued += 1;

      receiveDiagPush('receive_inbox_replay_queued', {
        shipment_id: shipmentId,
        receive_key: receiveKey,
        received_at: Number(record?.received_at || 0)
      });

      queueConfirmedReceive(
        shipmentId,
        String(record?.operator_login || '').trim().toLowerCase(),
        Number(record?.received_at || Date.now()),
        receiveKey
      );
    });

    return queued;
  }

  function receiveDiagRead() {
    try {
      const parsed = JSON.parse(localStorage.getItem(RECEIVE_DIAG_STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function receiveDiagPush(stage, data = {}) {
    try {
      const list = receiveDiagRead();
      list.unshift({ at: new Date().toISOString(), stage: String(stage || ''), ...data });
      localStorage.setItem(RECEIVE_DIAG_STORAGE_KEY, JSON.stringify(list.slice(0, 80)));
    } catch {}
  }

  function receiveDiagText() {
    let hook = {};
    try { hook = JSON.parse(localStorage.getItem('spxdv:receive-hook-diag-v1') || '{}') || {}; } catch {}
    const inbox = confirmedReceiveInboxToday(100);
    return JSON.stringify({ version: MODULE_VERSION, page: location.href, hook, inbox, main: receiveDiagRead() }, null, 2);
  }

  function exportScan() {
    try {
      const panel = document.getElementById(PANEL_ID);
      const br = String(panel?.dataset.shipmentId || currentShipment || '').toUpperCase();
      const scan = window.__SPX_DV_SCAN_SNAPSHOT__?.() || JSON.parse(localStorage.getItem('spxdv:scan-v1') || '{"entries":[]}');
      const report = { schema: 1, version: MODULE_VERSION, exported_at: new Date().toISOString(),
        selected_br: br, scope: 'Últimas 40 respostas relevantes desta sessão/origem; pode conter outros BRs',
        dashboard: JSON.parse(receiveDiagText()), network: scan, return_summary: getReturnDiagnostics() };
      const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = 'SPX-DV-diagnostico-' + (br || 'sessao') + '-' + Date.now() + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (error) { alert('Não foi possível exportar: ' + String(error.message || error)); }
  }
  document.addEventListener('click', event => {
    if (event.target.closest?.('[data-export-scan]')) exportScan();
    if (authorized && isTargetRoute() && event.target.closest?.('[data-recover-intercept]')) {
      const file = document.createElement('input');
      file.type = 'file'; file.accept = '.json,application/json';
      file.onchange = async () => {
        try {
          if (!file.files?.[0]) return;
          const report = JSON.parse(await file.files[0].text());
          if (!/^BR[A-Z0-9]+$/.test(report.selected_br || '') ||
              !replayInterceptEntries(report.network?.entries, report.selected_br)) {
            showNotice('O diagnóstico não contém a bipagem ER14 desse BR.');
          } else showNotice('Bipagem localizada. Conferindo o recebimento no rastreio para o Dash.');
        } catch { showNotice('Não foi possível ler o diagnóstico.'); }
      };
      file.click();
    }
  });

  function renderReceiveDiagnostics() {
    const panel = document.getElementById(PANEL_ID);
    const body = panel?.querySelector('.body');
    if (!panel || !body) return;

    let hook = {};
    try { hook = JSON.parse(localStorage.getItem('spxdv:receive-hook-diag-v1') || '{}') || {}; } catch {}

    const rows = receiveDiagRead().slice(0, 30).map(item =>
      '<div style="padding:7px 0;border-top:1px solid #334155">' +
      '<b>' + escapeHtml(item.stage || '') + '</b>' +
      '<div style="font-size:11px;color:#cbd5e1">' + escapeHtml(item.at || '') + '</div>' +
      '<div style="font-size:11px;word-break:break-word">' + escapeHtml(JSON.stringify(item)) + '</div></div>'
    ).join('');

    body.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">' +
      '<strong>DIAGNÓSTICO DO DASHBOARD</strong>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
      '<button type="button" data-export-scan style="border:1px solid #fb923c;border-radius:7px;background:#111827;color:#fff;padding:6px 9px;cursor:pointer">Baixar diagnóstico</button>' +
      '<button type="button" data-recover-intercept>Recuperar Não entregar</button>' +
      '<button type="button" data-copy-receive-diag style="border:1px solid #fb923c;border-radius:7px;background:#111827;color:#fff;padding:6px 9px;cursor:pointer">Copiar</button>' +
      '<button type="button" data-retry-receive-sync style="border:1px solid #22c55e;border-radius:7px;background:#052e16;color:#dcfce7;padding:6px 9px;cursor:pointer">Reenviar novos</button>' +
      '<button type="button" data-clear-receive-diag style="border:1px solid #64748b;border-radius:7px;background:#111827;color:#fff;padding:6px 9px;cursor:pointer">Limpar</button>' +
      '<button type="button" data-diag-back style="border:1px solid #fed7aa;border-radius:7px;background:#111827;color:#fff;padding:6px 9px;cursor:pointer">Voltar</button>' +
      '</div></div>' +
      '<div style="padding:8px;border:1px solid #475569;border-radius:8px;background:#050505;font-size:11px;line-height:1.45">' +
      '<div><b>Hook carregado:</b> ' + escapeHtml(hook.loaded_at || 'não detectado') + '</div>' +
      '<div><b>fetch patch:</b> ' + escapeHtml(String(Boolean(hook.fetch_patched))) + '</div>' +
      '<div><b>XHR patch:</b> ' + escapeHtml(String(Boolean(hook.xhr_patched))) + '</div>' +
      '<div><b>Performance observer:</b> ' + escapeHtml(String(Boolean(hook.performance_observer))) + '</div>' +
      '<div><b>Hits do endpoint:</b> ' + escapeHtml(String(Number(hook.target_hits || 0))) + '</div>' +
      '<div><b>Eventos publicados:</b> ' + escapeHtml(String(Number(hook.published || 0))) + '</div>' +
      '<div><b>Último alvo:</b> ' + escapeHtml(JSON.stringify(hook.last_target || {})) + '</div>' +
      '<div style="margin-top:8px"><b>Últimos POSTs in-station:</b></div>' +
      '<pre style="white-space:pre-wrap;word-break:break-word;color:#cbd5e1">' + escapeHtml(JSON.stringify((hook.posts || []).slice(0, 10), null, 2)) + '</pre>' +
      '<div><b>Últimos recursos in-station:</b></div>' +
      '<pre style="white-space:pre-wrap;word-break:break-word;color:#cbd5e1">' + escapeHtml(JSON.stringify((hook.resources || []).slice(0, 10), null, 2)) + '</pre>' +
      '</div>' +
      '<div style="margin-top:8px">' + (rows || '<div class="message">Nenhum estágio registrado no módulo principal.</div>') + '</div>';
  }

  async function saveDashboardRecord(payload) {
    const key = dataSheetOccurrenceKey(payload?.shipment_id, payload?.occurrence_timestamp);
    if (!key) return false;

    const receivedAt = Number(payload?.received_at || Date.now());
    const incoming = {
      ...payload,
      key,
      received_at: receivedAt,
      received_day: saoPauloDay(receivedAt),
      captured_at: receivedAt,
      updated_at: Date.now(),
      status: 'captured',
      central_sync: 'pending',
      sync_generation: DASHBOARD_SYNC_GENERATION
    };

    try {
      await ensureDashboardMigration();
      const previous = await dashboardDbGet(key);
      await dashboardDbPut(mergeDashboardRecord(previous, incoming));
      receiveDiagPush('local_saved', {
        shipment_id: incoming.shipment_id,
        occurrence_timestamp: incoming.occurrence_timestamp,
        received_at: incoming.received_at
      });
      const centralConfirmed = await sendCentralDashboard(incoming);
      try {
        const saved = await dashboardDbGet(key);
        if (saved) {
          await dashboardDbPut({
            ...saved,
            central_sync: centralConfirmed ? 'synced' : 'pending',
            central_synced_at: centralConfirmed ? Date.now() : Number(saved?.central_synced_at || 0)
          });
        }
      } catch {}
      return centralConfirmed;
    } catch (error) {
      console.warn('[SPX-DV] Não foi possível salvar no IndexedDB; usando fallback local', error);
      try {
        const legacy = readLegacyDashboardQueue();
        const previous = legacy.records[key] && typeof legacy.records[key] === 'object' ? legacy.records[key] : {};
        legacy.records[key] = mergeDashboardRecord(previous, incoming);
        localStorage.setItem(DASHBOARD_QUEUE_KEY, JSON.stringify(legacy));
        receiveDiagPush('local_saved_fallback', {
          shipment_id: incoming.shipment_id,
          occurrence_timestamp: incoming.occurrence_timestamp,
          received_at: incoming.received_at
        });
        const centralConfirmed = await sendCentralDashboard(incoming);
        try {
          const latest = readLegacyDashboardQueue();
          if (latest.records[key]) {
            latest.records[key] = {
              ...latest.records[key],
              central_sync: centralConfirmed ? 'synced' : 'pending',
              central_synced_at: centralConfirmed ? Date.now() : Number(latest.records[key]?.central_synced_at || 0)
            };
            localStorage.setItem(DASHBOARD_QUEUE_KEY, JSON.stringify(latest));
          }
        } catch {}
        return centralConfirmed;
      } catch {
        return false;
      }
    }
  }

  async function clearConfirmedDashboardRecords(day = saoPauloDay()) {
    let removed = 0;
    try {
      await ensureDashboardMigration();
      const records = await dashboardDbGetAll();
      for (const record of records) {
        if (record?.status !== 'confirmed') continue;
        if (String(record?.received_day || '') !== String(day || '')) continue;
        await dashboardDbDelete(record.key);
        removed += 1;
      }
      return removed;
    } catch {
      const legacy = readLegacyDashboardQueue();
      for (const [key, record] of Object.entries(legacy.records || {})) {
        if (record?.status !== 'confirmed') continue;
        if (String(record?.received_day || '') !== String(day || '')) continue;
        delete legacy.records[key];
        removed += 1;
      }
      if (removed) {
        try { localStorage.setItem(DASHBOARD_QUEUE_KEY, JSON.stringify(legacy)); } catch {}
      }
      return removed;
    }
  }

  function requestCentralJsonp(view, params = {}, timeoutMs = 6500) {
    if (!ONHOLD_DATA_WEBAPP_URL) return Promise.resolve(null);

    return new Promise(resolve => {
      const suffix = String(Date.now()) + '_' + Math.random().toString(36).slice(2, 9);
      const callbackName = '__spxDvCentral_' + suffix;
      const script = document.createElement('script');
      let finished = false;

      const finish = value => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        try { script.remove(); } catch {}
        try { delete window[callbackName]; } catch {}
        resolve(value && typeof value === 'object' ? value : null);
      };

      window[callbackName] = result => finish(result);
      const timer = window.setTimeout(
        () => finish(null),
        Math.max(1800, Number(timeoutMs) || 6500)
      );

      const query = new URLSearchParams({
        view: String(view || ''),
        callback: callbackName,
        _: String(Date.now())
      });
      Object.entries(params || {}).forEach(([key, value]) => {
        query.set(key, String(value ?? ''));
      });

      script.async = true;
      script.src = ONHOLD_DATA_WEBAPP_URL + '?' + query.toString();
      script.onerror = () => finish(null);
      script.onload = () => {
        // Callback JSONP roda antes do evento load. Se não rodou, a resposta
        // provavelmente veio de implantação antiga/redirecionamento/login.
        window.setTimeout(() => finish(null), 0);
      };
      (document.head || document.documentElement).appendChild(script);
    });
  }

  // Revisões do servidor 1.3 compartilham o protocolo. Conferir também as capacidades.
  function dashboardSupports(build, minimum) {
    const match = /^1\.3\.(\d+)$/.exec(String(build || ''));
    return Boolean(match && Number(match[1]) >= minimum);
  }

  async function ensureCentralHealth(force = false) {
    const now = Date.now();
    const cacheTtl = centralHealthCache.ok ? 60000 : 3000;
    if (!force && now - Number(centralHealthCache.checkedAt || 0) < cacheTtl) {
      return Boolean(centralHealthCache.ok);
    }

    const result = await requestCentralJsonp('health', {}, 5000);
    const ok = Boolean(
      result?.ok &&
      dashboardSupports(result?.build, 65) &&
      result?.capabilities?.dashboard_post === true &&
      result?.capabilities?.dashboard_check === true &&
      result?.capabilities?.dashboard_data === true
    );

    centralHealthCache = {
      checkedAt: now,
      ok,
      build: String(result?.build || '')
    };

    receiveDiagPush(ok ? 'central_health_ok' : 'central_health_error', {
      build: centralHealthCache.build,
      dashboard_post: Boolean(result?.capabilities?.dashboard_post),
      dashboard_check: Boolean(result?.capabilities?.dashboard_check)
    });

    return ok;
  }

  async function postCentralDashboardPayload(payload, timeoutMs = 12000) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), Math.max(4000, Number(timeoutMs) || 12000));

    try {
      await fetch(ONHOLD_DATA_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        credentials: 'include',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({
          ...payload,
          action: 'dashboard_upsert'
        }),
        keepalive: true,
        signal: controller.signal
      });
      return true;
    } catch (error) {
      receiveDiagPush('central_post_transport_error', {
        shipment_id: payload?.shipment_id || '',
        error: String(error?.message || error || '')
      });
      return false;
    } finally {
      clearTimeout(timer);
    }
  }

  async function checkCentralDashboardOccurrence(occurrenceKey, verifyDataAgency = false) {
    if (!occurrenceKey) return null;
    return await requestCentralJsonp('dashboard_check', {
      occurrence_key: occurrenceKey,
      ...(verifyDataAgency ? { check_data_agency: '1' } : {})
    }, 5500);
  }

  async function sendCentralDashboard(payload, action = 'dashboard_upsert') {
    if (!payload) return false;

    receiveDiagPush('central_send_start', {
      action,
      shipment_id: payload?.shipment_id || '',
      records: Array.isArray(payload?.records) ? payload.records.length : 0
    });

    if (action !== 'dashboard_upsert') {
      receiveDiagPush('central_send_error', {
        action,
        shipment_id: payload?.shipment_id || '',
        error: 'Ação central não suportada no fluxo atual'
      });
      return false;
    }

    const occurrenceKey = dataSheetOccurrenceKey(
      payload?.shipment_id,
      payload?.occurrence_timestamp
    );
    if (!occurrenceKey) {
      receiveDiagPush('central_send_error', {
        action,
        shipment_id: payload?.shipment_id || '',
        error: 'occurrence_key inválida'
      });
      return false;
    }

    if (!await ensureCentralHealth()) {
      receiveDiagPush('central_send_error', {
        action,
        shipment_id: payload?.shipment_id || '',
        error: 'Implantação do Web App sem health/dashboard_check compatível'
      });
      return false;
    }

    let lastFieldsMismatch = null;
    for (const delay of [0, 900, 2200]) {
      if (delay) await sleep(delay);

      await postCentralDashboardPayload(payload);

      for (const checkDelay of [250, 700, 1400]) {
        if (checkDelay) await sleep(checkDelay);
        const expectedAgency = String(payload?.agency || '').trim();
        const needsDataVerify = Boolean(payload?.repair_confirmed_fields &&
          payload?.agency_verified_by_at && expectedAgency);
        const check = await checkCentralDashboardOccurrence(occurrenceKey, needsDataVerify);
        const hasOccurrence = Boolean(
          check?.ok && check?.found &&
          String(check?.occurrence_key || '') === occurrenceKey &&
          String(check?.shipment_id || '').toUpperCase() === String(payload?.shipment_id || '').toUpperCase()
        );
        // Compatibilidade temporária: no build 1.3.65 só havia leitura da chave.
        const hasFieldReadback = dashboardSupports(check?.build || centralHealthCache.build, 66);
        const expectedNeighborhood = String(payload?.neighborhood || '').trim();
        const agencyMatches = !hasFieldReadback || !expectedAgency ||
          String(check?.agency || '').trim().toUpperCase() === expectedAgency.toUpperCase();
        const neighborhoodMatches = !hasFieldReadback || !isUsefulNeighborhood(expectedNeighborhood) ||
          normalize(check?.neighborhood) === normalize(expectedNeighborhood);
        // Em 1.3.68, reparar BR já ENVIADO exige G conferida na aba Dados.
        const dataAgencyMatches = !needsDataVerify ||
          String(check?.status || '').toLowerCase() !== 'confirmed' ||
          !dashboardSupports(check?.build || centralHealthCache.build, 68) ||
          (Boolean(check?.data_agency_verified) &&
            String(check?.data_agency || '').trim().toUpperCase() === expectedAgency.toUpperCase());
        if (hasOccurrence && (!agencyMatches || !neighborhoodMatches || !dataAgencyMatches)) {
          lastFieldsMismatch = {
            expected_agency: expectedAgency,
            actual_agency: String(check?.agency || ''),
            expected_neighborhood: expectedNeighborhood,
            actual_neighborhood: String(check?.neighborhood || ''),
            data_agency_verified: Boolean(check?.data_agency_verified),
            actual_data_agency: String(check?.data_agency || '')
          };
        }
        if (hasOccurrence && agencyMatches && neighborhoodMatches && dataAgencyMatches) {
          receiveDiagPush('central_send_confirmed', {
            action,
            shipment_id: payload?.shipment_id || '',
            occurrence_key: occurrenceKey,
            status: String(check?.status || ''),
            build: String(check?.build || centralHealthCache.build || ''),
            received_day: String(check?.received_day || ''),
            today: String(check?.today || ''),
            visible_today: Boolean(check?.visible_today),
            fields_verified: hasFieldReadback,
            data_agency_verified: needsDataVerify && String(check?.status || '').toLowerCase() === 'confirmed'
              ? Boolean(check?.data_agency_verified)
              : null
          });
          return true;
        }
      }
    }

    receiveDiagPush('central_send_error', {
      action,
      shipment_id: payload?.shipment_id || '',
      occurrence_key: occurrenceKey,
      error: lastFieldsMismatch ? 'POST não confirmou os campos Bairro/3PL' : 'POST enviado, mas o read-back não encontrou a ocorrência',
      ...(lastFieldsMismatch || {})
    });
    return false;
  }

  async function markLocalDashboardCentralSync(record, synced) {
    const key = String(record?.key || dataSheetOccurrenceKey(record?.shipment_id, record?.occurrence_timestamp)).trim();
    if (!key) return false;

    try {
      await ensureDashboardMigration();
      const current = await dashboardDbGet(key);
      if (!current) return false;
      await dashboardDbPut({
        ...current,
        central_sync: synced ? 'synced' : 'pending',
        central_synced_at: synced ? Date.now() : Number(current?.central_synced_at || 0)
      });
      return true;
    } catch {
      try {
        const legacy = readLegacyDashboardQueue();
        if (!legacy.records[key]) return false;
        legacy.records[key] = {
          ...legacy.records[key],
          central_sync: synced ? 'synced' : 'pending',
          central_synced_at: synced ? Date.now() : Number(legacy.records[key]?.central_synced_at || 0)
        };
        localStorage.setItem(DASHBOARD_QUEUE_KEY, JSON.stringify(legacy));
        return true;
      } catch {
        return false;
      }
    }
  }

  let dashboardResyncRunning = null;
  function syncLocalDashboardToCentral(limit = 10) {
    if (!dashboardResyncRunning) {
      dashboardResyncRunning = syncDashboardBatch(limit).finally(() => {
        dashboardResyncRunning = null;
      });
    }
    return dashboardResyncRunning;
  }

  async function syncDashboardBatch(limit) {
    try {
      const store = await readDashboardQueue();
      const today = saoPauloDay();
      const maxRecords = Math.max(1, Math.min(50, Number(limit) || 10));

      const records = Object.values(store.records || {})
        .filter(record => {
          if (!record || typeof record !== 'object' || record.central_sync !== 'pending') return false;

          const receivedAt = Number(record.received_at || record.captured_at || 0);
          const recordDay = String(
            record.received_day ||
            (receivedAt > 0 ? saoPauloDay(receivedAt) : '')
          );

          return recordDay === today;
        })
        .sort((a, b) => Number(a.received_at || a.captured_at || 0) - Number(b.received_at || b.captured_at || 0))
        .slice(0, maxRecords);

      if (!records.length) {
        receiveDiagPush('local_resync_empty', {
          generation: DASHBOARD_SYNC_GENERATION,
          day: today
        });
        return true;
      }

      if (!await ensureCentralHealth(true)) return false;

      receiveDiagPush('local_resync_start', {
        records: records.length,
        generation: DASHBOARD_SYNC_GENERATION,
        original_generations: [...new Set(records.map(record => String(record?.sync_generation || 'legacy')))],
        day: today
      });

      for (const record of records) {
        const sent = await sendCentralDashboard(record, 'dashboard_upsert');
        if (!sent) {
          await markLocalDashboardCentralSync(record, false);
          receiveDiagPush('local_resync_stopped', {
            shipment_id: record.shipment_id || '',
            original_generation: String(record?.sync_generation || 'legacy')
          });
          return false;
        }
        await markLocalDashboardCentralSync(record, true);
      }

      receiveDiagPush('local_resync_done', {
        records: records.length,
        ok: true,
        day: today
      });
      return true;
    } catch (error) {
      receiveDiagPush('local_resync_error', { error: String(error?.message || error || '') });
      return false;
    }
  }

  function dashboardStatusLabel(status) {
    if (status === 'confirmed') return 'Confirmado';
    if (status === 'sending') return 'Enviando';
    if (status === 'failed') return 'Pendente';
    return 'Capturado';
  }

  function openReceivingDashboard() {
    // Não fazemos ressincronização automática ao abrir o Dashboard.
    // Isso evita dezenas/centenas de JSONPs pendentes mantendo a aba em carregamento.
    const url = ONHOLD_DATA_WEBAPP_URL +
      '?view=dashboard&build=' + encodeURIComponent(MODULE_VERSION) +
      '&_=' + Date.now();
    const tab = window.open(url, DASHBOARD_WINDOW_NAME);
    if (!tab) {
      alert('Permita pop-ups para abrir o Dashboard de Recebimento.');
    }
  }

  function isTargetRoute() {
    return location.origin === 'https://spx.shopee.com.br' &&
      ROUTES.some(route => location.hash.startsWith(route) || location.hash === route.slice(0, -1));
  }

  function normalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  async function fetchJson(url, options = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(url, {
        ...options,
        credentials: 'include',
        cache: 'no-store',
        headers: { accept: 'application/json, text/plain, */*', ...(options.headers || {}) },
        signal: controller.signal
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || data?.retcode !== 0) throw new Error(data?.message || `Falha HTTP ${response.status}`);
      return data;
    } finally {
      clearTimeout(timeout);
    }
  }


  function pageShipmentId() {
    return String(location.href).match(/BR[A-Z0-9]{8,}/i)?.[0]?.toUpperCase() || '';
  }

  function collectReturnDiagnosticHints(value, path = '', out = [], depth = 0) {
    if (!value || typeof value !== 'object' || depth > 14 || out.length >= 100) return out;

    for (const [key, child] of Object.entries(value)) {
      if (out.length >= 100) break;
      const nextPath = path ? path + '.' + key : key;

      if (child && typeof child === 'object') {
        collectReturnDiagnosticHints(child, nextPath, out, depth + 1);
        continue;
      }

      const nk = normalize(key);
      const sv = String(child ?? '');
      const nv = normalize(sv);

      if (
        /status|state|event|message|desc|description|title|reason|remark|time|date|created|updated|operator|staff|return|retorno|lmhub/.test(nk) ||
        /return_lmhub|retorno_lmhub|devolucao em espera|comercio fechado|retornando/.test(nv)
      ) {
        out.push({ path: nextPath, value: sv.slice(0, 260) });
      }
    }

    return out;
  }

  function diagnosticExcerpt(text) {
    const raw = String(text || '');
    const match = raw.match(/retorno[_\s-]*lmhub[_\s-]*em[_\s-]*espera|return[_\s-]*lmhub[_\s-]*(?:onhold|on[_\s-]*hold)|devolu[cç][aã]o\s+em\s+espera|com[eé]rcio\s+fechado|retorno[_\s-]*lmhub[_\s-]*retornando/i);
    if (!match) return '';
    const start = Math.max(0, Number(match.index || 0) - 220);
    const end = Math.min(raw.length, Number(match.index || 0) + 520);
    return raw.slice(start, end);
  }

  function isNeighborhoodSourceRoute() {
    return location.origin === 'https://spx.shopee.com.br' &&
      location.hash.startsWith('#/exceptionOnholdList');
  }

  function isGeoSourceRoute() {
    return location.origin === 'https://spx.shopee.com.br' &&
      /^#\/orderDetail\/BR[A-Z0-9]{8,}\/sender_info(?:\?|$)/i.test(location.hash);
  }

  function geoCoordinateNumber(value, axis) {
    const number = Number(value);
    if (!Number.isFinite(number)) return null;
    if (axis === 'lat' && number >= -90 && number <= 90) return number;
    if (axis === 'lng' && number >= -180 && number <= 180) return number;
    return null;
  }

  function normalizedGeoKey(key) {
    return String(key || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_');
  }

  function collectGeoPairs(value, path = '', out = [], depth = 0) {
    if (!value || typeof value !== 'object' || depth > 14 || out.length >= 80) return out;

    if (Array.isArray(value)) {
      value.slice(0, 80).forEach((child, index) =>
        collectGeoPairs(child, path + '[' + index + ']', out, depth + 1)
      );
      return out;
    }

    const entries = Object.entries(value);
    let lat = null;
    let lng = null;
    let latKey = '';
    let lngKey = '';

    for (const [key, child] of entries) {
      if (child && typeof child === 'object') continue;
      const nk = normalizedGeoKey(key);

      if (
        /(^|_)(lat|latitude)$/.test(nk) ||
        /(^|_)(buyer|recipient|receiver|seller|sender)_(lat|latitude)$/.test(nk)
      ) {
        const candidate = geoCoordinateNumber(child, 'lat');
        if (candidate !== null) {
          lat = candidate;
          latKey = key;
        }
      }

      if (
        /(^|_)(lng|lon|long|longitude)$/.test(nk) ||
        /(^|_)(buyer|recipient|receiver|seller|sender)_(lng|lon|long|longitude)$/.test(nk)
      ) {
        const candidate = geoCoordinateNumber(child, 'lng');
        if (candidate !== null) {
          lng = candidate;
          lngKey = key;
        }
      }
    }

    if (lat !== null && lng !== null) {
      out.push({
        path: path || '$',
        latitude: lat,
        longitude: lng,
        latKey,
        lngKey
      });
    }

    for (const [key, child] of entries) {
      if (out.length >= 80) break;
      if (!child || typeof child !== 'object') continue;
      const nextPath = path ? path + '.' + key : key;
      collectGeoPairs(child, nextPath, out, depth + 1);
    }

    return out;
  }

  function collectGeoScalarHints(value, path = '', out = [], depth = 0) {
    if (!value || typeof value !== 'object' || depth > 14 || out.length >= 120) return out;

    if (Array.isArray(value)) {
      value.slice(0, 80).forEach((child, index) =>
        collectGeoScalarHints(child, path + '[' + index + ']', out, depth + 1)
      );
      return out;
    }

    for (const [key, child] of Object.entries(value)) {
      if (out.length >= 120) break;
      const nextPath = path ? path + '.' + key : key;

      if (child && typeof child === 'object') {
        collectGeoScalarHints(child, nextPath, out, depth + 1);
        continue;
      }

      const nk = normalizedGeoKey(key);
      if (/lat|latitude|lng|lon|longitude|geo|coordinate|map/.test(nk)) {
        out.push({ path: nextPath, value: String(child ?? '').slice(0, 220) });
      }
    }

    return out;
  }

  function geoPairsFromText(text) {
    const raw = String(text || '');
    const out = [];
    const regex = /(-?\d{1,2}\.\d{4,})\s*[,;]\s*(-?\d{1,3}\.\d{4,})/g;
    let match = null;

    while ((match = regex.exec(raw)) && out.length < 30) {
      const latitude = geoCoordinateNumber(match[1], 'lat');
      const longitude = geoCoordinateNumber(match[2], 'lng');
      if (latitude === null || longitude === null) continue;
      out.push({
        path: '$text',
        latitude,
        longitude,
        latKey: 'text',
        lngKey: 'text'
      });
    }

    return out;
  }

  function dedupeGeoPairs(pairs) {
    const seen = new Set();
    return (pairs || []).filter(item => {
      const key = Number(item.latitude).toFixed(7) + '|' +
        Number(item.longitude).toFixed(7) + '|' + String(item.path || '');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function saveGeoDiagnostic(meta, parsed, rawText) {
    try {
      if (!isGeoSourceRoute()) return;

      const urlText = String(meta?.url || '');
      if (!urlText) return;
      const url = new URL(urlText, location.href);
      if (url.origin !== location.origin) return;

      const text = String(rawText || '');
      const objectPairs = parsed && typeof parsed === 'object'
        ? collectGeoPairs(parsed)
        : [];
      const textPairs = geoPairsFromText(text);
      const pairs = dedupeGeoPairs([...objectPairs, ...textPairs]);

      const scalarHints = parsed && typeof parsed === 'object'
        ? collectGeoScalarHints(parsed)
        : [];

      const pathSignal = /order|detail|receiver|recipient|buyer|sender|seller|address|geo|map/i
        .test(url.pathname + url.search);

      if (!pairs.length && !scalarHints.length && !pathSignal) return;

      const candidate = {
        capturedAt: new Date().toISOString(),
        pageBr: pageShipmentId(),
        pageHash: location.hash,
        method: String(meta?.method || 'GET').toUpperCase(),
        url: urlText,
        requestBody: String(meta?.body || '').slice(0, 3000),
        size: text.length,
        coordinatePairs: pairs.slice(0, 30),
        coordinateHints: scalarHints.slice(0, 60)
      };

      let list = [];
      try {
        list = JSON.parse(localStorage.getItem(GEO_DIAG_KEY) || '[]');
        if (!Array.isArray(list)) list = [];
      } catch {}

      const signature = candidate.method + '|' + candidate.url + '|' + candidate.requestBody;
      list = list.filter(item =>
        (String(item.method || '') + '|' + String(item.url || '') + '|' +
          String(item.requestBody || '')) !== signature
      );
      list.unshift(candidate);
      localStorage.setItem(GEO_DIAG_KEY, JSON.stringify(list.slice(0, 80)));
      updateGeoDiagButton();
    } catch {}
  }

  function getGeoDiagnostics() {
    try {
      const list = JSON.parse(localStorage.getItem(GEO_DIAG_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function fetchGeoNeighborhood(latitude, longitude, timeoutMs = 4500) {
    if (!ONHOLD_DATA_WEBAPP_URL) return Promise.resolve(null);

    const lat = Number(latitude);
    const lng = Number(longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) ||
        lat < -90 || lat > 90 || lng < -180 || lng > 180 ||
        (lat === 0 && lng === 0)) {
      return Promise.resolve(null);
    }

    // Bairro não exige precisão centimétrica. Enviamos somente coordenadas
    // arredondadas ao Apps Script e nunca BR/nome/endereço para o geocoder.
    const safeLat = Math.round(lat * 100000) / 100000;
    const safeLng = Math.round(lng * 100000) / 100000;

    return new Promise(resolve => {
      const suffix = String(Date.now()) + '_' + Math.random().toString(36).slice(2, 9);
      const callbackName = '__spxDvGeo_' + suffix;
      const script = document.createElement('script');
      let finished = false;

      const finish = value => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        try { script.remove(); } catch {}
        try { delete window[callbackName]; } catch {}
        resolve(value && typeof value === 'object' ? value : null);
      };

      window[callbackName] = payload => finish(payload);
      const timer = window.setTimeout(
        () => finish(null),
        Math.max(1500, Number(timeoutMs) || 4500)
      );

      script.async = true;
      script.src = ONHOLD_DATA_WEBAPP_URL +
        '?view=geo&lat=' + encodeURIComponent(safeLat) +
        '&lng=' + encodeURIComponent(safeLng) +
        '&callback=' + encodeURIComponent(callbackName) +
        '&_=' + Date.now();
      script.onerror = () => finish(null);
      (document.head || document.documentElement).appendChild(script);
    });
  }

  function updateGeoDiagButton() {
    const button = document.getElementById(GEO_DIAG_BUTTON_ID);
    if (!button) return;
    const list = getGeoDiagnostics();
    const hits = list.filter(item => Array.isArray(item.coordinatePairs) && item.coordinatePairs.length).length;
    button.textContent = hits ? 'Geo · ' + hits : 'Geo diag';
  }

  function renderGeoDiagnosticModal() {
    document.getElementById(GEO_DIAG_MODAL_ID)?.remove();
    const list = getGeoDiagnostics();
    const rows = list.length ? list.slice(0, 40).map((item, index) => {
      let path = item.url || '';
      try {
        const u = new URL(path, location.href);
        path = u.pathname + u.search;
      } catch {}

      const pairs = (item.coordinatePairs || []).map(pair => {
        const lat = Number(pair.latitude);
        const lng = Number(pair.longitude);
        const valid = Number.isFinite(lat) && Number.isFinite(lng) &&
          lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180 &&
          !(lat === 0 && lng === 0);

        return '<div style="padding:7px 0;border-top:1px solid #2a2a2a">' +
          '<b>' + escapeHtml(pair.path || '$') + '</b> · ' +
          escapeHtml(String(pair.latitude)) + ', ' +
          escapeHtml(String(pair.longitude)) +
          '<div style="color:#94a3b8;font-size:10px">' +
          escapeHtml(String(pair.latKey || 'lat')) + ' / ' +
          escapeHtml(String(pair.lngKey || 'lng')) + '</div>' +
          (valid
            ? '<div style="display:flex;align-items:center;gap:8px;margin-top:6px">' +
              '<button type="button" data-geo-lookup data-lat="' + escapeHtml(String(lat)) +
              '" data-lng="' + escapeHtml(String(lng)) +
              '" style="padding:5px 8px;border:1px solid #16a34a;border-radius:7px;background:#052e16;color:#dcfce7;font-weight:800;cursor:pointer">Testar bairro</button>' +
              '<span data-geo-lookup-result style="color:#cbd5e1">—</span></div>'
            : '<div style="margin-top:5px;color:#fca5a5">Coordenada 0,0 ignorada.</div>') +
          '</div>';
      }).join('');

      const hints = (item.coordinateHints || []).slice(0, 24).map(h =>
        '<div style="padding:3px 0;border-top:1px solid #262626"><b>' +
        escapeHtml(h.path) + '</b>: ' + escapeHtml(h.value) + '</div>'
      ).join('');

      const hasPair = Boolean((item.coordinatePairs || []).length);
      return '<details ' + (hasPair || index === 0 ? 'open' : '') +
        ' style="margin-bottom:8px;border:1px solid ' + (hasPair ? '#22c55e' : '#333') +
        ';border-radius:9px;background:#080808">' +
        '<summary style="cursor:pointer;padding:9px 10px;font-weight:900;color:' +
        (hasPair ? '#bbf7d0' : '#e5e7eb') + '">#' + (index + 1) + ' ' +
        escapeHtml(item.method || 'GET') + (hasPair ? ' · COORDENADA' : '') + '</summary>' +
        '<div style="padding:9px 10px;font-size:11px;line-height:1.5">' +
        '<div style="word-break:break-all"><b>Endpoint:</b> ' + escapeHtml(path) + '</div>' +
        (item.requestBody ? '<div style="margin-top:5px;word-break:break-all"><b>Body:</b> ' +
          escapeHtml(item.requestBody) + '</div>' : '') +
        (pairs ? '<div style="margin-top:7px;padding:7px;border:1px solid #166534;border-radius:7px"><b style="color:#86efac">Coordenadas encontradas</b>' + pairs + '</div>' : '') +
        (hints ? '<div style="margin-top:7px">' + hints + '</div>' : '') +
        '</div></details>';
    }).join('') : '<div style="padding:20px;color:#9ca3af;text-align:center">Ainda não capturei coordenadas. Pesquise o BR e abra Informações comprador/vendedor.</div>';

    const overlay = document.createElement('div');
    overlay.id = GEO_DIAG_MODAL_ID;
    overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.78);display:grid;place-items:center;padding:20px';
    overlay.innerHTML =
      '<div style="width:min(1050px,96vw);max-height:88vh;overflow:hidden;background:#030303;border:1px solid #166534;border-radius:14px;box-shadow:0 20px 70px #000;color:#f8fafc">' +
      '<div style="display:flex;justify-content:space-between;gap:12px;align-items:center;padding:14px 16px;border-bottom:1px solid #14532d;background:#03150b">' +
      '<div><div style="font-size:17px;font-weight:900;color:#dcfce7">Diagnóstico de Geolocalização</div>' +
      '<div style="font-size:11px;color:#9ca3af">Somente orderDetail / comprador-vendedor. Não altera Bairro nem recebimento.</div></div>' +
      '<div style="display:flex;gap:7px"><button data-geo-copy style="padding:8px 10px;border:1px solid #166534;border-radius:8px;background:#111;color:#fff;cursor:pointer">Copiar</button>' +
      '<button data-geo-clear style="padding:8px 10px;border:1px solid #166534;border-radius:8px;background:#111;color:#fff;cursor:pointer">Limpar</button>' +
      '<button data-geo-close style="padding:8px 10px;border:1px solid #166534;border-radius:8px;background:#111;color:#fff;cursor:pointer">Fechar</button></div></div>' +
      '<div style="padding:12px 14px;overflow:auto;max-height:72vh">' + rows + '</div></div>';

    overlay.querySelector('[data-geo-close]')?.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', event => {
      if (event.target === overlay) overlay.remove();
    });
    overlay.querySelector('[data-geo-clear]')?.addEventListener('click', () => {
      localStorage.removeItem(GEO_DIAG_KEY);
      overlay.remove();
      updateGeoDiagButton();
    });
    overlay.querySelector('[data-geo-copy]')?.addEventListener('click', async () => {
      const text = JSON.stringify(getGeoDiagnostics(), null, 2);
      try {
        await navigator.clipboard.writeText(text);
        alert('Diagnóstico de geolocalização copiado.');
      } catch {
        prompt('Copie o diagnóstico:', text);
      }
    });

    overlay.querySelectorAll('[data-geo-lookup]').forEach(button => {
      button.addEventListener('click', async () => {
        const resultNode = button.parentElement?.querySelector('[data-geo-lookup-result]');
        const lat = Number(button.getAttribute('data-lat'));
        const lng = Number(button.getAttribute('data-lng'));
        button.disabled = true;
        button.textContent = 'Consultando...';
        if (resultNode) resultNode.textContent = 'aguarde';

        try {
          const result = await fetchGeoNeighborhood(lat, lng);
          if (!result) {
            if (resultNode) resultNode.textContent = 'sem resposta — confira se o Apps Script 1.3.38 foi reimplantado';
            return;
          }
          if (!result.ok) {
            if (resultNode) resultNode.textContent = 'erro: ' + String(result.error || 'não localizado');
            return;
          }

          const candidates = Array.isArray(result.candidates)
            ? result.candidates.slice(0, 5)
            : [];
          const extra = candidates.length
            ? ' · ' + candidates.map(item =>
                String(item.name || '') + ' [' + String(item.type || '') + ']'
              ).join(' | ')
            : '';

          if (resultNode) {
            resultNode.textContent = (result.neighborhood || 'não localizado') + extra;
          }
        } catch (error) {
          if (resultNode) resultNode.textContent = 'falha na consulta';
        } finally {
          button.disabled = false;
          button.textContent = 'Testar bairro';
        }
      });
    });

    document.body.appendChild(overlay);
  }

  function ensureGeoDiagnosticUi() {
    const active = isGeoSourceRoute();
    if (!active) {
      document.getElementById(GEO_DIAG_BUTTON_ID)?.remove();
      document.getElementById(GEO_DIAG_MODAL_ID)?.remove();
      return;
    }

    if (document.getElementById(GEO_DIAG_BUTTON_ID)) {
      updateGeoDiagButton();
      return;
    }

    const button = document.createElement('button');
    button.id = GEO_DIAG_BUTTON_ID;
    button.type = 'button';
    button.style.cssText = 'position:fixed;right:18px;bottom:66px;z-index:2147483645;padding:10px 13px;border:1px solid #22c55e;border-radius:10px;background:#03150b;color:#bbf7d0;font:800 12px/1.2 Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 30px rgba(0,0,0,.5),0 0 18px rgba(34,197,94,.18)';
    button.addEventListener('click', renderGeoDiagnosticModal);
    document.body.appendChild(button);
    updateGeoDiagButton();
  }

  function neighborhoodDiagnosticExcerpt(text) {
    const raw = String(text || '');
    const match = raw.match(/sort[ _-]*code(?:[ _-]*name)?|sortCodeName|bairro|district|neighborhood|BR[A-Z0-9]{8,}/i);
    if (!match) return '';
    const start = Math.max(0, Number(match.index || 0) - 260);
    const end = Math.min(raw.length, Number(match.index || 0) + 900);
    return raw.slice(start, end);
  }

  function collectNeighborhoodHints(value, path = '', out = [], depth = 0) {
    if (!value || typeof value !== 'object' || depth > 12 || out.length >= 120) return out;
    for (const [key, child] of Object.entries(value)) {
      if (out.length >= 120) break;
      const nextPath = path ? path + '.' + key : key;
      if (child && typeof child === 'object') {
        collectNeighborhoodHints(child, nextPath, out, depth + 1);
        continue;
      }
      const nk = normalize(key);
      const sv = String(child ?? '');
      if (
        /sort.*code|district|neighborhood|bairro|shipment|tracking|order.*id|order.*sn/.test(nk) ||
        /^BR[A-Z0-9]{8,}$/i.test(sv)
      ) {
        out.push({ path: nextPath, value: sv.slice(0, 300) });
      }
    }
    return out;
  }

  function collectExportTaskHints(value, path = '', out = [], depth = 0) {
    if (value === null || value === undefined || depth > 14 || out.length >= 180) return out;

    if (typeof value !== 'object') {
      const key = normalize(path.split('.').pop() || '');
      const textValue = String(value);
      if (
        /task|file|url|download|result|status|name|path|object|oss|cos|bucket|export|link|key/.test(key) ||
        /^https?:\/\//i.test(textValue) ||
        /\.csv(?:\?|$)|\.xlsx?(?:\?|$)/i.test(textValue)
      ) {
        out.push({ path, value: textValue.slice(0, 1200) });
      }
      return out;
    }

    if (Array.isArray(value)) {
      value.slice(0, 30).forEach((child, index) =>
        collectExportTaskHints(child, path + '[' + index + ']', out, depth + 1)
      );
      return out;
    }

    for (const [key, child] of Object.entries(value)) {
      if (out.length >= 180) break;
      const nextPath = path ? path + '.' + key : key;
      collectExportTaskHints(child, nextPath, out, depth + 1);
    }
    return out;
  }

  function saveNeighborhoodDiagnostic(meta, parsed, rawText, responseMeta = {}) {
    try {
      const urlText = String(meta?.url || '');
      if (!urlText) return;
      const url = new URL(urlText, location.href);
      if (url.origin !== location.origin) return;

      const routeActive = isNeighborhoodSourceRoute();
      const pathSignal = /exception|onhold|export|download|record/i.test(url.pathname + url.search);
      if (!routeActive && !pathSignal) return;

      const text = String(rawText || '');
      const normalizedText = normalize(text);
      const body = String(meta?.body || '');
      const contentType = String(responseMeta?.contentType || '');
      const contentDisposition = String(responseMeta?.contentDisposition || '');

      const hasSortCode =
        /sort[ _-]*code(?:[ _-]*name)?/i.test(text) ||
        /sortcodename/i.test(text) ||
        /sort[ _-]*code(?:[ _-]*name)?/i.test(body);

      const hasExportSignal =
        /export|download/i.test(urlText) ||
        /export|download/i.test(body) ||
        /attachment|csv|spreadsheet|excel/i.test(contentType + ' ' + contentDisposition);

      const brMatches = text.match(/BR[A-Z0-9]{8,}/gi) || [];
      const uniqueBrs = [...new Set(brMatches.map(value => value.toUpperCase()))].slice(0, 20);

      // Na rota de exceções guardamos as chamadas relevantes mesmo antes de
      // encontrar o campo. Isso permite descobrir a API da lista e a API do Exportar.
      if (!hasSortCode && !hasExportSignal && !pathSignal && !routeActive) return;

      const isOnHoldExportCreate = /\/api\/in-station\/uni_receive\/on_hold\/list\/export(?:\?|$)/i.test(url.pathname + url.search);
      const isExportTask = /\/spxdata\/api\/export_platform\/export_task\/list_for_portal/i.test(url.pathname);
      const isSignedDownload = /\/spxdata\/api\/export_platform\/export_task\/get_signed_download_url/i.test(url.pathname);

      const candidate = {
        capturedAt: new Date().toISOString(),
        pageHash: location.hash,
        method: String(meta?.method || 'GET').toUpperCase(),
        url: urlText,
        requestBody: body.slice(0, 5000),
        size: text.length,
        contentType,
        contentDisposition,
        hasSortCode,
        hasExportSignal,
        brs: uniqueBrs,
        excerpt: neighborhoodDiagnosticExcerpt(text),
        exportCreateResponse: isOnHoldExportCreate ? text.slice(0, 1800) : '',
        signedDownloadResponse: isSignedDownload ? text.slice(0, 2600) : '',
        exportFields: (isOnHoldExportCreate || isExportTask || isSignedDownload) && parsed && typeof parsed === 'object'
          ? collectExportTaskHints(parsed).slice(0, 160)
          : [],
        hints: parsed && typeof parsed === 'object'
          ? collectNeighborhoodHints(parsed).slice(0, 80)
          : []
      };

      let list = [];
      try {
        list = JSON.parse(localStorage.getItem(NEIGHBOR_DIAG_KEY) || '[]');
        if (!Array.isArray(list)) list = [];
      } catch {}

      const signature = candidate.method + '|' + candidate.url + '|' + candidate.requestBody;
      list = list.filter(item =>
        (String(item.method || '') + '|' + String(item.url || '') + '|' + String(item.requestBody || '')) !== signature
      );
      list.unshift(candidate);
      localStorage.setItem(NEIGHBOR_DIAG_KEY, JSON.stringify(list.slice(0, 60)));
      updateNeighborhoodDiagButton();
    } catch {}
  }

  function getNeighborhoodDiagnostics() {
    try {
      const list = JSON.parse(localStorage.getItem(NEIGHBOR_DIAG_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function updateNeighborhoodDiagButton() {
    const button = document.getElementById(NEIGHBOR_DIAG_BUTTON_ID);
    if (!button) return;
    const list = getNeighborhoodDiagnostics();
    const hits = list.filter(item => item.hasSortCode).length;
    button.textContent = hits ? 'Bairro · ' + hits : 'Bairro diag';
  }

  function renderNeighborhoodDiagnosticModal() {
    document.getElementById(NEIGHBOR_DIAG_MODAL_ID)?.remove();
    const list = getNeighborhoodDiagnostics();
    const rows = list.length ? list.slice(0, 30).map((item, index) => {
      let path = item.url || '';
      try {
        const u = new URL(path, location.href);
        path = u.pathname + u.search;
      } catch {}

      const flags = [
        item.hasSortCode ? 'SORT CODE' : '',
        item.hasExportSignal ? 'EXPORTAÇÃO' : '',
        item.brs?.length ? item.brs.length + ' BR(s)' : ''
      ].filter(Boolean).join(' · ') || 'chamada da página';

      const hints = (item.hints || []).slice(0, 14).map(h =>
        '<div style="padding:3px 0;border-top:1px solid #262626"><b>' +
        escapeHtml(h.path) + '</b>: ' + escapeHtml(h.value) + '</div>'
      ).join('');
      const exportFields = (item.exportFields || []).slice(0, 28).map(h =>
        '<div style="padding:3px 0;border-top:1px solid #3b2a1d"><b>' +
        escapeHtml(h.path) + '</b>: ' + escapeHtml(h.value) + '</div>'
      ).join('');

      return '<details ' + (item.hasSortCode || index === 0 ? 'open' : '') +
        ' style="margin-bottom:8px;border:1px solid ' + (item.hasSortCode ? '#f97316' : '#333') +
        ';border-radius:9px;background:#080808">' +
        '<summary style="cursor:pointer;padding:9px 10px;font-weight:900;color:' +
        (item.hasSortCode ? '#fdba74' : '#e5e7eb') + '">#' + (index + 1) + ' ' +
        escapeHtml(item.method || 'GET') + ' · ' + escapeHtml(flags) + '</summary>' +
        '<div style="padding:9px 10px;font-size:11px;line-height:1.5">' +
        '<div style="word-break:break-all"><b>Endpoint:</b> ' + escapeHtml(path) + '</div>' +
        (item.requestBody ? '<div style="margin-top:5px;word-break:break-all"><b>Body:</b> ' +
          escapeHtml(item.requestBody) + '</div>' : '') +
        (item.contentType ? '<div style="margin-top:5px"><b>Content-Type:</b> ' +
          escapeHtml(item.contentType) + '</div>' : '') +
        (item.excerpt ? '<pre style="white-space:pre-wrap;word-break:break-word;margin:7px 0 0;padding:7px;background:#111827;border-radius:7px;color:#cbd5e1">' +
          escapeHtml(item.excerpt) + '</pre>' : '') +
        (item.exportCreateResponse ? '<pre style="white-space:pre-wrap;word-break:break-word;margin:7px 0 0;padding:7px;background:#172554;border-radius:7px;color:#bfdbfe"><b>Resposta da criação:</b> ' +
          escapeHtml(item.exportCreateResponse) + '</pre>' : '') +
        (item.signedDownloadResponse ? '<pre style="white-space:pre-wrap;word-break:break-word;margin:7px 0 0;padding:7px;background:#052e16;border-radius:7px;color:#bbf7d0"><b>Resposta do link assinado:</b> ' +
          escapeHtml(item.signedDownloadResponse) + '</pre>' : '') +
        (exportFields ? '<div style="margin-top:7px;padding:6px;border:1px solid #7c2d12;border-radius:7px"><b style="color:#fdba74">Campos da tarefa/exportação</b>' + exportFields + '</div>' : '') +
        (hints ? '<div style="margin-top:7px">' + hints + '</div>' : '') +
        '</div></details>';
    }).join('') : '<div style="padding:20px;color:#9ca3af;text-align:center">Ainda não capturei chamadas. Atualize a lista e faça uma exportação.</div>';

    const overlay = document.createElement('div');
    overlay.id = NEIGHBOR_DIAG_MODAL_ID;
    overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.78);display:grid;place-items:center;padding:20px';
    overlay.innerHTML =
      '<div style="width:min(1050px,96vw);max-height:88vh;overflow:hidden;background:#030303;border:1px solid #7c2d12;border-radius:14px;box-shadow:0 20px 70px #000;color:#f8fafc">' +
      '<div style="display:flex;justify-content:space-between;gap:12px;align-items:center;padding:14px 16px;border-bottom:1px solid #4a260f;background:#090603">' +
      '<div><div style="font-size:17px;font-weight:900;color:#fff7ed">Diagnóstico do Bairro</div>' +
      '<div style="font-size:11px;color:#9ca3af">Somente exceptionOnholdList / Sort Code. Não participa do recebimento.</div></div>' +
      '<div style="display:flex;gap:7px"><button data-neighbor-copy style="padding:8px 10px;border:1px solid #6b3415;border-radius:8px;background:#111;color:#fff;cursor:pointer">Copiar</button>' +
      '<button data-neighbor-clear style="padding:8px 10px;border:1px solid #6b3415;border-radius:8px;background:#111;color:#fff;cursor:pointer">Limpar</button>' +
      '<button data-neighbor-close style="padding:8px 10px;border:1px solid #6b3415;border-radius:8px;background:#111;color:#fff;cursor:pointer">Fechar</button></div></div>' +
      '<div style="padding:12px 14px;overflow:auto;max-height:72vh">' + rows + '</div></div>';

    overlay.querySelector('[data-neighbor-close]')?.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', event => {
      if (event.target === overlay) overlay.remove();
    });
    overlay.querySelector('[data-neighbor-clear]')?.addEventListener('click', () => {
      localStorage.removeItem(NEIGHBOR_DIAG_KEY);
      overlay.remove();
      updateNeighborhoodDiagButton();
    });
    overlay.querySelector('[data-neighbor-copy]')?.addEventListener('click', async () => {
      const text = JSON.stringify(getNeighborhoodDiagnostics(), null, 2);
      try {
        await navigator.clipboard.writeText(text);
        alert('Diagnóstico copiado.');
      } catch {
        prompt('Copie o diagnóstico:', text);
      }
    });
    document.body.appendChild(overlay);
  }

  function ensureNeighborhoodDiagnosticUi() {
    const active = isNeighborhoodSourceRoute();
    if (!active) {
      document.getElementById(NEIGHBOR_DIAG_BUTTON_ID)?.remove();
      document.getElementById(NEIGHBOR_DIAG_MODAL_ID)?.remove();
      return;
    }
    if (document.getElementById(NEIGHBOR_DIAG_BUTTON_ID)) {
      updateNeighborhoodDiagButton();
      return;
    }

    const button = document.createElement('button');
    button.id = NEIGHBOR_DIAG_BUTTON_ID;
    button.type = 'button';
    button.style.cssText = 'position:fixed;right:18px;bottom:18px;z-index:2147483645;padding:10px 13px;border:1px solid #f97316;border-radius:10px;background:#090603;color:#fdba74;font:800 12px/1.2 Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 30px rgba(0,0,0,.5),0 0 18px rgba(249,115,22,.18)';
    button.addEventListener('click', renderNeighborhoodDiagnosticModal);
    document.body.appendChild(button);
    updateNeighborhoodDiagButton();
  }

  function saveReturnDiagnostic(meta, parsed, rawText) {
    try {
      const urlText = String(meta?.url || '');
      if (!urlText) return;

      const url = new URL(urlText, location.href);
      if (url.origin !== location.origin) return;
      if (!/\/api\//i.test(url.pathname)) return;

      const text = String(rawText || '');
      if (!text) return;

      const normalizedText = normalize(text);
      const pageBr = pageShipmentId();
      const activeBr = String(currentShipment || '').trim().toUpperCase();
      const requestBr = String(url.searchParams.get('shipment_id') || '').trim().toUpperCase();
      const shipment = requestBr || pageBr || activeBr;

      const hasReturnWait =
        /retorno[_\s-]*lmhub[_\s-]*em[_\s-]*espera/i.test(text) ||
        /return[_\s-]*lmhub[_\s-]*(?:onhold|on[_\s-]*hold)/i.test(text);
      const hasReturnReturning =
        /retorno[_\s-]*lmhub[_\s-]*retornando/i.test(text) ||
        /return[_\s-]*lmhub[_\s-]*returning/i.test(text);
      const hasWaitingMessage = /devolu[cç][aã]o\s+em\s+espera/i.test(text);
      const hasCommerce = /com[eé]rcio\s+fechado/i.test(text);
      const hasShipment = shipment ? text.toUpperCase().includes(shipment) : false;
      const isTrackingInfo = /tracking_info/i.test(urlText);

      // Guardamos respostas diretamente relacionadas ao BR, ao fluxo Return
      // ou o tracking_info que já está sendo investigado.
      if (!hasReturnWait && !hasReturnReturning && !hasWaitingMessage &&
          !hasCommerce && !hasShipment && !isTrackingInfo) return;

      const candidate = {
        capturedAt: new Date().toISOString(),
        pageBr,
        activeBr,
        requestBr,
        method: String(meta?.method || 'GET').toUpperCase(),
        url: urlText,
        size: text.length,
        hasReturnWait,
        hasReturnReturning,
        hasWaitingMessage,
        hasCommerce,
        hasShipment,
        isTrackingInfo,
        excerpt: diagnosticExcerpt(text),
        hints: parsed && typeof parsed === 'object'
          ? collectReturnDiagnosticHints(parsed).slice(0, 70)
          : []
      };

      let list = [];
      try {
        list = JSON.parse(localStorage.getItem(RETURN_DIAG_KEY) || '[]');
        if (!Array.isArray(list)) list = [];
      } catch {}

      const signature = candidate.method + '|' + candidate.url + '|' + (candidate.requestBr || candidate.pageBr || candidate.activeBr || '');
      list = list.filter(item =>
        (item.method + '|' + item.url + '|' + (item.requestBr || item.pageBr || item.activeBr || '')) !== signature
      );
      list.unshift(candidate);
      localStorage.setItem(RETURN_DIAG_KEY, JSON.stringify(list.slice(0, 30)));
    } catch {}
  }

  async function inspectReturnFetchResponse(response, meta) {
    try {
      const url = new URL(String(meta?.url || ''), location.href);
      if (url.origin !== location.origin) return;

      const clone = response.clone();
      const text = await clone.text();
      if (!text) return;

      let parsed = null;
      try { parsed = JSON.parse(text); } catch {}

      if (/\/api\//i.test(url.pathname)) {
        saveReturnDiagnostic(meta, parsed, text);
      }

      saveNeighborhoodDiagnostic(meta, parsed, text, {
        contentType: response.headers.get('content-type') || '',
        contentDisposition: response.headers.get('content-disposition') || ''
      });
      saveGeoDiagnostic(meta, parsed, text);
    } catch {}
  }

  function installReturnNetworkDiagnostic() {
    if (window.__SPX_DV_RETURN_NETWORK_DIAG__) return;
    window.__SPX_DV_RETURN_NETWORK_DIAG__ = true;

    const originalFetch = window.fetch;
    window.fetch = function(input, init = {}) {
      const url = typeof input === 'string' ? input : String(input?.url || '');
      const method = init?.method || (typeof input !== 'string' ? input?.method : '') || 'GET';
      const body = typeof init?.body === 'string' ? init.body : '';
      const promise = originalFetch.apply(this, arguments);
      promise.then(response => inspectReturnFetchResponse(response, { url, method, body }));
      return promise;
    };

    const originalOpen = XMLHttpRequest.prototype.open;
    const originalSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.open = function(method, url) {
      this.__spxDvReturnDiagMeta = {
        method: String(method || 'GET'),
        url: String(url || ''),
        body: ''
      };
      return originalOpen.apply(this, arguments);
    };

    XMLHttpRequest.prototype.send = function(body) {
      if (this.__spxDvReturnDiagMeta && typeof body === 'string') {
        this.__spxDvReturnDiagMeta.body = body.slice(0, 4000);
      }

      this.addEventListener('load', function() {
        try {
          const meta = this.__spxDvReturnDiagMeta || {};
          const url = new URL(String(meta.url || ''), location.href);
          if (url.origin !== location.origin) return;

          let text = '';
          let parsed = null;

          if (this.responseType === 'json') {
            parsed = this.response;
            text = JSON.stringify(parsed);
          } else if (!this.responseType || this.responseType === 'text') {
            text = this.responseText || '';
            try { parsed = JSON.parse(text); } catch {}
          }

          if (text) {
            if (/\/api\//i.test(url.pathname)) saveReturnDiagnostic(meta, parsed, text);
            saveNeighborhoodDiagnostic(meta, parsed, text, {
              contentType: this.getResponseHeader('content-type') || '',
              contentDisposition: this.getResponseHeader('content-disposition') || ''
            });
            saveGeoDiagnostic(meta, parsed, text);
          }
        } catch {}
      });

      return originalSend.apply(this, arguments);
    };
  }

  function getReturnDiagnostics() {
    try {
      const raw = JSON.parse(localStorage.getItem(RETURN_DIAG_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function renderReturnDiagnostics() {
    const panel = document.getElementById(PANEL_ID);
    const body = panel?.querySelector('.body');
    if (!panel || !body) return;

    const shipmentId = String(panel.dataset.shipmentId || currentShipment || '').trim().toUpperCase();
    const all = getReturnDiagnostics();
    const relevant = all.filter(item => {
      const br = String(item.requestBr || item.pageBr || item.activeBr || '').toUpperCase();
      return !shipmentId || !br || br === shipmentId;
    });

    const rows = relevant.length
      ? relevant.slice(0, 12).map((item, index) => {
          let path = item.url || '';
          try {
            const u = new URL(path, location.href);
            path = u.pathname + u.search;
          } catch {}

          const flags = [
            item.hasReturnWait ? 'Return OnHold/Em Espera' : '',
            item.hasReturnReturning ? 'Return Returning/Retornando' : '',
            item.hasWaitingMessage ? 'Devolução em espera' : '',
            item.hasCommerce ? 'Comércio Fechado' : '',
            item.hasShipment ? 'BR encontrado' : '',
            item.isTrackingInfo ? 'tracking_info' : ''
          ].filter(Boolean).join(' · ') || 'sem palavra-chave';

          const hints = (item.hints || []).slice(0, 18).map(h =>
            '<div style="padding:2px 0;border-top:1px solid #292929"><b>' +
            escapeHtml(h.path) + '</b>: <span style="word-break:break-word">' +
            escapeHtml(h.value) + '</span></div>'
          ).join('');

          const excerpt = item.excerpt
            ? '<div style="margin-top:6px;padding:6px;background:#111827;border-radius:6px;word-break:break-word">' +
              escapeHtml(item.excerpt) + '</div>'
            : '';

          return '<details ' + (index === 0 ? 'open' : '') +
            ' style="margin-bottom:8px;border:1px solid #475569;border-radius:8px;background:#050505">' +
            '<summary style="cursor:pointer;padding:9px;font-size:12px;font-weight:900;color:#fdba74">#' +
            (index + 1) + ' ' + escapeHtml(item.method || 'GET') + ' · ' +
            escapeHtml(item.size || 0) + ' bytes</summary>' +
            '<div style="padding:8px;font-size:11px;line-height:1.45">' +
            '<div style="word-break:break-all"><b>Endpoint:</b> ' + escapeHtml(path) + '</div>' +
            '<div style="margin-top:4px"><b>BR da requisição:</b> ' + escapeHtml(item.requestBr || item.pageBr || item.activeBr || '—') + '</div>' +
            '<div style="margin-top:4px;color:#fbbf24"><b>Sinais:</b> ' + escapeHtml(flags) + '</div>' +
            excerpt +
            (hints ? '<div style="margin-top:6px">' + hints + '</div>' : '') +
            '</div></details>';
        }).join('')
      : '<div class="message">Nenhuma fonte de retorno capturada ainda.</div>';

    body.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px">' +
      '<strong style="font-size:15px">DIAGNÓSTICO DO RETORNO</strong>' +
      '<button type="button" data-export-scan style="border:1px solid #fb923c;border-radius:7px;background:#111827;color:#fff;padding:6px 9px;cursor:pointer">Baixar diagnóstico</button>' +
      '<button type="button" data-diag-back style="border:1px solid #fed7aa;border-radius:7px;background:#111827;color:#fff;padding:6px 9px;cursor:pointer">Voltar</button>' +
      '</div>' +
      '<div style="font-size:12px;color:#cbd5e1;margin-bottom:9px">BR: <b>' + escapeHtml(shipmentId || '—') +
      '</b> · v' + escapeHtml(MODULE_VERSION) + '</div>' +
      rows;
  }

  function cookie(name) {
    const prefix = `${name}=`;
    const item = document.cookie.split(';').map(part => part.trim()).find(part => part.startsWith(prefix));
    return item ? decodeURIComponent(item.slice(prefix.length)) : '';
  }

  async function postJson(url, body) {
    const headers = { app: 'FMS Portal', 'content-type': 'application/json;charset=UTF-8' };
    const csrf = cookie('csrftoken');
    const deviceId = cookie('spx-admin-device-id') || cookie('device-id');
    if (csrf) headers['x-csrftoken'] = csrf;
    if (deviceId) headers['device-id'] = deviceId;
    return fetchJson(url, { method: 'POST', headers, body: JSON.stringify(body) });
  }

  async function refreshCurrentOperatorLogin() {
    try {
      const basic = await fetchJson('https://spx.shopee.com.br/api/admin/basicserver/current_user/basic_info');
      const email = String(basic?.data?.email || '').trim().toLowerCase();
      if (email) currentOperatorLogin = email;
      return email || currentOperatorLogin || '';
    } catch {
      return currentOperatorLogin || '';
    }
  }

  async function validateAccess() {
    const root = 'https://spx.shopee.com.br/api/admin/basicserver/current_user/';
    try {
      const [basic, permissions, confirmation] = await Promise.all([
        fetchJson(`${root}basic_info`),
        fetchJson(`${root}user_permission_info`),
        fetchJson(`${root}basic_info`)
      ]);
      const email = String(basic?.data?.email || '').trim().toLowerCase();
      currentOperatorLogin = email;
      const aliases = new Set((permissions?.data?.perm_list || []).flatMap(item => Array.isArray(item?.perm_alias) ? item.perm_alias : []));
      const sameUser = basic?.data?.id === confirmation?.data?.id && basic?.data?.email === confirmation?.data?.email;
      authorized = sameUser && email.endsWith('@shopee.com') && REQUIRED_ALIASES.every(alias => aliases.has(alias));
      if (!authorized) showNotice('Acesso restrito: sua conta SPX precisa das permissões de resolver e cancelar ocorrências.');
      else document.getElementById(NOTICE_ID)?.remove();
    } catch {
      authorized = false;
      showNotice('Não foi possível validar sua conta. Entre no SPX e atualize a página.');
    }
  }

  function findInput() {
    return [...document.querySelectorAll('.ssc-input input[placeholder="Por favor, insira"]')]
      .find(input => !input.disabled && !input.readOnly && input.getBoundingClientRect().width > 0) || null;
  }

  function restoreTrackingFocus() {
    [0, 120, 350, 700, 1200].forEach(delay => {
      setTimeout(() => {
        const input = findInput();
        if (!input) return;
        try { input.focus({ preventScroll: true }); }
        catch { input.focus(); }
        input.select?.();
      }, delay);
    });
  }

  function showNotice(message) {
    let notice = document.getElementById(NOTICE_ID);
    if (!notice) {
      notice = document.createElement('div');
      notice.id = NOTICE_ID;
      document.body.appendChild(notice);
    }
    notice.textContent = message;
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      #${PANEL_ID}{position:fixed;z-index:2147483647;top:16px;left:16px;right:auto;width:min(520px,calc(100vw - 32px));max-height:82vh;overflow:hidden;border:1px solid #334155;border-radius:14px;background:#0f172a;color:#f8fafc;box-shadow:0 22px 62px #0008;font:15px Arial,sans-serif}
      #${PANEL_ID}[hidden]{display:none!important}#${PANEL_ID} *{box-sizing:border-box}#${PANEL_ID} header{position:relative;padding:15px 210px 13px 15px;border-bottom:1px solid #fb923c;background:linear-gradient(135deg,#ff6a00,#e94b00 68%,#9a3412);cursor:grab;user-select:none;touch-action:none}
      #${PANEL_ID}.dragging header{cursor:grabbing}#${PANEL_ID} h2{margin:0;font-size:19px;display:flex;align-items:baseline;gap:6px}#${PANEL_ID} .module-version{font-size:11px;font-weight:700;color:#fff;opacity:.78}#${PANEL_ID} header small{display:block;margin-top:7px;color:#fff;font-size:19px;font-weight:700}#${PANEL_ID} header small strong{font-size:inherit}#${PANEL_ID} .received-at{display:block;margin-top:3px;font-size:12px;font-weight:650;color:#ffedd5}#${PANEL_ID} .received-at b{font-size:12px}#${PANEL_ID} .header-actions{position:absolute;top:9px;right:9px;display:flex;gap:6px;flex-wrap:wrap}#${PANEL_ID} .icon-button{display:grid;place-items:center;width:32px;height:32px;border:1px solid #fed7aa;border-radius:8px;background:#111827;color:#fff;font-size:18px;cursor:pointer}#${PANEL_ID} .dashboard-button{width:auto;min-width:58px;padding:0 9px;font-size:11px;font-weight:800}
      #${PANEL_ID} .received-at{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin-right:-195px;line-height:1.35}
      #${PANEL_ID} [data-panel-decision]:not(:empty){display:inline-block;padding:2px 7px;border-radius:5px;background:#6c230a;color:#fff;font-size:12px;font-weight:800;text-transform:uppercase}
      #${PANEL_ID} .panel-at{display:block;margin-top:2px}
      #${PANEL_ID} header :is(h2,small),#${PANEL_ID} header :is(h2,small) *{user-select:text;cursor:text}
      #${PANEL_ID} [data-panel-at]{font-weight:400}
      #${PANEL_ID} .body{max-height:65vh;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;pointer-events:auto;padding:10px}#${PANEL_ID} .message{padding:22px;text-align:center;color:#cbd5e1}#${PANEL_ID} .error{color:#fca5a5}
      #${PANEL_ID} .attempt{display:grid;grid-template-columns:27px minmax(0,1fr) auto;gap:9px;margin-bottom:8px;padding:10px;border:1px solid #3f3f46;border-radius:10px;background:#050505}
      #${PANEL_ID} .index{display:grid;place-items:center;width:27px;height:27px;border-radius:50%;background:#334155;font-size:13px;font-weight:900}#${PANEL_ID} .reason{display:inline-block;padding:5px 10px;border-radius:999px;background:#16a34a33;color:#bbf7d0;font-size:19px;font-weight:800}#${PANEL_ID} .reason.reason-valid{background:#2563eb33;color:#bfdbfe}#${PANEL_ID} .reason.reason-do-not-deliver{background:#dc262633;color:#ff8080}#${PANEL_ID} .reason.reason-final{background:#dc262633;color:#fecaca}#${PANEL_ID} .cancelled-badge{display:inline-block;margin-left:7px;padding:4px 8px;border-radius:999px;background:#dc262633;color:#ff8080;font-size:13px;font-weight:900;vertical-align:middle}
      #${PANEL_ID} .driver{margin-top:9px;color:#fff;font-size:19px;line-height:1.25}#${PANEL_ID} .driver .driver-code{color:#dbeafe}#${PANEL_ID} time{color:#fff;font-size:19px;font-weight:700;white-space:nowrap}#${PANEL_ID} img{width:58px;height:58px;margin-top:8px;border-radius:7px;object-fit:cover}
      #${PANEL_ID} .actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:10px}#${PANEL_ID} .actions button{border:0;border-radius:8px;padding:10px;color:#fff;font-size:14px;font-weight:900;cursor:pointer}#${PANEL_ID} .confirm{background:#16a34a}#${PANEL_ID} .cancel{background:#dc2626}#${PANEL_ID} .result{grid-column:1/-1;color:#cbd5e1;font-size:12px}
      #${PANEL_ID} .decision{margin-top:10px;padding:12px;border:1px solid #22c55e66;border-radius:10px;background:#16a34a22;text-align:center}#${PANEL_ID} .decision.warn{border-color:#fb923c88;background:#9a341e33}#${PANEL_ID} .decision.stop{border-color:#ef444488;background:#7f1d1d44}#${PANEL_ID} .decision.address{border-color:#c084fc88;background:#6b21a844}#${PANEL_ID} .decision strong{font-size:16px}
      #${TOGGLE_ID}{position:fixed;z-index:2147483646;left:16px;bottom:18px;border:1px solid #fb923c;border-radius:999px;padding:11px 16px;background:#0f172a;color:#fff;box-shadow:0 12px 28px #0006;font:700 14px Arial,sans-serif;cursor:pointer}#${TOGGLE_ID}[hidden]{display:none!important}
      #${AUTOADD_ID}{position:fixed;z-index:2147483645;left:16px;bottom:72px;max-width:min(520px,calc(100vw - 32px));display:flex;align-items:center;gap:10px;padding:12px 15px;border:1px solid #22c55e88;border-radius:12px;background:#052e22;color:#dcfce7;box-shadow:0 12px 28px #0006;font:700 14px Arial,sans-serif}#${AUTOADD_ID}.next-cycle{border-color:#fb923c;background:#431407;color:#ffedd5}#${AUTOADD_ID} .icon{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#ffffff18;font-size:17px}
      #${NOTICE_ID}{position:fixed;right:16px;top:16px;z-index:2147483647;max-width:360px;padding:14px;border:1px solid #fb923c;border-radius:10px;background:#0f172a;color:#f8fafc;font:13px/1.5 Arial,sans-serif}
    `;
    document.documentElement.appendChild(style);
  }

  function showPanel(shipmentId, content, assignmentId) {
    ensureStyle();
    let panel = document.getElementById(PANEL_ID);
    if (!panel) {
      panel = document.createElement('section');
      panel.id = PANEL_ID;
      panel.innerHTML = `<header><h2><span>Rastreio do pedido</span><span class="module-version">v${MODULE_VERSION}</span></h2><small><span><strong data-panel-br></strong></span><span class="panel-at"><strong data-panel-at>—</strong></span><span class="received-at"><span>Recebido em: <b data-panel-received-at>—</b></span><span data-panel-decision></span></span></small><div class="header-actions"><button class="icon-button dashboard-button" data-dashboard title="Abrir Dashboard de Recebimento">Dash</button><button class="icon-button" data-receive-diag title="Diagnóstico do Dashboard">D</button><button class="icon-button" data-diagnostic title="Diagnóstico">i</button><button class="icon-button" data-refresh title="Atualizar">↻</button><button class="icon-button" data-collapse title="Recolher">−</button></div></header><div class="body"></div>`;
      panel.addEventListener('click', handleAction);
      document.body.appendChild(panel);
      restorePanelPosition(panel);
      enablePanelDragging(panel);
      enablePanelScrolling(panel);
      ensureToggle();
    }
    panel.dataset.shipmentId = shipmentId;
    const shipment = String(shipmentId || '').trim().toUpperCase();
    const brTarget = panel.querySelector('[data-panel-br]');
    if (brTarget) brTarget.textContent = shipment;
    const atTarget = panel.querySelector('[data-panel-at]');
    if (atTarget && assignmentId !== undefined) atTarget.textContent = String(assignmentId || '').trim() || '—';
    const receivedTarget = panel.querySelector('[data-panel-received-at]');
    if (receivedTarget) receivedTarget.textContent = formatReceivedAt(receivedAtByShipment.get(shipment) || 0);
    const body = panel.querySelector('.body');
    body.innerHTML = content;
    const headerDecision = panel.querySelector('[data-panel-decision]');
    if (headerDecision) headerDecision.textContent = body.querySelector('.decision strong')?.textContent || '';
    setCollapsed(collapsed);
  }

  function ensureToggle() {
    let toggle = document.getElementById(TOGGLE_ID);
    if (toggle) return toggle;
    toggle = document.createElement('button');
    toggle.id = TOGGLE_ID;
    toggle.type = 'button';
    toggle.textContent = '▣ Devoluções';
    toggle.hidden = false;
    toggle.setAttribute('aria-pressed', String(!collapsed));
    toggle.addEventListener('click', () => setCollapsed(!collapsed));
    document.body.appendChild(toggle);
    return toggle;
  }

  function setCollapsed(value) {
    collapsed = value;
    const panel = document.getElementById(PANEL_ID);
    if (panel) panel.hidden = collapsed;
    const toggle = ensureToggle();
    toggle.hidden = false;
    toggle.setAttribute('aria-pressed', String(!collapsed));
    toggle.title = collapsed ? 'Abrir a caixa de devoluções' : 'Fechar a caixa de devoluções';
  }

  function restorePanelPosition(panel) {
    try {
      const saved = JSON.parse(localStorage.getItem(POSITION_KEY) || 'null');
      if (!Number.isFinite(saved?.left) || !Number.isFinite(saved?.top)) return;
      const maxLeft = Math.max(8, window.innerWidth - panel.offsetWidth - 8);
      const maxTop = Math.max(8, window.innerHeight - panel.offsetHeight - 8);
      panel.style.left = `${Math.min(Math.max(8, saved.left), maxLeft)}px`;
      panel.style.top = `${Math.min(Math.max(8, saved.top), maxTop)}px`;
      panel.style.right = 'auto';
    } catch { /* Mantém a posição padrão à esquerda. */ }
  }

  function enablePanelDragging(panel) {
    const handle = panel.querySelector('header');
    let drag = null;

    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || event.target.closest('button, h2, small')) return;
      const rect = panel.getBoundingClientRect();
      drag = { pointerId: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
      panel.classList.add('dragging');
      handle.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    handle.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const maxLeft = Math.max(8, window.innerWidth - panel.offsetWidth - 8);
      const maxTop = Math.max(8, window.innerHeight - panel.offsetHeight - 8);
      const left = Math.min(Math.max(8, event.clientX - drag.offsetX), maxLeft);
      const top = Math.min(Math.max(8, event.clientY - drag.offsetY), maxTop);
      panel.style.left = `${left}px`;
      panel.style.top = `${top}px`;
      panel.style.right = 'auto';
    });

    const finishDrag = event => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      drag = null;
      panel.classList.remove('dragging');
      const rect = panel.getBoundingClientRect();
      localStorage.setItem(POSITION_KEY, JSON.stringify({ left: Math.round(rect.left), top: Math.round(rect.top) }));
    };

    handle.addEventListener('pointerup', finishDrag);
    handle.addEventListener('pointercancel', finishDrag);
  }

  function enablePanelScrolling(panel) {
    const body = panel.querySelector('.body');
    if (!body || panel.dataset.scrollGuard === '1') return;
    panel.dataset.scrollGuard = '1';

    const scrollBody = event => {
      if (body.scrollHeight <= body.clientHeight) return false;
      body.scrollTop += event.deltaY;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation?.();
      return true;
    };

    body.addEventListener('wheel', scrollBody, { passive: false });

    // Algumas janelas do SPX colocam uma máscara sobre a página e capturam
    // a roda do mouse. No capture, usamos a posição do ponteiro para manter
    // a rolagem da nossa caixa funcionando sem criar outra barra.
    window.addEventListener('wheel', event => {
      if (panel.hidden || body.scrollHeight <= body.clientHeight) return;
      const rect = body.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (inside) scrollBody(event);
    }, { passive: false, capture: true });
  }

  function formatDate(timestamp) {
    if (!Number(timestamp)) return '-';
    return new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'medium' }).format(new Date(Number(timestamp) * 1000));
  }

  function formatReceivedAt(receivedAt) {
    const value = Number(receivedAt || 0);
    if (!value) return '—';
    const millis = value < 1000000000000 ? value * 1000 : value;
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      dateStyle: 'short',
      timeStyle: 'medium'
    }).format(new Date(millis));
  }

  function rememberReceivedAt(shipmentId, receivedAt) {
    const shipment = String(shipmentId || '').trim().toUpperCase();
    if (!shipment) return;

    const value = Number(receivedAt || 0);
    const millis = value > 0
      ? (value < 1000000000000 ? value * 1000 : value)
      : 0;

    if (millis) receivedAtByShipment.set(shipment, millis);
    else receivedAtByShipment.delete(shipment);

    const panel = document.getElementById(PANEL_ID);
    if (!panel || String(panel.dataset.shipmentId || '').toUpperCase() !== shipment) return;
    const target = panel.querySelector('[data-panel-received-at]');
    if (target) target.textContent = formatReceivedAt(millis);
  }

  function translateReason(reason) {
    const raw = String(reason || '').trim();
    if (!raw) return 'Motivo não informado';
    const match = raw.match(/^(\[[^\]]+\]\s*)?(.*)$/);
    const description = String(match?.[2] || raw).trim();
    const translated = translations.get(normalize(description));
    return translated || description;
  }

  function photoUrl(attempt) {
    const image = Array.isArray(attempt?.image_list) ? attempt.image_list.find(item => item?.image_url)?.image_url : '';
    const photo = Array.isArray(attempt?.photo_list) ? attempt.photo_list.find(Boolean) : '';
    const value = String(image || photo || '').trim();
    if (!value) return '';
    if (/^https?:\/\//i.test(value)) return value;
    return `https://spx.shopee.com.br/shopee-live-spx-perm-data/${value.replace(/^\/+/, '')}`;
  }

  function getDriverId(attempt) {
    const candidates = [
      attempt?.driver_id,
      attempt?.driver_uid,
      attempt?.driver_user_id,
      attempt?.driver_staff_id,
      attempt?.driver_account_id,
      attempt?.driver?.id,
      attempt?.driver?.driver_id,
      attempt?.driver_info?.id,
      attempt?.driver_info?.driver_id
    ];
    return String(candidates.find(value => value !== undefined && value !== null && String(value).trim()) || 'Não informado');
  }

  function getAddressState(data) {
    const reason = data?.data?.reason || {};
    const list = Array.isArray(data?.data?.eo_info?.reason_list) ? data.data.eo_info.reason_list : [];
    const active = list.find(item => Number(item?.reason_status) === 1);
    if (active?.reason_desc === ADDRESS_REASON_DESC && active?.follow_up_function === 'Confirm') {
      return { pending: true, reasonId: active.reason_id || reason.reason_id || ADDRESS_REASON_ID, localLang: active.local_lang || reason.local_lang || '' };
    }
    return { pending: false };
  }

  function attemptDay(timestamp) {
    if (!Number(timestamp)) return '';
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date(Number(timestamp) * 1000));
  }

  function sleep(milliseconds) {
    return new Promise(resolve => window.setTimeout(resolve, milliseconds));
  }

  function collectTrackingNodes(nodes, output = []) {
    if (!Array.isArray(nodes)) return output;
    for (const node of nodes) {
      if (!node || typeof node !== 'object') continue;
      output.push(node);
      collectTrackingNodes(node.children, output);
      collectTrackingNodes(node.event_children, output);
    }
    return output;
  }

  function parseReturnTimestamp(value) {
    if (value === null || value === undefined || value === '') return 0;
    if (typeof value === 'object') {
      return parseReturnTimestamp(value?.seconds ?? value?.timestamp ?? value?.time);
    }
    const numeric = Number(value);
    if (Number.isFinite(numeric) && numeric > 0) {
      return numeric > 1e12 ? Math.floor(numeric / 1000) : Math.floor(numeric);
    }
    const parsed = Date.parse(String(value));
    return Number.isFinite(parsed) ? Math.floor(parsed / 1000) : 0;
  }

  function returnEventTimestamp(node) {
    const candidates = [
      node?.timestamp, node?.ctime, node?.event_time, node?.create_time,
      node?.created_at, node?.created_time, node?.event_timestamp,
      node?.update_time, node?.time, node?.date, node?.datetime
    ];

    for (const value of candidates) {
      const timestamp = parseReturnTimestamp(value);
      if (timestamp >= 1577836800 && timestamp <= 4102444800) return timestamp;
    }

    // Mesmo princípio que validamos no SPX OnHold: se o nome do campo variar,
    // varremos as chaves de tempo do próprio objeto em vez de depender de um nome fixo.
    for (const [key, value] of Object.entries(node || {})) {
      const nk = normalize(key);
      if (!/timestamp|ctime|event.*time|create.*time|created|updated|date|datetime|occurred/.test(nk)) continue;
      if (value && typeof value === 'object') continue;
      const timestamp = parseReturnTimestamp(value);
      if (timestamp >= 1577836800 && timestamp <= 4102444800) return timestamp;
    }

    return 0;
  }

  function collectAllObjects(value, output = [], seen = new WeakSet(), depth = 0) {
    if (!value || typeof value !== 'object' || depth > 16 || seen.has(value)) return output;
    seen.add(value);
    if (!Array.isArray(value)) output.push(value);
    for (const child of Object.values(value)) {
      if (child && typeof child === 'object') collectAllObjects(child, output, seen, depth + 1);
    }
    return output;
  }

  function trackingStatusText(value) {
    return normalize(value).replace(/[\s-]+/g, '_').replace(/_+/g, '_');
  }

  function primitiveEntries(node) {
    return Object.entries(node || {}).filter(([, value]) =>
      value !== null && value !== undefined && !(value && typeof value === 'object')
    );
  }

  function nodeIsReturnOnhold(node) {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return false;

    const entries = primitiveEntries(node);

    // NÃO usar código numérico isolado. O teste real mostrou que o mesmo status
    // pode aparecer associado a eventos que não são Return OnHold.
    //
    // O sinal operacional confiável é o próprio evento:
    // "Devolução em espera: [motivo]" / on_hold_reason,
    // ou o nome textual Return_LMHub_Onhold / Retorno_LMHub_Em_Espera.
    const hasExplicitReturnStatus = entries.some(([, value]) => {
      const text = trackingStatusText(value);
      return text.includes('return_lmhub_onhold') ||
        text.includes('return_lmhub_on_hold') ||
        text.includes('retorno_lmhub_em_espera');
    });

    if (hasExplicitReturnStatus) return true;

    const messageText = [
      node?.message, node?.description, node?.title, node?.remark
    ].filter(Boolean).join(' ');

    if (/devolu[cç][aã]o\s+em\s+espera\s*:/i.test(messageText)) return true;

    // Se a estrutura trouxer motivo de OnHold junto com linguagem explícita de
    // devolução/retorno no mesmo objeto, também é uma ocorrência Return válida.
    const directReason = String(node?.on_hold_reason || node?.reason_desc || '').trim();
    const objectText = entries.map(([, value]) => String(value)).join(' ');
    return Boolean(directReason) && /devolu[cç][aã]o|retorno|return/i.test(objectText);
  }

  function returnOccurrenceReason(node) {
    // No tracking_info real, o motivo já vem limpo em on_hold_reason.
    // Ex.: status 128 + on_hold_reason: "Comércio Fechado".
    const direct = String(node?.on_hold_reason || node?.reason_desc || '').trim();
    if (direct) return direct;

    const entries = primitiveEntries(node);

    // Fallback pela mensagem:
    // Devolução em espera: [Comércio Fechado]
    const preferred = entries
      .filter(([key, value]) =>
        /message|desc|description|remark|reason|title|content|detail/.test(normalize(key)) ||
        /devolucao\s+em\s+espera|on\s*hold/i.test(normalize(value))
      )
      .map(([, value]) => String(value));

    const all = entries.map(([, value]) => String(value));
    for (const text of [...preferred, ...all]) {
      const exact =
        text.match(/devolu[cç][aã]o\s+em\s+espera\s*:\s*\[([^\]]+)\]/i)?.[1] ||
        text.match(/(?:return|retorno).*?(?:on\s*hold|em\s+espera)\s*:\s*\[([^\]]+)\]/i)?.[1] ||
        text.match(/(?:em\s+espera|on\s*hold)\s*[:\-]\s*\[?([^\]\n]+)\]?/i)?.[1];
      if (exact) return String(exact).trim();
    }
    return '';
  }

  function returnOccurrenceOperator(node) {
    return String(
      node?.operator || node?.biz_staff_name || node?.operator_name ||
      node?.staff_name || node?.operatorName || ''
    ).trim();
  }

  function returnOperatorIdentity(value) {
    const raw = String(value || '').trim();
    if (!raw) return { id: '', name: '' };

    const bracketed = raw.match(/^\s*\[([^\]]+)\]\s*(.*?)\s*$/);
    if (bracketed) {
      return {
        id: String(bracketed[1] || '').trim(),
        name: String(bracketed[2] || '').trim()
      };
    }

    return { id: '', name: raw };
  }

  function extractReturnOccurrences(tracking) {
    const matches = collectAllObjects(tracking).map((node, index) => {
      if (!nodeIsReturnOnhold(node)) return null;
      const stamp = returnEventTimestamp(node);
      if (!stamp) return null;

      const returnOperator = returnOccurrenceOperator(node);
      const returnIdentity = returnOperatorIdentity(returnOperator);
      // Somente IDs explícitos do MESMO evento Return. Não herdar motorista de outra rota.
      if (!returnIdentity.id) {
        const explicitId = String(node?.return_operator_id || node?.operator_id ||
          node?.driver_id || trackingDriverIdentity(node).id || '').trim();
        if (/^\d{4,}$/.test(explicitId)) returnIdentity.id = explicitId;
      }

      return {
        ctime: stamp,
        on_hold_reason__desc: returnOccurrenceReason(node) || 'Retorno LMHub em espera',
        return_occurrence: true,
        current_return: false,
        return_operator: returnOperator,
        return_operator_id: returnIdentity.id,
        return_operator_name: returnIdentity.name,
        index
      };
    }).filter(Boolean)
      .sort((a, b) => Number(a.ctime) - Number(b.ctime) || a.index - b.index);

    // Evita duplicidade caso o mesmo evento apareça repetido em estruturas internas.
    const unique = [];
    const seen = new Set();
    for (const item of matches) {
      const key = String(item.ctime) + '|' + normalize(item.on_hold_reason__desc);
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(item);
    }

    if (unique.length) unique[unique.length - 1].current_return = true;
    return unique;
  }

  function returnCycleStartTimestamp(tracking) {
    const occurrences = extractReturnOccurrences(tracking);
    return occurrences.length ? Number(occurrences[0].ctime || 0) : 0;
  }

  function assignmentTaskId(message) {
    const text = String(message || '');
    if (!/Assignment Task/i.test(text)) return '';
    // Priorizar formato historicamente validado [AT...].
    const bracketed = String(text.match(/\[(AT[^\]\s]+)\]/i)?.[1] || '').trim();
    if (bracketed) return bracketed;
    // Algumas versões do rastreio escrevem "Assignment Task AT123..."
    // sem colchetes. Exigir dígito no ID evita capturar palavras comuns.
    return String(text.match(/\b(AT(?=[A-Z0-9]*\d)[A-Z0-9]{6,})\b/i)?.[1] || '').trim();
  }

  function assignmentTaskIdFromNode(node) {
    // Marcadores explícitos sem mensagem textual são comuns em algumas respostas.
    const candidates = [node?.assignment_task_id, node?.assignmentTaskId,
      node?.assignment_task?.id, node?.assignment?.assignment_task_id];
    for (const value of candidates) {
      const id = String(value || '').trim().toUpperCase();
      if (/^AT[A-Z0-9]{6,}$/.test(id)) return id;
    }
    return '';
  }

  function trackingDriverIdentity(node) {
    const operator = String(node?.operator || '').trim();
    const operatorMatch = operator.match(/^\s*\[([^\]]+)\]\s*(.+?)\s*$/);
    if (operatorMatch) {
      return { id: String(operatorMatch[1] || '').trim(), name: String(operatorMatch[2] || '').trim() };
    }

    const message = String(node?.message || '').trim();
    const messageMatch = message.match(/Motorista\s*:\s*\[([^\]]+)\]\s*([^;]+)/i);
    if (messageMatch) {
      return { id: String(messageMatch[1] || '').trim(), name: String(messageMatch[2] || '').trim() };
    }

    return { id: '', name: '' };
  }

  function nodeRepresentsDelivering(node) {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return false;
    if (String(node?.status ?? '').trim() === '2') return true;

    return primitiveEntries(node).some(([key, value]) => {
      const nk = normalize(key);
      if (!/status|state/.test(nk)) return false;
      return trackingStatusText(value) === 'delivering';
    });
  }

  function nodeRepresentsServicePointRoute(node) {
    if (String(node?.status ?? '').trim() === '149') return true;
    return primitiveEntries(node).some(([key, value]) =>
      /status|state/i.test(key) &&
      /^(?:transport(?:ando|ado)_para|transport(?:ing|ed)_to)_(?:sp|service_point)$/.test(trackingStatusText(value))
    );
  }

  function extractAssignmentDeliveryCycles(tracking, includeServicePoints = false) {
    const events = collectAllObjects(tracking)
      .map((node, index) => ({
        node,
        index,
        ctime: returnEventTimestamp(node)
      }))
      .filter(item => item.ctime)
      .sort((a, b) => Number(a.ctime) - Number(b.ctime) || a.index - b.index);

    let currentAssignmentId = '';
    const cycles = [];

    for (const event of events) {
      const at = assignmentTaskId(event.node?.message) ||
        assignmentTaskId(event.node?.description) ||
        assignmentTaskIdFromNode(event.node);

      if (at) {
        currentAssignmentId = at;
        cycles.push({
          assignmentId: currentAssignmentId,
          ctime: Number(event.ctime),
          driverId: '',
          driverName: '',
          source: 'tracking_assignment_marker'
        });
      }

      const servicePoint = includeServicePoints && nodeRepresentsServicePointRoute(event.node);
      if (!currentAssignmentId || (!servicePoint && !nodeRepresentsDelivering(event.node))) continue;

      const driver = trackingDriverIdentity(event.node);
      cycles.push({
        assignmentId: currentAssignmentId,
        ctime: Number(event.ctime),
        driverId: driver.id,
        driverName: driver.name,
        source: servicePoint ? 'tracking_service_point' : 'tracking_delivering'
      });
    }

    return cycles.filter((item, index, list) =>
      list.findIndex(other =>
        other.assignmentId === item.assignmentId &&
        Number(other.ctime || 0) === Number(item.ctime || 0) &&
        String(other.source || '') === String(item.source || '')
      ) === index
    );
  }

  function assignmentCycleForAttempt(attempt, cycles) {
    const attemptTime = Number(attempt?.ctime || 0);
    if (!attemptTime || !cycles.length) return null;

    const beforeAttempt = cycles.filter(item => Number(item.ctime || 0) <= attemptTime);
    if (!beforeAttempt.length) return null;

    const attemptDriverId = getDriverId(attempt);
    const hasDriverId = attemptDriverId && attemptDriverId !== 'Não informado';
    if (hasDriverId) {
      const sameDriver = beforeAttempt.filter(item =>
        String(item.driverId || '').trim() === String(attemptDriverId).trim()
      );
      if (sameDriver.length) return sameDriver[sameDriver.length - 1];
    }

    return beforeAttempt[beforeAttempt.length - 1];
  }

  function assignmentPrimitiveEntriesWithPath(item) {
    const entries = [];
    const seen = new WeakSet();

    const walk = (value, path = [], depth = 0) => {
      if (value === null || value === undefined || depth > 8) return;

      if (Array.isArray(value)) {
        value.forEach((child, index) => walk(child, path.concat(String(index)), depth + 1));
        return;
      }

      if (typeof value === 'object') {
        if (seen.has(value)) return;
        seen.add(value);
        Object.entries(value).forEach(([rawKey, child]) => {
          walk(child, path.concat(rawKey), depth + 1);
        });
        return;
      }

      const normalizedPath = path
        .map(part => normalize(part).replace(/[\s_-]+/g, ' ').trim())
        .filter(Boolean)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();

      const leafKey = path.length
        ? normalize(path[path.length - 1]).replace(/[\s_-]+/g, ' ').trim()
        : '';

      const text = String(value || '').trim();
      if (!text) return;

      entries.push({
        key: leafKey,
        path: normalizedPath,
        rawPath: path.join('.'),
        value: text
      });
    };

    walk(item || {});
    return entries;
  }

  function assignmentPrimitiveValue(item, predicate) {
    const entries = assignmentPrimitiveEntriesWithPath(item);
    for (const entry of entries) {
      if (predicate(entry.key, entry.value, entry.rawPath, entry.path)) {
        return entry.value;
      }
    }
    return '';
  }

  function assignmentMainNeighborhood(item) {
    const entries = assignmentPrimitiveEntriesWithPath(item);
    const forbidden = /(?:^| )(city|cidade|municipio|municipality|station|estacao|hub|agency|agencia|driver|motorista)(?: |$)/;

    const score = entry => {
      const key = String(entry.key || '');
      const path = String(entry.path || '');
      if (!entry.value || forbidden.test(path)) return -1;

      if (path === 'bairro principal' || path.endsWith(' bairro principal')) return 100;
      if (/\b(main|primary|principal) (district|neighborhood|neighbourhood|bairro)( name)?\b/.test(path)) return 95;
      if (/\b(district|neighborhood|neighbourhood|bairro) (main|primary|principal)( name)?\b/.test(path)) return 94;
      if (/\b(main|primary|principal) (sort code|sorting code)( name)?\b/.test(path)) return 92;
      if (/\b(sort code|sorting code) (main|primary|principal)( name)?\b/.test(path)) return 91;
      if (/\b(sort code name|sorting code name)\b/.test(path)) return 88;

      // Suporta estruturas aninhadas, por exemplo:
      // main_area: { name: "Gravata" } / district: { name: "Gravata" }.
      if (/\b(main|primary|principal) (area|zone|region) (name|label|description)\b/.test(path)) return 84;
      if (/\b(delivery|route) (district|neighborhood|neighbourhood|bairro) (name|label)\b/.test(path)) return 82;
      if (/\b(district|neighborhood|neighbourhood|bairro) (name|label)\b/.test(path)) return 78;

      // Fallback controlado: não aceita cidade/estação/agency/driver.
      if (/\b(bairro|district|neighborhood|neighbourhood)\b/.test(path)) return 72;
      if (key === 'main area' || key === 'primary area' || key === 'principal area') return 68;

      return -1;
    };

    const ranked = entries
      .map(entry => ({ entry, score: score(entry) }))
      .filter(item => item.score >= 0)
      .sort((a, b) => b.score - a.score);

    return ranked.length ? ranked[0].entry.value : '';
  }

  function assignmentAgencyValue(item) {
    return assignmentPrimitiveValue(item, function(key) {
      if (/\\bid\\b/.test(key)) return false;
      return (
        key === 'agency' ||
        key === 'agency name' ||
        key === 'agency 3pl' ||
        key === 'agencia' ||
        key === 'agencia 3pl' ||
        key === '3pl' ||
        key === '3pl name' ||
        (key.includes('agency') && !key.includes('id')) ||
        (key.includes('agencia') && !key.includes('id'))
      );
    });
  }

  function assignmentAgencyIdValue(item) {
    return assignmentPrimitiveValue(item, function(key) {
      return key === 'agency id' || key === 'agencia id' || key === '3pl id';
    });
  }

  function assignmentDriverIdValue(item) {
    return assignmentPrimitiveValue(item, function(key) {
      return key === 'driver id' || key === 'motorista id' || key === 'courier id';
    });
  }

  function assignmentDriverNameValue(item) {
    return assignmentPrimitiveValue(item, function(key) {
      if (key.includes('station') || key.includes('estacao')) return false;
      return (
        key === 'driver name' ||
        key === 'motorista' ||
        key === 'motorista nome' ||
        key === 'courier name'
      );
    });
  }

  function assignmentRowIdValue(item) {
    return assignmentPrimitiveValue(item, function(key) {
      return (
        key === 'assignment task id' ||
        key === 'assignment id' ||
        key === 'id da at' ||
        key === 'at id'
      );
    });
  }

  function assignmentSearchItem(response, assignmentId) {
    const key = String(assignmentId || '').trim().toUpperCase();
    const data = response && response.data !== undefined ? response.data : response;

    const directLists = [
      data?.list,
      data?.rows,
      data?.items,
      data?.data,
      response?.list,
      response?.rows,
      response?.items
    ].filter(Array.isArray);

    const directCandidates = directLists.flat().filter(item => item && typeof item === 'object');
    const allObjects = collectAllObjects(data || {});
    const candidates = [...directCandidates, ...allObjects];

    const exact = candidates.filter(item =>
      String(assignmentRowIdValue(item) || '').trim().toUpperCase() === key
    );

    const score = item => {
      let value = 0;
      if (assignmentAgencyValue(item)) value += 4;
      if (assignmentMainNeighborhood(item)) value += 4;
      if (assignmentDriverIdValue(item)) value += 2;
      if (assignmentDriverNameValue(item)) value += 2;
      return value;
    };

    if (exact.length) {
      return exact.sort((a, b) => score(b) - score(a))[0];
    }

    // Não aceitar a primeira AT da busca se ela identificar uma AT diferente.
    // Resposta sem ID explícito só é aceita quando há UMA única linha candidata.
    const uniqueRows = Array.from(new Set(directCandidates));
    if (uniqueRows.length === 1 && !assignmentRowIdValue(uniqueRows[0])) {
      return uniqueRows[0];
    }
    receiveDiagPush('assignment_lookup_no_exact_id', {
      assignment_task_id: key,
      candidates: directCandidates.length
    });
    return null;
  }

  async function fetchAssignmentAgency(assignmentId) {
    const key = String(assignmentId || '').trim().toUpperCase();
    if (!key) return null;
    if (assignmentAgencyCache.has(key)) return assignmentAgencyCache.get(key);

    try {
      const response = await fetchJson(ASSIGNMENT_SEARCH_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        body: JSON.stringify({
          assignment_task_id: key,
          pageno: 1,
          count: 20,
          search_type: 0
        })
      });

      const item = assignmentSearchItem(response, key);
      if (!item) {
        receiveDiagPush('assignment_lookup_empty', {
          assignment_task_id: key
        });
        return null;
      }

      const result = {
        assignmentId: String(assignmentRowIdValue(item) || key).trim(),
        exactAssignmentId: String(assignmentRowIdValue(item) || '').trim().toUpperCase() === key,
        agency: String(assignmentAgencyValue(item) || '').trim(),
        agencyId: String(assignmentAgencyIdValue(item) || '').trim(),
        driverId: String(assignmentDriverIdValue(item) || '').trim(),
        driverName: String(assignmentDriverNameValue(item) || '').trim(),
        mainNeighborhood: String(assignmentMainNeighborhood(item) || '').trim()
      };

      receiveDiagPush('assignment_lookup_resolved', {
        assignment_task_id: key,
        agency: result.agency,
        main_neighborhood: result.mainNeighborhood,
        driver_id: result.driverId,
        neighborhood_candidates: result.mainNeighborhood
          ? []
          : assignmentPrimitiveEntriesWithPath(item)
              .filter(entry => /bairro|district|neigh|sort|area|zone|region/i.test(entry.path))
              .slice(0, 20)
              .map(entry => ({ path: entry.path, value: entry.value }))
      });

      // Resposta parcial não pode ficar em cache definitivo e impedir nova consulta.
      if (result.agency && result.mainNeighborhood) assignmentAgencyCache.set(key, result);
      return result;
    } catch (error) {
      receiveDiagPush('assignment_lookup_error', {
        assignment_task_id: key,
        error: String(error?.message || error || '')
      });
      console.warn('[SPX-DV] Falha ao consultar Agência (3PL) da AT', key, error);
      return null;
    }
  }

  async function enrichAttemptsWithAssignmentAgency(attempts, tracking, version) {
    if (!Array.isArray(attempts) || !attempts.length || !tracking) return attempts || [];

    const cycles = extractAssignmentDeliveryCycles(tracking, true);
    if (!cycles.length) return attempts;

    const linked = attempts.map(attempt => {
      const active = cycles.filter(c => c.ctime <= Number(attempt.ctime)).pop();
      const cycle = active?.source === 'tracking_service_point'
        ? active : assignmentCycleForAttempt(attempt, cycles.filter(c => c.source !== 'tracking_service_point'));
      if (!cycle) return attempt;
      return {
        ...attempt,
        assignment_task_id: cycle.assignmentId,
        assignment_driver_id: cycle.driverId,
        assignment_service_point: cycle.source === 'tracking_service_point',
        assignment_driver_name: cycle.driverName
      };
    });

    const assignmentIds = [...new Set(linked
      .map(item => String(item?.assignment_task_id || '').trim().toUpperCase())
      .filter(Boolean))];

    if (!assignmentIds.length) return linked;

    const results = await Promise.all(assignmentIds.map(async assignmentId => [
      assignmentId,
      await fetchAssignmentAgency(assignmentId)
    ]));

    if (version !== null && version !== undefined && version !== currentRequest) return linked;

    const byAssignment = new Map(results);
    return linked.map(attempt => {
      const assignmentId = String(attempt?.assignment_task_id || '').trim().toUpperCase();
      const details = byAssignment.get(assignmentId);
      if (!details) return attempt;

      const attemptDriverId = getDriverId(attempt);
      const knownAttemptDriver = attemptDriverId && attemptDriverId !== 'Não informado';
      const agencyDriverId = String(details.driverId || '').trim();
      const driverMismatch = Boolean(
        knownAttemptDriver &&
        agencyDriverId &&
        String(attemptDriverId).trim() !== agencyDriverId
      );

      return {
        ...attempt,
        assignment_agency: details.agency,
        assignment_agency_id: details.agencyId,
        assignment_driver_lookup_name: details.driverName,
        assignment_main_neighborhood: attempt.assignment_service_point &&
          (!details.exactAssignmentId || driverMismatch ||
            (knownAttemptDriver && attempt.assignment_driver_id && String(attemptDriverId) !== String(attempt.assignment_driver_id)) ||
            !isUsefulNeighborhood(details.mainNeighborhood)) ? '' : details.mainNeighborhood,
        assignment_agency_mismatch: driverMismatch
      };
    });
  }


  // Conferência é fonte de associação, nunca de recebimento. Cache curto por BR
  // compartilha consultas entre preview e inbox; falhas não viram sucesso vazio.
  const returnAuditCache = new Map();

  async function fetchReturnAuditPages(path, params) {
    const rows = [];
    const count = 24;
    for (let page = 1; page <= 5; page++) {
      const query = new URLSearchParams({ ...params, page_no: String(page), count: String(count) });
      const response = await fetchJson('https://spx.shopee.com.br/api/in-station/lmhub/audit/' + path + '?' + query);
      const data = response?.data;
      if (response?.retcode !== 0 || !Array.isArray(data?.list) ||
          !Number.isInteger(data.total) || data.total < 0) throw new Error('Resposta de conferência inválida');
      rows.push(...data.list);
      if (rows.length >= data.total) return rows;
      if (!data.list.length) break;
    }
    throw new Error('Conferência incompleta: limite de páginas');
  }

  async function fetchReturnAuditTasks(shipmentId) {
    const key = String(shipmentId || '').trim().toUpperCase();
    if (!/^BR[A-Z0-9]{8,}$/.test(key)) throw new Error('BR inválido para conferência');
    const cached = returnAuditCache.get(key);
    if (cached && cached.expires > Date.now()) return cached.promise;
    const entry = { expires: Date.now() + 60000, targets: new Map() };
    entry.promise = fetchReturnAuditPages('task/list', { shipment_id: key });
    returnAuditCache.set(key, entry);
    if (returnAuditCache.size > 100) returnAuditCache.delete(returnAuditCache.keys().next().value);
    try { return await entry.promise; }
    catch (error) { if (returnAuditCache.get(key) === entry) returnAuditCache.delete(key); throw error; }
  }

  async function findReturnAgencyFromAudit(shipmentId, attempt) {
    const key = String(shipmentId || '').trim().toUpperCase();
    const driverId = String(attempt?.return_operator_id || '').trim();
    const occurrenceTime = Number(attempt?.ctime || 0);
    if (!driverId || !occurrenceTime) return null;
    const tasks = (await fetchReturnAuditTasks(key))
      .filter(task => Number(task.create_time) > 0 && Number(task.create_time) <= occurrenceTime)
      .sort((a, b) => Number(b.create_time) - Number(a.create_time));
    // Limite explícito: não varrer indefinidamente durante a operação.
    if (tasks.length > 5) throw new Error('Muitas VTs candidatas: requer diagnóstico');
    const matches = [];
    let candidates = 0;
    for (const task of tasks) {
      const taskId = String(task.validation_task_id || '').trim();
      if (!/^VT[A-Z0-9]+$/.test(taskId)) throw new Error('VT sem identidade válida');
      const cache = returnAuditCache.get(key);
      let promise = cache?.targets.get(taskId);
      if (!promise) {
        promise = fetchReturnAuditPages('target/list', { shipment_id: key, task_id: taskId });
        cache?.targets.set(taskId, promise);
      }
      let targets;
      try { targets = await promise; }
      catch (error) { cache?.targets.delete(taskId); throw error; }
      for (const target of targets) {
        const at = String(target.target_id || '').trim().toUpperCase();
        const validatedAt = Number(target.validation_end_time || 0);
        if (!/^AT[A-Z0-9]+$/.test(at) || !validatedAt || validatedAt > occurrenceTime) continue;
        if (++candidates > 10) throw new Error('Muitas ATs candidatas: requer diagnóstico');
        const details = await fetchAssignmentAgency(at);
        // Uma resposta indisponível não permite escolher silenciosamente outra AT.
        if (!details) throw new Error('AT da conferência indisponível');
        if (!details.exactAssignmentId || String(details.assignmentId).toUpperCase() !== at || String(details.driverId) !== driverId || !details.agency) continue;
        matches.push({ ...details, taskId, validatedAt });
      }
    }
    // Vários resultados concordantes podem fornecer a agência do motorista.
    // Agências conflitantes ficam sem preenchimento, com diagnóstico explícito.
    if (new Set(matches.map(item => item.agency.trim().toUpperCase())).size > 1) {
      throw new Error('Agências conflitantes para o motorista nas conferências');
    }
    return matches.sort((a, b) => b.validatedAt - a.validatedAt)[0] || null;
  }

  async function enrichReturnOccurrencesWithAssignmentAgency(returnOccurrences, tracking, version) {
    const linked = await enrichReturnOccurrencesFromTracking(returnOccurrences, tracking, version);
    const shipmentId = String(tracking?.data?.shipment_id || '').trim().toUpperCase();
    if (!shipmentId) return linked;
    const result = [];
    for (const attempt of linked) {
      if (version != null && version !== currentRequest) return linked;
      if (attempt.assignment_agency_return_match && attempt.assignment_agency) { result.push(attempt); continue; }
      try {
        const details = await findReturnAgencyFromAudit(shipmentId, attempt);
        if (details) {
          receiveDiagPush('return_agency_audit_match', {
            shipment_id: shipmentId, occurrence_timestamp: attempt.ctime,
            driver_id: attempt.return_operator_id, assignment_task_id: details.assignmentId,
            validation_task_id: details.taskId, agency: details.agency
          });
          result.push({ ...attempt, assignment_task_id: details.assignmentId,
            assignment_agency: details.agency, assignment_agency_id: details.agencyId,
            assignment_agency_return_match: true, assignment_agency_source: 'audit_driver_match',
            assignment_validation_task_id: details.taskId });
          continue;
        }
        receiveDiagPush('return_agency_audit_no_match', { shipment_id: shipmentId, driver_id: attempt.return_operator_id, occurrence_timestamp: attempt.ctime });
      } catch (error) {
        receiveDiagPush('return_agency_audit_error', { shipment_id: shipmentId, occurrence_timestamp: attempt.ctime, error: String(error?.message || error) });
      }
      result.push(attempt);
    }
    return result;
  }

  async function enrichReturnOccurrencesFromTracking(returnOccurrences, tracking, version) {
    if (!Array.isArray(returnOccurrences) || !returnOccurrences.length || !tracking) {
      return returnOccurrences || [];
    }

    const cycles = extractAssignmentDeliveryCycles(tracking);
    if (!cycles.length) {
      const nodes = collectAllObjects(tracking?.data?.tracking_list);
      const marked = nodes.filter(node =>
        /assignment task/i.test(String(node?.message || '') + ' ' + String(node?.description || ''))
      );
      receiveDiagPush('return_assignment_cycles_missing', {
        occurrence_count: returnOccurrences.length,
        tracking_assignment_markers: marked.length,
        marker_field_keys: marked.slice(0, 3).map(node =>
          Object.keys(node).filter(key => /assignment|task|operator|driver|message|description|status/i.test(key)).slice(0, 12)
        )
      });
      return returnOccurrences;
    }

    const assignmentIds = [...new Set(cycles
      .map(item => String(item?.assignmentId || '').trim().toUpperCase())
      .filter(Boolean))];

    if (!assignmentIds.length) {
      receiveDiagPush('return_assignment_ids_missing', {
        occurrence_count: returnOccurrences.length,
        detected_cycles: cycles.length
      });
      return returnOccurrences;
    }

    const results = await Promise.all(assignmentIds.map(async assignmentId => [
      assignmentId,
      await fetchAssignmentAgency(assignmentId)
    ]));

    if (version !== null && version !== undefined && version !== currentRequest) {
      return returnOccurrences;
    }

    const byAssignment = new Map(results);

    return returnOccurrences.map(attempt => {
      const occurrenceTime = Number(attempt?.ctime || 0);
      const returnDriverId = String(attempt?.return_operator_id || '').trim();
      if (!occurrenceTime || !returnDriverId) return attempt;

      const candidates = cycles
        .filter(item => Number(item?.ctime || 0) <= occurrenceTime)
        .slice()
        .sort((a, b) => Number(b?.ctime || 0) - Number(a?.ctime || 0));

      let matchedCycle = null;
      let matchedDetails = null;

      for (const cycle of candidates) {
        const assignmentId = String(cycle?.assignmentId || '').trim().toUpperCase();
        if (!assignmentId) continue;

        const details = byAssignment.get(assignmentId);
        if (!details) continue;

        const cycleDriverId = String(cycle?.driverId || '').trim();
        const detailsDriverId = String(details?.driverId || '').trim();

        if (
          detailsDriverId === returnDriverId &&
          (!cycleDriverId || cycleDriverId === returnDriverId)
        ) {
          matchedCycle = cycle;
          matchedDetails = details;
          break;
        }
      }

      if (!matchedCycle || !matchedDetails) {
        receiveDiagPush('return_agency_no_matching_at', {
          occurrence_timestamp: occurrenceTime,
          driver_id: returnDriverId,
          candidate_ats: candidates.length
        });
        return {
          ...attempt,
          assignment_agency_return_match: false
        };
      }

      return {
        ...attempt,
        assignment_task_id: String(matchedCycle.assignmentId || '').trim(),
        assignment_agency: String(matchedDetails.agency || '').trim(),
        assignment_agency_id: String(matchedDetails.agencyId || '').trim(),
        assignment_driver_lookup_name: String(matchedDetails.driverName || '').trim(),
        assignment_main_neighborhood: String(matchedDetails.mainNeighborhood || '').trim(),
        assignment_agency_return_match: true
      };
    });
  }

  function nodeIsAnyOnhold(node) {
    if (!node || typeof node !== 'object') return false;
    if (String(node?.status ?? '').trim() === '5') return true;
    if (nodeIsReturnOnhold(node)) return true;

    const text = [
      node?.message, node?.description, node?.title, node?.remark
    ].filter(Boolean).join(' ');

    return /pedido\s+em\s+espera\s*:/i.test(text) ||
      /on\s*hold/i.test(text) && Boolean(String(node?.on_hold_reason || '').trim());
  }

  function trackingEventsChronological(tracking) {
    const nodes = collectTrackingNodes(tracking?.data?.tracking_list);
    const seen = new Set();

    return nodes.map((node, index) => ({
      node,
      index,
      ctime: returnEventTimestamp(node)
    }))
      .filter(item => item.ctime)
      .filter(item => {
        const key = String(item.node?.id || '') + '|' +
          String(item.ctime) + '|' + String(item.node?.status ?? '') + '|' +
          String(item.node?.message || '');
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => Number(a.ctime) - Number(b.ctime) || a.index - b.index);
  }

  function nodeRepresentsLmHubReceived(node) {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return false;

    // Real Return fixtures: status 10 alone is ambiguous across SPX enums.
    // Restrict this fallback to a tracked receipt at LM Hub with Single/Mass.
    const station = normalize(node.station_name || '');
    const tags = Array.isArray(node.tags) ? node.tags.map(normalize) : [];
    if (String(node.status) === '10' &&
        normalize(node.message) === 'pedido em devolucao' &&
        /lm[ _]*hub|last[ _]*mile[ _]*hub/.test(station) &&
        tags.some(tag => tag === 'single' || tag === 'mass')) return true;

    const values = primitiveEntries(node).map(([, value]) => String(value || ''));
    const statusTexts = values.map(trackingStatusText);

    // Return usa a ordem inversa: "Retorno_Recebido_LMHub", não
    // "LMHub_Recebido". Este evento serve só para EXIBIR a chegada no
    // rastreio; NÃO equivale ao retcode=0 da API de recebimento real.
    const returnReceivedStatuses = new Set([
      'retorno_recebido_lmhub',
      'retorno_lmhub_recebido',
      'return_received_lmhub',
      'return_lmhub_received'
    ]);
    if (statusTexts.some(text => returnReceivedStatuses.has(text))) return true;

    if (statusTexts.some(text =>
      text.includes('lmhub_recebido') ||
      text.includes('lm_hub_recebido') ||
      text.includes('lmhub_received') ||
      text.includes('lm_hub_received') ||
      text.includes('last_mile_hub_received')
    )) return true;

    const text = normalize([
      node?.message,
      node?.description,
      node?.title,
      node?.remark,
      ...values
    ].filter(Boolean).join(' '));

    return (
      /lm\s*hub.*recebid/.test(text) ||
      /last\s*mile\s*hub.*recebid/.test(text) ||
      /last\s*mile\s*hub.*received/.test(text) ||
      /pedido.*chegou.*last\s*mile\s*hub.*entrega/.test(text)
    );
  }

  function latestLmHubReceivedAfterOccurrence(tracking, occurrenceTimestamp) {
    const occurrenceTime = Number(occurrenceTimestamp || 0);
    if (!occurrenceTime) return 0;

    const matches = trackingEventsChronological(tracking)
      .filter(item =>
        Number(item?.ctime || 0) > occurrenceTime &&
        nodeRepresentsLmHubReceived(item?.node)
      );

    return matches.length
      ? Number(matches[matches.length - 1]?.ctime || 0)
      : 0;
  }

  function syncReceivedAtFromTracking(shipmentId, tracking, occurrenceTimestamp) {
    const shipment = String(shipmentId || '').trim().toUpperCase();
    const occurrenceTime = Number(occurrenceTimestamp || 0);
    if (!shipment || !occurrenceTime) return 0;

    latestOccurrenceByShipment.set(shipment, occurrenceTime);
    const receivedSeconds = latestLmHubReceivedAfterOccurrence(tracking, occurrenceTime);
    rememberReceivedAt(shipment, receivedSeconds ? receivedSeconds * 1000 : 0);
    if (receivedSeconds && trackingEventsChronological(tracking).some(item =>
      Number(item?.ctime || 0) === receivedSeconds &&
      primitiveEntries(item.node).some(([, value]) =>
        trackingStatusText(value) === 'retorno_recebido_lmhub'
      )
    )) {
      receiveDiagPush('return_tracking_received_visible', {
        shipment_id: shipment,
        occurrence_timestamp: occurrenceTime,
        tracking_received_at: receivedSeconds * 1000,
        // Esta evidência visual nunca registra recebimento no Dashboard.
        dashboard_capture_triggered: false
      });
    }
    return receivedSeconds;
  }

  async function refreshReceivedAtFromTracking(shipmentId) {
    const shipment = String(shipmentId || '').trim().toUpperCase();
    const occurrenceTime = Number(latestOccurrenceByShipment.get(shipment) || 0);
    if (!shipment || !occurrenceTime) return false;

    for (const delay of [350, 900, 1800, 3200, 5200]) {
      if (delay) await sleep(delay);
      try {
        const tracking = await fetchJson(
          'https://spx.shopee.com.br/api/fleet_order/order/detail/tracking_info?shipment_id=' +
          encodeURIComponent(shipment)
        );
        const receivedSeconds = latestLmHubReceivedAfterOccurrence(tracking, occurrenceTime);
        if (!receivedSeconds) continue;

        rememberReceivedAt(shipment, receivedSeconds * 1000);
        receiveDiagPush('tracking_received_at_found', {
          shipment_id: shipment,
          occurrence_timestamp: occurrenceTime,
          received_at: receivedSeconds * 1000
        });
        return true;
      } catch {}
    }

    return false;
  }

  function nodeEndsPendingOnhold(node) {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return false;
    if (nodeIsAnyOnhold(node)) return false;

    // Uma nova saída em rota encerra a ocorrência anterior.
    if (nodeRepresentsDelivering(node)) return true;

    const entries = primitiveEntries(node);
    const statusTexts = entries.map(([, value]) => trackingStatusText(value));
    const messageText = [
      node?.message, node?.description, node?.title, node?.remark
    ].filter(Boolean).join(' ');
    const normalizedMessage = normalize(messageText);

    // Entregue.
    if (String(node?.status ?? '').trim() === '4') return true;
    if (statusTexts.some(text => text === 'delivered' || text.endsWith('_delivered'))) return true;
    if (/pedido\s+entregue|entrega\s+concluida/.test(normalizedMessage)) return true;

    // Retorno saiu do OnHold e passou a retornar.
    if (statusTexts.some(text =>
      text.includes('return_lmhub_returning') ||
      text.includes('retorno_lmhub_retornando')
    )) return true;
    if (/devolucao\s+em\s+retorno|retorno.*retornando/.test(normalizedMessage)) return true;

    // Entrada/recebimento efetivo no LMHub também encerra o OnHold anterior.
    // Não basta a palavra LMHub isolada: exigimos linguagem operacional de
    // recebimento/entrada para não confundir eventos informativos.
    if (
      /lmhub/.test(normalizedMessage) &&
      /recebid|entrada|inbound|recepcao/.test(normalizedMessage)
    ) return true;

    return false;
  }

  function occurrenceIsReceivableNow(attempt, tracking, scanUnix) {
    const occurrenceTime = Number(attempt?.ctime || 0);
    if (!occurrenceTime) return false;

    const events = trackingEventsChronological(tracking);

    // Antes, qualquer evento posterior ao OnHold bloqueava o envio. Isso gerou
    // falso negativo em BRs válidos porque o tracking contém eventos meramente
    // informativos (AT, auditoria, endereço etc.). Agora só uma mudança REAL do
    // ciclo encerra a ocorrência pendente.
    const firstLaterState = events.find(item =>
      Number(item.ctime) > occurrenceTime && nodeEndsPendingOnhold(item.node)
    );

    if (!firstLaterState) return true;

    // Se a própria leitura no Recebimento acabou de gerar a mudança de estado,
    // ainda é a ocorrência que está sendo recebida agora.
    const scannedAt = Number(scanUnix || 0);
    return scannedAt > 0 && Math.abs(Number(firstLaterState.ctime) - scannedAt) <= 300;
  }

  function fetchNeighborhoodFromCentralCache(shipmentId, timeoutMs = 2600) {
    const shipment = String(shipmentId || '').trim().toUpperCase();
    if (!shipment || !ONHOLD_DATA_WEBAPP_URL) return Promise.resolve('');

    return new Promise(resolve => {
      const suffix = String(Date.now()) + '_' + Math.random().toString(36).slice(2, 9);
      const callbackName = '__spxDvNeighborhood_' + suffix;
      const script = document.createElement('script');
      let finished = false;

      const finish = value => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        try { script.remove(); } catch {}
        try { delete window[callbackName]; } catch {}
        resolve(String(value || '').trim());
      };

      window[callbackName] = payload => {
        finish(payload && payload.ok ? payload.neighborhood : '');
      };

      const timer = window.setTimeout(() => finish(''), Math.max(800, Number(timeoutMs) || 2600));
      script.async = true;
      script.src = ONHOLD_DATA_WEBAPP_URL +
        '?view=neighborhood&shipment_id=' + encodeURIComponent(shipment) +
        '&callback=' + encodeURIComponent(callbackName) +
        '&_=' + Date.now();
      script.onerror = () => finish('');
      (document.head || document.documentElement).appendChild(script);
    });
  }

  function neighborhoodExportRange() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date()).reduce((result, part) => ({ ...result, [part.type]: part.value }), {});

    const todayStart = Math.floor(Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      3, 0, 0
    ) / 1000);

    return {
      start: todayStart - 35 * 86400,
      end: todayStart + 86400
    };
  }

  function neighborhoodExportPayload() {
    const range = neighborhoodExportRange();
    return {
      status: '1,2',
      tracking_status: '1,2',
      bulky_type: '1,0,2',
      order_account: NEIGHBOR_EXPORT_ORDER_ACCOUNTS,
      ctime: range.start + ',' + range.end,
      type: 1,
      format_condition: 'SPX-DV · atualização automática da base de Bairro / Sort Code Name'
    };
  }

  async function importNeighborhoodExportUrl(downloadUrl, taskId) {
    if (!downloadUrl || !ONHOLD_DATA_WEBAPP_URL) return false;
    try {
      await fetch(ONHOLD_DATA_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        credentials: 'include',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({
          action: 'neighborhood_import_url',
          download_url: String(downloadUrl),
          task_id: Number(taskId || 0)
        }),
        keepalive: true
      });
      return true;
    } catch (error) {
      console.warn('[SPX-DV] Não foi possível enviar a base de Bairro para o Dashboard central', error);
      return false;
    }
  }

  async function ensureNeighborhoodExportRefresh(force = false) {
    if (!NEIGHBOR_EXPORT_AUTO_ENABLED) return false;
    if (neighborhoodExportRefreshPromise) return neighborhoodExportRefreshPromise;

    const now = Date.now();
    let lastRefresh = 0;
    try { lastRefresh = Number(localStorage.getItem(NEIGHBOR_EXPORT_REFRESH_KEY) || 0); } catch {}
    if (!force && lastRefresh && now - lastRefresh < NEIGHBOR_EXPORT_REFRESH_MS) return false;

    neighborhoodExportRefreshPromise = (async () => {
      // Gravamos o início antes da chamada para impedir tempestade de exportações
      // quando vários BRs são processados ao mesmo tempo.
      try { localStorage.setItem(NEIGHBOR_EXPORT_REFRESH_KEY, String(Date.now())); } catch {}

      const created = await postJson(
        'https://spx.shopee.com.br/api/in-station/uni_receive/on_hold/list/export',
        neighborhoodExportPayload()
      );
      const taskId = Number(created?.data?.task_id || created?.data?.fms_task_id || 0);
      if (!taskId) throw new Error('Exportação de Bairro não retornou task_id.');

      let completed = false;
      const startedAt = Math.floor(Date.now() / 1000) - 7 * 86400;
      for (const delay of [1200, 1800, 2600, 3600, 5000, 7000]) {
        await sleep(delay);
        const status = await fetchJson(
          'https://spx.shopee.com.br/spxdata/api/export_platform/export_task/list_for_portal' +
          '?start_time=' + encodeURIComponent(startedAt) +
          '&task_ids=' + encodeURIComponent(taskId)
        );
        const task = Array.isArray(status?.data?.task_list)
          ? status.data.task_list.find(item => Number(item?.task_id || 0) === taskId) || status.data.task_list[0]
          : null;
        const exportStatus = Number(task?.export_status || 0);
        if (exportStatus === 2) {
          completed = true;
          break;
        }
        if (exportStatus > 2) throw new Error('Exportação de Bairro falhou (status ' + exportStatus + ').');
      }

      if (!completed) throw new Error('Exportação de Bairro ainda não concluiu.');

      const signed = await fetchJson(
        'https://spx.shopee.com.br/spxdata/api/export_platform/export_task/get_signed_download_url' +
        '?source=fms&task_id=' + encodeURIComponent(taskId)
      );
      const downloadUrl = String(signed?.data?.download_url || '').trim();
      if (!downloadUrl) throw new Error('Exportação de Bairro não retornou download_url.');

      return await importNeighborhoodExportUrl(downloadUrl, taskId);
    })().catch(error => {
      console.warn('[SPX-DV] Atualização automática da base de Bairro não concluída', error);
      // Permite nova tentativa mais cedo em caso de falha real.
      try { localStorage.removeItem(NEIGHBOR_EXPORT_REFRESH_KEY); } catch {}
      return false;
    }).finally(() => {
      neighborhoodExportRefreshPromise = null;
    });

    return neighborhoodExportRefreshPromise;
  }

  function tradeInfoCoordinates(tradeInfo, returnFlow) {
    // Return: somente GEO do VENDEDOR. Nunca usar localização do comprador.
    const info = tradeInfo?.data || tradeInfo || {};
    const roots = returnFlow
      ? [info.seller_info, info.trade_info?.seller_info, info.order_info?.seller_info,
          tradeInfo?.seller_info].filter(Boolean)
      : [info.buyer_info, info.trade_info?.buyer_info, info.order_info?.buyer_info,
          tradeInfo?.buyer_info].filter(Boolean);
    const prefix = returnFlow ? 'seller' : 'buyer';
    const read = (obj, keys) => {
      for (const key of keys) {
        const value = obj?.[key];
        if (value !== undefined && value !== null && String(value).trim() !== '') return Number(value);
      }
      return NaN;
    };
    for (const root of roots) {
      const containers = [root, root?.geo, root?.location, root?.geo_location, root?.coordinates]
        .filter(item => item && typeof item === 'object' && !Array.isArray(item));
      for (const location of containers) {
        const latitude = read(location, [prefix + '_geo_lat', prefix + '_latitude', 'geo_lat', 'latitude', 'lat']);
        const longitude = read(location, [prefix + '_geo_lng', prefix + '_geo_lon', prefix + '_longitude',
          'geo_lng', 'geo_lon', 'longitude', 'lng', 'lon']);
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
        if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) continue;
        if (latitude === 0 && longitude === 0) continue;
        return { latitude, longitude };
      }
    }
    return null;
  }

  async function fetchOccurrenceNeighborhoodDetails(shipmentId, returnFlow, tradeInfo = null) {
    const shipment = String(shipmentId || '').trim().toUpperCase();
    if (!shipment) {
      return {
        neighborhood: '',
        source: 'invalid_shipment',
        confidence: 'none',
        coordinates: false
      };
    }

    let coordinates = null;
    let lowConfidenceGeo = null;

    try {
      const info = tradeInfo || await fetchJson(
        'https://spx.shopee.com.br/api/fleet_order/order/detail/trade_info?shipment_id=' +
        encodeURIComponent(shipment)
      );
      coordinates = tradeInfoCoordinates(info, returnFlow);
      if (returnFlow && !coordinates) {
        const seller = info?.data?.seller_info || info?.data?.trade_info?.seller_info ||
          info?.data?.order_info?.seller_info || info?.seller_info || {};
        receiveDiagPush('return_seller_geo_missing', {
          shipment_id: shipment,
          seller_info_present: Boolean(Object.keys(seller).length),
          trade_info_present: Boolean(info),
          // Diagnóstico estrutural: NUNCA registrar coordenadas/endereço.
          seller_field_names: Object.keys(seller).filter(k =>
            /geo|lat|lon|lng|coordinate|location/i.test(k)
          ).slice(0, 15)
        });
      }

      if (coordinates) {
        const geo = await fetchGeoNeighborhood(
          coordinates.latitude,
          coordinates.longitude
        );
        const neighborhood = String(geo?.ok ? geo?.neighborhood || '' : '').trim();
        const confidence = String(geo?.confidence || (neighborhood ? 'medium' : 'none')).trim().toLowerCase();
        const source = String(geo?.source || 'geo').trim();

        receiveDiagPush('geo_neighborhood_lookup', {
          shipment_id: shipment,
          source,
          confidence,
          neighborhood,
          candidates: Array.isArray(geo?.candidates)
            ? geo.candidates.slice(0, 12).map(item => ({
                name: String(item?.name || ''),
                type: String(item?.type || ''),
                distance_m: Number(item?.distance_m || 0),
                source: String(item?.source || '')
              }))
            : []
        });

        if (neighborhood && (confidence === 'high' || confidence === 'medium')) {
          return {
            neighborhood,
            source,
            confidence,
            coordinates: true
          };
        }

        if (neighborhood) {
          lowConfidenceGeo = {
            neighborhood,
            source,
            confidence: confidence || 'low',
            coordinates: true
          };
        }
      }
    } catch (error) {
      console.warn('[SPX-DV] Geolocalização não resolveu o bairro', error);
    }

    if (!returnFlow) {
      const cached = await fetchNeighborhoodFromCentralCache(shipment).catch(() => '');
      if (cached) {
        return {
          neighborhood: String(cached).trim(),
          source: 'central_cache',
          confidence: 'medium',
          coordinates: Boolean(coordinates)
        };
      }
    }

    if (lowConfidenceGeo) return lowConfidenceGeo;

    return {
      neighborhood: 'Atualizar base',
      source: coordinates ? 'geo_unresolved' : 'no_coordinates',
      confidence: 'none',
      coordinates: Boolean(coordinates)
    };
  }

  function resolveOccurrenceNeighborhood(details, assignmentNeighborhood = '', servicePoint = false) {
    const info = details && typeof details === 'object'
      ? details
      : {
          neighborhood: String(details || '').trim(),
          source: 'legacy',
          confidence: 'medium',
          coordinates: false
        };

    const neighborhood = String(info?.neighborhood || '').trim();
    const assignment = String(assignmentNeighborhood || '').trim();
    if (servicePoint && isUsefulNeighborhood(assignment)) return assignment;
    const confidence = String(info?.confidence || '').trim().toLowerCase();

    if (
      assignment &&
      (
        !neighborhood ||
        normalize(neighborhood) === 'atualizar base' ||
        confidence === 'low' ||
        confidence === 'none'
      )
    ) {
      return assignment;
    }

    return neighborhood || assignment || 'Atualizar base';
  }

  async function fetchOccurrenceNeighborhood(shipmentId, returnFlow, tradeInfo = null) {
    const details = await fetchOccurrenceNeighborhoodDetails(shipmentId, returnFlow, tradeInfo);
    return String(details?.neighborhood || '').trim() || 'Atualizar base';
  }

  function currentOccurrenceSheetPayload(shipmentId, attempt, returnFlow, neighborhood, operatorLogin = '', receivedAt = 0) {
    const reason = translateReason(attempt?.on_hold_reason__desc);
    const isReturnAttempt = Boolean(attempt?.return_occurrence);

    const rawDriverId = isReturnAttempt
      ? String(attempt?.return_operator_id || '').trim()
      : getDriverId(attempt);

    const driverId = rawDriverId === 'Não informado' ? '' : rawDriverId;
    const driverName = isReturnAttempt
      ? String(attempt?.return_operator_name || '').trim()
      : String(attempt?.driver_name || '').trim();

    const agency = isReturnAttempt
      ? (
          attempt?.assignment_agency_return_match
            ? String(attempt?.assignment_agency || '').trim()
            : ''
        )
      : String(attempt?.assignment_agency || '').trim();

    return {
      shipment_id: String(shipmentId || '').trim().toUpperCase(),
      reason: String(reason || '').trim(),
      driver_id: String(driverId || '').trim(),
      driver_name: driverName,
      agency: agency,
      neighborhood: String(neighborhood || '').trim(),
      occurrence_timestamp: Number(attempt?.ctime || 0),
      flow: returnFlow ? 'Return_LMHub' : 'LMHub',
      operator_login: String(operatorLogin || '').trim().toLowerCase(),
      received_at: Number(receivedAt || Date.now())
    };
  }


  async function markLocalDashboardEnrichment(occurrenceKey, payload) {
    if (!occurrenceKey || !payload) return;
    const patched = record => ({
      ...record,
      agency: String(payload.agency || record.agency || '').trim(),
      neighborhood: isUsefulNeighborhood(payload.neighborhood)
        ? String(payload.neighborhood).trim()
        : String(record.neighborhood || payload.neighborhood || '').trim()
    });
    try {
      await ensureDashboardMigration();
      const current = await dashboardDbGet(occurrenceKey);
      if (current) await dashboardDbPut(patched(current));
    } catch {
      try {
        const legacy = readLegacyDashboardQueue();
        if (!legacy.records[occurrenceKey]) return;
        legacy.records[occurrenceKey] = patched(legacy.records[occurrenceKey]);
        localStorage.setItem(DASHBOARD_QUEUE_KEY, JSON.stringify(legacy));
      } catch {}
    }
  }

  function scheduleDashboardEnrichmentSoon() {
    if (dashboardEnrichmentWakeTimer || !isTargetRoute()) return;
    dashboardEnrichmentWakeTimer = window.setTimeout(() => {
      dashboardEnrichmentWakeTimer = null;
      void repairIncompleteDashboardEntries(2);
    }, 12000);
  }

  async function repairExistingDashboardOccurrence(shipmentId, attempt, returnFlow, neighborhood) {
    const shipment = String(shipmentId || '').trim().toUpperCase();
    const occurrenceKey = dataSheetOccurrenceKey(shipment, attempt?.ctime);
    if (!shipment || !occurrenceKey || !attempt) return false;

    try {
      const check = await checkCentralDashboardOccurrence(occurrenceKey);
      if (
        !check?.ok ||
        !check?.found ||
        String(check?.shipment_id || '').trim().toUpperCase() !== shipment
      ) {
        return false;
      }

      const payload = currentOccurrenceSheetPayload(
        shipment,
        attempt,
        returnFlow,
        neighborhood,
        '',
        Number(check?.received_at || Date.now())
      );

      if (!payload.occurrence_timestamp || !payload.reason) return false;

      // Apenas este caminho de REPARO solicita conferência da linha já enviada.
      // Com vínculo explícito à AT, o servidor poderá completar G em Dados
      // se G estiver vazio e a chave for a mesma, sem reenvio em massa.
      payload.repair_confirmed_fields = true;
      payload.agency_verified_by_at = Boolean(
        payload.agency && attempt?.assignment_task_id &&
        (!attempt?.return_occurrence || attempt?.assignment_agency_return_match)
      );
      const repaired = await sendCentralDashboard(payload, 'dashboard_upsert');
      if (repaired) {
        if (dashboardSupports(centralHealthCache.build, 66)) {
          await markLocalDashboardEnrichment(occurrenceKey, payload);
        }
        receiveDiagPush('dashboard_existing_repaired', {
          shipment_id: shipment,
          occurrence_key: occurrenceKey,
          flow: payload.flow,
          driver_id: payload.driver_id,
          driver_name: payload.driver_name,
          agency: payload.agency,
          neighborhood: payload.neighborhood
        });
      }
      return Boolean(repaired);
    } catch (error) {
      receiveDiagPush('dashboard_existing_repair_error', {
        shipment_id: shipment,
        occurrence_key: occurrenceKey,
        error: String(error?.message || error || '')
      });
      return false;
    }
  }

  async function captureConfirmedOccurrenceToDashboard(shipmentId, attempt, returnFlow, operatorLogin = '', receivedAt = 0, tradeInfo = null, preloadedNeighborhood = '') {
    if (!shipmentId || !attempt || !ONHOLD_DATA_WEBAPP_URL) return false;

    const occurrenceKey = dataSheetOccurrenceKey(shipmentId, attempt?.ctime);
    if (!occurrenceKey) return false;
    const pending = dashboardOccurrenceInFlight.get(occurrenceKey);
    if (pending) return pending;

    const capture = Promise.resolve().then(saveConfirmedOccurrence).catch(error => {
      console.warn('[SPX-DV] Falha ao capturar recebimento confirmado no Dashboard', error);
      return false;
    });
    dashboardOccurrenceInFlight.set(occurrenceKey, capture);
    try {
      return await capture;
    } finally {
      dashboardOccurrenceInFlight.delete(occurrenceKey);
    }

    async function saveConfirmedOccurrence() {
      const assignmentNeighborhood = String(attempt?.assignment_main_neighborhood || '').trim();
      let neighborhood = attempt?.assignment_service_point && assignmentNeighborhood
        ? assignmentNeighborhood : String(preloadedNeighborhood || '').trim();

      if (!neighborhood) {
        try {
          const details = await fetchOccurrenceNeighborhoodDetails(
            shipmentId,
            returnFlow,
            tradeInfo
          );
          neighborhood = resolveOccurrenceNeighborhood(details, assignmentNeighborhood);
        } catch (error) {
          console.warn('[SPX-DV] Não foi possível obter o bairro da ocorrência', error);
        }
      }

      if (
        assignmentNeighborhood &&
        (!String(neighborhood || '').trim() || normalize(neighborhood) === 'atualizar base')
      ) {
        neighborhood = assignmentNeighborhood;
      }

      const payload = currentOccurrenceSheetPayload(
        shipmentId, attempt, returnFlow, neighborhood, operatorLogin, receivedAt
      );

      if (!payload.occurrence_timestamp || !payload.reason) return false;

      // IMPORTANTE: esta etapa alimenta SOMENTE o Dashboard/fila central.
      // A aba Dados é gravada exclusivamente pelo botão de envio em lote do Dashboard.
      const centralConfirmed = await saveDashboardRecord(payload);
      if (centralConfirmed && dashboardNeedsEnrichment(payload)) scheduleDashboardEnrichmentSoon();

      // Só encerramos a fila de retry quando o registro foi confirmado no servidor.
      // O dado local permanece salvo mesmo se o Web App estiver temporariamente indisponível.
      return Boolean(centralConfirmed);
    }
  }

  async function captureCancelledAddressToDashboard(shipmentId) {
    const shipment = String(shipmentId || '').trim().toUpperCase();
    const snapshot = addressDashboardSnapshots.get(shipment);

    if (!snapshot?.attempt) {
      receiveDiagPush('address_cancel_dashboard_missing_snapshot', {
        shipment_id: shipment
      });
      return false;
    }

    const reason = normalize(translateReason(snapshot.attempt?.on_hold_reason__desc));
    if (reason !== 'endereco nao encontrado') {
      receiveDiagPush('address_cancel_dashboard_wrong_reason', {
        shipment_id: shipment,
        reason
      });
      return false;
    }

    const operatorLogin = await refreshCurrentOperatorLogin();
    const receivedAt = Number(snapshot.received_at || Date.now());

    receiveDiagPush('address_cancel_dashboard_start', {
      shipment_id: shipment,
      occurrence_timestamp: Number(snapshot.attempt?.ctime || 0),
      operator_login: operatorLogin,
      received_at: receivedAt
    });

    const captured = await captureConfirmedOccurrenceToDashboard(
      shipment,
      snapshot.attempt,
      Boolean(snapshot.return_flow),
      operatorLogin,
      receivedAt,
      snapshot.trade_info || null,
      ''
    );

    receiveDiagPush(
      captured ? 'address_cancel_dashboard_confirmed' : 'address_cancel_dashboard_pending',
      {
        shipment_id: shipment,
        occurrence_timestamp: Number(snapshot.attempt?.ctime || 0),
        captured: Boolean(captured)
      }
    );

    addressDashboardSnapshots.delete(shipment);

    if (!captured) {
      showNotice('Dashboard pendente: ' + shipment + '. Use D > Reenviar novos.');
      window.setTimeout(() => {
        const notice = document.getElementById(NOTICE_ID);
        if (notice && String(notice.textContent || '').includes(shipment)) {
          notice.remove();
        }
      }, 15000);
    }

    return Boolean(captured);
  }

  function selectReceivedOccurrence(attempts, receivedAt, exactTimestamp = 0) {
    const receiptSeconds = Math.floor(Number(receivedAt || 0) / 1000);
    if (!receiptSeconds) return null;
    const eligible = attempts.filter(item => {
      const time = Number(item?.ctime || 0);
      return time > 0 && time <= receiptSeconds &&
        (!exactTimestamp || time === Number(exactTimestamp));
    });
    return eligible.sort((a, b) => Number(a.ctime) - Number(b.ctime)).at(-1) || null;
  }

  function receivedReturnAttempts(attempts, tracking) {
    const linked = new Set();
    for (const event of trackingEventsChronological(tracking)) {
      if (!nodeRepresentsLmHubReceived(event.node)) continue;
      const occurrence = selectReceivedOccurrence(attempts, event.ctime * 1000);
      if (occurrence) linked.add(Number(occurrence.ctime));
    }
    return attempts.filter(item => linked.has(Number(item.ctime)));
  }

  async function processConfirmedReceive(shipmentId, operatorLogin = '', receivedAt = 0, existingOnly = false, exactTimestamp = 0, intercept = false) {
    if (!shipmentId || !ONHOLD_DATA_WEBAPP_URL) return false;

    receiveDiagPush('process_start', {
      shipment_id: shipmentId,
      operator_login: operatorLogin,
      received_at: receivedAt
    });

    try {
      const historyPromise = fetchJson(
        `https://spx.shopee.com.br/api/fleet_order/order/detail/recipient_info?shipment_id=${encodeURIComponent(shipmentId)}&station_type=3`
      );
      const trackingPromise = fetchJson(
        `https://spx.shopee.com.br/api/fleet_order/order/detail/tracking_info?shipment_id=${encodeURIComponent(shipmentId)}`
      ).catch(() => null);
      const tradeInfoPromise = fetchJson(
        `https://spx.shopee.com.br/api/fleet_order/order/detail/trade_info?shipment_id=${encodeURIComponent(shipmentId)}`
      ).catch(() => null);

      // Não esperamos o histórico/AT para iniciar o Bairro. Assim que tracking
      // define o fluxo e trade_info entrega as coordenadas, o geocoder já trabalha
      // em paralelo com o restante da montagem da ficha.
      const [tracking, tradeInfo] = await Promise.all([trackingPromise, tradeInfoPromise]);
      if (intercept) {
        const receipt = interceptReceipt(tracking, shipmentId, receivedAt);
        if (!receipt) { await historyPromise; return false; }
        receivedAt = receipt.ctime * 1000;
        operatorLogin = String(receipt.node.operator || operatorLogin).trim().toLowerCase();
      }
      const returnOccurrences = intercept ? [] : extractReturnOccurrences(tracking);
      const cycleStart = returnOccurrences.length
        ? Number(returnOccurrences[0].ctime || 0)
        : 0;
      const neighborhoodPromise = fetchOccurrenceNeighborhoodDetails(
        shipmentId,
        Boolean(cycleStart),
        tradeInfo
      ).catch(() => ({
        neighborhood: '',
        source: 'error',
        confidence: 'none',
        coordinates: false
      }));

      const history = await historyPromise;
      const attempts = Array.isArray(history?.data?.recipient?.On_Hold)
        ? history.data.recipient.On_Hold.filter(Boolean)
        : [];

      if (intercept) {
        const occurrence = selectReceivedOccurrence(attempts, receivedAt);
        if (!occurrence) return false;
        if (normalize(translateReason(occurrence.on_hold_reason__desc)) !== 'nao entregar') return 'no_occurrence';
        exactTimestamp = Number(occurrence.ctime);
      }
      const currentAttempts = cycleStart
        ? attempts.filter(item => Number(item?.ctime || 0) >= cycleStart)
        : attempts;

      const attemptsWithAgency = await enrichAttemptsWithAssignmentAgency(
        currentAttempts,
        tracking,
        null
      );

      const returnOccurrencesWithAgency = cycleStart
        ? await enrichReturnOccurrencesWithAssignmentAgency(returnOccurrences, tracking, null)
        : returnOccurrences;

      const merged = cycleStart
        ? [...attemptsWithAgency, ...returnOccurrencesWithAgency]
        : attemptsWithAgency;

      const visibleAttempts = merged
        .filter((item, index, list) => {
          const key = String(item?.ctime || 0) + '|' +
            normalize(translateReason(item?.on_hold_reason__desc));
          return list.findIndex(other =>
            String(other?.ctime || 0) + '|' +
            normalize(translateReason(other?.on_hold_reason__desc)) === key
          ) === index;
        })
        .sort((a, b) => Number(a?.ctime || 0) - Number(b?.ctime || 0));

      const currentOccurrence = selectReceivedOccurrence(visibleAttempts, receivedAt, exactTimestamp);
      if (!currentOccurrence) {
        if (!existingOnly && history?.retcode === 0 &&
            Array.isArray(history?.data?.recipient?.On_Hold) &&
            tracking?.retcode === 0 && tracking.data?.shipment_id === shipmentId &&
            Array.isArray(tracking.data.tracking_list) && tracking.data.tracking_list.length > 0) {
          return 'no_occurrence';
        }
        receiveDiagPush('process_no_occurrence', {
          shipment_id: shipmentId,
          attempts: attempts.length,
          visible_attempts: visibleAttempts.length,
          return_flow: Boolean(cycleStart)
        });
        return false;
      }

      const neighborhoodDetails = await neighborhoodPromise;
      const neighborhood = resolveOccurrenceNeighborhood(
        neighborhoodDetails,
        currentOccurrence?.assignment_main_neighborhood,
        currentOccurrence?.assignment_service_point
      );
      receiveDiagPush('process_occurrence_ready', {
        shipment_id: shipmentId,
        occurrence_timestamp: Number(currentOccurrence?.ctime || 0),
        neighborhood: String(neighborhood || ''),
        neighborhood_source: currentOccurrence?.assignment_service_point && currentOccurrence?.assignment_main_neighborhood
          ? 'service_point_assignment' : String(neighborhoodDetails?.source || ''),
        neighborhood_confidence: currentOccurrence?.assignment_service_point && currentOccurrence?.assignment_main_neighborhood
          ? 'route' : String(neighborhoodDetails?.confidence || '')
      });
      if (existingOnly) {
        // Apenas repara uma occurrence_key já salva; nunca transforma preview em captura.
        return await repairExistingDashboardOccurrence(
          shipmentId, currentOccurrence, Boolean(cycleStart), neighborhood
        );
      }
      return await captureConfirmedOccurrenceToDashboard(
        shipmentId,
        currentOccurrence,
        Boolean(cycleStart),
        operatorLogin,
        receivedAt,
        tradeInfo,
        neighborhood
      );
    } catch (error) {
      receiveDiagPush('process_error', {
        shipment_id: shipmentId,
        error: String(error?.message || error || '')
      });
      console.warn('[SPX-DV] Falha ao montar ficha do recebimento confirmado', shipmentId, error);
      return false;
    }
  }

  async function repairIncompleteDashboardEntries(limit = 2) {
    if (dashboardEnrichmentRunning || !authorized || !isTargetRoute()) return;
    dashboardEnrichmentRunning = true;
    try {
      const store = await readDashboardQueue();
      const now = Date.now();
      const today = saoPauloDay();
      const oldestAllowedDay = saoPauloDay(Date.now() - 2 * 86400000);
      // Recupera também pendências dos dois dias anteriores: a meia-noite
      // não deve impedir enriquecimento de BR já recebido e ainda não enviado.
      const candidates = Object.values(store.records || {})
        .filter(record => record && record.key &&
          String(record.received_day || '') >= oldestAllowedDay &&
          String(record.received_day || '') <= today &&
          record.central_sync === 'synced' &&
          dashboardNeedsEnrichment(record) &&
          Number(dashboardEnrichmentRetryAt.get(record.key)?.next || 0) <= now)
        .sort((a, b) => Number(b.received_at || 0) - Number(a.received_at || 0))
        .slice(0, Math.max(1, Math.min(3, Number(limit) || 2)));

      for (const record of candidates) {
        if (!isTargetRoute() || !authorized) break;
        const prev = dashboardEnrichmentRetryAt.get(record.key);
        const attempts = Number(prev?.attempts || 0) + 1;
        // Backoff e limite de carga: não atrapalhar o recebimento rápido.
        const delay = Math.min(15 * 60 * 1000, 20000 * Math.pow(2, Math.min(6, attempts - 1)));
        dashboardEnrichmentRetryAt.set(record.key, { attempts, next: Date.now() + delay });
        receiveDiagPush('dashboard_enrichment_retry', {
          shipment_id: record.shipment_id,
          occurrence_key: record.key,
          attempt: attempts,
          missing_agency: !String(record.agency || '').trim(),
          missing_neighborhood: !isUsefulNeighborhood(record.neighborhood)
        });

        const existing = await checkCentralDashboardOccurrence(record.key);
        if (existing?.ok && existing?.found &&
            String(existing.shipment_id || '').toUpperCase() === String(record.shipment_id || '').toUpperCase() &&
            String(existing.status || '').toLowerCase() === 'cancelled') {
          // Cancelamento explícito de fila antiga é terminal.
          receiveDiagPush('dashboard_enrichment_cancelled_skipped', {
            shipment_id: record.shipment_id, occurrence_key: record.key
          });
          continue;
        }
        if (existing?.ok && existing?.found &&
            String(existing.shipment_id || '').toUpperCase() === String(record.shipment_id || '').toUpperCase() &&
            !dashboardNeedsEnrichment(existing)) {
          await markLocalDashboardEnrichment(record.key, existing);
          receiveDiagPush('dashboard_enrichment_already_complete', { shipment_id: record.shipment_id });
          continue;
        }

        const repaired = await processConfirmedReceive(
          String(record.shipment_id || ''),
          String(record.operator_login || ''),
          Number(record.received_at || 0),
          true,
          Number(record.occurrence_timestamp || String(record.key || '').split('|')[1] || 0)
        );
        receiveDiagPush(repaired ? 'dashboard_enrichment_repair_sent' : 'dashboard_enrichment_retry_needed', {
          shipment_id: record.shipment_id,
          occurrence_key: record.key,
          source: 'existing_confirmed_or_pending'
        });
      }
    } catch (error) {
      receiveDiagPush('dashboard_enrichment_error', { error: String(error?.message || error || '') });
    } finally {
      dashboardEnrichmentRunning = false;
    }
  }

  function queueConfirmedReceive(shipmentId, operatorLogin = '', receivedAt = 0, receiveKey = '') {
    if (!shipmentId) return;
    const operatorSnapshot = String(operatorLogin || currentOperatorLogin || '').trim().toLowerCase();
    const receivedAtSnapshot = Number(receivedAt || Date.now());

    void (async () => {
      for (const delay of RECEIVE_CAPTURE_RETRY_DELAYS) {
        if (delay) await sleep(delay);
        const captured = await processConfirmedReceive(shipmentId, operatorSnapshot, receivedAtSnapshot, false, 0, receiveKey.startsWith('ER14|'));
        if (captured === 'no_occurrence') {
          if (receiveKey) removeConfirmedReceiveReceipt(receiveKey);
          receiveDiagPush('receive_ignored_no_occurrence', { shipment_id: shipmentId, receive_key: receiveKey });
          return;
        }
        receiveDiagPush('process_attempt_result', {
          shipment_id: shipmentId,
          delay,
          captured: Boolean(captured)
        });
        if (captured) {
          if (receiveKey) removeConfirmedReceiveReceipt(receiveKey);
          receiveDiagPush('receive_receipt_completed', {
            shipment_id: shipmentId,
            receive_key: receiveKey
          });
          return;
        }
      }

      if (receiveKey) confirmedReceiveSeen.delete(receiveKey);
      receiveDiagPush('receive_capture_exhausted', {
        shipment_id: shipmentId,
        received_at: receivedAtSnapshot,
        receive_key: receiveKey,
        durable_receipt: Boolean(receiveKey && readConfirmedReceiveInbox()[receiveKey])
      });

      if (receiveKey.startsWith('ER14|')) return;
      showNotice('Dashboard pendente: ' + shipmentId + '. O módulo continuará tentando.');
      window.setTimeout(() => {
        const notice = document.getElementById(NOTICE_ID);
        if (notice && String(notice.textContent || '').includes(shipmentId)) {
          notice.remove();
        }
      }, 15000);

      console.warn('[SPX-DV] Ficha ainda não montada; recibo bruto preservado para nova tentativa', shipmentId);
    })();
  }

  function receiveShipmentIdsFromBody(rawBody) {
    const raw = String(rawBody || '').trim();
    if (!raw) return [];

    const found = new Set();
    const add = value => {
      const text = String(value || '').trim().toUpperCase();
      if (/^BR[A-Z0-9]{8,}$/.test(text)) found.add(text);
    };

    const walk = (value, depth = 0) => {
      if (depth > 8 || value == null) return;
      if (Array.isArray(value)) {
        value.forEach(item => walk(item, depth + 1));
        return;
      }
      if (typeof value === 'object') {
        Object.entries(value).forEach(([key, child]) => {
          const normalizedKey = normalize(key);
          if (/shipment|tracking|order|tn|sls/.test(normalizedKey) && typeof child !== 'object') add(child);
          walk(child, depth + 1);
        });
        return;
      }
      if (typeof value === 'string') {
        const matches = value.toUpperCase().match(/BR[A-Z0-9]{8,}/g) || [];
        matches.forEach(add);
      }
    };

    try {
      walk(JSON.parse(raw));
    } catch {
      try {
        const params = new URLSearchParams(raw);
        for (const [key, value] of params.entries()) {
          if (/shipment|tracking|order|tn|sls/i.test(key)) add(value);
          walk(value);
        }
      } catch {}
      walk(raw);
    }

    return [...found];
  }

  function queueInterceptCandidate(body, response, at, httpStatus, selectedBr = '') {
    if (Number(response?.retcode) !== 120508006 || Number(httpStatus) !== 200 ||
        response?.data?.exception_route_label?.should_print !== true) return false;
    let request, warning;
    try { request = JSON.parse(body); warning = JSON.parse(response.message); } catch { return false; }
    const br = request?.shipment_id;
    if (!/^BR[A-Z0-9]+$/.test(br || '') || !request?.task_id?.trim?.() ||
        (selectedBr && selectedBr !== br) || !Array.isArray(warning?.reason_ids) ||
        !warning.reason_ids.includes('ER14') || !String(warning.message).match(/\bBR[A-Z0-9]+\b/g)?.includes(br)) return false;
    const time = Date.parse(at);
    if (!Number.isFinite(time) || time <= 0 || time > Date.now() + 300000) return false;
    const key = 'ER14|' + br + '|' + Math.floor(time / 1000);
    if (!confirmedReceiveSeen.has(key)) {
      persistConfirmedReceiveReceipt(key, br, '', time);
      confirmedReceiveSeen.add(key);
      queueConfirmedReceive(br, '', time, key);
    }
    return true;
  }

  function replayInterceptEntries(entries, selectedBr = '') {
    return (Array.isArray(entries) ? entries : []).filter(entry =>
      entry?.method === 'POST' && entry.path === '/api/in-station/uni_receive/order' &&
      queueInterceptCandidate(entry.request_body, entry.response, entry.at, entry.http_status, selectedBr)
    ).length;
  }

  function interceptReceipt(tracking, shipmentId, scanTime) {
    if (tracking?.retcode !== 0 || tracking.data?.shipment_id !== shipmentId) return null;
    const receipts = trackingEventsChronological(tracking).filter(({node, ctime}) =>
      Number(node.status) === 1 && nodeRepresentsLmHubReceived(node) &&
      Array.isArray(node.tags) && node.tags.some(tag => normalize(tag) === 'single') &&
      Math.abs(ctime - Math.floor(scanTime / 1000)) <= 60
    );
    return receipts.length === 1 ? receipts[0] : null;
  }

  function handleRealReceiveResponse(meta, parsed) {
    try {
      const url = new URL(String(meta?.url || ''), location.href);
      const normalizedPath = String(url.pathname || '').replace(/\/+$/, '');
      if (url.origin !== location.origin) return;
      if (normalizedPath !== '/api/in-station/uni_receive/order') return;
      if (String(meta?.method || 'GET').toUpperCase() !== 'POST') return;

      receiveDiagPush('receive_response_seen', {
        path: normalizedPath,
        transport: String(meta?.transport || ''),
        retcode: parsed?.retcode,
        response_orders: Array.isArray(parsed?.data?.order_list) ? parsed.data.order_list.length : 0,
        body_size: String(meta?.body || '').length
      });

      if (queueInterceptCandidate(meta.body, parsed, meta.at, meta.http_status)) return;
      let salvadosOrder = null;
      if (Number(parsed?.retcode) === 120114020) {
        let request;
        try { request = JSON.parse(meta.body); } catch {}
        const rows = parsed?.data?.order_list;
        const order = Array.isArray(rows) && rows.length === 1 ? rows[0] : null;
        if (/^BR[A-Z0-9]+$/.test(request?.shipment_id || '') &&
            order?.shipment_id === request.shipment_id &&
            typeof request.task_id === 'string' && request.task_id.trim() &&
            order.receive_entity_id === request.task_id &&
            Number.isSafeInteger(order.receive_time) && order.receive_time > 0 &&
            order.receive_time <= Math.floor(Date.now() / 1000) + 300) {
          salvadosOrder = order;
        }
      }
      if (Number(parsed?.retcode) !== 0 && !salvadosOrder) {
        receiveDiagPush('receive_response_not_success', {
          retcode: parsed?.retcode,
          message: String(parsed?.message || '')
        });
        return;
      }

      const operatorLogin = String(parsed?.data?.task_operator || currentOperatorLogin || '')
        .trim()
        .toLowerCase();

      let orders = Array.isArray(parsed?.data?.order_list)
        ? parsed.data.order_list.filter(Boolean)
        : [];

      if (!orders.length) {
        const requestShipmentIds = receiveShipmentIdsFromBody(meta?.body);
        const fallbackReceiveTime = Number(parsed?.data?.receive_time || parsed?.receive_time || 0);
        orders = requestShipmentIds.map(shipmentId => ({
          shipment_id: shipmentId,
          receive_time: fallbackReceiveTime
        }));

        receiveDiagPush('receive_orders_from_request_body', {
          count: orders.length,
          shipment_ids: requestShipmentIds.slice(0, 10)
        });
      }

      if (!orders.length) {
        receiveDiagPush('receive_success_without_orders', {
          body_excerpt: String(meta?.body || '').slice(0, 500)
        });
        return;
      }

      receiveDiagPush('receive_success_recognized', {
        operator_login: operatorLogin,
        order_count: orders.length
      });

      orders.forEach(order => {
        const shipmentId = String(order?.shipment_id || order?.sls_tracking_number || '')
          .trim()
          .toUpperCase();
        if (!shipmentId) return;

        const receiveSeconds = Number(order?.receive_time || 0);
        const receivedAt = receiveSeconds > 0 ? receiveSeconds * 1000 : Date.now();
        void refreshReceivedAtFromTracking(shipmentId);
        const receiveKey = shipmentId + '|' + Math.floor(receiveSeconds || receivedAt / 1000);

        persistConfirmedReceiveReceipt(
          receiveKey,
          shipmentId,
          operatorLogin,
          receivedAt
        );

        if (confirmedReceiveSeen.has(receiveKey)) {
          receiveDiagPush('receive_duplicate_ignored', { shipment_id: shipmentId, receive_key: receiveKey });
          return;
        }
        confirmedReceiveSeen.add(receiveKey);

        receiveDiagPush('receive_queued', {
          shipment_id: shipmentId,
          received_at: receivedAt,
          operator_login: operatorLogin,
          durable_receipt: true
        });
        queueConfirmedReceive(shipmentId, operatorLogin, receivedAt, receiveKey);
      });
    } catch (error) {
      receiveDiagPush('receive_handler_error', { error: String(error?.message || error || '') });
      console.warn('[SPX-DV] Falha ao reconhecer recebimento real do SPX', error);
    }
  }

  function installRealReceiveBridge() {
    const readyKey = '__SPX_DV_REAL_RECEIVE_BRIDGE_READY_V1__';
    const bufferKey = '__SPX_DV_REAL_RECEIVE_BUFFER_V1__';
    const eventName = 'spx-dv:real-receive-v1';

    if (window[readyKey]) return;

    const consume = detail => {
      if (!detail || typeof detail !== 'object') return;
      receiveDiagPush('bridge_event', {
        path: (() => {
          try {
            const u = new URL(String(detail?.meta?.url || ''), location.href);
            return u.pathname + u.search;
          } catch {
            return String(detail?.meta?.url || '');
          }
        })(),
        transport: String(detail?.meta?.transport || ''),
        retcode: detail?.payload?.retcode,
        body_size: String(detail?.meta?.body || '').length
      });
      handleRealReceiveResponse(detail.meta || {}, detail.payload || null);
    };

    window.addEventListener(eventName, event => {
      consume(event?.detail);
    });

    const buffered = Array.isArray(window[bufferKey])
      ? window[bufferKey].splice(0)
      : [];

    window[readyKey] = true;
    receiveDiagPush('bridge_ready', {
      buffered: buffered.length,
      hook_loaded: Boolean(window.__SPX_DV_REAL_RECEIVE_HOOK_V1__)
    });
    buffered.forEach(consume);
  }

  function findRecentAutoAddTarget(tracking, scanUnix) {
    const lowerBound = Number(scanUnix) - 30;
    const upperBound = Number(scanUnix) + 14400;
    return collectTrackingNodes(tracking?.data?.tracking_list)
      .map((node, index) => ({ node, index, targetId: assignmentTaskId(node.message) }))
      .filter(item => {
        const operator = String(item.node.operator || '').trim();
        const staffName = String(item.node.biz_staff_name || '').trim();
        const timestamp = Number(item.node.timestamp || 0);
        return item.targetId && (operator === AUTOADD_OPERATOR || staffName === AUTOADD_OPERATOR) && timestamp >= lowerBound && timestamp <= upperBound;
      })
      .sort((a, b) => Number(b.node.timestamp || 0) - Number(a.node.timestamp || 0) || b.index - a.index)[0]?.targetId || '';
  }

  function todayRange() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date()).reduce((result, part) => ({ ...result, [part.type]: part.value }), {});
    const start = Math.floor(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), 3) / 1000);
    return { start, end: start + 86399 };
  }

  async function findAutoAddTargetId(shipmentId, scanUnix, version) {
    for (const delay of AUTOADD_RETRY_DELAYS) {
      if (delay) await sleep(delay);
      if (version !== currentRequest || shipmentId !== currentShipment) return '';
      try {
        const tracking = await fetchJson(`https://spx.shopee.com.br/api/fleet_order/order/detail/tracking_info?shipment_id=${encodeURIComponent(shipmentId)}`);
        const targetId = findRecentAutoAddTarget(tracking, scanUnix);
        if (targetId) return targetId;
      } catch { /* Nova tentativa enquanto o SPX finaliza o registro. */ }
    }
    return '';
  }

  async function loadAuditTasks(range, version) {
    const tasks = [];
    const ids = new Set();
    for (let page = 1; page <= 10; page += 1) {
      if (version !== currentRequest) return [];
      const response = await fetchJson(`https://spx.shopee.com.br/api/in-station/lmhub/audit/task/list?page_no=${page}&count=100&validation_start_time=${range.start}&validation_end_time=${range.end}`);
      const list = Array.isArray(response?.data?.list) ? response.data.list : [];
      for (const task of list) {
        if (!task?.validation_task_id || ids.has(task.validation_task_id)) continue;
        ids.add(task.validation_task_id);
        tasks.push(task);
      }
      const total = Number(response?.data?.total ?? response?.data?.total_count);
      if (!list.length || list.length < 100 || (Number.isFinite(total) && tasks.length >= total)) break;
    }
    return tasks;
  }

  async function fetchAutoAddInfo(shipmentId, scanUnix, version) {
    try {
      const targetId = await findAutoAddTargetId(shipmentId, scanUnix, version);
      if (!targetId || version !== currentRequest) return null;
      const tasks = await loadAuditTasks(todayRange(), version);
      const task = tasks.filter(item => Number(item.end_time || 0) === 0)
        .sort((a, b) => Number(b.start_time || b.validation_start_time || b.ctime || 0) - Number(a.start_time || a.validation_start_time || a.ctime || 0))[0] || tasks[0];
      if (!task?.validation_task_id || version !== currentRequest) return null;
      const url = `https://spx.shopee.com.br/api/in-station/lmhub/audit/target/list?target_id=${encodeURIComponent(targetId)}&task_id=${encodeURIComponent(task.validation_task_id)}&page_no=1&count=100`;
      const response = await fetchJson(url);
      const targets = Array.isArray(response?.data?.list) ? response.data.list : [];
      const target = targets.find(item => String(item?.target_id || '').toUpperCase() === targetId.toUpperCase());
      if (!target) return { nextCycle: true };
      return target.binding_entity ? { route: String(target.binding_entity) } : null;
    } catch {
      return null;
    }
  }

  function showAutoAdd(info) {
    document.getElementById(AUTOADD_ID)?.remove();
    if (!info?.route && !info?.nextCycle) return;
    const notice = document.createElement('div');
    notice.id = AUTOADD_ID;
    notice.classList.toggle('next-cycle', info.nextCycle === true);
    const message = info.nextCycle ? 'AutoAdd para o próximo ciclo' : `AutoAdd na rota ${info.route}`;
    notice.innerHTML = `<span class="icon">${info.nextCycle ? '↻' : '✓'}</span><span>${escapeHtml(message)}</span>`;
    document.body.appendChild(notice);
  }

  function recommendation(attempts, address) {
    // A lista recebida já representa o ciclo correto:
    // - BR normal: histórico normal preservado;
    // - BR de retorno: somente ocorrências desde a primeira entrada em Return_LMHub_Onhold.
    // Portanto não fazemos um segundo corte aqui.
    const relevant = [...attempts].sort((a, b) => Number(a.ctime) - Number(b.ctime));
    const reasons = relevant.map(item => normalize(translateReason(item.on_hold_reason__desc)));
    const validDays = new Set(relevant
      .filter(item => validReasons.has(normalize(translateReason(item.on_hold_reason__desc))))
      .map(item => attemptDay(item.ctime)).filter(Boolean)).size;
    if (reasons.at(-1) === 'fora de rota') return { text: 'REALOCAR / FLEET', className: 'warn' };
    if (finalReasons.has(reasons.at(-1)) || validDays >= 3) return { text: 'RETORNAR AO SOC', className: 'stop' };
    if (address.pending) return { text: 'TRATATIVA DE ENDEREÇO', className: 'address' };
    return { text: 'PROCESSAR PARA ENTREGA', className: '' };
  }

  function reasonClass(reason) {
    const normalized = normalize(reason);
    if (normalized === 'nao entregar') return 'reason-do-not-deliver';
    if (finalReasons.has(normalized)) {
      return 'reason-final';
    }
    if (validReasons.has(normalized)) {
      return 'reason-valid';
    }
    return '';
  }

  function renderAttempts(attempts, address, shipmentId, neighborhood = '') {
    if (!attempts.length) return '<div class="message">Nenhuma tentativa On Hold encontrada.</div>';
    const ordered = [...attempts].sort((a, b) => Number(a.ctime) - Number(b.ctime));
    const cards = ordered.map((attempt, index) => {
      const reason = translateReason(attempt.on_hold_reason__desc);
      const photo = photoUrl(attempt);
      const isLatestAddress = index === ordered.length - 1 && normalize(reason) === 'endereco nao encontrado';
      const wasCancelled = isLatestAddress && isAddressCancelled(shipmentId);
      const cancelledBadge = wasCancelled ? '<span class="cancelled-badge">Cancelado</span>' : '';
      const addressActions = isLatestAddress && !wasCancelled && address.pending
        ? `<div class="actions" data-reason-id="${escapeHtml(address.reasonId)}" data-local-lang="${escapeHtml(address.localLang)}"><button class="confirm" data-action="confirm">Confirmar</button><button class="cancel" data-action="cancel">Cancelar</button><div class="result"></div></div>`
        : '';
      const assignmentId = String(attempt?.assignment_task_id || '').trim();
      const neighborhoodText = String(neighborhood || '').trim() || 'Atualizar base';
      const neighborhoodLine = `<br><span class="neighborhood"><b>Bairro:</b> <span class="neighborhood-value">${escapeHtml(neighborhoodText)}</span></span>`;

      if (attempt?.return_occurrence) {
        const returnLabel = attempt.current_return ? 'ATUAL DO RETORNO' : 'OCORRÊNCIA DO RETORNO';
        const identity = {
          id: String(attempt?.return_operator_id || '').trim(),
          name: String(attempt?.return_operator_name || '').trim()
        };
        const agency = attempt?.assignment_agency_return_match
          ? String(attempt?.assignment_agency || '').trim()
          : '';
        const driverLine = identity.name
          ? '<b>Motorista:</b> ' + escapeHtml(identity.name) +
            (identity.id
              ? '<br><span class="driver-code"><b>ID:</b> ' + escapeHtml(identity.id) + '</span>'
              : '')
          : 'Motorista não identificado';
        return `<article class="attempt"><span class="index">${index + 1}</span><div><span class="reason ${reasonClass(reason)}">${escapeHtml(reason)}</span><div style="margin-top:6px;color:#fbbf24;font-size:12px;font-weight:900">${returnLabel}</div><div class="driver">${driverLine}${agency ? `<br><span class="driver-code">${escapeHtml(agency)}</span>` : ''}${neighborhoodLine}</div></div><time>${escapeHtml(formatDate(attempt.ctime))}</time></article>`;
      }
      const agency = String(attempt?.assignment_agency || '').trim();
      const agencyInline = agency ? ` <span class="driver-code">${escapeHtml(agency)}</span>` : '';
      return `<article class="attempt"><span class="index">${index + 1}</span><div><span class="reason ${reasonClass(reason)}">${escapeHtml(reason)}</span>${cancelledBadge}<div class="driver"><b>Motorista:</b> ${escapeHtml(attempt.driver_name || '-')}${agencyInline}<br><span class="driver-code"><b>ID:</b> ${escapeHtml(getDriverId(attempt))}</span>${neighborhoodLine}</div>${photo ? `<a href="${escapeHtml(photo)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(photo)}" alt="Foto da tentativa"></a>` : ''}${addressActions}</div><time>${escapeHtml(formatDate(attempt.ctime))}</time></article>`;
    }).join('');
    const decision = recommendation(ordered, address);
    return `${cards}<div class="decision ${decision.className}"><strong>${escapeHtml(decision.text)}</strong></div>`;
  }

  function updatePanelNeighborhood(shipmentId, neighborhood) {
    const panel = document.getElementById(PANEL_ID);
    if (!panel || String(panel.dataset.shipmentId || '').toUpperCase() !== String(shipmentId || '').toUpperCase()) return;

    const text = String(neighborhood || '').trim() || 'Atualizar base';
    panel.querySelectorAll('.neighborhood-value').forEach(node => {
      node.textContent = text;
    });
  }

  function isVisibleElement(element) {
    if (!element) return false;
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return style.display !== 'none' &&
      style.visibility !== 'hidden' &&
      Number(style.opacity || 1) !== 0 &&
      rect.width > 0 &&
      rect.height > 0;
  }

  function hasMidwayInterceptModal() {
    const candidates = [...document.querySelectorAll('body *')];
    return candidates.some(element => {
      if (!isVisibleElement(element)) return false;
      const text = normalize(element.innerText || '');
      return text.includes('interceptado no meio do caminho') &&
        text.includes('pedido interceptado');
    });
  }

  async function autoCancelAddressIfNeeded(shipmentId) {
    if (!shipmentId || autoCancelledAddress.has(shipmentId)) return;

    const panel = document.getElementById(PANEL_ID);
    if (!panel || panel.dataset.shipmentId !== shipmentId) return;

    const actions = panel.querySelector('.actions');
    if (!actions) return;

    const cancelButton = actions.querySelector('[data-action="cancel"]');
    const confirmButton = actions.querySelector('[data-action="confirm"]');
    if (!cancelButton || !confirmButton) return;
    if (!hasMidwayInterceptModal()) return;

    autoCancelledAddress.add(shipmentId);
    const result = actions.querySelector('.result');

    actions.querySelectorAll('button').forEach(item => { item.disabled = true; });
    if (result) result.textContent = 'Cancelando...';

    try {
      await postJson('https://spx.shopee.com.br/api/in-station/admin/common_site/eha/cancel_eo_reason', {
        shipment_id: shipmentId,
        reason_id: actions.dataset.reasonId || ADDRESS_REASON_ID,
        reason_desc: ADDRESS_REASON_DESC,
        local_lang: actions.dataset.localLang || ''
      });

      markAddressCancelled(shipmentId);
      void sendCancelledAddressToSheet(shipmentId);
      void captureCancelledAddressToDashboard(shipmentId);
      void refreshReceivedAtFromTracking(shipmentId);
      actions.querySelectorAll('button').forEach(item => item.remove());
      if (result) {
        result.textContent = 'Cancelado';
        result.style.color = '#ff8080';
        result.style.fontWeight = '900';
        result.style.fontSize = '14px';
      }

      restoreTrackingFocus();
      window.setTimeout(() => {
        if (currentShipment === shipmentId && authorized) loadShipment(shipmentId);
      }, 250);
    } catch (error) {
      autoCancelledAddress.delete(shipmentId);
      if (result) result.textContent = `Falha: ${error.message}`;
      actions.querySelectorAll('button').forEach(item => { item.disabled = false; });
    }
  }

  function watchForAutoAddressCancel(shipmentId) {
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      if (shipmentId !== currentShipment || Date.now() - startedAt > 7000) {
        clearInterval(timer);
        return;
      }

      const panel = document.getElementById(PANEL_ID);
      const actions = panel?.querySelector('.actions');
      if (!actions) return;

      if (hasMidwayInterceptModal()) {
        clearInterval(timer);
        void autoCancelAddressIfNeeded(shipmentId);
      }
    }, 120);
  }

  async function sendCancelledAddressToSheet(shipmentId) {
    if (!shipmentId) return false;

    try {
      await fetch(SHEET_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        credentials: 'include',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({ br: shipmentId }),
        keepalive: true
      });

      return true;
    } catch (error) {
      console.warn('[SPX-DV] Falha ao enviar BR para planilha', error);
      return false;
    }
  }


  async function loadShipment(shipmentId, scanUnix = Math.floor(Date.now() / 1000)) {
    const version = ++currentRequest;
    if (!diagnosticView) showPanel(shipmentId, '<div class="message">Consultando histórico...</div>');
    document.getElementById(AUTOADD_ID)?.remove();
    void fetchAutoAddInfo(shipmentId, scanUnix, version).then(info => {
      if (version === currentRequest && shipmentId === currentShipment) showAutoAdd(info);
    });
    try {
      const historyPromise = fetchJson(
        `https://spx.shopee.com.br/api/fleet_order/order/detail/recipient_info?shipment_id=${encodeURIComponent(shipmentId)}&station_type=3`
      );
      const trackingPromise = fetchJson(
        `https://spx.shopee.com.br/api/fleet_order/order/detail/tracking_info?shipment_id=${encodeURIComponent(shipmentId)}`
      ).catch(() => null);
      const tradeInfoPromise = fetchJson(
        `https://spx.shopee.com.br/api/fleet_order/order/detail/trade_info?shipment_id=${encodeURIComponent(shipmentId)}`
      ).catch(() => null);

      const [tracking, tradeInfo] = await Promise.all([trackingPromise, tradeInfoPromise]);
      if (version !== currentRequest || shipmentId !== currentShipment) return;

      // BR NORMAL (LMHub_Onhold / Delivering): sem Return_LMHub_Onhold,
      // preserva exatamente o histórico normal já usado pelo módulo.
      //
      // BR DE RETORNO: a primeira entrada em Return_LMHub_Onhold é a fronteira.
      // Tudo anterior pertence ao fluxo normal antigo. Depois dessa fronteira,
      // Return_LMHub_Returning e novos Return_LMHub_Onhold seguem no MESMO ciclo.
      const returnOccurrences = extractReturnOccurrences(tracking);
      const cycleStart = returnOccurrences.length ? Number(returnOccurrences[0].ctime || 0) : 0;

      // Começa o geocoding imediatamente. Enquanto ele resolve o Bairro,
      // o histórico e os dados da AT continuam sendo montados abaixo.
      const neighborhoodPromise = fetchOccurrenceNeighborhoodDetails(
        shipmentId,
        Boolean(cycleStart),
        tradeInfo
      ).catch(error => {
        console.warn('[SPX-DV] Não foi possível obter o bairro para exibição', error);
        return {
          neighborhood: '',
          source: 'error',
          confidence: 'none',
          coordinates: false
        };
      });

      const history = await historyPromise;
      if (version !== currentRequest || shipmentId !== currentShipment) return;
      const attempts = Array.isArray(history?.data?.recipient?.On_Hold)
        ? history.data.recipient.On_Hold.filter(Boolean)
        : [];
      const currentAttempts = cycleStart
        ? attempts.filter(item => Number(item?.ctime || 0) >= Number(cycleStart))
        : attempts;

      // Cada ocorrência normal é ligada à AT usada na saída em rota imediatamente
      // anterior (status 2 / Delivering). A AT é então consultada no mesmo endpoint
      // da tela Atribuição de Entrega para obter a coluna Agência (3PL).
      const attemptsWithAgency = await enrichAttemptsWithAssignmentAgency(currentAttempts, tracking, version);
      if (version !== currentRequest || shipmentId !== currentShipment) return;

      const returnOccurrencesWithAgency = cycleStart
        ? await enrichReturnOccurrencesWithAssignmentAgency(returnOccurrences, tracking, version)
        : returnOccurrences;
      if (version !== currentRequest || shipmentId !== currentShipment) return;

      // Em BR de retorno, juntamos apenas as ocorrências do ciclo iniciado em
      // Retorno_LMHub_Em_Espera / Return_LMHub_Onhold. O histórico normal anterior some.
      // Se houver mais de uma ocorrência de retorno, todas permanecem visíveis.
      const merged = cycleStart ? [...attemptsWithAgency, ...returnOccurrencesWithAgency] : attemptsWithAgency;
      let visibleAttempts = merged
        .filter((item, index, list) => {
          const key = String(item?.ctime || 0) + '|' + normalize(translateReason(item?.on_hold_reason__desc));
          return list.findIndex(other =>
            String(other?.ctime || 0) + '|' + normalize(translateReason(other?.on_hold_reason__desc)) === key
          ) === index;
        })
        .sort((a, b) => Number(a?.ctime || 0) - Number(b?.ctime || 0));

      if (cycleStart) visibleAttempts = receivedReturnAttempts(visibleAttempts, tracking);

      let address = { pending: false };
      const latestReason = translateReason([...currentAttempts]
        .sort((a, b) => Number(a.ctime) - Number(b.ctime))
        .at(-1)?.on_hold_reason__desc);
      if (normalize(latestReason) === 'endereco nao encontrado') {
        try { address = getAddressState(await postJson('https://spx.shopee.com.br/api/in-station/admin/common_site/eha/no_reason_inbound', { shipment_id: shipmentId })); }
        catch { address = { pending: false }; }
      }
      if (!diagnosticView) {
        showPanel(
          shipmentId,
          renderAttempts(
            visibleAttempts,
            address,
            shipmentId,
            visibleAttempts.length ? 'Consultando...' : ''
          ),
          visibleAttempts.at(-1)?.assignment_task_id || ''
        );
      }

      const latestVisibleOccurrence = visibleAttempts.at(-1);
      const latestVisibleOccurrenceTime = Number(latestVisibleOccurrence?.ctime || 0);
      if (latestVisibleOccurrenceTime) {
        syncReceivedAtFromTracking(shipmentId, tracking, latestVisibleOccurrenceTime);
      } else {
        rememberReceivedAt(shipmentId, 0);
      }

      const assignmentNeighborhoodFallback = String(
        latestVisibleOccurrence?.assignment_main_neighborhood || ''
      ).trim();

      void neighborhoodPromise.then(details => {
        if (version !== currentRequest || shipmentId !== currentShipment || diagnosticView) return;
        const resolvedNeighborhood = resolveOccurrenceNeighborhood(
          details,
          assignmentNeighborhoodFallback,
          latestVisibleOccurrence?.assignment_service_point
        );
        updatePanelNeighborhood(shipmentId, resolvedNeighborhood);

        if (latestVisibleOccurrence) {
          void repairExistingDashboardOccurrence(
            shipmentId,
            latestVisibleOccurrence,
            Boolean(cycleStart),
            resolvedNeighborhood
          );
        }
      });

      if (address.pending && normalize(latestReason) === 'endereco nao encontrado') {
        const dashboardAttempt = visibleAttempts.at(-1);
        if (
          dashboardAttempt &&
          normalize(translateReason(dashboardAttempt?.on_hold_reason__desc)) === 'endereco nao encontrado'
        ) {
          addressDashboardSnapshots.set(String(shipmentId || '').trim().toUpperCase(), {
            attempt: dashboardAttempt,
            return_flow: Boolean(cycleStart),
            trade_info: tradeInfo || null,
            received_at: Number(scanUnix || 0) > 0 ? Number(scanUnix) * 1000 : Date.now()
          });
        }
        watchForAutoAddressCancel(shipmentId);
      } else {
        addressDashboardSnapshots.delete(String(shipmentId || '').trim().toUpperCase());
      }
    } catch (error) {
      if (!diagnosticView) showPanel(shipmentId, `<div class="message error">Não foi possível consultar: ${escapeHtml(error.message)}</div>`);
    }
  }

  async function handleAction(event) {
    if (event.target.closest('[data-retry-receive-sync]')) {
      const button = event.target.closest('[data-retry-receive-sync]');
      if (button) {
        button.disabled = true;
        button.textContent = 'Reenviando...';
      }
      await syncLocalDashboardToCentral(10);
      renderReceiveDiagnostics();
      return;
    }
    if (event.target.closest('[data-copy-receive-diag]')) {
      navigator.clipboard?.writeText(receiveDiagText()).catch(() => {});
      return;
    }
    if (event.target.closest('[data-clear-receive-diag]')) {
      try {
        localStorage.removeItem(RECEIVE_DIAG_STORAGE_KEY);
        localStorage.removeItem('spxdv:receive-hook-diag-v1');
      } catch {}
      renderReceiveDiagnostics();
      return;
    }
    if (event.target.closest('[data-receive-diag]')) {
      diagnosticView = true;
      renderReceiveDiagnostics();
      return;
    }
    if (event.target.closest('[data-dashboard]')) {
      openReceivingDashboard();
      return;
    }
    if (event.target.closest('[data-diagnostic]')) {
      diagnosticView = !diagnosticView;
      if (diagnosticView) renderReturnDiagnostics();
      else if (currentShipment && authorized) loadShipment(currentShipment);
      return;
    }
    if (event.target.closest('[data-diag-back]')) {
      diagnosticView = false;
      if (currentShipment && authorized) loadShipment(currentShipment);
      else showPanel('', '<div class="message">Aguardando leitura do BR...</div>');
      return;
    }
    if (event.target.closest('[data-collapse]')) {
      setCollapsed(true);
      return;
    }
    if (event.target.closest('[data-refresh]')) {
      if (currentShipment && authorized) loadShipment(currentShipment);
      return;
    }
    const button = event.target.closest('[data-action]');
    if (!button || !authorized) return;
    const actions = button.closest('.actions');
    const panel = button.closest(`#${PANEL_ID}`);
    const shipmentId = panel?.dataset.shipmentId;
    const result = actions?.querySelector('.result');
    const action = button.dataset.action;
    if (!shipmentId || !['confirm', 'cancel'].includes(action)) return;
    actions.querySelectorAll('button').forEach(item => { item.disabled = true; });
    if (result) result.textContent = action === 'confirm' ? 'Confirmando...' : 'Cancelando...';
    try {
      if (action === 'confirm') {
        await postJson('https://spx.shopee.com.br/api/in-station/admin/common_site/eha/resolve_reason', { shipment_id: shipmentId, reason_id: actions.dataset.reasonId || ADDRESS_REASON_ID });
      } else {
        await postJson('https://spx.shopee.com.br/api/in-station/admin/common_site/eha/cancel_eo_reason', {
          shipment_id: shipmentId,
          reason_id: actions.dataset.reasonId || ADDRESS_REASON_ID,
          reason_desc: ADDRESS_REASON_DESC,
          local_lang: actions.dataset.localLang || ''
        });
      }
      if (action === 'cancel') {
        markAddressCancelled(shipmentId);
        void sendCancelledAddressToSheet(shipmentId);
        void captureCancelledAddressToDashboard(shipmentId);
        void refreshReceivedAtFromTracking(shipmentId);
      }
      if (result) {
        result.textContent = action === 'confirm' ? 'Motivo confirmado.' : 'Cancelado';
        if (action === 'cancel') result.style.color = '#ff8080';
      }
      button.blur();
      restoreTrackingFocus();
    } catch (error) {
      if (result) result.textContent = `Falha: ${error.message}`;
      actions.querySelectorAll('button').forEach(item => { item.disabled = false; });
    }
  }

  function checkShipment(submitted = false) {
    if (!isTargetRoute() || !authorized) return;

    const value = String(findInput()?.value || '').trim().toUpperCase();
    if (!value) return;

    const isNewValue = value !== currentShipment;

    if (isNewValue) {
      autoCancelledAddress.delete(value);
      currentShipment = value;
      rememberReceivedAt(value, 0);

      const scanUnix = Math.floor(Date.now() / 1000);
      setTimeout(() => {
        if (currentShipment === value && authorized) loadShipment(value, scanUnix);
      }, 1200);
    }

    // Colar, digitar ou pressionar Enter serve apenas para consultar/atualizar
    // o painel. A entrada no Dashboard acontece somente quando a resposta real
    // de POST /api/in-station/uni_receive/order retorna retcode=0.
    void submitted;
  }

  function ensureShipmentKeyListener() {
    if (shipmentKeyListenerInstalled) return;
    shipmentKeyListenerInstalled = true;

    document.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      if (!isTargetRoute() || !authorized) return;

      const input = findInput();
      if (!input) return;

      // O Enter do campo SPX TN apenas acelera a consulta visual. Ele NÃO
      // confirma recebimento para o Dashboard; a confirmação vem da API real do SPX.
      if (event.target !== input && document.activeElement !== input) return;

      // No keydown o scanner já terminou de preencher o TN. Mantemos o painel
      // fluido, mas sem registrar a ficha como recebida antes da resposta do SPX.
      checkShipment(true);
    }, true);
  }

  function clearReceiveUi() {
    document.getElementById(PANEL_ID)?.remove();
    document.getElementById(TOGGLE_ID)?.remove();
    document.getElementById(AUTOADD_ID)?.remove();
    document.getElementById(NOTICE_ID)?.remove();
    if (monitor) clearInterval(monitor);
    monitor = null;
    if (receiveInboxReplayTimer) clearInterval(receiveInboxReplayTimer);
    receiveInboxReplayTimer = null;
    if (dashboardEnrichmentTimer) clearInterval(dashboardEnrichmentTimer);
    if (dashboardEnrichmentStartTimer) clearTimeout(dashboardEnrichmentStartTimer);
    if (dashboardEnrichmentWakeTimer) clearTimeout(dashboardEnrichmentWakeTimer);
    dashboardEnrichmentTimer = null;
    dashboardEnrichmentStartTimer = null;
    dashboardEnrichmentWakeTimer = null;
    currentShipment = '';
    diagnosticView = false;
  }

  async function start() {
    ensureStyle();
    if (!isTargetRoute()) return;

    // Ao entrar em Recebimento unitário, a caixa deve SEMPRE nascer aberta,
    // mesmo se ela tiver sido recolhida anteriormente em outra tela/RT.
    collapsed = false;
    diagnosticView = false;

    // Dentro da mesma sessão SPA, uma validação já aprovada continua válida.
    // Em recarga completa a variável volta a false e a validação é refeita.
    if (!authorized) {
      showNotice('Verificando acesso da conta SPX...');
      await validateAccess();
    }

    if (!authorized || !isTargetRoute()) return;

    // Recupera automaticamente tanto fichas locais já montadas quanto
    // recibos brutos retcode=0 cuja ficha ainda não conseguiu ser montada.
    void ensureDashboardMigration();
    void syncLocalDashboardToCentral(50);
    replayInterceptEntries(window.__SPX_DV_SCAN_SNAPSHOT__?.()?.entries);
    replayConfirmedReceiveInbox(50);

    showPanel('', '<div class="message">Aguardando leitura do BR...</div>');
    checkShipment();

    if (!monitor) monitor = setInterval(checkShipment, 300);
    if (!receiveInboxReplayTimer) {
      receiveInboxReplayTimer = window.setInterval(() => {
        if (!isTargetRoute() || !authorized) return;
        void syncLocalDashboardToCentral(50);
        replayConfirmedReceiveInbox(20);
      }, 60000);
    }
    if (!dashboardEnrichmentTimer) {
      dashboardEnrichmentTimer = window.setInterval(() => {
        void repairIncompleteDashboardEntries(2);
      }, 45000);
    }
    if (!dashboardEnrichmentStartTimer) {
      dashboardEnrichmentStartTimer = window.setTimeout(() => {
        dashboardEnrichmentStartTimer = null;
        void repairIncompleteDashboardEntries(2);
      }, 18000);
    }
    ensureShipmentKeyListener();
  }

  function syncReceiveRoute(force = false) {
    const currentUrl = location.href;
    if (!force && currentUrl === lastObservedUrl) return;
    lastObservedUrl = currentUrl;

    // O SPX é uma SPA e algumas navegações internas nem sempre são percebidas
    // de forma confiável apenas pelo hashchange. Sempre reconstruímos a UI
    // quando a URL muda e reabrimos ao entrar em singleReceiveNew.
    clearReceiveUi();
    collapsed = false;

    if (isTargetRoute()) void start();
  }

  window.addEventListener('hashchange', () => syncReceiveRoute(true));
  window.addEventListener('popstate', () => syncReceiveRoute(true));

  // Fallback para navegação interna do SPX (pushState/roteador próprio).
  // Garante abertura toda vez que o usuário entra em Recebimento unitário.
  window.setInterval(() => syncReceiveRoute(false), 250);
  window.setInterval(ensureNeighborhoodDiagnosticUi, 500);


  installRealReceiveBridge();
  installReturnNetworkDiagnostic();
  ensureNeighborhoodDiagnosticUi();

  ensureShipmentKeyListener();
  if (isTargetRoute()) void start();
})();
