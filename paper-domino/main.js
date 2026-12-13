import {setup,T,P,H,L,D,F,R,G,B,O,A,sin,cos,abs,pow,min,max,sqrt,sat,lerp,r,sm,s,out,back,up,rand,ar,data,attach,gr,mat,m,box,disk,ball,bar,tube,shape,extrude,fromSVG,canvas,tex,face,text,label,logo,pin,star,set,paperMap,ground} from './kit.js'
import {city,store} from './city.js'
import {end} from './end.js'
import {intro,domino,deck} from './cards.js'
import {phone} from './phone.js'
import {lake} from './lake.js'
export async function make(gl,url){
 await setup(url)
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap
 gl.setSize(1920,1080,false)
 const cc=new T.OrthographicCamera(-1,1,1,-1,0,1),screen=new T.Scene()
 const rt=new T.WebGLRenderTarget(1920,1080,{samples:4,type:T.HalfFloatType})
 rt.depthTexture=new T.DepthTexture(1920,1080)
 const u={image:{value:rt.texture},depth:{value:rt.depthTexture},focus:{value:13},blur:{value:1},frame:{value:0}}
 let pass=new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 uniform sampler2D image;uniform sampler2D depth;uniform float focus,blur,frame;
 varying vec2 v;
 float rnd(vec2 p){return fract(52.982*.999*fract(dot(p,vec2(.06711056,.00583715))));}
 void main(){
 vec2 uv=v;
 float z=50./(125.-texture2D(depth,uv).r*124.6);
 float rad=min(1.,abs((focus-z)/z)*1.95)*blur;
 vec3 c=texture2D(image,v).rgb;
 if(rad>.37){
 vec2 dir=vec2(1.,0.);
 for(int i=1;i<=16;i++){
 dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 c+=texture2D(image,v+dir*sqrt(float(i)/16.)*rad/vec2(1920.,1080.)).rgb;}
 c/=17.;
 }
 c*=1.025-.265*dot(uv-.5,uv-.5);
 c=clamp(c,0.,1.);c=mix(c,vec3(dot(c,vec3(.21,.72,.07))),-.056);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 float n=rnd(gl_FragCoord.xy)+rnd(floor(gl_FragCoord.xy*.55)+37.)-1.;
 gl_FragColor.rgb+=.038*n;
 }`})
 screen.add(new T.Mesh(new T.PlaneGeometry(2,2),pass))
 function render(a,t,offscreen=false){
 let f=a.draw(t);u.focus.value=f;u.blur.value=a.blur??2.3;u.frame.value=t
 gl.setRenderTarget(rt);gl.render(a.scene,a.camera)
 gl.setRenderTarget(null);if(!offscreen)gl.render(screen,cc)
 }
 function snap(a,t){render(a,t);return canvas(1920,1080,q=>q.drawImage(gl.domElement,0,0))}
 data.lake=snap(lake(false),1)
 data.cafe=snap(store(false),0); data.vinyl=snap(store(true),0)
 const beach=lake();data.arrive=snap(beach,0)
 const sets=[[0,intro()],[3,domino()],[6.5,city()],[13,deck()],[16,phone()],[20.5,beach],[24.5,end()]]
 const draw=(frame,offscreen=false)=>{
 let t=frame/60
 for(let i=sets.length-1;i>=0;i--)if(sets[i][0]<=t){render(sets[i][1],t-sets[i][0],offscreen);break}
 }
 draw.screen=screen;return draw
}
