const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process')
const {createCanvas,Path2D,GlobalFonts}=require('@napi-rs/canvas')
process.chdir(__dirname)
const makeFilm=require('./film.js')
for(const [family,file] of [['MB','Bold'],['MM','Medium'],['LI','Italic']]){
  if(!GlobalFonts.registerFromPath('assets/'+file+'.ttf',family))throw Error(file)
}
const paths=file=>[...fs.readFileSync('assets/'+file+'.svg','utf8').matchAll(/<path d="([^"]+)"/g)].map(m=>new Path2D(m[1]))
const [word,accent]=paths('word'),[pin,glint]=paths('pin'),marks={word,accent,pin,glint}
const out='../export/',surface=createCanvas(1080,1920),draw=makeFilm(surface,createCanvas,Path2D,marks)
for(const p of [out,'review'])fs.mkdirSync(p,{recursive:true})
function sheet(times,cols,w,file){
  const h=w*16/9,img=createCanvas(w*cols,Math.ceil(times.length/cols)*h),cc=img.getContext('2d')
  cc.imageSmoothingQuality='high'
  times.forEach((v,i)=>{draw(v);cc.drawImage(surface,i%cols*w,Math.floor(i/cols)*h,w,h)})
  fs.writeFileSync(file,img.toBuffer('image/jpeg',96))
}
const main=[1.17,4.35,8.85,12.76,15.46,19]
if(process.argv[2]==='render'){
  const bin=process.env.FFMPEG||'node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
  const ff=spawn(bin,['-loglevel','warning','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','pipe:0','-i','assets/mix.wav','-c:v','libx264','-preset','fast','-crf','16','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','224k','-ar','48000','-movflags','+faststart','-metadata','title=Mesta.city | Озерки',out+'mesta-city.mp4'],{stdio:['pipe','inherit','inherit'],windowsHide:true})
  ff.on('exit',code=>process.exitCode=code||0)
  let i=0
  function push(){
    while(i<600){
      draw(i/30);i++
      if(i%60===0)console.log(i+' / 600')
      if(!ff.stdin.write(Buffer.from(surface.data())))return ff.stdin.once('drain',push)
    }
    ff.stdin.end()
  }
  push()
}else if(process.argv[2]==='cuts'){
  sheet([0,2.24,2.47,2.57,2.8,5.99,6.21,6.4,6.53,6.75,7.23,7.57,9.37,10,10.17,11.38,11.8,12.04,13.6,13.84,14.01,16.75,16.91,17.1],6,180,'review/cuts.jpg')
}else{
  sheet(main,3,342,'review/keyframes.jpg')
  sheet(main,3,540,out+'storyboard.jpg')
  draw(1.17);fs.writeFileSync(out+'cover.jpg',surface.toBuffer('image/jpeg',97))
}
