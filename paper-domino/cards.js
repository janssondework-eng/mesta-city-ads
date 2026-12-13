import {T,P,H,L,D,F,R,G,B,O,A,sin,cos,abs,pow,min,max,sqrt,sat,lerp,r,sm,s,out,back,up,rand,ar,data,attach,gr,mat,m,box,disk,ball,bar,tube,shape,extrude,fromSVG,canvas,tex,face,text,label,logo,pin,star,set,paperMap,ground} from './kit.js'
import {tree,pine,cloud} from './lake.js'
export function postcard(p,type=0){
 const a=gr(p)
 let source=[data.lake,data.cafe,data.vinyl][type]
 const cv=canvas(1296,1188,(q,w,h)=>{
 q.fillStyle='#fffbec';q.fillRect(0,0,w,h)
 q.drawImage(source,274,0,1372,1080,51,51,w-102,940)
 text(q,['Озерки','Кофе во дворе','Винил'][type],72,1080,92,D,'left','Italic',-2)
 pin(q,1170,1066,53,['#76b624',R,B][type])
 })
 box(a,'#fff6dd',0,0,-.071,5.4,4.95,.128,.037)
 face(a,cv,0,0,0,5.393,4.942,false,false)
 return a
}
function mapbg(p){
 const cv=paperMap(),q=cv.getContext('2d')
 q.beginPath();q.moveTo(-20,1276);q.bezierCurveTo(600,1645,740,930,1233,1014);q.bezierCurveTo(1513,1123,1893,903,1773,324);q.strokeStyle='#7fa844';q.lineWidth=7;q.setLineDash([17,14]);q.stroke()
 for(const [x,y,c] of [[425,1337,G],[1686,877,R],[1502,593,B],[545,584,O],[1393,1357,G],[274,884,'#aeab87']]){
 q.beginPath();q.arc(x,y,21,0,P*2);q.fillStyle='#fffeec';q.fill();q.beginPath();q.arc(x,y,11,0,P*2);q.fillStyle=c;q.fill()
 }
 face(p,cv,0,0,-.51,24,24,true,false)
}
export function intro(){
 let a=set('#ffefbb',2.03,20),p=a.scene
 a.light(0,0,0,-6,9,13)
 mapbg(p)
 const cards=[2,1,0].map((j,i)=>postcard(p,j))
 let sign=gr(p,-5.192,2.38,.05)
 face(sign,canvas(585,166,q=>{pin(q,64,69,60);logo(q,143,147,435)}),0,0,.01,2.824,.801)
 let t1=label(p,'Качели',-4.01,.71,.12,1.447,D,'Bold',-.074)
 let t2=label(p,'у метро?',-3.539,-.765,.19,1.396,D,'Bold',-.072)
 const brush=gr(p,-6.347,-.846,-.126)
 box(brush,L,2.799,0,0,6.182,1.311,.038,.015)
 brush.rotation.z=.039
 let tape=box(p,'#ffb12b',3.04,3.126,.95,1.74,.499,.048,.017)
 const star1=star(p,6.16,2.17,1.21,.464,G),star2=star(p,6.577,1.565,1.17,.193,R)
 a.draw=t=>{
 let exit=r(t,2.45,3),sw=exit**3
 cards.forEach((g,i)=>{
 let ent=up(t,-.46+i*.133,.59+i*.133,1.22)
 let fly=i==2?sw:0
 g.scale.setScalar((1.13+.012*t)*(.81+.19*ent)+.5*fly)
 g.rotation.z=[.244,-.253,-.067][i]+(1-ent)*.77+.023*sin(t*3+i)-.68*fly
 g.rotation.y=-(1-ent)*.71-.04-.54*fly
 g.position.set(3.21+.047*i+2.16*(1-ent)+fly*6.83,.083*(i-1)+.46*(1-ent)+.093*sin(t*2.7+i)-fly*.7,.019+.242*i+max(0,1-ent)*1.46+fly*3.018)
 })
 tape.position.set(3.21,3.022+sin(t*3.3)*.07+sw*4,.795+sw*2.22);tape.rotation.z=-.19+sin(t*3)*.041+sw*2.29;tape.scale.x=1.74*max(.001,up(t,.35,.76))
 ;[t1,t2,sign].forEach((el,i)=>{let q=up(t,[0,.184,-.48][i],[.535,.763,.24][i])
 el.position.x=[-4.01,-3.539,-5.192][i]-.74*(1-q)-sw*2.07;if(el.material)el.material.opacity=sat(q*2.2)})
 brush.scale.x=max(.001,out(r(t,.209,.762)));brush.visible=t>.21;brush.position.x=-6.294-sw*2.07
 ;[star1,star2].forEach((el,i)=>{el.rotation.z=t*.41+i;el.scale.setScalar(max(.001,up(t,.61+i*.12,.97+i*.12))*(1+.127*sin(6*t)))})
 return a.cam(-.75+1.12*t/3,.07,15.95+.58*t/3,sw*2.188,0,0,30,.028*(1-s(t,0,2.91))-.041*sw)
 }
 return a
}
export function domino(){
 let a=set('#fff1dc',2.09,23),p=a.scene
 let g=ground(p,paperMap(),-.014,31);g.position.x=5.8
 for(let j=0;j<20;j++){
 let x=j*1.1-5
 let i=gr(p,x,0,-3.42-rand(j)*1.94)
 if(j%3==0)tree(i,0,0,0,1.44+rand(j)*1.717,j%2?O:R)
 else pine(i,0,0,0,1.47+rand(j)*2.12,[G,'#67ac65',D][j%3])
 i.rotation.y=-.59
 }
 for(let i=0;i<60;i++){
 let u=i*.306-4.63;let o=box(p,i%2?G:'#87bb51',u,0,1.615+.451*sin(u*.87),.223,.012,.056)
 o.rotation.y=-.376*cos(u*.87)
 }
 let card=postcard(p)
 let chips=ar(11,i=>{
 let g=gr(p)
 const c=[G,L,R,O,'#1d6eac'][i%5]
 box(g,c,0,0,0,.29,2.36,1.66,.111)
 for(let k of [-1,1]){
 let side=gr(g,k*.145,0,0);side.rotation.y=k*H
 let alt=i%5==1?D:F
 let cv=canvas(448,642,q=>{
 q.strokeStyle=alt;q.lineWidth=5;q.beginPath();q.roundRect(25,25,398,592,26);q.stroke()
 pin(q,224,205,121,alt)
 q.save();q.translate(224,205);q.scale(11,11);q.translate(-16,-13);q.fillStyle=c;q.fill(data.pinPaths[1]);q.restore()
 q.fillStyle=alt;q.fillRect(72,438,304,6)
 for(let j=0;j<3;j++){q.beginPath();q.arc(143+81*j,523,20,0,P*2);q.fill()}
 })
 face(side,cv,0,0,.003,1.64,2.342,true)
 }
 return g
 })
 const end=gr(p,12.415,0,0)
 box(end,G,0,.127,0,1.134,.25,1.64,.098);box(end,L,0,.334,0,.956,.258,1.42,.098)
 let flag=gr(p,12.885,0,-.682)
 fromSVG(flag,L,data.pin,.152,.073,16,13)
 star(flag,0,0,.12,.43,F)
 flag.rotation.y=-.62
 a.blur=4.2
 a.draw=t=>{
 let f=max(0,(t-.5)*48),i=Math.floor(f)
 chips.forEach((g,j)=>{
 let pos=data.phys[i][j].map((v,n)=>lerp(v,data.phys[i+1][j][n],f%1))
 g.position.set(pos[0],pos[1],0);g.rotation.z=pos[2]
 })
 let launch=out(r(t,-.17,.49)),fold=s(t,.5,1.22)
 card.position.set(-7.09+5.293*launch-fold*.24,1.53+2.36*(1-launch)-1.45*fold,0)
 card.rotation.set(-fold*H,-.24*(1-fold),-.14*(1-launch))
 card.scale.setScalar(.62)
 let u=up(t,3.087,3.479)
 end.scale.y=1-.78*s(t,3.037,3.155);flag.position.y=.36+1.34*u;flag.scale.setScalar(max(.001,u))
 let k=r(t,.39,3.21),fin=s(t,2.65,3.5)
 let tx=.42+11.662*k-.49*sin(k*P),angle=s(t,-.21,3.33)
 a.light(tx,0,0,-5,13,9)
 return a.cam(tx-6.02+6.46*angle,3.17+2.09*angle+3.44*fin,5.94+1.4*angle-3.435*fin,tx,1.15-.715*angle+.249*fin,0,30+2.41*sin(k*P),.075*cos(k*P))
 }
 return a
}
export function deck(){
 let a=set('#f5e9d8',1.93,24),p=a.scene
 a.light(0,0,0,-6,9,13)
 mapbg(p)
 let cards=[1,2,0].map(j=>postcard(p,j))
 const heading=label(p,'Люди делятся находками',0,3.04,.02,.958,D,'Bold',-.051)
 let stars=[star(p,-6.51,2.56,.63,.374,G),star(p,6.64,2.53,.783,.306,R)]
 a.draw=t=>{
 let close=s(t,2.247,2.996)
 cards.forEach((g,i)=>{
 let k=up(t,-.17+.234*i,.69+.224*i,1.05),x=(i-1)*4.782
 g.rotation.z=(1-close)*([.101,-.045,-.126][i]+.036*sin(3*t+i)+(k-1)*.745)
 g.rotation.y=(1-k)*1.4
 g.position.set(x*(1-close)+3.207*close,-.49+.117*sin(2*t+i)-7*(1-k)+.41*close,.19+i*.224+.44*close)
 g.scale.setScalar(.824+.083*k-.239*close)
 })
 heading.position.y=3.08+(1-out(r(t,0,.61)))*2+3.5*close
 stars.forEach((el,i)=>{el.rotation.z=t*.83;el.scale.setScalar(max(.001,up(t,.42+i*.14,.96+i*.14))*(1+.16*sin(5*t+i))*(1-close))})
 return a.cam(-.34+.3*t,0,17.42-.35*t,0,0,0)
 }
 return a
}



