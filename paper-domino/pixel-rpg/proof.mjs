import fs from 'node:fs'
import {launch} from '../engine.mjs'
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
 await p.goto('http://mesta.invalid/pixel-rpg/index.html');await p.waitForFunction(()=>window.frame||window.err)
 if(await p.evaluate(()=>window.err))throw Error(await p.evaluate(()=>window.err))
 const [action,...args]=process.argv.slice(2)
 const frame=async (n,w=1920)=>Buffer.from(await p.evaluate(([n,w])=>window.frame(n,w),[n,w]),'base64')
 let st=Date.now()
 for(let t of args){fs.writeFileSync('test/rpg/'+t+'.jpg',await frame(Math.round(60*Number(t)),Number(action)))}
}finally{await b.close()}

