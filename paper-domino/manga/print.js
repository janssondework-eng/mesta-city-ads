// Film grammar: warm paper, solid blacks and a 45-degree AM screen.
const W=1920,H=1080,I='#121212',P='#f3f0e8',L='#a3e635',pi=Math.PI,T=2*pi
const {cos,sin,abs,min,max,round,floor,sqrt}=Math
const n=(x)=>{let r=sin(x*1357.135+42.78)*41813.12;return r-floor(r)}
const clamp=x=>max(0,min(1,x)),cut=(x,a,b)=>clamp((x-a)/(b-a)),ease=x=>x*x*(3-2*x),s=(x,a,b)=>ease(cut(x,a,b)),out=x=>1-(1-x)**3,back=x=>1+2.42*(x-1)**3+1.42*(x-1)**2,mix=(a,b,u)=>a+u*(b-a)
const arr=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
function canvas(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return c}
function print(im,x,y,w,h,target,cell=7,key=false,part=0){
 const k=target/w,height=round(k*h)
 return canvas(target,height,q=>{
 q.imageSmoothingQuality='high';q.drawImage(im,x,y,w,h,0,0,target,height)
 let id=q.getImageData(0,0,target,height),d=id.data,luma=new Uint8Array(d.length/4)
 for(let i=0;i<luma.length;i++){
 let j=i*4,red=d[j],green=d[j+1],b=d[j+2]
 if(key){
 const yy=y+floor(i/target)/k,xx=x+(i%target)/k
 const edge=yy<452?505+yy*.155:yy<630?580:yy<816?582+(yy-630)*.195:592
 let alpha=clamp(1.09-(green-(red+b)*.5)/169)
 if((part===1&&xx>edge)||(part===2&&(xx<edge||xx>1095)))alpha=0
 d[j+3]=255*alpha
 }
 luma[i]=(red+b)*.5
 }
 const k0=pi*sqrt(2)/cell
 for(let v=0;v<height;v++)for(let u=0;u<target;u++){
 const i=v*target+u,j=i*4;if(!d[j+3])continue
 const val=luma[i]/255
 const edge=abs(luma[i-2]-luma[i+2])+abs(luma[i-target*2]-luma[i+target*2])
 let color=val<.167?0:val>.938?1:edge>93?clamp((val-.495)*3+.5):clamp(((val-.486)*1.83+.441*cos((u+v)*k0)+.441*cos((u-v)*k0))*4+.55)
 d[j]=18+225*color;d[j+1]=18+222*color;d[j+2]=18+214*color
 }
 q.putImageData(id,0,0)
 })
}
function halo(im,w=14){
 return canvas(im.width+w*2,im.height+w*2,q=>{
 for(let j=0;j<2;j++){
 let layer=canvas(im.width+w*2,im.height+w*2,o=>{
 let r=j?w-3:w
 for(let i=0;i<24;i++)o.drawImage(im,w+r*cos(i*T/24),w+r*sin(i*T/24))
 o.globalCompositeOperation='source-in';o.fillStyle=j?P:I;o.fillRect(0,0,im.width+2*w,im.height+2*w)
 })
 q.drawImage(layer,0,0)
 }
 q.drawImage(im,w,w)
 })
}
export async function plates(url){
 const a={}
 await Promise.all(['cast','city','pace','lake'].map(async name=>{let im=new Image;im.src=url(name+'.png');await im.decode();a[name]=im}))
 await Promise.all([['dela-gothic-one','Dela'],['merriweather','Serif'],['roboto-condensed','Narrow']].flatMap(([file,name])=>['latin','cyrillic'].map(async l=>{
 let f=new FontFace(name,'url("'+url(file+'-'+l+'.woff2')+'")',{unicodeRange:l==='latin'?'U+0-3FF,U+2000-2FFF':'U+400-52F'});document.fonts.add(await f.load())
 })))
 for(let file of ['Bold','Medium','Italic']){const f=new FontFace('Book'+file,'url("'+url(file+'.ttf')+'")');document.fonts.add(await f.load())}
 for(let name of ['pin','word']){
 const svg=await (await fetch(url(name+'.svg'))).text();a[name]=[...svg.matchAll(/<path d="([^"]+)"/g)].map(m=>new Path2D(m[1]))}
 a.boy=halo(print(a.cast,0,0,620,999,857,7,true,1))
 a.girl=halo(print(a.cast,489,76,613,923,806,7,true,2))
 a.phone=halo(print(a.cast,1096,150,440,796,880,7,true,3),18)
 ;['metro','swing','tram','path','eye','send','run','shoe'].forEach((key,i)=>{
 a[key]=print(i<4?a.city:a.pace,4+i%2*768,5+(i%4>1?512:0),760,502,[1570,1770,1400,1536,1850,1200,1550,1230][i],7)
 })
 a.shore=print(a.lake,0,0,a.lake.width,a.lake.height,1992,7)
 a.noise=canvas(512,512,q=>{const b=q.createImageData(512,512)
 for(let i=0;i<b.data.length;i+=4){b.data[i+3]=floor(n(i)*23)}q.putImageData(b,0,0)})
 a.dots=canvas(1600,1300,q=>{q.fillStyle=I;for(let y=0;y<1308;y+=6)for(let x=y%12;x<1612;x+=12){q.beginPath();q.arc(x,y,.49+3.41*(1-y/1300)**1.39,0,T);q.fill()}})
 return a
}
export function artist(q,A){
 let t=0,b=0,f=0
 const grain=q.createPattern(A.noise,'repeat')
 const save=(fn)=>{q.save();fn();q.restore()}
 function pen(c,w=1){q.strokeStyle=c;q.lineWidth=w;q.stroke()}
 function fill(c){q.fillStyle=c;q.fill()}
 function poly(v,c,k,w=0){q.beginPath();v.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();if(c)fill(c);if(w)pen(k,w)}
 function slab(x,y,w,h,c=I){q.fillStyle=c;q.fillRect(x,y,w,h)}
 function disc(x,y,r,c,k,d){q.beginPath();q.arc(x,y,r,0,T);fill(c);if(d)pen(k,d)}
 function stroke(v,c,w,cap='round'){q.beginPath();v.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.lineCap=cap;pen(c,w)}
 function txt(str,x,y,size,c=I,face='Serif',align='center',w=1e4){
 q.font=size+'px '+face;q.textBaseline='middle';q.textAlign=align;q.fillStyle=c;q.fillText(str,x,y,w)
 }
 function tag(str,x,y,w,h,rot=0,neg=false,fs=h*.586){
 save(()=>{q.translate(x,y);q.rotate(rot);slab(-w/2+11,-h/2+12,w,h,I);slab(-w/2-5,-h/2-5,w+10,h+10,I);slab(-w/2,-h/2,w,h,neg?I:P)
 txt(str,0,1,fs,neg?P:I,'Narrow','center',w-36)})
 }
 function logo(x,y,w,withAccent=true,c=I){save(()=>{q.translate(x,y);q.scale(w/306,w/306);q.fillStyle=c;q.fill(A.word[0]);if(withAccent){q.lineCap='round';q.strokeStyle=L;q.lineWidth=10;q.stroke(A.word[1])}})}
 function pin(x,y,sz,ring=true){
 save(()=>{q.translate(x,y);q.scale(sz/22,sz/22);q.translate(-16,-13);q.strokeStyle=I;q.lineWidth=1.39;q.lineJoin='round';if(ring)q.stroke(A.pin[0]);q.fillStyle=L;q.fill(A.pin[0]);q.fillStyle=I;q.fill(A.pin[1])})
 }
 function glint(x,y,r,angle=.08,col=P){
 if(r<.1)return;save(()=>{q.translate(x,y);q.rotate(angle);q.beginPath();q.moveTo(-r*.716,0)
 for(let [a,b] of [[0,r],[r*.716,0],[0,-r],[-r*.716,0]])q.quadraticCurveTo(0,0,a,b)
 fill(col);pen(col===P?I:P,1.31)})
 }
 function cover(im,x,y,w,h,z=1,ax=.5,ay=.5){
 const k=max(w/im.width,h/im.height)*z
 q.drawImage(im,x-(im.width*k-w)*ax,y-(im.height*k-h)*ay,im.width*k,im.height*k)
 }
 function actor(im,x,y,h,rot=0){save(()=>{q.translate(x,y);q.rotate(rot);let w=h*im.width/im.height;q.drawImage(im,-w/2,-h,w,h)})}
 function panel(v,when,fn,dir=1,subtle=false){
 if(t<when)return
 const x=min(...v.map(p=>p[0])),y=min(...v.map(p=>p[1])),w=max(...v.map(p=>p[0]))-x,h=max(...v.map(p=>p[1]))-y
 const p=out(cut(t,when,when+.127)),d=1-out(cut(t,when,when+.239))
 save(()=>{
 q.beginPath();if(dir===0)q.rect(x-12,y-12,w+24,(h+24)*p);else q.rect(x-12+(dir>0?(w+24)*(1-p):0),y-12,(w+24)*p,h+24);q.clip()
 save(()=>{poly(v,P);q.clip();if(!subtle)q.translate(dir*81*d,dir==0?-64*d:0);fn(x,y,w,h)})
 q.lineJoin='miter';poly(v,null,I,8)
 })
 }
 function focus(x,y,rx,ry,count=152,col=I,str=1,freeze=false){
 const seed=(freeze?4:b)*937
 for(let j=0;j<count;j++){
 let an=(j+n(j+seed))*T/count,k=.93+n(j*47+seed)*.88,h=(.001+n(seed+j*31)*.009)*str
 poly([[x+rx*k*cos(an),y+ry*k*sin(an)],[x+2340*cos(an-h),y+2340*sin(an-h)],[x+2340*cos(an+h),y+2340*sin(an+h)]],col)
 }
 }
 function speed(x,y,w,h,dir=.19,N=112,col=I){
 save(()=>{q.translate(x+w/2,y+h/2);q.rotate(dir)
 for(let j=0;j<N;j++){
 let yy=(n(2+j*63+b*7)-.5)*(h+w*.5),start=(n(j*54)*w*2.35+t*1745)%(w*2.35)-w*1.1,len=w*(.056+.94*n(j+b*5)),size=.45+5.25*n(27*j)
 poly([[start,yy],[start+len,yy+size],[start+len*1.07,yy+size*.5]],col)
 }})
 }
 function balloon(lines,x,y,w,h,tailX,tailY,when,fs=68,tilt=0,face='Serif'){
 let z=back(cut(t,when,when+.212));if(z<=0)return
 save(()=>{
 q.translate(x,y);q.rotate(tilt);q.scale(z,z)
 let dx=(tailX-x)*cos(tilt)+(tailY-y)*sin(tilt),dy=(tailY-y)*cos(tilt)-(tailX-x)*sin(tilt)
 let theta=Math.atan2(dy*w,dx*h)
 let d=.122
 q.beginPath();q.ellipse(0,0,w/2,h/2,0,theta+d,theta-d+T)
 q.quadraticCurveTo(w*.565*cos(theta-d*.81),h*.56*sin(theta-d*.81),dx,dy)
 q.quadraticCurveTo(w*.526*cos(theta+.12),h*.545*sin(theta+.12),w/2*cos(theta+d),h/2*sin(theta+d))
 q.closePath();fill(P);q.lineJoin='round';pen(I,6.7)
 lines.forEach((v,i)=>txt(v,0,(i-(lines.length-1)*.5)*fs*1.169+fs*.035,fs,I,face,'center',w*.83))
 })
 }
 function slam(str,x,y,fs,when,rot=-.134,sp=.793){
 save(()=>{q.translate(x,y);q.rotate(rot)
 for(let layer=0;layer<=2;layer++)[...str].forEach((char,j)=>{
 let u=cut(t,when+j*.048,when+j*.048+.183)
 if(!u||char==' ')return
 save(()=>{let k=1+.815*(1-back(u));q.translate((j-str.length*.5+.5)*sp*fs+(n(j+b)*2-1)*2,(n(j*72)-.5)*fs*.127+2*(n(b+j*7)-.5));q.rotate((n(47*j+10)-.5)*.291)
 q.scale(k*(char=='!'?.652:1),k);q.transform(1,0,-.116,1,0,0);q.font=fs+'px Dela';q.textAlign='center';q.textBaseline='middle';q.lineJoin='round'
 if(layer<2){q.strokeStyle=layer==0?I:P;q.lineWidth=(layer==0?.342:.265)*fs;q.strokeText(char,0,0)}
 else txt(char,0,0,fs,I,'Dela')
 })
 })})
 }
 function rays(x,y,d){for(let i=0;i<4;i++){let a=-1.24+i*.43;poly([[x+cos(a)*d,y+sin(a)*d],[x+cos(a-.086)*d*1.93,y+sin(a-.086)*d*1.93],[x+cos(a+.12)*d*2.19,y+sin(a+.12)*d*2.19]],I,P,3)}}
 function sparkles(x,y,w,h,m=18){for(let i=0;i<m;i++)glint(x+n(i*79)*w,y+n(i*17)*h,Math.pow(max(0,sin(i*12.23+t*4.8)),4)*(.57+n(i))*24)}
 function tone(x,y,w,h,flip=false){if(flip)save(()=>{q.translate(x+w,y+h);q.rotate(pi);q.drawImage(A.dots,0,0,w,h)});else q.drawImage(A.dots,x,y,w,h)}
 function impact(when,x=960,y=540){
 let u=t-when;if(u>=0&&u<.0333){slab(-100,-100,2200,1400);focus(x,y,122,91,224,P,2);glint(x,y,391,.217)}
 }
 function shake(when,size=23){
 let u=t-when;if(u>=0&&u<.417){let k=size*Math.exp(-u*14.77);q.translate((n(f+2)*2-1)*k,(n(781+f)*2-1)*k)}
 }
 const full=[[28,27],[1890,27],[1890,1051],[28,1051]]
 function call(){
 let v=s(t,1.1875,1.728),dr=t/3,mid=36+886*v
 panel(full,-1,()=>{
 cover(A.metro,23,19,1880,1049,1.04+.033*t,.6,.06)
 if(t>1.3)save(()=>{q.globalAlpha=.28*s(t,1.3,1.68);tone(0,0,1930,1170,true)})
 let h=1151+86*(1-out(cut(t,0,.499)))+27*t-95*v
 let xx=1445+.22*135*sin(t*4.18)-48*(1-out(cut(t,0,.57)))+49*v
 save(()=>{q.translate(xx,1137);q.scale(-1,1);actor(A.boy,0,18,h,-.046+.028*sin(3*t))})
 })
 if(t<1.285){
 tag('Петербург   /   Озерки',369,938,540,95,-.027,true)
 if(t<.97)slam('ДЗЫНЬ',351,147+27*s(t,-.12,.15)-450*s(t,.674,.98),116,.0,-.139,.854)
 }
 let cx=mix(771,1216,v),cy=mix(472,271,v)
 balloon(['Я у метро.','Ты где?'],cx,cy,686-222*v,344-68*v,1438,379,.158,81-20*v,-.049)
 if(t>1.279){
 let pts=[[29,28],[mid+62,28],[mid-42,1050],[29,1050]]
 panel(pts,1.283,(x,y,w,h)=>{
 cover(A.path,x,y,w,h,1.04,.89,.41);tone(x,y,w,h,true);sparkles(x,y,w,h)
 save(()=>{q.translate(361,1140);q.scale(-1,1);actor(A.girl,0,0,1117+27*sin(t*4.19),-.023)})
 },-1)
 save(()=>{q.translate(26,0);stroke([[mid+53,21],[mid-50,1055]],P,32,'butt');stroke([[mid+74,25],[mid-30,1054]],I,7,'butt')})
 balloon(['На пляже.'],693,249,422,238,467,426,1.518,61,.087)
 }
 if(t>2.519)slam('?!',1092,821,213,2.52,-.217,.57)
 }
 function surprise(){
 let v=s(t,4.067,4.395)
 let pts=[[37+v*797,24],[1894,24],[1894,1046-352*v],[28+v*741,1049-403*v]]
 panel(pts,2.9,(x,y,w,h)=>{
 cover(A.eye,x-51,y-6,w+76,h+66,1.04+.095*s(t,3,4.47),.54,.48)
 focus(x+w*.552,y+h*.456,w*.249,h*.24,172,I,.87)
 })
 if(t>4.11){
 panel([[803,24],[738,1049],[26,1049],[26,24]],4.13,(x,y,w,h)=>{
 cover(A.send,x,y,w,h,1.061+.034*(t-4.1),.491,.36);sparkles(42,40,215,873,11)
 })
 panel([[777,686],[1891,736],[1891,1052],[771,1052]],4.321,(x,y,w,h)=>{
 slab(x,y,w,h);speed(x,y,w,h,-.125,127,P)
 cover(A.send,x+236,y,722,h,1.397,.96,.96)
 },0)
 }
 if(t<4.389)save(()=>{q.translate(0,644*s(t,4.055,4.371));balloon(['На каком ещё','пляже?!'],508,769,848,389,972,608,3.126,92,-.085,'Dela');slam('?!',1551,282,252,3.041,-.145,.569)})
 balloon(['Сейчас','скину.'],913,472,487,317,536,436,4.516,78,.053)
 slam('ТЫК',1527,865,149,5.396,-.112,.84)
 impact(3,1044,476)
 }
 function phone(tl){
 const shakeY=16*sin(t*3.1)
 let u=out(cut(tl,0,.515)),slide=s(tl,2.39,3.03),pop=back(cut(tl,2.965,3.259))
 let scale=(1.018+.046*s(tl,0,3.9)+.236*(1-u))*(1+.029*s(tl,3,4.5))
 save(()=>{
 q.translate(1441+832*(1-u)-38*slide,564+shakeY+87*(1-u));q.rotate(.069+.036*sin(tl*2.15)-.34*(1-u));q.scale(scale,scale)
 q.translate(-498,-539)
 q.drawImage(A.phone,0,0)
 save(()=>{
 q.beginPath();q.roundRect(281,73,435,926,44);q.clip()
 slab(281,73,435,926,I)
 txt('18:42',312,98,17,P,'BookBold','left');slab(642,92,32,12,P)
 pin(326,159,38,false);logo(354,182,154,true,P)
 for(let i=0;i<3;i++){slab(639,142+11*i,41,3,P);disc(646+i%2*19,143+11*i,4,P)}
 q.beginPath();q.roundRect(299,212,398,662,28);q.clip()
 slab(299,211,400,666,'#121212')
 cover(A.swing,299,212,398,440,1.025,.51,.5)
 slab(298,650,403,227,P)
 txt('Пляж у метро',321,695,42,I,'BookBold','left')
 pin(336,756,29)
 txt('Озерки  ·  310 м',365,760,28,I,'BookMedium','left')
 q.beginPath();q.roundRect(318,801,359,51,24);fill(I)
 txt('Позвать друга',498,826,24,P,'BookBold')
 })
 glint(501,926,41,0,L);disc(365,924,16,P);disc(365,924,10,I);pin(634,921,33,false)
 const v=cut(tl,2.132,3.255),yy=361+269*slide
 if(v>0&&v<1){q.globalAlpha=sin(pi*v);disc(490,yy,39,'#f3f0e892',I,3.5);disc(490,yy,21,P)}
 q.globalAlpha=1
 if(tl>=2.965)save(()=>{q.translate(497,539);q.scale(pop,pop);q.rotate(-.08);slab(-161,-40,337,95);slab(-167,-47,337,93,L);stroke([[-143,-3],[-126,14],[-101,-15]],I,6);txt('Хочу сюда',26,0,40,I,'BookBold')})
 })
 }
 function post(){
 let dt=t-6
 panel([[23,26],[1226,26],[1077,687],[24,745]],5.897,(x,y,w,h)=>{
 cover(A.swing,x,y,w,h,1.021+.025*dt,.5,.533);sparkles(x,349,1015,168,18)
 })
 panel([[24,785],[1065,727],[1000,1052],[24,1052]],5.995,(x,y,w,h)=>{
 slab(x,y,w,h,I);speed(x,y,w,h,-.066,94,P)
 },0)
 panel([[1262,26],[1890,26],[1890,1053],[1037,1053]],5.989,(x,y,w,h)=>{tone(x,y,w,h);focus(x+w/2,529,206,254,144)})
 phone(dt)
 if(dt<1.21)save(()=>{q.translate(0,-460*s(dt,.94,1.214));slam('ДЗЫНЬ',473,193,141,6.127,-.11,.837)})
 if(dt>.961){
 save(()=>{let k=back(cut(dt,.961,1.386));q.translate(770,287+18*sin(4*t));q.scale(k,k);pin(0,0,172);glint(57,-76,48)})
 }
 if(dt<2.025)save(()=>{q.translate(-947*s(dt,1.757,2.02),0)
 tag('МЕТРО «ОЗЕРКИ»',404,895,688,157,-.063,false,82)})
 if(dt>1.826){
 save(()=>{let k=back(cut(dt,1.826,2.153));q.translate(503,894);q.scale(k,k);q.rotate(-.054)
 slab(-319,-100,640,212,P);txt('310 м',0,4,172,I,'Dela')})
 }
 if(dt>3.32)balloon(['Уже бегу!'],821,549,484,227,1167,603,9.366,65,-.04)
 impact(6,1237,548)
 }
 function race(){
 let d=t-10.5
 if(d<1.51){
 panel(full,10.39,(x,y,w,h)=>{
 cover(A.tram,x,y,w,h,1.362+d*.231,.547,.465)
 speed(x,y,w,h,.03,86)
 
 })
 slam('ДЗЫНЬ',1374,212,155,10.598,.069,.839)
 }
 if(d>.365)panel([[913,25],[1891,25],[1891,1050],[784,1050]],10.881,(x,y,w,h)=>{
 cover(A.shoe,x,y,w,h,1.057+.143*s(t,10.87,11.31),.342,.385)
 focus(1322,727,368,337,93)
 })
 if(d>.365&&d<1.62)slam('ТОП',1569,808,197,10.952,-.108)
 if(d>.762&&d<1.666)panel([[23,25],[872,25],[749,1050],[23,1050]],11.274,(x,y,w,h)=>{
 cover(A.run,x,y,w,h,1.17,.063,.17);speed(x,y,w,h,.117,62)
 })
 if(d>=1.503) {
 panel([[27,29],[1889,29],[1889,1050],[27,1050]],12.011,(x,y,w,h)=>{
 let k=s(t,12.12,13.964)
 cover(A.run,x-16,y-4+7*sin(15*t),w+34,h+116,1.005+.077*k,.149,0)
 speed(x,y,w,h,-.164,75)
 focus(686,355,552,310,95)
 })
 if(t<13.784)slam('ТОП',1443,824,202,12.375,-.161)
 }
 if(t>=13.101){
 panel([[1286,23],[1893,23],[1893,1060],[1124,1060]],13.125,(x,y,w,h)=>{cover(A.shoe,x,y,w,h,1.237,.301,.47);speed(x,y,w,h,-.66,51)})
 panel([[617,23],[1247,23],[1084,1060],[481,1060]],13.512,(x,y,w,h)=>{cover(A.eye,x,y,w,h,1.038,.578,.5);focus(898,469,220,261,64)})
 panel([[26,23],[580,23],[448,1060],[26,1060]],13.884,(x,y,w,h)=>{cover(A.path,x,y,w,h,1.161,.532,.7);sparkles(x,531,407,214)})
 if(t>14.234){
 panel([[24,329],[1891,216],[1891,713],[24,886]],14.245,(x,y,w,h)=>{
 cover(A.path,x,y,w,h,1.05+1.031*s(t,14.279,15),.483,.839)
 focus(922,612,282,213,123)
 let len=out(cut(t,14.251,14.915))
 let line=arr(45,i=>{let k=len*i/44;return [1980-k*2130,529+92*k+76*sin(k*9.425)]})
 stroke(line,I,39);stroke(line,L,20);let [px,py]=line.at(-1);pin(px,py-66,108)
 })
 }
 }
 impact(10.5,643,522);impact(12,663,405)
 }
 function meeting(){
 if(t<16.5){
 let k=s(t,15.045,16.56)
 panel([[218-k*132,172-k*89],[1702+k*132,172-k*89],[1702+k*132,908+k*89],[218-k*132,908+k*89]],14.8,(x,y,w,h)=>{
 cover(A.swing,x,y,w,h,1.008,.5,.56)
 if(t>15.81)glint(538,487,25*sin((t-15.81)*4))
 })
 return
 }
 const k=s(t,16.5,23.73),v=s(t,22.386,23.173)
 let x=25+v*9,y=24+v*13,w=1867-v*815,h=1027-352*v
 
 if(v>0){panel([[1141,40],[1892,40],[1892,471],[1106,485]],22.398,(x,y,w,h)=>cover(A.metro,x,y,w,h,1.1,.64,.06))
 panel([[1107,522],[1892,508],[1892,1047],[1046,1047]],22.593,(x,y,w,h)=>cover(A.send,x,y,w,h,1.074,.47,.03),0)
 }
 panel([[x,y],[x+w+v*17,y],[x+w-31*v,y+h-98*v],[x,y+h-14*v]],16.421,(x,y,w,h)=>{
 cover(A.shore,x,y,w,h,1.201-.183*k,.516,.306)
 sparkles(x,y+h*.532,w*.244,h*.254,10);sparkles(x+w*.791,y+h*.515,w*.195,h*.313,11)
 for(let j=0;j<12;j++){
 let xx=(j*617+18*t*3)%1910,yy=(j*283+t*54)%982
 if(xx>376&&xx<1536)continue
 save(()=>{q.translate(xx,yy);q.rotate(t*2.7+j);q.beginPath();q.moveTo(-14,0);q.quadraticCurveTo(0,-12,14,0);q.quadraticCurveTo(0,8,-14,0);fill(I)})
 }
 },1,true)
 if(t<22.79)save(()=>{
 q.translate(0,-704*s(t,22.27,22.777))
 balloon(['Пять лет','мимо ходил…'],324,223,532,297,671,333,16.98,59,-.046)
 balloon(['Я сама вчера','в «Местах»','увидела.'],1595,287,551,341,1183,341,19.159,61,.045)
 })
 if(t>=22.745) {
 panel([[31,757],[1032,672],[1003,1049],[31,1049]],22.76,(x,y,w,h)=>{
 tone(x,y,w,h,true);save(()=>{q.setLineDash([17,15]);q.lineWidth=7;q.strokeStyle=I;q.strokeRect(x+102,y+155,754,151)})
 })
 }
 if(t>=23.115)save(()=>{
 let k=back(cut(t,23.115,23.461))
 q.translate(946,559);q.rotate(-.061);q.scale(k,k)
 slab(-669,-144,1374,323);slab(-686,-156,1372,307,P)
 q.strokeStyle=I;q.lineWidth=8;q.strokeRect(-686,-156,1372,307)
 txt('Знаешь такое место?',0,-7,96,I,'Dela','center',1290)
 })
 if(t>=24.239){
 let k=s(t,24.266,24.75)
 save(()=>{q.translate(587,899);q.scale(k,k);pin(0,-14,119)})
 }
 if(t>25.12)save(()=>{let k=s(t,25.12,25.5);q.translate(581,886);q.rotate(-.076);slab(-2400*k,-209*k,4800*k,427*k,I)})
 }
 function finish(){
 const d=t-25.5,cam=s(d,.04,1.586),bang=max(0,d-2.25)
 tone(0,0,W,H)
 if(d<1.6)focus(1328,562,263+1921*cam,190+1300*cam,192,I,1.04)
 const travel=s(d,-.17,1.46)
 const yBase=874+49*cam
 function point(i,j){
 let u=i/14,k=1.097-.403*(1-cam)*u
 let x=-309+2447*u+114*(1-cam)*j
 let y=yBase-55*(1-cam)+(1-cam)*((.5-u)*861+167*sin(5.76*u+1))+107*j*k
 return [x,y]
 }
 let count=15,ac,turn=.0
 for(let i=0;i<count;i++){
 let k=cut(d,i*.086-.104,i*.086+.134)
 if(!k)continue
 let sec=(v,j)=>{let [x,y]=point(v,j);return [x-87*(1-k)**2,y+339*(1-k)**2]}
 poly([sec(i,-1),sec(i+1.009,-1),sec(i+1.009,1),sec(i,1)],I)
 for(let j of [-.78,.78])stroke([sec(i,j),sec(i+1,j)],P,6,'butt')
 if(i!=11)stroke([sec(i+.2,0),sec(i+.799,0)],P,21,'butt')
 else {ac=sec(i+.5,0)}
 if(k<1)for(let l=0;l<7;l++){let [x,y]=sec(i+n(l),-1);poly([[x,y],[x+54*n(l),y-121*n(11+l)],[x+7,y]],I)}
 }
 if(d<.982)slam('ВЖУХ',821-170*d,349-912*s(d,.626,.981),200,25.55,-.168)
 let at=back(cut(d,.664,1.457))
 const z=4.287,baseY=571,baseX=960-153.2*z
 if(at>0)save(()=>{
 const shock=sin(bang*22.2)*Math.exp(-bang*6.79)
 q.translate(960,baseY-52*(1-at));q.scale(at*(1+.042*shock),at*(1-.088*shock));q.translate(-960,-baseY)
 q.fillStyle=P;q.strokeStyle=P;q.lineLinejoin='round'
 const clip=()=>{q.translate(baseX,baseY);q.scale(z,z)}
 save(()=>{clip();q.lineWidth=9;q.lineJoin='round';q.stroke(A.word[0])})
 logo(baseX,baseY,306*z,false)
 })
 let ax=baseX+281.3*z,ay=baseY-72*z
 if(ac){
 let k=cut(d,1.189,2.25),hop=sin(pi*k)
 let x=mix(ac[0],ax,k)-213*hop,y=mix(ac[1],ay,k)-407*hop-38*abs(sin(bang*17))*Math.exp(-bang*8.01)
 let angle=(T-.98279)*ease(k)-.145*sin(bang*15)*Math.exp(-bang*9)
 if(k>.025&&k<.99){
 save(()=>{q.globalAlpha=.89
 for(let j=1;j<=6;j++){
 let h=max(0,k-j*.023)
 let xp=mix(ac[0],ax,h)-213*sin(pi*h),yp=mix(ac[1],ay,h)-457*sin(pi*h)
 stroke([[xp,yp],[x,y]],P,14-j);stroke([[xp,yp],[x,y]],I,max(1,6-j*.72))
 }})
 }
 save(()=>{q.translate(x,y);q.rotate(angle)
 for(let [c,w] of [[P,65],[I,53],[L,43]])stroke([[-38.64,0],[38.64,0]],c,w)
 })
 }
 if(bang>0&&bang<.514)save(()=>{
 let u=out(bang/.514)
 for(let i=0;i<18;i++){
 let th=T*i/18+.37
 let l=71+114*u,r=l+(116+63*n(i))*(1-u)
 if(sin(th)>.33)continue
 poly([[ax+l*cos(th),ay+l*sin(th)],[ax+r*cos(th+.055),ay+r*sin(th+.055)],[ax+r*cos(th-.036),ay+r*sin(th-.036)]],I)
 }
 })
 if(bang>.037){
 save(()=>{let k=back(cut(bang,.037,.396));q.translate(960,713+66*(1-k));q.scale(k,k)
 txt('Добавь своё место',-257,0,78,I,'BookBold')
 slab(155,-34,7,74)
 txt('mesta.city',468,-4,98,I,'Narrow')
 })
 }
 if(d>=2.516){let k=s(d,2.516,2.944);glint(237,354,51*k*(1+.22*sin(t*4.9)),.19,I);glint(1667,508,63*k*(1+.19*sin(t*4)),.26,I)}
 impact(27.75,ax,ay)
 }
 return frame=>{
 f=frame;t=frame/60;b=floor(t*12)
 q.setTransform(1,0,0,1,0,0);q.imageSmoothingQuality='high';slab(0,0,W,H,P)
 save(()=>{[1.508,3.051,5.417,6.037,7.127,9.3,10.551,10.957,11.286,12.058,13.139,13.529,13.92,16.529,23.287,25.55,27.783].forEach(d=>shake(d,d==27.783?31:16))
 if(t<3)call();else if(t<6)surprise();else if(t<10.5)post();else if(t<15)race();else if(t<25.5)meeting();else finish()
 })
 q.fillStyle=grain;q.fillRect(0,0,W,H)
 }
}

