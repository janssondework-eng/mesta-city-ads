import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const ff='../film/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const out=process.argv[2]||'../export/Актуальная реклама.mp4'
fs.writeFileSync('test/segments.txt',"file 'v0.mp4'\nfile 'v960.mp4'\n")
execFileSync(ff,['-loglevel','error','-n','-f','concat','-safe','1','-i','test/segments.txt','-i','public/score.wav','-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart','-metadata','title=Места́ | Актуальная реклама','-metadata','comment=mesta.city',out],{stdio:'inherit',windowsHide:true})

