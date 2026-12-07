const assert = require('node:assert/strict');
const vm = require('node:vm');
const src = require('node:fs').readFileSync('modules/assistente-de-devolucoes/assistente.js','utf8');
const capabilities = {dashboard_post:true,dashboard_check:true,dashboard_data:true};
let build = '1.3.71';
const ctx = vm.createContext({centralHealthCache:{},receiveDiagPush(){},
  requestCentralJsonp:async()=>({ok:true,build,capabilities})});
for (const name of ['dashboardSupports','ensureCentralHealth']) {
  vm.runInContext(src.match(new RegExp('  (?:async )?function '+name+'\\([\\s\\S]*?\\n  }'))[0],ctx);
}
(async()=>{
  for (build of ['1.3.65','1.3.68','1.3.69','1.3.70','1.3.71','1.3.100'])
    assert.equal(await ctx.ensureCentralHealth(true),true,build);
  for (build of ['1.3.64','2.0.0','1.3.bad',''])
    assert.equal(await ctx.ensureCentralHealth(true),false,build);
  build='1.3.71';
  assert.equal(ctx.dashboardSupports(build,68),true);
  for(const key of Object.keys(capabilities)){
    capabilities[key]=false;
    assert.equal(await ctx.ensureCentralHealth(true),false,key);
    capabilities[key]=true;
  }
  console.log('OK compatibilidade e capacidades do Dashboard');
})().catch(e=>{console.error(e);process.exitCode=1});
