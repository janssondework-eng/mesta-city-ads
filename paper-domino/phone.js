import {T,P,H,L,D,F,R,G,B,O,A,sin,cos,abs,pow,min,max,sqrt,sat,lerp,r,sm,s,out,back,up,rand,ar,data,attach,gr,mat,m,box,disk,ball,bar,tube,shape,extrude,fromSVG,canvas,tex,face,text,label,logo,pin,star,set,paperMap,ground} from './kit.js'
import {postcard} from './cards.js'
function rr(q,x,y,w,h,r,c){q.beginPath();q.roundRect(x,y,w,h,r);q.fillStyle=c;q.fill()}
function check(q,x,y,c){q.beginPath();q.moveTo(x-12,y);q.lineTo(x-3,y+10);q.lineTo(x+14,y-10);q.strokeStyle=c;q.lineCap='round';q.lineWidth=6;q.stroke()}
function svgheart(q,x,y,size,c){
 q.save();q.translate(x,y);q.scale(size,size);q.beginPath();q.moveTo(0,20);q.bezierCurveTo(-55,-15,-9,-40,0,-13);q.bezierCurveTo(9,-40,55,-15,0,20);q.fillStyle=c;q.fill();q.restore()
}
export function phone(){
 const a=set('#e7ff99',2.12,24),p=a.scene
 const bg=canvas(1920,1080,(q,w,h)=>{
 let gd=q.createRadialGradient(420,285,30,674,232,1670)
 gd.addColorStop(0,'#e6f9bc');gd.addColorStop(.83,'#b3ed4b');gd.addColorStop(1,'#86c636');q.fillStyle=gd;q.fillRect(0,0,w,h)
 q.strokeStyle='#5eab3261';q.lineWidth=2
 for(let i=0;i<34;i++){q.beginPath();q.ellipse(1450,540,236+i*17,261+i*19,-.7,0,2*P);q.stroke()}
 })
 face(p,bg,0,0,-1.31,20,11.25,false,false)
 a.light(0,0,0,-6,9,13)
 const handset=gr(p)
 box(handset,'#324347',0,0,-.17,3.713,7.44,.446,.223)
 box(handset,'#070c0d',0,0,-.052,3.658,7.382,.29,.145)
 box(handset,D,-1.874,1.58,-.13,.052,.77,.081,.021)
 const template=canvas(700,1440,q=>{
 rr(q,0,0,700,1440,60,'#0c0d11')
 text(q,'9:41',94,48,26,F)
 rr(q,238,19,224,53,29,'#000')
 rr(q,578,36,53,24,7,F)
 rr(q,584,42,38,12,4,G)
 for(let i=0;i<4;i++)rr(q,508+12*i,54-i*5,8,7+i*5,2,F)
 pin(q,68,162,36);logo(q,119,204,238,F)
 for(let i=0;i<3;i++){rr(q,584,143+i*21,64,5,3,F);rr(q,590+(i%2)*30,137+i*21,12,17,5,F)}
 rr(q,28,257,644,987,39,'#202126')
 q.save();q.beginPath();q.roundRect(28,257,644,987,39);q.clip()
 q.drawImage(data.lake,441,0,919,1080,28,257,644,827)
 let d=q.createLinearGradient(0,804,0,1144);d.addColorStop(0,'#09090b00');d.addColorStop(.79,'#101013f8');d.addColorStop(1,'#101013')
 q.fillStyle=d;q.fillRect(28,804,644,454);q.restore()
 rr(q,52,290,176,53,27,'#0a1421ca');text(q,'Погулять',140,315,27,'#ffffff')
 text(q,'Качели у озера',65,1006,58,F,'left','Bold',-2)
 pin(q,83,1085,17,L);text(q,'Озерки  ·  310 м',119,1089,34,F,'left','Medium')
 rr(q,64,1140,574,78,38,'#28292c');text(q,'Позвать друга',351,1176,35,'#f8f6e8')
 pin(q,101,1324,26,L);svgheart(q,224,1328,1.14,'#eeeeef')
 q.save();q.translate(349,1325);q.scale(5.5,5.5);q.translate(-16,-13);q.fillStyle=L;q.fill(data.pinPaths[1]);q.restore()
 rr(q,452,1305,49,41,12,F);rr(q,457,1310,39,31,9,'#17171b')
 for(let [x,y,z] of [[597,1316,15],[597,1350,20]]){q.beginPath();q.arc(x,y,z,0,2*P);q.fillStyle=F;q.fill()}
 rr(q,248,1404,204,8,4,F)
 })
 face(handset,template,0,0,.098,3.494,7.171)
 const portal=face(handset,data.arrive,0,.53,.127,3.215,4.114)
 const front=postcard(p);front.children[0].material=front.children[0].material.clone()
 let tag=face(handset,canvas(620,130,q=>{
 rr(q,0,0,620,130,65,L);check(q,86,64,D);text(q,'Хочу сюда',348,64,66,D)
 }),0,-.765,.181,2.973,.628)
 const word=face(p,canvas(550,152,q=>logo(q,0,136,522)), -5.05,2.148,.155,2.731,.756)
 const act=label(p,'Сохрани.',-3.731,.559,.115,1.313,D,'Bold',-.065)
 const act2=label(p,'Зови друзей.',-3.18,-.817,.118,1.108,D,'Bold',-.065)
 const bubble=gr(p)
 let say=face(bubble,canvas(624,172,q=>{
 q.fillStyle=F;rr(q,0,0,620,142,71,F);q.beginPath();q.moveTo(514,132);q.lineTo(603,171);q.lineTo(584,105);q.fill()
 text(q,'Идём?',290,69,79,D);svgheart(q,472,76,1.395,R)
 }),0,0,.104,3.521,.97)
 let arrow=gr(p)
 for(let i of [-1,1])bar(arrow,D,0,-.533,i*.391,-.123,.013,.121,.092,.044)
 bar(arrow,D,0,-.431,0,.531,.017,.124,.091,.042)
 let ripple=gr(handset)
 let ring=m(ripple,new T.TorusGeometry(.193,.024,12,50),new T.MeshBasicMaterial({color:'#fffdf8',transparent:true}),0,0,0)
 let cursor=disk(ripple,new T.MeshBasicMaterial({color:'#fffff0',transparent:true}),0,0,.012,.147,.033)
 const stars=ar(5,i=>star(p,1,1,.35,i%2?.198:.315,[F,D,G,R,D][i]))
 a.draw=t=>{
 let swipe=s(t,1.156,1.81),v=up(t,0,.624,1.072),push=s(t,3.923,4.48)
 let focus=s(t,4.028,4.49)
 let open=s(t,4.098,4.49)
 let tx=(3.209+.147*sin(t*1.76))*(1-push)
 handset.position.set(tx,-9*(1-v)+.091*sin(t*3)-.14*sin(P*swipe)-1.071*push,.056+12.665*push)
 handset.rotation.set(-.112+.039*sin(t*2),-.253+.111*sin(1.742*t),-.08+.09*sin(2*t))
 portal.visible=focus>0
 portal.material.opacity=s(t,4.044,4.317)
 portal.scale.set(3.208+.376*open,4.13-2.114*open**5,1)
 portal.position.y=.331+.654*push**3
 portal.material.map.repeat.x=portal.scale.x/(portal.scale.y*16/9);portal.material.map.offset.x=(1-portal.material.map.repeat.x)*.5
 handset.rotation.x*=1-push;handset.rotation.y*=1-push;handset.rotation.z*=1-push
 const gone=s(t,0,.532)
 front.position.set(3.21+.068*gone,.045,.995-.28*gone)
 front.scale.setScalar(.668-.184*gone);front.rotation.z=-.143*gone
 front.visible=gone<1
 front.children.forEach(e=>{e.material.transparent=true;e.material.opacity=1-s(t,.287,.526)})
 tag.visible=swipe>.49;tag.material.opacity=1-s(t,2.58,2.97);let tt=up(t,1.477,1.96)
 tag.scale.set(2.973*tt,.628*tt,1);tag.position.y=-.321-.423*swipe+.03*sin(5*t)
 const u=r(t,.827,2.019)
 ripple.position.set(.03,.61-1.866*swipe,.265);ripple.scale.setScalar(1+.374*sin(P*swipe));ring.material.opacity=sin(P*u);cursor.material.opacity=.79*sin(P*u)
 ;[word,act,act2].forEach((el,i)=>{
 const ti=[0,.317,2.086][i],q=up(t,ti,ti+.626,.811)
 el.position.x=[-5.05,-3.731,-3.18][i]-1.06*(1-q)-push*6;el.material.opacity=sat(q*1.7)
 })
 arrow.position.set(-.073,.81-.788*swipe,.226);arrow.scale.setScalar(max(.001,up(t,.714,1.213)*(1-s(t,2.019,2.33))))
 bubble.position.set(.649,1.846+.156*sin(3*t),.91);bubble.rotation.z=.111;bubble.scale.setScalar(max(.001,up(t,2.644,3.101)*(1-s(t,3.784,4.20))))
 stars.forEach((g,i)=>{g.position.set(3.25+cos(i*1.32)*3.25,sin(i*1.32)*3.104,.303);g.rotation.z=t*.94+i;g.scale.setScalar(max(.001,up(t,1.645+.063*i,2.14+i*.063)*(1-s(t,3.5,4.08))))})
 a.blur=.376
 return a.cam(0,0,16.75-.25*t/4.5,0,0,0,30)
 }
 return a
}





