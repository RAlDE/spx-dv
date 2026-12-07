const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const code=fs.readFileSync('apps-script/recebimento-onhold-dados.gs','utf8');
const ctx=vm.createContext({});
for(const name of ['upsertDashboardRecord_','ensureRowExists_'])
  vm.runInContext(code.match(new RegExp('function '+name+'\\([\\s\\S]*?\\n}'))[0],ctx);
Object.assign(ctx,{findDashboardRow_:()=>0,isValidDashboardNeighborhood_:()=>false,dashboardRowValues_:()=>[],touchDashboardRevision_:()=>{}});
let max=30205,last=max,adds=0;
const finder={matchEntireCell(){return this},matchCase(){return this},findAll(){return []}};
const sheet={getLastRow:()=>last,getMaxRows:()=>max,insertRowsAfter(r,n){assert.equal(r,max);max+=n;adds++},getRange(r){assert.ok(r<=max);return {createTextFinder:()=>finder,setValues(){assert.equal(r,last+1);last=r}}}};
for(let i=0;i<2;i++)ctx.upsertDashboardRecord_(sheet,{receivedAt:Date.now(),occurrenceTimestamp:1});
assert.equal(last,30207);assert.equal(adds,1);
console.log('OK expansão e gravações consecutivas');
