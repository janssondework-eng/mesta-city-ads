import {chromium} from 'playwright-core'
import fs from 'node:fs'
export async function launch(){
const root='node_modules/.remotion/chrome-headless-shell/'
const executablePath=root+fs.readdirSync(root)[0]+'/win64/chrome-headless-shell-win64/chrome-headless-shell.exe'
const b=await chromium.launch({executablePath,headless:true,args:['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11','--disable-gpu-sandbox']})
let p=await b.newPage({viewport:{width:1920,height:1080}})
p.on('pageerror',e=>console.log(e.stack))
p.on('console',m=>{if(m.type()!=='warning'||!m.text().includes('ReadPixels'))console.log(m.text().slice(0,400))})
console.log(await p.evaluate(()=>{let gl=document.createElement('canvas').getContext('webgl2');return gl?.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}))
return {p,b}}
if(process.argv[1].endsWith('engine.mjs'))await (await launch()).b.close()
