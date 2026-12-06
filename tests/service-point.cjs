const assert = require('node:assert/strict');
const vm = require('node:vm');
const src = require('node:fs').readFileSync('modules/assistente-de-devolucoes/assistente.js','utf8');
const ctx = vm.createContext({});
vm.runInContext([...src.matchAll(/^  (?:async )?function \w+\([\s\S]*?^  \}/gm)].map(m => m[0]).join('\n'),ctx);
(async () => {
  const at = 'AT20261205ABCDE';
  const tracking = [{ctime:1796486700,message:'Assignment Task ['+at+']'},
    {ctime:1796486712,status:149,operator:'[123]TEST'}];
  const attempt = {ctime:1796504927,driver_id:'123'};
  const row = {exactAssignmentId:true,driverId:'123',mainNeighborhood:'Centro'};
  ctx.fetchAssignmentAgency = async id => {assert.equal(id,at);return row;};
  async function resolve(geo) {
    const [a] = await ctx.enrichAttemptsWithAssignmentAgency([attempt],tracking,null);
    return ctx.resolveOccurrenceNeighborhood({neighborhood:geo,confidence:'high'},a.assignment_main_neighborhood,a.assignment_service_point);
  }
  assert.equal(await resolve('Outro'),'Centro');
  assert.equal(ctx.extractAssignmentDeliveryCycles(tracking).length,1);
  row.mainNeighborhood = ' ';
  assert.equal(await resolve(''),'Atualizar base');
  assert.equal(await resolve('Outro'),'Outro');
  row.mainNeighborhood = 'Centro';
  row.exactAssignmentId = false;
  assert.equal(await resolve('Outro'),'Outro');
  row.exactAssignmentId = true;
  row.driverId = '456';
  assert.equal(await resolve('Outro'),'Outro');
  row.driverId = '123';
  tracking[1].status = 'Transportando para SP';
  assert.equal(await resolve('Outro'),'Centro');
  tracking[1].status = 2;
  assert.equal(await resolve('Outro'),'Outro');
  console.log('OK Service Point');
})().catch(e => { console.error(e); process.exitCode = 1; });
