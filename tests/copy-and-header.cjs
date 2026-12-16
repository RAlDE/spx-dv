const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('apps-script/recebimento-onhold-dados.gs','utf8');
const server = vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:()=>''})},Utilities:{formatDate:()=> '2026-12-16'}});
vm.runInContext(source,server);
const script = server.dashboardHtml_({ok:true,today:'2026-12-16',records:[]}).split('<script>')[1].split('</script>')[0];
new vm.Script(script);
function node(){
  return {addEventListener(type,fn){this[type]=fn},showModal(){this.open=true},querySelector(){return {}},
    querySelectorAll(){return buttons},replaceChildren(...opts){this.options=opts},focus(){},select(){}};
}
const buttons = ['left','right','all'].map(copyBlock=>({...node(),dataset:{copyBlock}}));
const nodes = Object.fromEntries(['copyDay','copyTitle','copyResult','copyDialog','copyScope','copyManual','dayFilter'].map(k=>[k,node()]));
let clipboard='',loading=false;
const ctx=vm.createContext({byId:id=>nodes[id],navigator:{clipboard:{writeText:async text=>{clipboard=text}}},
  Option:function(label,value){this.value=value},normalize:v=>String(v).toLowerCase(),awaitingFirstData:false,
  dailySnapshotDay:'',setStatus(){},requestHistoryIfNeeded(){loading=true}});
vm.runInContext(script.slice(script.indexOf('  function clean_(value)'),script.indexOf('  function rankingPeriods(day)')),ctx);
const day='2026-12-16',other='2026-12-15',timestamp=Date.parse('2026-12-16T01:00:00Z')/1000;
const row=(date,time,br,status)=>[date,time,br,'Comércio fechado','123','José\tSilva','Frota','Centro',timestamp,'login',status];
ctx.loadHistory([row(day,30,'BR3','pending'),row(day,20,'BR2','confirmed'),row(day,10,'BR1','pending'),row(other,1,'BR4','pending'),row(day,40,'BR5','cancelled')]);
ctx.installDayCopy();
(async()=>{
  nodes.dayFilter.value=day;
  nodes.copyDay.click();
  await buttons[0].click();
  assert.equal(clipboard,'BR1\tComércio fechado\t123\tJosé Silva\tFrota\nBR3\tComércio fechado\t123\tJosé Silva\tFrota');
  ctx.historyByDay.get(day).push({received_at:15,shipment_id:'BR6'});
  await buttons[1].click();
  assert.equal(clipboard,'Centro\t15-12-2026\nCentro\t15-12-2026');
  nodes.copyScope.value='all';
  await buttons[2].click();
  const output=clipboard.split('\n').map(line=>line.split('\t'));
  assert.deepEqual(output.map(r=>r[0]),['BR1','BR2','BR3','BR5']);
  assert.ok(output.every(r=>r.length===8&&r[5]===''&&r[6]==='Centro'));
  nodes.dayFilter.value=other;
  ctx.dailySnapshotDay=day;
  nodes.copyDay.click();assert.ok(loading);
  ctx.dailySnapshotDay='';
  nodes.copyDay.click();
  ctx.navigator.clipboard=null;
  await buttons[0].click();
  assert.ok(nodes.copyManual.value.startsWith('BR4\t'));assert.equal(nodes.copyManual.hidden,false);
  console.log('OK cópia, data de ocorrência em São Paulo, lotes, histórico e alternativa manual');
})().catch(e=>{console.error(e);process.exitCode=1});
const moduleSource=fs.readFileSync('modules/assistente-de-devolucoes/assistente.js','utf8');
const header={},body={querySelector(){const m=this.innerHTML.match(/class="decision [^"]*"><strong>([^<]+)</);return m?{textContent:m[1]}:null}};
const panel={dataset:{},querySelector:s=>s==='.body'?body:s==='[data-panel-decision]'?header:null};
const box=vm.createContext({PANEL_ID:'x',document:{getElementById:()=>panel},ensureStyle(){},setCollapsed(){},collapsed:false,validReasons:new Set(),finalReasons:new Set(['final']),normalize:s=>s,translateReason:s=>s});
for(const name of ['showPanel','recommendation'])
  vm.runInContext(moduleSource.match(new RegExp('^  function '+name+'\\([\\s\\S]*?^  \\}','m'))[0],box);
for(const [reason,pending,expected] of [['comércio fechado',false,'PROCESSAR PARA ENTREGA'],['fora de rota',false,'REALOCAR / FLEET'],['final',false,'RETORNAR AO SOC'],['endereco nao encontrado',true,'TRATATIVA DE ENDEREÇO']]){
  const d=box.recommendation([{on_hold_reason__desc:reason}],{pending});
  box.showPanel('BR1','<div class="decision '+d.className+'"><strong>'+d.text+'</strong></div>');
  assert.equal(header.textContent,expected);
  box.showPanel('BR2','Consultando...');assert.equal(header.textContent,'');
}
console.log('OK quatro orientações e troca de BR');
