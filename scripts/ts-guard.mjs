import {readdirSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const root=process.argv[2]||'src'
export function guard(path,text){
 assert(['pages.mjs','family.mjs'].includes(path)||!/\.[cm]?jsx?$/.test(path)&&!path.endsWith('.tsx.js'),'Browser source must be TypeScript: '+path)
 if(!/\.(astro|vue|html|mjs)$/.test(path))return
 assert(!/\son[a-z]+\s*=\s*['"{]/i.test(text.replace(/\bon[A-Z]\w*=/g,'')),'Inline handler: '+path)
 for(const [,attrs,body] of text.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
  if(path.endsWith('Portal.astro')&&/^ is:inline set:html=\{(inline\(themeSource\)|portal)\}$/.test(attrs)&&!body)continue
  if(path==='pages.mjs'&&body.includes("import {createMap} from './map.js'"))continue
  if(/application\/ld\+json|application\/json/.test(attrs))continue
  if(path.endsWith('.vue'))assert(/lang=['"]ts['"]/.test(attrs),path)
  else if(path.endsWith('.astro'))assert(!/is:inline|define:vars|\bsrc=/.test(attrs)||/src=["'][^"']+\.ts["']/.test(attrs),path+attrs)
  else assert(!/\bsrc=/.test(attrs)&&!body.replace(/\b(?:SDK|HOME_SCRIPT|NAVIGATION_SCRIPT|FILTER_SCRIPT)\b|\$\{(?:navigation|filter)\}/g,'').trim(),path+' '+body.slice(0,45))
 }
}
for(const file of readdirSync(root,{recursive:true}).filter(f=>/\.(astro|vue|html|[cm]?jsx?)$/.test(f))){
 if(file.endsWith('.mjs'))assert(['pages.mjs','family.mjs'].includes(file),file)
 else if(file.endsWith('.js')&&file.replaceAll('\\','/').startsWith('downloads/'))continue
 guard(file,readFileSync(root+'/'+file,'utf8'))
}
for(const [f,s] of [['x.js',''],['a.astro','<script is:inline>x</script>'],['x.html','<a onclick="x()">'],['x.vue','<script setup>x</script>']])assert.throws(()=>guard(f,s))
console.log('Client TypeScript guard OK',root)
