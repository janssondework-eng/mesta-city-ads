import {T,P,H,L,D,F,R,G,B,O,A,sin,cos,abs,pow,min,max,sqrt,sat,lerp,r,sm,s,out,back,up,rand,ar,data,attach,gr,mat,m,box,disk,ball,bar,tube,shape,extrude,fromSVG,canvas,tex,face,text,label,logo,pin,star,set,paperMap,ground} from './kit.js'
export function pine(p,x,y,z,h,c){
 let a=gr(p,x,y,z);a.scale.setScalar(h)
 box(a,'#613727',0,.19,0,.048,.4,.037)
 shape(a,c,0,0,.005,[[-.255,.14],[-.125,.39],[-.203,.35],[-.07,.62],[-.143,.586],[0,1],[.14,.59],[.08,.61],[.206,.345],[.126,.39],[.25,.148]],.039,.002)
 return a
}
export function tree(p,x,y,z,h,c,k=0){
 let a=gr(p,x,y,z);a.scale.setScalar(h)
 let b=disk(a,c,0,.68,0,.275,.04);b.scale.z*=1.24
 let col=k?D:'#683428'
 bar(a,col,0,0,0,.82,.04,.027,.02)
 for(let i=0;i<4;i++){let d=i%2==0?1:-1;bar(a,col,0,.37+.085*i,d*(.168-i*.017),.5+.09*i,.04,.017,.02)}
 for(let i=0;i<8;i++){let x=rand(i)*.42-.21,y=.6+rand(i+20)*.25;if(abs(x)>.05)bar(a,F,x,y,x+.028,y+.035,.031,.008,.01)}
 return a
}
export function cloud(p,x,y,z,sz=1,c=F){
 let g=gr(p,x,y,z);g.scale.setScalar(sz)
 const a=new T.Shape();a.moveTo(-1,0);a.bezierCurveTo(-1,.27,-.8,.34,-.53,.3);a.bezierCurveTo(-.45,.87,.32,.82,.39,.39);a.bezierCurveTo(.8,.49,.98,.19,1,0);a.closePath()
 m(g,extrude(a,.06,.008),c)
 return g
}
function person(p,x,shirt,hair,girl){
 const g=gr(p,x,0,0);let sk='#cc724b'
 for(let i of [-1,1]){
 let a=gr(g,.18*i,.1,-.28)
 bar(a,D,0,.1,.07*i,-.69,-.21,.26,.25,.08);box(a,F,.08*i,-.71,-.26,.24,.21,.45,.065)
 }
 box(g,shirt,0,.57,0,.79,1.08,.52,.2)
 for(let i of [-1,1]){
 bar(g,shirt,.29*i,.89,.49*i,.25,0,.265,.36,.1);ball(g,sk,.50*i,.23,0,.105,.15,.13)
 }
 box(g,sk,0,1.08,.018,.25,.36,.21,.05);ball(g,sk,0,1.4,0,.325,.392,.32)
 ball(g,hair,0,1.49,.072,.36,.36,.34)
 if(girl){
 box(g,hair,0,1.32,.19,.72,.68,.37,.18)
 ball(g,hair,.21,1.81,.06,.221);bar(g,'#cb3a32',-.36,.91,.29,.12,.305,.078,.035)
 box(g,'#a63226',.26,.24,.314,.44,.33,.13,.06)
 }else{
 box(g,hair,0,1.37,.17,.638,.41,.26,.1)
 ball(g,R,0,1.68,.04,.39,.25,.369);box(g,R,0,1.596,.034,.79,.133,.73,.065);ball(g,R,0,1.928,.04,.087)
 shape(g,'#117062',0,.93,.27,[[-.34,.04],[.34,.04],[.2,-.25],[0,-.32],[-.19,-.25]],.03)
 }
 g.rotation.z=girl?-.10:.08
}
export function lake(friends=true){
 const a=set('#ffd497',2.24,22),p=a.scene
 a.light(0,2,0,-10,12,8)
 const sky=canvas(8,1024,(q,w,h)=>{let g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff8364');g.addColorStop(.52,'#ffb672');g.addColorStop(.85,'#ffe9b0');q.fillStyle=g;q.fillRect(0,0,w,h)})
 face(p,sky,0,6,-11,48,17,false,false)
 const sun=disk(p,new T.MeshBasicMaterial({color:'#fff4bb'}),-3.1,5.65,-9,2.38)
 let cs=ar(7,i=>cloud(p,-12+i*4.8,6.6+sin(i*4.5)*1.48,-7.2+i*.14,.83+rand(i)*1.18,'#fff2c7'))
 for(let j=0;j<3;j++){
 let z=-7+j*2
 let edges=ar(63,i=>{let x=i*.49-15;return [x,2.9-j*.92+sin(i*.18+j*2.7)*.53+sin(i*.64)*.107]})
 shape(p,['#e58956','#cc573f','#095966'][j],0,0,z,[[-15,-1],...edges,[15,-1]])
 if(j==1)for(let i=0;i<60;i++){let [x,y]=edges[i];pine(p,x,y-.22,z,.4+rand(i)*.79,'#cb573f')}
 }
 box(p,'#37a9ac',0,-.29,1,45,.55,29)
 // Mirror the light of the sun down the water.
 const waves=ar(175,i=>{
 let t=rand(i+342),x=rand(i+879)*26-13,z=t*13-3,w=rand(i+28)*1.55+.18,c=['#98e2ca','#247988','#67c4bd','#fff6bd'][i%4]
 if(i<54){x=-2.45+(rand(i)*2-1)*(1+t*.8);w=rand(i+82)*1.65+.49;c=i%2?'#ffcd71':'#fff4b5'}
 let o=box(p,c,x,.014+i*.00042,z,w,.014,.025+rand(i)*.126)
 return {o,x}
 })
 const dock=gr(p,1.34,.29,3.98)
 for(let i=0;i<12;i++){
 let g=gr(dock,0,0,i*.53-1.42)
 box(g,i%2?'#f5a454':'#f9b561',0,0,0,6.5+.1*rand(i),.157,.514,.025)
 for(let x of [-2.95,2.95])disk(g,'#91512e',x,.08,0,.036,.017).rotation.x=0
 for(let k=0;k<4;k++)box(g,'#da7c42',rand(i*4+k)*5-2,.08,rand(i*2+k)*.34-.17,rand(i+k*5)*1.25+.1,.008,.012)
 }
 for(let sign of [-1,1])for(let i=0;i<4;i++)box(dock,'#723922',sign*2.96,-.24,i*1.65-1.45,.24,.69,.24)
 const frame=gr(dock,0,.11,0),c='#075347'
 for(let sign of [-1,1]){
 let side=gr(frame,sign*2.11,0,0);side.rotation.y=H
 for(let i of [-1,1]){bar(side,c,i*.91,0,0,4,.03,.17,.17,.025);box(side,'#f16234',i*.892,.185,.03,.209,.35,.192)}
 bar(side,c,-.64,1.49,.64,1.49,.03,.135,.14)
 }
 box(frame,c,0,4,0,4.87,.2,.29,.028)
 for(let i of [-1,1])bar(frame,c,2.12*i,3.43,1.57*i,4,0,.139,.15)
 let seat=gr(frame,0,3.96,0)
 for(let i of [-1,1]){
 box(seat,O,i*1.39,-.06,0,.23,.33,.35,.033)
 bar(seat,D,i*1.4,-.17,i*1.4,-3.04,0,.047,.045)
 disk(frame,F,i*2.11,4,.17,.052,.04)
 }
 for(let j=0;j<3;j++)box(seat,'#b35328',0,-3.02,j*.26-.27,3.25,.16,.242,.027)
 if(friends){let couple=gr(seat,0,-2.945,0);person(couple,-.56,'#ffca41','#563022',true);person(couple,.55,G,D,false)}
 for(let i=0;i<8;i++){
 let sign=i%2?1:-1;pine(p,sign*(6.4+rand(i+45)*2.1),-.8,1+i*.7,6.1+rand(45+i)*3.2,i<4?'#0c725c':'#023b39')
 }
 for(let sign of [-1,1])for(let i=0;i<24;i++){
 let g=gr(p,sign*(3.25+rand(i+34)*4.7),-.1,6.27+rand(i+13)*2)
 let h=.36+rand(33+i)*2.26;shape(g,[D,G,'#ebb543','#005046'][i%4],0,0,0,[[-.1,0],[-.09,h*.66],[.03,h],[.12,h*.58],[.09,0]]);g.rotation.z=rand(i)*1.4-.7
 }
 let birds=ar(5,i=>{let b=gr(p,-5+i*.62,5.65+sin(i*1.5)*.49,-4+i*.06);for(let z of [-1,1])shape(b,D,0,0,0,[[0,0],[.09*z,.1],[.32*z,.125],[.125*z,.053],[0,-.058]],.025,.001);return b})
 a.draw=t=>{
 waves.forEach(({o,x},i)=>{o.position.x=x+.109*sin(i*9+t*2);o.scale.x*=1;o.visible=1})
 seat.rotation.x=.215*sin(t*2.44+.5)
 birds.forEach((b,i)=>{b.position.x=-6.1+i*.65+t*.83;b.scale.y=cos(5*t+i)*.96+.34;b.position.y=5.39+sin(i*1.5)*.49+t*.157})
 cs.forEach((g,i)=>g.position.x=-12+i*4.8+t*.21)
 return friends?a.cam(-1.32+t*.72,3.55+.16*t,16.3-t*.49,.14,2.97,3.5,32.8):a.cam(-.8,3.73,15,.55,2.98,2.8,36)
 }
 return a
}

