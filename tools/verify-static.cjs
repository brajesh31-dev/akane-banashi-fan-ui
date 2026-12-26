'use strict';
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict'), {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'package.json')));
const controls=data.files.filter(x=>fs.existsSync(path.join(root,x,'package.json')));
assert.equal(controls.length,25);
for(const slug of ['',...controls]) {
 const manifest=JSON.parse(fs.readFileSync(path.join(root,slug,'package.json')));
 assert.equal(manifest.private,true,'Illustrated source manifests must not be published');
 for(const key of ['dependencies','optionalDependencies','peerDependencies']) assert.equal(Object.keys(manifest[key]||{}).length,0);
 const sources=slug?[slug+'.js',slug+'.css']:['gallery.js','gallery.css'];
 for(const file of sources){
   const full=path.join(root,slug,file),src=fs.readFileSync(full,'utf8');
   if (file.endsWith('.js')) { const res=spawnSync(process.execPath,['--check',full],{encoding:'utf8'});assert.equal(res.status,0,res.stderr);
     assert(!/\b(?:eval|fetch|XMLHttpRequest|WebSocket|AudioContext)\s*\(|new\s+Audio\s*\(|\.innerHTML\s*=/.test(src),'flagged runtime sink in '+full);
   }
   if(slug&&slug!=='story-cue-sequencer') assert(!/\burl\s*\(|\.(?:webp|png|jpeg|jpg|gif|mp3|wav|ogg|midi)\b/i.test(src),'Review runtime media reference '+full);
 }
}
console.log('26 source manifests private; zero runtime dependencies; 26 scripts syntax-checked; 24 original runtime asset boundaries checked.');
