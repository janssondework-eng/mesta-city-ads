// Build the standalone review page and local vector data for the editable composition.
const fs=require('node:fs')
process.chdir(__dirname)
const read=p=>fs.readFileSync(p,'utf8')
const extract=name=>[...read('assets/'+name+'.svg').matchAll(/<path d="([^"]+)"/g)].map(m=>m[1])
const [word,accent]=extract('word'),[pin,glint]=extract('pin')
fs.writeFileSync('assets/brand.js','const brandPaths=Object.fromEntries(Object.entries('+JSON.stringify({word,accent,pin,glint})+').map(([k,v])=>[k,new Path2D(v)]));\n')
const {parse}=require('marked')
const inline=(p,mime)=>'data:'+mime+';base64,'+fs.readFileSync(p).toString('base64')
const doc=p=>parse(read(p).trim().replace(/^# .+\r?\n/,'')).replaceAll('<table>','<div class="table"><table>').replaceAll('</table>','</table></div>')
const segments=[
 ['00–02,5','Пляж у метро?',0,1.17],
 ['02,5–06','Верхнее Суздальское озеро',2.5,4.35],
 ['06–10','Публикация находки',6,8.85],
 ['10–14','Хочу сюда',10,12.76],
 ['14–17','Встреча у воды',14,15.46],
 ['17–20','Добавь своё место',17,19]]
const buttons=segments.map(([t,label,start,seek],i)=>'<button data-start="'+start+'" data-seek="'+seek+'"><small>'+t+'</small><span>'+label+'</span><b>↗</b></button>').join('\n')
const substitutions={
 BOLD:inline('assets/Bold.ttf','font/ttf'),MED:inline('assets/Medium.ttf','font/ttf'),ITALIC:inline('assets/Italic.ttf','font/ttf'),
 FILM:inline('../export/mesta-city-mobile.mp4','video/mp4'),COVER:inline('../export/cover.jpg','image/jpeg'),
 BOARD:inline('../export/storyboard.jpg','image/jpeg'),BUTTONS:buttons,PLAN:doc('SPEC.md'),ANALYSIS:doc('../.agents/product-marketing.md'),
 LOGO:read('assets/pin.svg')+read('assets/word.svg').replace('class="fill-[#18181B] dark:fill-white"','fill="white"')
}
fs.writeFileSync('../export/MESTA.html',read('brief-template.html').replace(/\{\{([A-Z]+)\}\}/g,(_,key)=>substitutions[key]))
