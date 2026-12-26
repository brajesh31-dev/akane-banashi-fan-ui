'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),{spawnSync}=require('node:child_process');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),audit=JSON.parse(fs.readFileSync(path.join(__dirname,'source-audit.json')));
const manifest=JSON.parse(fs.readFileSync(path.join(root,'package.json')));
const all=manifest.files.filter(s=>fs.existsSync(path.join(root,s,'package.json')));
const mode=process.env.AKANE_MODE||'source',archives=process.env.AKANE_ARCHIVES;
assert(['source','individual','umbrella'].includes(mode));
const selected=mode==='source'?all:audit.eligible.map(s=>s.slug);
const work=fs.mkdtempSync(path.join(os.tmpdir(),'akane-consumer-'));
const npmEnv={...process.env,npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',npm_config_update_notifier:'false',npm_config_cache:path.join(work,'cache')};
function install(name) {
 const dir=path.join(work,name);fs.mkdirSync(dir,{recursive:true});
 const archive=path.join(archives,'github','brajesh31-dev','archives','brajesh31-dev-'+name+'-'+audit.version+'.tgz');
 const r=spawnSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--no-package-lock',archive],{cwd:dir,env:npmEnv,encoding:'utf8'});
 assert.equal(r.status,0,r.stderr);return path.join(dir,'node_modules','@brajesh31-dev',name);
}
let umbrella;
if(mode==='umbrella') umbrella=install(audit.umbrellaBaseName);
function consumer(slug) {
 const file=path.join(root,slug,'index.html');
 if(mode==='source')return file;
 const entry=audit.eligible.find(x=>x.slug===slug);
 const runtime=mode==='umbrella'?path.join(umbrella,slug):install(entry.baseName);
 const script=path.join(runtime,slug+'.js'),style=path.join(runtime,slug+'.css');
 for(const [installed,original] of [[script,path.join(root,slug,slug+'.js')],[style,path.join(root,slug,slug+'.css')]])assert.deepEqual(fs.readFileSync(installed),fs.readFileSync(original));
 // Temporary test harness only, not part of the archives. Test with actual
 // DOM contract but exclude decorative fan artwork and fictional name prefill.
 const html=fs.readFileSync(file,'utf8').replace(/<figure[\s\S]*?<\/figure>/gi,'')
 .replace('href="'+slug+'.css"','href="'+pathToFileURL(style).href+'"').replace('src="'+slug+'.js"','src="'+pathToFileURL(script).href+'"');
 assert(!/<img\b/i.test(html),'No gallery artwork in installed harness');
 const destination=path.join(work,slug+'.html');fs.writeFileSync(destination,html);return destination;
}
let actions=0,checks=0,cases=0;
const assertValue=async(page,x)=>{
 const l=page.locator(x.selector);let actual;
 switch(x.kind){
 case 'text':actual=await l.textContent();break;
 case 'value':actual=await l.inputValue();break;
 case 'count':actual=await l.count();break;
 case 'attribute':actual=await l.getAttribute(x.attribute||x.name);break;
 case 'disabled':actual=await l.isDisabled();break;
 default:throw Error('Unknown assertion kind '+x.kind);
 }
 assert.equal(actual,x.expected,x.kind+' '+x.selector);checks++;
};
const act=async(page,a)=>{
 const l=a.kind==='named'?page.getByRole('button',{name:a.name,exact:true}):page.locator(a.selector);
 switch(a.kind){
 case 'fill':await l.fill(a.value);break;
 case 'select':await l.selectOption(a.value);break;
 case 'named':case 'click':await l.click();break;
 case 'press':await l.press(a.key);break;
 default:throw Error('Unknown action '+a.kind);
 }
 actions++;
};
(async()=>{let browser;let failed=[];try {
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 for(const slug of selected){
  const fixture=JSON.parse(fs.readFileSync(path.join(root,slug,'tests/fixtures/scenario.json')));
  assert.equal(fixture.component,slug);assert.equal(fixture.version??fixture.schemaVersion,1);
  const file=consumer(slug);
  for(const width of [930,390,320]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
    page.setDefaultTimeout(4000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
    try{await page.goto(pathToFileURL(file).href);for(const x of fixture.initial)await assertValue(page,x);
       for(const s of fixture.steps){await act(page,s.action);for(const x of s.expect)await assertValue(page,x);}
       assert.deepEqual(errors,[]);cases++;console.log(mode,slug,width,'PASS');
    }catch(e){failed.push(mode+' '+slug+' '+width+': '+e.message);console.error(failed.at(-1));}
    finally{await page.close();}
  }
 }
 assert.equal(failed.length,0,failed.join('\n'));
 console.log(mode,cases,'browser cases;',actions,'actions;',checks,'assertions.');
}finally{await browser?.close();fs.rmSync(work,{recursive:true,force:true});}})().catch(e=>{console.error(e);process.exitCode=1});
