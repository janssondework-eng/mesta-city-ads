import {T,P,H,L,D,F,R,G,B,O,A,sin,cos,abs,pow,min,max,sqrt,sat,lerp,r,sm,s,out,back,up,rand,ar,data,attach,gr,mat,m,box,disk,ball,bar,tube,shape,extrude,fromSVG,canvas,tex,face,text,label,logo,pin,star,set,paperMap,ground} from './kit.js'
import {pine,tree,cloud} from './lake.js'
function coffee(p){
 disk(p,D,0,0,0,.62,.11)
 disk(p,O,0,0,.061,.55,.027)
 m(p,new T.TorusGeometry(.117,.038,9,25),F,.22,-.045,.14)
 box(p,F,0,-.055,.15,.45,.293,.12,.059)
 box(p,F,0,-.249,.14,.586,.04,.06,.02)
 for(let i of [-1,1])tube(p,F,[[.068*i,.16,.15],[.068*i+.044,.25,.15],[.068*i,.37,.15]],.023)
}
function vinyl(p){
 disk(p,D,0,0,0,.645,.13)
 for(let i=0;i<4;i++)m(p,new T.TorusGeometry(.357+i*.065,.008,5,50),'#687378',0,0,.068)
 disk(p,R,0,0,.072,.287,.02);disk(p,F,0,0,.097,.06,.02)
}
function house(p,x,z,i,detail=true){
 const a=gr(p,x,0,z),h=4+(i*4%3)*1.12+rand(i)*.58
 let tone=['#fbc86f','#59c4b8','#f58967','#8eb7dc','#ffc772','#efa48a','#56b7a3'][i%7],slate=['#17626c','#2b4654','#153d47'][i%3]
 let w=4.64
 box(a,tone,0,h/2,0,w,h,.29,.02)
 box(a,F,0,h-.12,.2,w+.19,.2,.26)
 box(a,slate,0,h+.075,0,w+.34,.273,.61,.024)
 shape(a,slate,0,h,-.14,[[-2.25,0],[-1.88,.8],[1.9,.8],[2.25,0]],.28)
 for(let j=0;j<2;j++){box(a,tone,1.3-j*2.9,h+.674,-.27,.41,.94,.33);box(a,F,1.3-j*2.9,h+1.16,-.27,.53,.12,.45)}
 if(i%3==0)shape(a,F,0,h-.07,.26,[[-1.45,0],[0,.66],[1.45,0]],.12)
 const rows=1+i%3
 for(let j=0;j<rows;j++){
 let y=h-.97-j*1.24
 for(let b=0;b<4;b++){
 let xx=b*1.08-1.62
 box(a,F,xx,y,.168,.745,1.03,.095)
 box(a,slate,xx,y,.221,.576,.88,.036)
 if(detail){
 box(a,F,xx,y,.262,.044,.88,.024);box(a,F,xx,y+.148,.26,.56,.056,.04)
 box(a,'#fffae7',xx,y-.54,.258,.85,.1,.25)
 if((j+b+i)%5==1)box(a,O,xx-.146,y-.155,.248,.232,.49,.02)
 }
 }}
 box(a,F,0,2.27,.19,w,.14,.21);box(a,F,0,.25,.158,w,.24,.1)
 if(detail){
 for(let j of [-1,1]){
 box(a,F,1.327*j,1.03,.168,1.48,1.66,.08)
 box(a,slate,1.327*j,1.03,.21,1.336,1.53,.031)
 box(a,F,1.327*j,1.03,.243,.059,1.5,.04)
 for(let k=0;k<2;k++)bar(a,'#89bcbc',1.31*j-.36+k*.163,.79,1.31*j-.17+k*.163,1.18,.241,.043,.012)
 }
 box(a,D,0,1.012,.21,1.08,1.915,.11)
 box(a,'#2f7774',0,1.188,.286,.86,1.22,.04)
 disk(a,O,.33,1.03,.319,.051)
 let aw=gr(a,0,2.25,.25);aw.rotation.x=.44
 let tint=[R,G,D,B][i%4]
 for(let j=-6;j<=6;j++){
 let c=j%2==0?tint:F
 box(aw,c,j*.332,0,.405,.333,.082,.85)
 disk(aw,c,j*.332,-.03,.841,.167,.076,26)
 }
 const sign=gr(a,-1.66,2.68,.78)
 if(i%2==0)coffee(sign);else vinyl(sign)
 if(i%2==0){
 box(a,R,1.63,.65,.82,.657,1.04,.136,.04).rotation.z=-.1
 let bd=gr(a,1.63,.65,.907);bd.rotation.z=-.1
 box(bd,D,0,0,0,.555,.94,.049);label(bd,'кофе',0,.198,.031,.2,F,'Italic')
 bar(bd,F,-.16,-.1,.16,-.1,.04,.02);bar(bd,F,-.122,-.2,.122,-.2,.04,.02)
 }
 }
 return a
}
function spire(p,x,y,z){
 let a=gr(p,x,y,z)
 for(let i=0;i<3;i++){let w=2-i*.47
 box(a,'#f9be54',0,i*1.159,0,w,1.25,.682);box(a,F,0,i*1.159+.61,0,w+.17,.118,.886)
 for(let j of [-1,1])box(a,F,j*w*.4,i*1.159,.37,.1,1.16,.11)}
 disk(a,D,0,2.38,.354,.258);disk(a,F,0,2.38,.374,.215)
 m(a,new T.ConeGeometry(.497,1.07,8),G,0,3.54,0)
 m(a,new T.ConeGeometry(.176,2.21,8),O,0,4.91,0)
 ball(a,O,0,6.1,0,.133)
 return a
}
function lamp(p,x,z){
 let a=gr(p,x,0,z)
 box(a,D,0,1.44,0,.079,2.8,.079);box(a,D,0,.34,0,.21,.671,.21,.043)
 disk(a,D,0,2.76,0,.148)
 box(a,'#ffe286',0,3,0,.375,.57,.33,.06)
 for(let k of [-1,1])bar(a,D,k*.138,2.7,k*.226,3.29,.185,.049)
 m(a,new T.ConeGeometry(.4,.26,4),D,0,3.4,0).rotation.y=P/4
 ball(a,D,0,3.59,0,.061);return a
}
function tram(p){
 const a=gr(p,0,.17,0)
 box(a,D,0,.36,0,3.94,.317,1.45,.094)
 let wheels=[]
 for(let k of [-1,1])for(let i of [-1,1]){
 const w=gr(a,k*1.44,.303,i*.73);wheels.push(w)
 disk(w,D,0,0,0,.303,.16);disk(w,'#63757e',0,0,.083*i,.195,.04)
 disk(w,F,0,0,.103*i,.079,.04);bar(w,D,-.15,0,.15,0,i*.108,.047,.03)
 }
 box(a,R,0,.816,0,4.41,.84,1.75,.143)
 box(a,F,0,1.674,0,4.34,1.234,1.68,.136)
 box(a,R,0,1.138,0,4.417,.063,1.726,.031)
 box(a,D,0,2.311,0,4.497,.161,1.83,.078)
 box(a,'#fbedd1',0,2.457,0,4.134,.226,1.581,.111)
 for(let i of [-1,1]){
 for(let j=0;j<6;j++){
 const x=(j-2.5)*.689
 box(a,'#123746',x,1.713,i*.844,.606,.838,.057,.027)
 if(i==1){
 box(a,'#5b9294',x,2.015,.88,.543,.124,.026)
 if(j%3!=0){
 disk(a,'#d58b54',x,1.639,.881,.136,.038)
 disk(a,j%2?D:'#73332a',x-.028,1.729,.906,.14,.036)
 box(a,[R,O,G][j%3],x,1.403,.911,.344,.201,.043,.02)
 }
 }}
 box(a,'#113043',i*2.17,1.709,0,.073,.807,1.317,.033)
 box(a,F,i*2.224,1.709,0,.06,.851,.06)
 for(let j of [-1,1]){
 disk(a,D,i*2.202,.796,j*.509,.186,.06).rotation.y=H
 disk(a,'#fff093',i*2.249,.796,j*.509,.136,.069).rotation.y=H
 }
 box(a,D,i*2.214,.357,0,.198,.157,1.661,.055)
 }
 face(a,canvas(576,160,q=>logo(q,9,145,551,F)),0,.793,.891,1.598,.444)
 disk(a,O,-1.725,.796,.898,.213,.042)
 label(a,'7',-1.725,.777,.928,.284,D)
 const roof=gr(a,.31,2.54,0)
 for(let i of [-1,1]){bar(roof,D,0,0,i*.609,.42,0,.061);bar(roof,D,i*.609,.42,.09,.852,0,.052)}
 box(roof,D,.09,.888,0,.636,.061,1.19)
 a.play=(t,x)=>{a.position.x=x;a.position.y=.17+.014*sin(t*24);roof.scale.y=.94+.055*sin(t*5);wheels.forEach(o=>o.rotation.z=-x/.303)}
 return a
}
export function city(){
 const a=set('#9fd9e4',2.13,23),p=a.scene
 const sky=canvas(16,1024,(q,w,h)=>{let g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,'#52b9cd');g.addColorStop(.76,'#ffeabc');q.fillStyle=g;q.fillRect(0,0,w,h)})
 face(p,sky,10,7,-23,136,35,false,false)
 box(p,'#f3d9ae',10,-.18,0,118,.36,65)
 for(let i=0;i<13;i++)cloud(p,i*6-26,6.9+rand(i+391)*5.5,-16+i%3,1.25+rand(i)*2)
 for(let i=0;i<17;i++)house(p,-25+4.78*i,-12,i,false).scale.y=.88+rand(18+i)*.57
 for(let i=0;i<4;i++)spire(p,i*12-7,4.8,-10)
 const items=[]
 for(let j=0;j<10;j++){
 let x=j*5.48-12
 const g=house(p,x,-4.59,j)
 items.push([g,x,0])
 items.push([tree(p,x+2.644,0,-2.61,3.28+rand(j),j%2?G:'#98be44'),x+2.64,.18])
 items.push([lamp(p,x-1.929,-2.06),x-1.93,.16])
 }
 for(let i=0;i<17;i++){
 let x=i*2.81-12
 if(i%3==0)items.push([tree(p,x,0,4.92,1.31, G),x,.32])
 else items.push([pine(p,x,0,5.48,1.16+rand(i)*.59,i%2?'#52a47a':'#ffc849'),x,.36])
 }
 let road=ar(37,i=>{
 let g=gr(p,i*1.22-10,.06,0)
 box(g,'#30434c',.607,0,0,1.219,.125,3.47,.014)
 for(let j of [-1,1]){
 box(g,'#99a5a3',.609,.074,.738*j,1.221,.044,.079)
 box(g,F,.601,.074,1.367*j,.756,.014,.073)
 box(g,'#f8f2d8',.606,.02,1.8*j,1.174,.19,.165,.027)
 }
 return g
 })
 const car=tram(p)
 let marker=gr(p,0,0,0)
 fromSVG(marker,L,data.pin,.143,.086,16,13)
 star(marker,0,0,.101,.5,F)
 a.blur=3.95
 a.draw=t=>{
 let x=4.18*t-4
 car.play(t,x)
 let lead=x+4.02+1.28*sin(t*.71)
 road.forEach((g,i)=>{let dx=g.position.x-lead;let u=r(dx,2,-.92)
 g.visible=u>0;g.rotation.z=(1-u)**1.5*1.474;g.position.y=.06+1.5*(1-u)**3;g.rotation.x=.19*(1-u)*sin(i*4)})
 items.forEach(([g,pos,del],j)=>{
 let u=up(lead,pos-1.16+del,pos+2.92+del,1.29)
 g.visible=u>0;g.rotation.x=-(1-u)*H
 })
 let q=s(t,0,2.54),m=s(t,3.97,6.51)
 let tx=x+2.045-1.02*q+1.67*m
 a.light(x+1.76,1,0,-4,12,8)
 marker.position.set(10.64,4.585+.185*sin(t*4),-2.37)
 marker.scale.setScalar(max(.001,up(t,2.39,3.11)))
 return a.cam(tx-6.64+q*7.79+m*5.41,12.92-9.16*q+4.79*m,8.35+q*5.35-3.85*m,tx,1.31+1.426*q-.747*m,0,30+q*1.56, .081*(1-q)-m*.083)
 }
 return a
}
export function store(v){
 const a=set(v?'#fc6748':'#8fc5e4',2.56),p=a.scene
 const h=house(p,0,0,v?1:0)
 tree(p,2.83,0,1,4.38,v?O:G)
 lamp(p,-2.21,2.33);box(p,'#edd5af',0,-.09,0,25,.2,15)
 for(let i of [-1,1])house(p,4.79*i,-.41,v?2:3)
 a.draw=t=>a.cam(2.15,2.81,10.5,0,2.26,0,27,-.031)
 return a
}


