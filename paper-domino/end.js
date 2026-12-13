import {T,P,H,L,D,F,R,G,B,O,A,sin,cos,abs,pow,min,max,sqrt,sat,lerp,r,sm,s,out,back,up,rand,ar,data,attach,gr,mat,m,box,disk,ball,bar,tube,shape,extrude,fromSVG,canvas,tex,face,text,label,logo,pin,star,set,paperMap,ground} from './kit.js'
import {pine,tree} from './lake.js'
export function end(){
 const a=set('#ffedcd',1.85,24),p=a.scene
 a.light(0,0,0,-6,9,12);a.lamp.shadow.radius=3
 const cv=paperMap(),q=cv.getContext('2d')
 let g=q.createRadialGradient(1024,944,360,1024,944,915)
 g.addColorStop(0,'#fff6df');g.addColorStop(1,'#fff4dd20')
 q.fillStyle=g;q.fillRect(0,0,2048,2048)
 face(p,cv,0,0,-.041,23,23,true,false)
 const w=.0335,b=.18,ox=153.2
 const name=fromSVG(p,'#112931',data.word,.202,w,ox,0,true)
 let acX=(281.3-ox)*w,acY=b+72*w,acWidth=10*w,acLen=Math.hypot(10,15)*w
 let road=ar(17,i=>{
 let g=gr(p,-12.1+i*1.396,-2.62,.06)
 box(g,D,.701,0,0,1.396,1.72,.137,.021)
 for(let j of [-1,1]){
 box(g,'#deebd0',.7,.73*j,.074,1.398,.026,.008)
 box(g,'#e7d8bd',.70,.924*j,.006,1.35,.105,.148,.023)
 }
 let c=i==11?L:F
 if(i!==11)box(g,c,.7,0,.074,.685,.137,.02,.008)
 return g
 })
 let accent=gr(p)
 let line=new T.Shape()
 line.moveTo(-acLen/2,-acWidth/2);line.lineTo(acLen/2,-acWidth/2);line.absarc(acLen/2,0,acWidth/2,-H,H,false);line.lineTo(-acLen/2,acWidth/2);line.absarc(-acLen/2,0,acWidth/2,H,3*H,false)
 m(accent,extrude(line,.144,.012),'#96e821')
 const cta=label(p,'Добавь своё место',-1.955,-.926,.043,.576,D)
 const web=label(p,'mesta.city',2.845,-.926,.042,.622,'#117053')
 let dot=disk(p,mat(G).clone(),.906,-.936,.069,.047)
 const punch=ar(8,i=>{let an=i*P/4+.13;const g=gr(p,acX,acY,.317);g.rotation.z=an
 let ob=box(g,[G,O,G,R][i%4],0,0,0,.28,.078,.043,.018);return ob})
 let forest=ar(19,i=>{
 const x=i%2==0?1:-1,u=rand(63+i)
 const g=gr(p,x*(6.98+u*2.52),-1.263+rand(i+51)*5.45,.06)
 g.rotation.x=1.011;g.rotation.z=-x*.22
 let h=.82+rand(i+537)*1.84
 if(i%3==0)tree(g,0,0,0,h,i%2?R:O)
 else pine(g,0,0,0,h,[G,L,'#229e84',D][i%4])
 return g
 })
 const pin1=gr(p,-6.21,1.36,.145)
 fromSVG(pin1,L,data.pin,.131,.066,16,13)
 star(pin1,0,0,.096,.399,F)
 let sa=star(p,5.51,1.72,.12,.258,'#ffb631')
 let sb=star(p,-5.56,2.52,.12,.201,'#f85e32')
 const x0=road[11].position.x+.701
 a.draw=t=>{
 let travel=s(t,-.25,1.93),hit=r(t,2.98,3.54),bang=sin(hit*P*3)*pow(1-hit,2)
 let kf=s(t,.25,2.24)
 let lead=lerp(-6.15,12.25,r(t,-.11,2.48))
 road.forEach((g,i)=>{
 let u=r(lead,g.position.x-1.2,g.position.x+1.41)
 g.visible=u>0;g.rotation.y=-pow(1-u,1.8)*1.53;g.position.z=.06+.98*pow(1-u,2)
 })
 name.position.y=b
 name.children.forEach(o=>{
 let n=(o.userData.x+5)/10
 let u=up(t,.682+n*.753,1.572+n*.753,1.55)
 let impact=n>.8?bang:0
 o.position.y=o.userData.y-(1-u)*1.91-impact*.094;o.scale.y=max(.001,u*(1-.073*impact));o.scale.x=max(.001,.68+.32*u+.04*impact)
 o.rotation.x=(1-u)*1.49;o.position.z=.16+1.15*(1-sat(u));o.visible=u>.035
 })
 let v=r(t,1.885,2.99),hop=sin(P*v),rv=r(t,1.663,1.884)
 accent.visible=rv>0;accent.scale.set(.748+.252*rv,.475+.525*rv,rv)
 let fly=.5*v+.5*sm(v)
 accent.position.set(lerp(x0,acX,fly)-1.632*hop,-2.62+(acY+2.62)*fly+3.05*hop+.27*abs(bang),.235+.94*hop)
 accent.rotation.set(0,P*2*sm(v),(.983+2*P)*sm(v)-.098*bang)
 punch.forEach((e,i)=>{let u=r(t,2.981,3.52+rand(i)*.152);e.visible=u>0&&u<1;e.position.x=.293+out(u)*(.51+rand(i)*.378);e.scale.x=sin(P*u);e.scale.y=1-u})
 forest.forEach((g,i)=>g.scale.setScalar(max(.001,up(t,.46+rand(i)*1,1.62+rand(i)))))
 pin1.scale.setScalar(max(.001,up(t,1.09,1.72))*(1+.042*sin(t*4)))
 pin1.rotation.z=.135*sin(t*3)
 ;[sa,sb].forEach((a,i)=>{a.scale.setScalar(max(.001,up(t,3.12+i*.11,3.65+i*.11))*(1+.18*sin(5*t+i)));a.rotation.z=t*.8})
 ;[cta,dot,web].forEach((el,i)=>{let k=r(t,2.91+i*.087,3.5+i*.087);el.material.opacity=out(k);el.position.y=-.936-.32*(1-out(k));el.visible=k>0})
 dot.material.transparent=true
 let drift=s(t,3,5.6)
 a.blur=2.04-1.56*kf
 return a.cam(-11.85+11.65*kf,-10.05+9.13*kf,6.58+10.38*kf-.58*drift,-5.73+5.73*travel,-2.54+2.52*kf-.053*bang,.13,30,.19*(1-kf))
 }
 return a
}

