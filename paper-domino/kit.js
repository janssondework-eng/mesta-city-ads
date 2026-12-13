import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js'
export {T}
export const P=Math.PI, H=P/2, L='#a6eb31', D='#15272b', F='#fff7e3', R='#f85936', G='#17705a', B='#2658b3', O='#ffb746', A='#07968c'
export const {sin,cos,abs,pow,min,max,sqrt}=Math, sat=x=>min(1,max(x,0)),lerp=(a,b,t)=>a+(b-a)*t, r=(t,a,b)=>sat((t-a)/(b-a)), sm=x=>x*x*(3-2*x), s=(t,a,b)=>sm(r(t,a,b)), out=x=>1-(1-x)**3, back=(x,k=1.6)=>1+(k+1)*(x-1)**3+k*(x-1)**2, up=(t,a,b,k)=>back(r(t,a,b),k),rand=i=>{let v=sin(i*159.4+234.9)*92813;return v-Math.floor(v)}
export const ar=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
export const data={}
export async function setup(url){
 const load=n=>fetch(url(n)),txt=n=>load(n).then(a=>a.text())
 const [word,pin,phys]=await Promise.all([txt('word.svg'),txt('pin.svg'),load('domino.json').then(a=>a.json()),...['Bold','Medium','Italic'].map(async name=>{const f=new FontFace(name,'url("'+url(name+'.ttf')+'")');document.fonts.add(await f.load())})])
 data.phys=phys;data.word=word;data.pin=pin
 for(let [key,str] of [['word',word],['pin',pin]])data[key+'Paths']=[...str.matchAll(/<path d="([^"]+)"/g)].map(m=>new Path2D(m[1]))
}
export function attach(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
export function gr(p,...v){return attach(p,new T.Group(),...v)}
const mats=new Map(),geos=new Map()
function geo(n,f){if(!geos.has(n))geos.set(n,f());return geos.get(n)}
export function mat(c){
 if(c?.isMaterial)return c
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.89}))
 return mats.get(c)
}
export function m(p,g,c,...xyz){const a=attach(p,new T.Mesh(g,mat(c)),...xyz);a.castShadow=a.receiveShadow=true;return a}
export function box(p,c,x,y,z,w,h,d,f=0){
 if(f){f=min(f,w*.48,h*.48,d*.48);return m(p,geo('b'+[w,h,d,f],()=>new RoundedBoxGeometry(w,h,d,2,f)),c,x,y,z)}
 let a=m(p,geo('cube',()=>new T.BoxGeometry()),c,x,y,z);a.scale.set(w,h,d);return a
}
export function disk(p,c,x,y,z,r,d=.06,n=48){let a=m(p,geo('d'+n,()=>new T.CylinderGeometry(1,1,1,n)),c,x,y,z);a.rotation.x=H;a.scale.set(r,d,r);return a}
export function ball(p,c,x,y,z,w,h=w,d=w){let a=m(p,geo('o',()=>new T.SphereGeometry(1,32,20)),c,x,y,z);a.scale.set(w,h,d);return a}
export function bar(p,c,x1,y1,x2,y2,z,w,d=w,round=0){
 const a=box(p,c,(x1+x2)/2,(y1+y2)/2,z,Math.hypot(x2-x1,y2-y1),w,d,round);a.rotation.z=Math.atan2(y2-y1,x2-x1);return a
}
export function tube(p,c,points,width){const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));return m(p,new T.TubeGeometry(path,points.length*8,width,10,false),c)}
export function shape(p,c,x,y,z,coords,d=.06,f=.008){
 const g=geo('poly'+[coords,d,f],()=>{let sh=new T.Shape(coords.map(v=>new T.Vector2(...v)));return extrude(sh,d,f)})
 return m(p,g,c,x,y,z)
}
export function extrude(sh,d,f=.01){return new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:!!f,bevelSegments:2,bevelSize:f,bevelThickness:f,curveSegments:18}).translate(0,0,-d/2)}
export function fromSVG(p,c,svg,d=.08,size=1,ox=0,oy=0,split=false){
 const loader=new SVGLoader(),paths=loader.parse(svg).paths,group=gr(p)
 let sh=paths[0].toShapes()
 ;(split?sh.map(k=>[k]):[sh]).forEach(list=>{
 let g=extrude(list,d/size,.003/size)
 g.translate(-ox,-oy,0);g.scale(size,-size,size);g.computeBoundingBox()
 let mid=g.boundingBox.getCenter(new T.Vector3());g.center()
 let o=m(group,g,c,...mid.toArray());o.material.side=T.DoubleSide;o.userData.x=mid.x;o.userData.y=mid.y
 })
 return group
}
export function canvas(w,h,draw){let a=document.createElement('canvas');a.width=w;a.height=h;let q=a.getContext('2d');draw(q,w,h);return a}
export function tex(cv){const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;return tx}
export function face(p,cv,x,y,z,w,h,lit=false,alpha=true){
 let a=m(p,geo('face',()=>new T.PlaneGeometry()),new (lit?T.MeshStandardMaterial:T.MeshBasicMaterial)({map:tex(cv),transparent:alpha,depthWrite:!alpha,side:T.DoubleSide}),x,y,z)
 a.scale.set(w,h,1);a.castShadow=false;a.receiveShadow=lit;return a
}
export function text(q,str,x,y,sz,c=D,align='center',family='Bold',spacing=0){
 q.font=sz+'px '+family;q.fillStyle=c;q.textAlign=align;q.textBaseline='middle';q.letterSpacing=spacing+'px';q.fillText(str,x,y);q.letterSpacing='0px'
}
export function label(p,str,x,y,z,h,c=D,f='Bold',ls=-.035){
 const k=180,ws=canvas(1,1,q=>{}).getContext('2d');ws.font=k+'px '+f;let w=Math.ceil(ws.measureText(str).width+k*.6)
 return face(p,canvas(w,286,q=>text(q,str,w/2,143,k,c,'center',f,k*ls)),x,y,z,w*h/k,286*h/k)
}
export function logo(q,x,y,w,c=D){q.save();q.translate(x,y);q.scale(w/306,w/306);q.fillStyle=c;q.fill(data.wordPaths[0]);q.strokeStyle='#92d32a';q.lineWidth=10;q.lineCap='round';q.stroke(data.wordPaths[1]);q.restore()}
export function pin(q,x,y,r,c=L){q.save();q.translate(x,y);q.scale(r/11,r/11);q.translate(-16,-13);[c,'#ffffff'].forEach((col,i)=>{q.fillStyle=col;q.fill(data.pinPaths[i])});q.restore()}
export function star(p,x,y,z,sz,c=L){
 return shape(p,c,x,y,z,ar(16,i=>{let a=i*P/8,t=[1,.34,.2,.34][i%4]*sz;return [t*cos(a),t*sin(a)]}),.026,.002)
}
export function set(bg='#f9efdd',power=2.15,area=21){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,16/9,.4,125)
 scene.background=new T.Color(bg)
 const hemi=new T.HemisphereLight('#fff8f2','#ffe8d9',1.85)
 const lamp=new T.DirectionalLight('#fff1de',power)
 scene.add(hemi,lamp,lamp.target);lamp.position.set(-7,12,8);lamp.castShadow=true
 Object.assign(lamp.shadow.camera,{top:area/2,bottom:-area/2,left:-area/2,right:area/2,near:.1,far:52});lamp.shadow.camera.updateProjectionMatrix()
 lamp.shadow.mapSize.set(3072,3072);lamp.shadow.bias=-.00017;lamp.shadow.normalBias=.012;lamp.shadow.radius=4
 const fill=new T.DirectionalLight('#dbf2ff',.63);fill.position.set(6,5,-4);scene.add(fill)
 function cam(x,y,z,tx=0,ty=0,tz=0,fov=30,roll=0){camera.position.set(x,y,z);camera.fov=fov;camera.lookAt(tx,ty,tz);camera.rotateZ(roll);camera.updateProjectionMatrix();return camera.position.distanceTo(new T.Vector3(tx,ty,tz))}
 function light(x,y,z,dx=-7,dy=12,dz=8){lamp.position.set(x+dx,y+dy,z+dz);lamp.target.position.set(x,y,z)}
 return {scene,camera,cam,light,lamp,hemi}
}
export function paperMap(){
 return canvas(2048,2048,(q,w,h)=>{
 q.fillStyle='#efe9d9';q.fillRect(0,0,w,h)
 q.save();q.translate(970,980);q.rotate(-.29)
 for(let j=0;j<2;j++){q.rotate(H);for(let i=-16;i<=16;i++){q.strokeStyle='#fff9eb';q.lineWidth=i%4==0?26:9;q.beginPath();q.moveTo(i*129,-1800);q.lineTo(i*129,1800);q.stroke()}}
 q.strokeStyle='#badcd7';q.lineWidth=134;q.beginPath();q.moveTo(-1620,140);q.bezierCurveTo(-650,360,120,1050,760,95);q.lineTo(1560,-350);q.stroke()
 for(let i=0;i<35;i++){q.fillStyle=i%2?'#e1e6cb':'#eadfca';q.fillRect(129*(Math.floor(rand(i)*16)-8)+15,129*(Math.floor(rand(i+103)*16)-8)+15,99,99)}
 q.restore()
 })
}
export function ground(p,map,y=0,n=34){let a=face(p,map,0,y,0,n,n,true,false);a.rotation.x=-H;return a}


