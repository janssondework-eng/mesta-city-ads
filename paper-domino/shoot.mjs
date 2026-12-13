import fs from 'node:fs'
import {launch} from './engine.mjs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'

import path from 'node:path'
const {p,b}=await launch()
try{
 await p.route('**/*',async route=>{
 const req=new URL(route.request().url()),f=path.resolve('.'+req.pathname)
 if(req.hostname!=='mesta.invalid'||!f.startsWith(process.cwd()+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return route.abort()
 await route.fulfill({path:f})
 })
 await p.goto('http://mesta.invalid/index.html');await p.waitForFunction(()=>window.frame||window.err)
 if(await p.evaluate(()=>window.err))throw Error(await p.evaluate(()=>window.err))
 const [action,...args]=process.argv.slice(2)
 const frame=async (n,w=1920)=>Buffer.from(await p.evaluate(([n,w])=>window.frame(n,w),[n,w]),'base64')
 let st=Date.now()
 if(action=='run'){
 const from=Number(args[0]||0),to=Number(args[1]||1800)
 const proc=spawn('../film/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','60','-i','pipe:0','-an','-c:v','libx264','-threads','8','-preset','veryfast','-crf','13','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','test/v'+from+'.mp4'],{stdio:['pipe','ignore','inherit'],windowsHide:true})
 for(let i=from;i<to;i++){
 const buf=await frame(i);if(!proc.stdin.write(buf))await once(proc.stdin,'drain')
 if((i+1-from)%120==0)console.log(i+1,Math.round((i+1-from)*1000/(Date.now()-st))+' fps')
 }
 proc.stdin.end();if((await once(proc,'close'))[0])throw Error('encoder stopped')
 }else{
 for(let t of args){fs.writeFileSync('test/'+t+'.jpg',await frame(Math.round(60*Number(t)),Number(action)))}
 }
 console.log((Date.now()-st)/1000+'s')
} finally {await b.close()}

