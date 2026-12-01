const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('modules/assistente-de-devolucoes/assistente.js', 'utf8');
const names = ['normalize','translateReason','reasonClass','queueInterceptCandidate','replayInterceptEntries',
  'trackingStatusText','primitiveEntries','collectTrackingNodes','parseReturnTimestamp','returnEventTimestamp',
  'trackingEventsChronological','nodeRepresentsLmHubReceived','selectReceivedOccurrence','interceptReceipt','processConfirmedReceive'];
const impl = names.map(name => source.match(new RegExp('^  (?:async )?function '+name+'\\([\\s\\S]*?^  \\}', 'm'))[0]).join('\n');
const br = 'BRTEST123', t = Math.floor(Date.now()/1000)-120;
const response = {retcode:120508006, message:JSON.stringify({reason_ids:['ER14'],message:'Pedido interceptado '+br}),
  data:{exception_route_label:{should_print:true}}};
const post = {path:'/api/in-station/uni_receive/order',method:'POST',http_status:200,at:new Date(t*1000).toISOString(),
  request_body:JSON.stringify({shipment_id:br,task_id:'RTTEST'}),response};
const receipt = {status:1,timestamp:t,tags:['Single'],operator:'ops@example.test',message:'Pedido chegou ao Last Mile Hub para entrega'};
const tracking = {retcode:0,data:{shipment_id:br,tracking_list:[receipt]}};
const history = {retcode:0,data:{recipient:{On_Hold:[{ctime:t-2000,on_hold_reason__desc:'[R140] Do not deliver'}]}}};
async function test(entries,id,track,hist){
  const queued=[],saved=[];
  const c=vm.createContext({console, translations:new Map([['do not deliver','Não entregar']]), finalReasons:new Set(), validReasons:new Set(),
    confirmedReceiveSeen:new Set(),persistConfirmedReceiveReceipt(){},queueConfirmedReceive:(...args)=>queued.push(args),
    receiveDiagPush(){},ONHOLD_DATA_WEBAPP_URL:'test',fetchJson:async url=>url.includes('tracking_info')?track:url.includes('recipient_info')?hist:{},
    enrichAttemptsWithAssignmentAgency:async items=>items, fetchOccurrenceNeighborhoodDetails:async()=>({}),
    resolveOccurrenceNeighborhood:()=>'',captureConfirmedOccurrenceToDashboard:async(...args)=>{saved.push(args);return true;}});
  vm.runInContext(impl,c);
  assert.equal(c.reasonClass('Não entregar'),'reason-do-not-deliver');
  assert.ok(c.replayInterceptEntries(entries,id)>0);
  c.replayInterceptEntries(entries,id);assert.equal(queued.length,1);
  const [shipment,login,time,key]=queued[0];assert.ok(key.startsWith('ER14|'));
  assert.equal(await c.processConfirmedReceive(shipment,login,time,false,0,true),true);
  const event=c.interceptReceipt(track,id,time);
  assert.equal(saved[0][0],id);assert.equal(saved[0][4],event.ctime*1000);
  assert.equal(c.translateReason(saved[0][1].on_hold_reason__desc),'Não entregar');
  assert.equal(c.interceptReceipt(track,id,time+120000),null);
  assert.equal(c.interceptReceipt(track,'BROTHER',time),null);
  assert.equal(c.replayInterceptEntries([{...entries.find(e=>e.path===post.path),http_status:500}],id),0);
  const attempts=hist.data.recipient.On_Hold;
  hist.data.recipient.On_Hold=[{ctime:event.ctime-1,on_hold_reason__desc:'Ausente'}];
  assert.equal(await c.processConfirmedReceive(shipment,login,time,false,0,true),'no_occurrence');
  hist.data.recipient.On_Hold=attempts;
  track.data.tracking_list=[];assert.equal(await c.processConfirmedReceive(shipment,login,time,false,0,true),false);
  assert.equal(saved.length,1);
}
(async()=>{
  await test([post],br,tracking,history);
  for(const file of process.argv.slice(2)){
    const report=JSON.parse(fs.readFileSync(file)),id=report.selected_br,entries=report.network.entries;
    const data=kind=>entries.filter(e=>e.path.includes('/'+kind+'?shipment_id='+id)).at(-1).response;
    await test(entries,id,data('tracking_info'),data('recipient_info'));
  }
  console.log('OK: ER14, R140, horário físico, repetição e rejeição sem recebimento.');
})().catch(e=>{console.error(e);process.exitCode=1;});
