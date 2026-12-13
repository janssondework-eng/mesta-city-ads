const {execFileSync}=require('node:child_process')
process.chdir(__dirname)
const bin=process.env.FFMPEG||'node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
execFileSync(bin,['-v','error','-y','-i','../export/mesta-city.mp4',
  '-c:v','libx264','-preset','medium','-pix_fmt','yuv420p','-crf','21','-maxrate','5000k','-bufsize','7500k',
  '-c:a','copy','-movflags','+faststart','../export/mesta-city-mobile.mp4'],{stdio:'inherit',windowsHide:true})
