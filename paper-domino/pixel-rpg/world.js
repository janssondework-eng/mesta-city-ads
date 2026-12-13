// Места́. 320x180 indexed screen, 6x nearest-neighbour master.
const W=320,H=180, {round:R,floor:F,min,max,sin,cos,abs,sqrt,PI}=Math
const TAU=2*PI, sat=x=>max(0,min(1,x)),ph=(t,a,b)=>sat((t-a)/(b-a)),ease=x=>x*x*(3-2*x),s=(t,a,b)=>ease(ph(t,a,b)),out=x=>1-(1-x)**3,mod=(x,d)=>(x%d+d)%d
const rnd=i=>{let v=sin(i*42.312+11.753)*41757;return v-F(v)}
const pack=h=>0xff000000|(parseInt(h.slice(4),16)<<16)|(parseInt(h.slice(2,4),16)<<8)|parseInt(h.slice(0,2),16)
// 00 ink, 1..7 cool ramps, 8..11 azure, 12..17 leaf, 18..23 rose, 24..31 honey, 32..35 iris, 36..38 protected marker
const hex=('14132e 242046 312e5c 444576 62689e 949dcb cad9ed fff8ee '+
 '2d60a1 388bc7 65c4e7 aff1ec 163f52 176162 1c8880 40b070 8bd55b d5ee82 '+
 '552248 8f3255 d84559 f97068 ff9991 ffc8ae 67384a 9f4f43 cd7050 f0934f ffc04e ffe484 fff2b6 fffdfb '+
 '593d8a 9362bb cd8dda f5bde3 a3e635 5ca624 e3ff97').split(' ')
const lut=hex.map(pack), bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
const ids=(x,y)=>(x&3)+((y&3)<<2)
let buf=new Uint8Array(W*H),T=0,frame=0
function px(x,y,c){x=R(x);y=R(y);if(x>=0&&y>=0&&x<W&&y<H)buf[y*W+x]=c}
function rect(x,y,w,h,c){x=R(x);y=R(y);let x1=min(W,R(w)+x),y1=min(H,R(h)+y);x=max(0,x);if(x>=x1)return;for(let j=max(y,0);j<y1;j++)buf.fill(c,j*W+x,j*W+x1)}
function oval(x,y,rx,ry,c){rx=R(rx);ry=R(ry);if(rx<0||ry<0)return;if(!ry)return rect(x-rx,y,rx*2+1,1,c)
 for(let j=-ry;j<=ry;j++){let v=R(rx*sqrt(1-j*j/(ry*ry)));rect(x-v,y+j,2*v+1,1,c)}}
function line(x,y,a,b,c,k=1){x=R(x);y=R(y);a=R(a);b=R(b)
 const m=max(1,abs(x-a),abs(y-b));for(let i=0;i<=m;i++){let u=i/m;let h=R(x+(a-x)*u),v=R(y+(b-y)*u);if(k==1)px(h,v,c);else rect(h-F(k/2),v-F(k/2),k,k,c)}}
function stip(x,y,w,h,c,d){x=R(x);y=R(y);for(let j=max(y,0);j<min(y+h,H);j++)for(let i=max(0,x);i<min(W,x+w);i++)if(bayer[ids(i,j)]<d*16)buf[j*W+i]=c}
function ramp(y,h,cols,x=0,w=W){
 for(let j=max(0,y);j<min(H,y+h);j++){let u=(j-y)/max(h,1)*(cols.length-1),k=F(u)
 rect(x,j,w,1,cols[k]);stip(x,j,w,1,cols[k+1],u-k)}}
function tile(x,y,w,h,top,face,dark,edge=0){rect(x,y,w,h,edge);rect(x+1,y+1,w-2,h-2,dark);rect(x+1,y+1,w-3,h-3,face);rect(x+1,y+1,w-3,1,top);rect(x+1,y+1,1,h-3,top)}
function round(x,y,w,h,c,k=2){for(let i=0;i<k;i++){let r=k-i;rect(x+r,y+i,w-r*2,1,c);rect(x+r,y+h-i-1,w-r*2,1,c)}rect(x,y+k,w,h-2*k,c)}
function star(x,y,r,c=31){if(r<.5)return;r=R(r);rect(x,y-r,1,2*r+1,c);rect(x-r,y,r*2+1,1,c);if(r>=3){rect(x-1,y-1,3,3,c);px(x,y,30)}}
function glow(x,y,r,c){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if((i*i+j*j)/r/r<1-(bayer[ids(R(x)+i,R(y)+j)]+.5)/8)px(x+i,y+j,c)}
function stamp(data,x,y,dict,flip=false,scale=1){for(let j=0;j<data.length;j++)for(let i=0;i<data[j].length;i++){let v=dict[data[j][i]];if(v!=null)rect(x+scale*(flip?data[j].length-1-i:i),y+j*scale,scale,scale,v)}}
const gl={
 А:'0e11111f111111',Б:'1f10101e11111e',В:'1e11111e11111e',Г:'1f101010101010',Д:'0e0a0a0a0a1f11',Е:'1f10101e10101f',Ё:'11001f101e101f',Ж:'1515150e151515',З:'0e11010601110e',И:'11111315191111',Й:'0a041113151911',К:'11121418141211',Л:'0f090909091109',М:'111b1515111111',Н:'1111111f111111',О:'0e11111111110e',П:'1f111111111111',Р:'1e11111e101010',С:'0e11101010110e',Т:'1f040404040404',У:'1111110f01010e',Ф:'041f15151f0404',Х:'11110a040a1111',Ц:'12121212121f01',Ч:'1111110f010101',Ш:'1515151515151f',Щ:'2a2a2a2a2a3f01',Ъ:'1810080e09090e',Ы:'1111111d15151d',Ь:'1010101e11111e',Э:'0e11010f01110e',Ю:'1215151d151512',Я:'0f11110f050911',
 а:'00000e010f110f',б:'010e101e11110e',в:'00001e111e111e',г:'00000f08080808',д:'00000e0a0a1f11',е:'00000e111f100f',ё:'0a000e111f100f',ж:'000015150e1515',з:'00001e0106011e',и:'00001113151911',й:'0a041113151911',к:'0000090a0c0a09',л:'00000f09090911',м:'0000111b151111',н:'000011111f1111',о:'00000e1111110e',п:'00001f11111111',р:'00001e11111e1010',с:'00000f1010100f',т:'00001f04040404',у:'00001111110f010e',ф:'04000e15150e0404',х:'0000110a040a11',ц:'0000121212121f01',ч:'00000909070101',ш:'0000151515151f',щ:'00002a2a2a2a3f01',ъ:'000018080e090e',ы:'000011111d151d',ь:'000008080e090e',э:'00001e0107011e',ю:'000012151d1512',я:'00000f110f0911',
 '0':'0e11131519110e','1':'02060202020207','2':'0e11010204081f','3':'1e01010601110e','4':'02060a121f0202','5':'1f101e0101110e','6':'0608101e11110e','7':'1f010204080808','8':'0e11110e11110e','9':'0e11110f01020c',
 A:'0e11111f111111',B:'1e11111e11111e',M:'111b1515111111',E:'1f10101e10101f',O:'0e11111111110e',K:'11121418141211',X:'11110a040a1111',R:'1e11111e141211',G:'0e11101711110e',P:'1e11111e101010',
 m:'00001a15151515',e:'00000e111f100f',s:'00000f100e011e',t:'0004040e040403',a:'00000e010f110f',c:'00000f1010100f',i:'01000101010101',y:'00001111110f010e',
 '.':'00000000000303',',':'0000000000030302',':':'00030300030300','!':'01010101010001','?':'0e110102040004','-':'0000000f000000','+':'0004041f040400','·':'00000003030000','«':'0000050a140a05','»':'0000140a050a14','/':'01010204081010','…':'00000000000015',' ':'00000000000000'
}
gl.Л='0f090909090911';gl.Ъ='1c040407050507';gl.д='00000e0a0a0a1f11';gl.t='04041e04040403'
let font={}
for(const [char,hex] of Object.entries(gl)){let vals=hex.match(/../g).map(s=>parseInt(s,16)),w=char==' '?3:Math.max(...vals).toString(2).length
 font[char]={w,pix:vals.flatMap((v,y)=>Array.from({length:w},(_,x)=>v&(1<<x)?[w-x-1,y]:null).filter(Boolean))}}
const measure=(txt,z=1)=>[...txt].reduce((w,ch)=>w+((font[ch]?.w??4)+1)*z,-z)
function text(str,x,y,c=31,z=1,center=false,shadow=true){
 x=R(x-(center?measure(str,z)*.5:0));y=R(y)
 for(let ch of str){let {w,pix}=font[ch]||font['?']
 if(shadow)for(let [u,v] of pix)rect(x+u*z+1,y+v*z+1,z,z,0)
 for(let [u,v] of pix)rect(x+u*z,y+v*z,z,z,c)
 x+=(w+1)*z
 }}
function win(x,y,w,h){
 x=R(x);y=R(y)
 round(x+1,y+2,w,h,0,3);round(x,y,w,h,0,3);round(x+1,y+1,w-2,h-2,5,2)
 round(x+1,y+1,w-3,h-3,7,2);round(x+2,y+2,w-4,h-4,3,2)
 round(x+3,y+3,w-6,h-6,0,1);ramp(y+4,h-8,[8,3,2,1],x+4,w-8)
 for(let xx of [x+3,x+w-5])for(let yy of [y+3,y+h-5])rect(xx,yy,2,2,6)
}
function tag(str,x,y,c=31){let w=measure(str)+19;win(x,y,w,22);text(str,x+9,y+7,c)}
function pointer(x,y){
 x+=F(T*5)%2
 for(let j=-4;j<=4;j++){let w=9-abs(j)*2;rect(x,y+j,w+1,1,0);if(w>2)rect(x+1,y+j,w-2,1,j<2?29:27)}
}
const pinArt=['.....#####.....','...##aaaaa##...','..#haaaaaaaa#..','.#haaaaWaaaaa#.','.#aaaaaWaaaaad#','#haaaaWWWaaaad#','#aaaWWWWWWWaad#','#aaaaaWWWaaaad#','#aaaaaaWaaaaad#','.#aaaaaWaaaadd#','.#aaaaaaaaadd#.','..#aaaaaaadd#..','...#aaaaadd#...','....#aaadd#....','.....#add#.....','......#d#......','.......#.......']
function pin(x,y,z=1){stamp(pinArt,R(x)-7*z,R(y)-7*z,{'#':0,a:36,h:38,d:37,W:31},false,z)}
function heart(x,y,sz=1){stamp(['.##.##.','#hhrrrr','#hrrrrr','#rrrrrd','.rrrrd.','..rrd..','...d...'],x,y,{'#':20,r:20,d:19,h:23},false,sz)}
function glitter(cx,cy,w,h,num,seed=0,c=31){
 for(let i=0;i<num;i++){let a=T*4.131+n(i+seed)*TAU;let k=sin(a);if(k>.47)star(cx+w*rnd(i+seed+8),cy+h*rnd(i+seed+77),.6+((k-.47)**4)*34,c)}
}
const n=rnd
function brand(x,y,z=1,accent=true){
 text('Места',x,y,31,z,false,true)
 if(accent)line(x+z*26,y+z-1,x+z*27,y-1,36,z)
}


// Rita, Max and a small station cat. Portraits use the sprite silhouettes and a second pass for expressions.
const hats=[
['....#######......','...#wwwwyyg#.....','..#wyyyyyygg#....','.#wyyyggggggg#...','.#yyygguuuuuuu##.','.#gguuuuyyyyyyyy#','.##bbbbb##uuu###.','.##bb#bff#ffff#..','.#bbb#ffffffff#..','.#bbb#ff##ff#f#..','..#fb#ffwwffwf#..','..#ff#ff#fff#f#..','...#bsfffpffpf#..','....##sfffffs#...','......##sss##....','........###......'],
['......#####......','....##mmmmm##....','...#mmllmmmmp#...','..#mlllmmpppmm#..','.#mllmmmmppppm#..','.#mmmmppmppmpmp#.','.#pmmppffppfmp#..','.#pmppffffpfff#..','.#ppp#ffbbffbf#..','#ppmp#ffwwffwf#..','#pppp#ff#fff#f#..','.#spp#fffpffpf#..','.#ypmpfsfffffs#..','#pppppp##sss##p#.','.##ppp###fffpp##.','...###...#####...']
]
const cols={'#':0,w:31,y:29,g:28,u:26,b:24,f:23,p:21,s:27,l:34,m:33}
function head(x,y,woman=false,left=false,k=1,act=0,back=false){
 let dict=woman?{...cols,p:32,b:18}:cols
 function block(dx,dy,w,h,c){rect(x+(left?17-dx-w:dx)*k,y+dy*k,w*k,h*k,c)}
 stamp(hats[+woman],x,y,dict,left,k)
 if(back){
 if(woman){
 block(3,5,11,9,32);block(5,5,6,6,33);block(5,10,2,2,32);block(7,7,1,6,32);block(12,9,2,4,33);block(14,10,1,3,32);block(3,6,1,4,33);block(6,5,3,1,34)
 }else{
 block(2,5,12,2,28);block(4,7,10,6,24);block(6,13,6,1,24);block(6,7,5,1,0);block(7,7,3,1,3);block(13,9,1,2,0);block(5,12,3,2,0);block(14,5,3,1,28)
 }
 return
 }
 const eye=woman?9:10,blink=mod(T+(woman?.84:.08),2.549)>.12
 for(let i of [8,12]){
 if(blink&&act!==2){block(i,eye,1,2,0);if(k>1){let u=x+(left?16-i:i)*k,v=y+eye*k;px(u,v,31);if(k===2)px(u+1,v+2,8)}}
 else {block(i-1,eye,2,2,23);block(i-1,eye+1,2,1,0);if(act==2)block(i,eye,1,1,0)}
 if(k==2){let u=x+(left?16-i:i)*k;rect(u-1,y+eye*2-2,4,1,24);rect(u-1,y+eye*2+4,3,1,22)}
 }
 if(woman){block(9,12,1,1,23);block(12,12,1,1,23)}
 const mouth=(act===1||act===2)&&F(T*10)%2==0
 if(k==2){
 let u=x+(left?5:10)*k
 rect(u,y+25,3,mouth?3:1,18);if(mouth)rect(u,y+27,3,1,21)
 if(act===3){rect(u,y+24,3,4,18);rect(u,y+26,2,2,22)}
 }
}
function char(cx,y,woman=false,act='idle',left=false,step=0){
 cx=R(cx);y=R(y)
 const dir=left?-1:1,run=act=='run',back=act=='back',sit=act=='sit',cycle=F(step*10)%8,bob=run?[0,1,2,1,0,1,2,1][cycle]:F(T*1.95)%2
 const base=y-bob,shirt=woman?20:14,hi=woman?22:11,lo=woman?19:12
 const X=x=>cx+dir*x
 function limb(a,b,c,d,th,cl,hl){
 line(X(a),base+b,X(c),base+d,0,th+2);line(X(a),base+b,X(c),base+d,cl,th)
 if(hl!=null)line(X(a)-1,base+b-1,X(c)-1,base+d-1,hl)
 }
 if(!sit&&act!="cheer")oval(cx,y,10,2,1)
 for(let i of [-1,1]){
 const swing=run?R(sin(cycle*PI/4)*5*i):0
 let jx=i*3+swing,ky=(sit?0:run?-abs(swing)*.65:-1)
 let hip=i*2,joint=hip+(run?3+R(swing*.53):0)
 limb(hip,-10,joint,-5+ky*.4,3,2,4);limb(joint,-5+ky*.4,jx,ky-1,3,2,4)
 let sx=X(jx)
 round(sx-3,base+ky-3,6,5,0,1);rect(sx-2,base+ky-2,4,2,woman?24:21);rect(sx-2,base+ky,5,1,7)
 }
 round(cx-6,base-19,13,12,0,2);rect(cx-5,base-17,11,9,lo);rect(cx-4,base-17,8,7,shirt);rect(cx-4,base-15,2,5,hi)
 if(woman){rect(cx-7,base-10,15,3,0);rect(cx-6,base-10,13,2,20);rect(cx-5,base-15,10,1,7)}
 let arm=run?R(5*sin(cycle*PI/4)):0
 if(act=='phone'||act=='cheer'){
 let yy=act=='phone'?-19:-25
 limb(4,-16,8,-12,3,shirt,hi);limb(8,-12,10,yy,2,27,23);round(X(10)-2,base+yy-2,5,4,0,1);rect(X(10)-1,base+yy-1,3,2,23)
 if(act=='phone'){rect(X(11)-2,base-25,5,7,0);rect(X(11)-1,base-24,3,4,36);px(X(11),base-19,6)}
 }else limb(4,-16,6+arm,-11-abs(arm)*.56,3,shirt,hi)
 if(!woman){
 let bx=back?cx-5:X(-6)-4
 round(bx,base-19,10,12,0,2);round(bx+1,base-18,8,10,19,1);rect(bx+2,base-18,6,7,20);rect(bx+2,base-17,6,2,21);rect(bx+2,base-12,6,3,24);rect(bx+3,base-12,3,1,28)
 }
 if(run){limb(-3,-16,-5-arm,-12,3,shirt,hi);limb(-5-arm,-12,-4-arm,-14+arm*.53,2,shirt,hi)}
 else limb(-4,-16,-6,-10,3,shirt,hi)
 let handX=X(run?-4-arm:-6),handY=base+(run?-14+arm*.53:-10)
 rect(handX-1,handY,3,3,0);rect(handX-1,handY,2,2,23)
 if(!woman&&!back){
 let len=run?20:11
 for(let j=0;j<len;j++){
 const u=base-18+R(1.7*sin(j*.39+F(T*10)*.93))+F(j*(run?.06:.32))
 rect(X(-j),u,1,4,0);rect(X(-j),u+1,1,2,j%11==8?28:20)
 }}
 head(cx-8+(run?2*dir:0),base-32,woman,left,1,act=='cheer'?2:0,back)
}
function cat(x,y,flip=false,run=false){
 let a=F(T*9),jump=run?R(2*abs(sin(a*.86))):0;y-=jump
 let u=x+(flip?-4:4),v=flip?-1:1
 let h=F(2.4*sin(T*6))
 line(x-4*v,y-5,x-8*v,y-5-h,0,3);line(x-8*v,y-5-h,x-10*v,y-10-h,0,3)
 line(x-4*v,y-5,x-8*v,y-5-h,27,1);line(x-8*v,y-5-h,x-10*v,y-10-h,27,1);px(x-10*v,y-10-h,30)
 round(x-6,y-8,12,8,0,2);rect(x-5,y-7,10,5,27);rect(x-3,y-3,7,2,23)
 for(let i of [-1,1]){let dx=x+i*(run?4+jump:3);rect(dx-1,y-2,3,3,0);rect(dx,y-2,1,2,30)}
 stamp(['#.....#','##...##','#o###o#','#ooooo#','#o#oo##','#owwww#','.#####.'],u-3,y-12,{'#':0,o:28,w:31},flip)
}
const talks=[
 [0,2,0,'Я у метро. Ты где?',1],
 [2,4,1,'На пляже.',2],
 [4,6,0,'На каком ещё пляже?!',3],
 [17.5,20,0,'Пять лет мимо ходил…',1],
 [20,22.75,1,'Я сама вчера в «Местах» нашла.',2]]
function conversation(){
 for(let [a,b,id,line,emote] of talks){
 if(T<a||T>=b)continue
 let dy=R(48*(1-ph(T,a,a+.213))**3)
 const x=9,y=130+dy,w=302,h=43
 win(x,y,w,h)
 tile(x+5,y+5,35,33,5,2,0);ramp(y+7,29,id?[33,32,1]:[9,8,2],x+7,31)
 let count=F((T-a)*36)
 head(x+5,y+5,id,false,2,count<line.length?emote:emote===2?2:0)
 text(id?'Рита':'Макс',x+46,y+7,id?35:29)
 text(line.slice(0,count),x+46,y+22,31)
 if(count>line.length+2&&F((T-a)*4)%2)for(let k=0;k<4;k++)rect(x+w-18+k,y+30+k,7-2*k,1,29)
 }
}


function clouds(x,y,k,r,day){
 let a=day?[5,6,11,7,31]:[32,20,21,22,23]
 for(let j=0;j<3;j++){
 for(let i=0;i<11;i++){
 let dx=(i-5)*k*4,ry=k*(1+sin(i*PI/10)*(2.2+5.88*rnd(i*74+r)))
 oval(x+dx,y-R(j*k*.78),k*(2.3+2*rnd(i+r)),ry,a[j+1])}}
 for(let i=0;i<19;i++){let xx=x+(rnd(i+23+r)-.5)*45*k,yy=y+R(k*(rnd(i*63)*2-3));rect(xx,yy,rnd(i+5)*9*k+1,1,a[i%2+1])}
}
function sky(day=true,shift=0){
 ramp(0,91,day?[8,9,10,10,11,30]:[2,32,33,21,27,29])
 if(!day)for(let j=0;j<61;j++){
 let x=mod(F(n(32+j)*320)-shift,320),y=n(j+5)*34
 if(sin(T*2+j*9)>.74)px(x,y,7)
 }
 for(let j=-1;j<6;j++){
 const x=mod(j*85+shift-T*(.92+j*.37),595)-121
 let y=[36,46,22,58,18,39,62][j+1]
 if(x>=-90&&x<410)clouds(x,y,1.3+rnd(j+1)*1.76,685+j,day)
 }
}
function birds(x,y,count=4){for(let j=0;j<count;j++){
 let u=x+j*12,v=y+R(4*sin(j*4+T*1.63))+j%3*3
 let h=[-2,-1,0,1,1,0,-1][mod(F(T*9)+j,7)]
 line(u-3,v+h,u,v,1);line(u,v,u+3,v+h,1)
 }}
function bushes(x,y,rad,seed,cs=[12,13,14,15,16]){
 let lobes=[]
 for(let j=0;j<12;j++){
 let a=j*2.39,b=rad*sqrt(j/12)*.75
 lobes.push([R(x+cos(a)*b),R(y+sin(a)*b*.81),R(rad*(.29+rnd(seed+j)*.31))])
 }
 lobes.sort((a,b)=>b[1]-a[1])
 for(let [x0,y0,r]of lobes)oval(x0,y0,r+1,R(r*.82)+1,cs[0])
 lobes.forEach(([xx,yy,r],k)=>{
 oval(xx,yy,r,r*.79,cs[1])
 oval(xx-1,yy-2,r*.952,r*.646,cs[2])
 let sun=(k<4&&n(k+seed)>.23)?2:3
 for(let j=0;j<11;j++){
 let a=seed+k*372+j*77,dd=n(a)*1.8-1
 let u=xx+R(r*dd)-1,v=yy-R((.49*n(a+1)+.26)*r*sqrt(1-dd*dd))
 rect(u,v,max(1,R(.33*r)),R(r*.14)+1,cs[sun])
 if(j%2==0){rect(u,v-1,2,1,cs[sun+1]);px(u-1,v+2,cs[3])}
 }
 })
}
function tree(x,y,h,seed=10,autumn=false){
 let r=h*.31
 line(x-7,y,x,y-6,24,3);line(x+6,y,x,y-6,24,3)
 rect(x-3,y-h*.753,7,h*.76,1)
 rect(x-2,y-h*.69,4,h*.677,24);rect(x-2,y-14,1,10,26)
 for(let i of [-1,1]){line(x,y-h*.26,x+i*r*.9,y-h*.617,1,3);line(x,y-h*.26,x+i*r*.9,y-h*.617,24)}
 bushes(x,y-h*.76,r,seed,autumn?[18,19,20,27,28]:undefined)
}
function pine(x,y,h,colors=[1,12,13,14]){
 rect(x-1,y-h,3,h,1)
 for(let i=0;i<4;i++){let hh=F(h*(.33+i*.021)),b=y-R(h*(.18+i*.177))
 for(let j=0;j<hh;j++){
 let w=F((hh-j)*(.61-.07*i)),d=F(rnd(j)*1.9)
 rect(x-w,b-j,w*2+1,1,colors[0]);rect(x-w+d,b-j,w*2-d-1,1,colors[1])
 if(w>3)rect(x-w+d,b-j,max(1,w-1),1,colors[2])
 if(j%4==0)rect(x-w+d,b-j,2,1,colors[3])
 }}
}
function lamp(x,y,on=false){
 rect(x-1,y-49,3,50,0);rect(x,y-48,1,47,3)
 rect(x-3,y-4,7,6,1);rect(x-2,y-8,5,7,0);rect(x-1,y-8,1,6,4)
 rect(x-5,y-56,11,13,0);rect(x-4,y-56,9,10,28);rect(x-2,y-55,5,8,30)
 rect(x-6,y-57,13,2,1);rect(x-4,y-59,9,2,1);rect(x-2,y-60,5,1,0);rect(x,y-62,1,3,0)
 if(on){glow(x,y-51,18,29);rect(x-2,y-54,5,7,31)}
}
function facade(x,h,i,w=44){
 let y=96-h,c=[26,23,5,33,10,28][mod(i,6)]
 rect(x,y,w,h,3);rect(x+1,y+2,w-2,h-2,c)
 rect(x-1,y-1,w+2,3,2);rect(x,y+2,w,1,7)
 rect(x+8,y-7,4,6,2);rect(x+7,y-7,6,1,1)
 for(let j=y+6;j<94;j+=14){
 for(let k=x+5;k<x+w-5;k+=10){
 rect(k-1,j-1,8,11,6);rect(k,j,6,9,2);rect(k+1,j+1,4,7,(k+j)%5==0?28:8)
 rect(k+2,j,1,9,3);rect(k,j+3,6,1,3);rect(k-2,j+9,9,1,7)
 }
 rect(x,j+11,w,1,4)
 }}
function metro(x,y){
 // faceted angular pavilion
 rect(x+6,y-61,139,56,1)
 for(let j=0;j<14;j++){
 let xx=x+8+j*10
 rect(xx,y-53,9,44,3);rect(xx,y-51,7,28,8);rect(xx+1,y-48,5,21,9)
 rect(xx,y-22,7,13,8);rect(xx,y-41,9,2,2)
 line(xx,y-36,xx+6,y-43,10);line(xx+2,y-35,xx+6,y-39,10)
 rect(xx+7,y-51,2,44,6)
 }
 for(let j=0;j<3;j++){tile(x+46+j*19,y-38,19,31,5,1,2)
 rect(x+49+j*19,y-33,12,20,8);rect(x+50+j*19,y-32,10,17,3);rect(x+52+j*19,y-22,2,9,6)}
 for(let i of [1,37,105,141]){rect(x+i,y-56,9,49,1);rect(x+i+1,y-55,5,48,7);rect(x+i+6,y-54,2,46,5)}
 for(let j=0;j<4;j++){rect(x-1-j*3,y-8+j*2,154+j*6,2,4);rect(x-1-j*3,y-8+j*2,154+j*6,1,6)}
 for(let j=0;j<151;j++){
 let u=x+j,v=y-66+F(abs(j-75)/9)
 rect(u,v,1,11,0);rect(u,v+1,1,6,7);rect(u,v+7,1,2,5)
 if(j%8==0)rect(u,v+1,1,6,6)
 }
 rect(x+35,y-55,80,15,0);text('ОЗЕРКИ',x+75,y-51,31,1,true)
 for(let i of [0,1]){line(x+18+i*103,y-5,x+12+i*115,y,1,2);rect(x+18+i*106,y-15,2,11,1)}
}
function metroSign(x,y){
 rect(x-2,y-53,5,53,0);rect(x-1,y-49,2,49,5)
 oval(x,y-59,14,14,1);oval(x,y-59,13,13,9);oval(x,y-59,11,11,7)
 for(let i of [-1,1]){line(x+i*7,y-53,x+i*5,y-65,8,3);line(x+i*5,y-65,x,y-56,8,3)}
}
function tram(x,y){
 for(let i of [-1,1]){line(x+46,y-32,x+46+i*10,y-39,0);line(x+46+i*10,y-39,x+50,y-46,0)}
 rect(x+42,y-46,16,2,0)
 for(let i of [10,17,82,89]){oval(x+i,y-4,4,4,0);oval(x+i,y-4,2,2,4)}
 round(x-1,y-36,105,33,0,4);round(x,y-34,103,29,20,3)
 rect(x+2,y-33,99,19,30);rect(x,y-28,103,9,23)
 rect(x+2,y-35,96,2,4);rect(x+4,y-36,87,1,6)
 for(let j=0;j<9;j++){let xx=x+3+j*11
 rect(xx,y-30,9,14,0);rect(xx+1,y-29,7,12,8);rect(xx+1,y-29,7,3,10)
 if(j%3){oval(xx+4,y-22,2,2,1);rect(xx+1,y-20,7,3,2)}
 line(xx+1,y-24,xx+6,y-29,11)
 }
 for(let j of [1,7]){let xx=x+2+j*11;rect(xx,y-16,11,11,0);rect(xx+1,y-16,9,10,26);rect(xx+5,y-30,1,24,0)}
 rect(x,y-7,103,2,19);rect(x+98,y-12,5,3,29);rect(x+2,y-12,3,2,22)
 text('7',x+48,y-14,31)
}
function town(reaction=false){
 let u=reaction?T-4:T, p=R(18*s(u,0,1.95))*(reaction?-1:1)
 sky(true,-p*.22)
 for(let i=0;i<10;i++)facade(i*46-40-F(p*.53),38+F(rnd(i)*37),i)
 for(let i=0;i<12;i++)bushes(i*35-20-p,82,14,i)
 rect(0,91,W,92,4)
 rect(0,95,W,3,1);rect(0,96,W,1,6);rect(0,100,W,6,3);rect(0,105,W,1,6)
 ramp(108,43,[5,6,5]);rect(0,108,320,2,2);rect(0,110,320,2,7)
 for(let i=0;i<12;i++){let y=116+i*6;rect(0,y,320,1,4)
 for(let j=-1;j<18;j++){let x=j*22+(i%2)*11-p;rect(x,y,1,6,4);rect(x+2,y+2,16,1,6)}}
 
 for(let j=0;j<3;j++){rect(32+j*133-p,29,2,64,3);rect(25+j*133-p,43,17,1,1)}
 for(let j=0;j<4;j++){let x=32+j*133-p
 line(x-133,42,x-74,47,2);line(x-74,47,x,42,2)}
 rect(0,54,320,1,1);metro(93-p,93)
 birds(59+T*8,19)
 let tx=reaction?-174+u*24:16+R(u*187)
 if(tx<360)tram(R(tx),100)
 let offset=p,hero=167-offset
 tree(25-p,117,87,93)
 lamp(53-p,121)
 tree(312-p,114,97,419)
 metroSign(238-p,117)
 for(let i=0;i<2;i++){let x=i?265-p:18-p;rect(x,116,43,10,1);rect(x+1,117,40,8,24);rect(x+2,118,39,2,26);for(let j=0;j<9;j++){oval(x+3+j*4,113+F(n(j)*4),4,3,13);rect(x+3+j*4,112+F(n(j)*4),3,2,[28,20,35][j%3])}}
 if(!reaction){cat(101+min(25,F(u*16))-p,123,false,u<1.6)}
 else {cat(139-p,122);oval(hero,123,12,2,1)}
 let hop=reaction&&u<.51?R(12*sin(u/.51*PI)):0
 char(hero,122-hop,false,reaction&&u<.561?'cheer':'phone')
 if(reaction){
 let y=70-hop+F(2*sin(T*6));round(hero-9,y,23,15,0);round(hero-8,y+1,21,13,7);text('?!',hero+2,y+4,19,1,true,false)
 for(let j=0;j<3;j++)line(hero+15,91+j*2-hop,hero+20,87+j*5-hop,29)
 }else {
 for(let j=0;j<2;j++){let u2=mod(T*1.5+j*.5,1);if(u2<.81){let h=R(2+u2*4);line(hero+15+h,98-h,hero+16+h,101,31);px(hero+15+h,102,31)}}
 }
 tag('Петербург',10,9,30)
}

function water(sunset,scroll=0,cx=165,cy=56){
 sky(!sunset,-scroll*.15)
 const pal=sunset?[27,21,33,32,3,2]:[11,10,9,8,2]
 let baseY=72
 if(sunset){
 glow(cx,cy-5,49,28)
 oval(cx,cy-5,19,19,29);oval(cx,cy-5,17,17,30);oval(cx,cy-7,16,15,7)
 for(let j=0;j<4;j++)rect(cx-21,cy-1+j*3,45,1,j<2?29:27)
 for(let j=0;j<7;j++){
 let x=F(320*rnd(j*9+619)),w=F(18*rnd(j+18))+8
 rect(x,cy-9+j,w,1,23)}
 }else{oval(224,26,10,10,30);oval(224,26,9,9,31)}
 for(let i=0;i<320;i++){
 let xx=i+scroll*.245
 let hill=61+R(3*sin(xx*.053)+2*sin(xx*.156)+2*cos(xx*.016))
 if(sunset)hill+=R(11*Math.exp(-(((i-cx)/67)**2)))
 let h=min(72,hill)
 rect(i,h,1,76-h,sunset?32:9)
 }
 for(let i=0;i<96;i++){
 let u=i*4-mod(F(scroll*.38),40)
 if(sunset&&abs(u-cx)<57)continue
 let h=F(7+7*n(i+21)+4*sin(.41*i))
 if(sunset)h=F(h*(.5+.45*min(1,abs(u-cx)/167)))
 let c=sunset?[1,2,32,33]:[12,13,14,15];for(let j=0;j<h;j++){let v=F((h-j)*.46)
 rect(u-v,73-j,1+v*2,1,c[1]);rect(u-v,73-j,v,1,c[2])
 if(j%3==0)rect(u-v,73-j,v+1,1,c[0])}
 }
 ramp(73,95,pal)
 for(let i=0;i<418;i++){
 let k=F(n(i+172)*99),x=F(mod(n(i+710)*336-scroll*.32+T*(2+i%4)+sin(T*1.52+i)*2,336))-10
 let w=F(1+n(21*i)*10*(.6+k/91))
 let c=pal[1+F(n(i+41)*3)]
 if(sunset&&abs(cx-x)<16+k*.69)c=[21,27,28,29,30,23][F(n(i+533)*6)]
 if(!sunset&&i%7===0)c=11
 rect(x,73+k,w,1,c)
 }
 for(let i=0;i<65;i++){
 let y=F(75+80*rnd(i+5)),xx=cx+R((n(i+83)-.5)*(y-15)*(.745+sin(i+T)*.1))
 let v=sin(i*4.29+T*3.667)
 if(v>-.41)rect(xx-3,y,2+F(v*7),1,sunset?30:7)
 if(v>.925)star(xx,y,2,31)
 }
 birds(sunset?219-(T-17)*4:37+T*8,23,4)
}
function rope(x,y,dx,dy){line(x-1,y,dx-1,dy,0);line(x,y,dx,dy,28);line(x+1,y,dx+1,dy,24)
 for(let i=y;i<dy;i+=4){let xx=x+(dx-x)*(i-y)/(dy-y);px(xx,i,26);px(xx,i+1,23)}}
function jetty(y){
 for(let j=0;j<18;j++){
 let w=69+j*3
 rect(160-w,y+j*5,w*2,5,0);rect(161-w,y+j*5+1,w*2-2,4,24);rect(161-w,y+j*5+1,w*2-3,3,26);rect(161-w,y+j*5+1,w*2-2,1,27)
 for(let k=0;k<8;k++){let x=160-w+R((2*w-18)*rnd(j+k*18));rect(x,y+j*5+2,min(12,w),1,25)}
 for(let d of [-1,1]){px(160+(w-7)*d,y+j*5+2,1);px(160+(w-7)*d,y+j*5+3,28)}
 }
}
function swings(cx,y,duo=false,wait=false){
 const w=duo?56:42,top=duo?13:36
 for(let d of [-1,1]){
 let xx=cx+d*w
 line(xx,top,xx+d*10,y,0,6);line(xx,top,xx+d*10,y,12,4);line(xx-1,top,xx-1+d*10,y,14,2)
 line(xx,top+25,xx-d*26,top,0,4);line(xx,top+25,xx-d*26,top,13,2)
 tile(xx+d*10-5,y-7,11,8,15,12,1)
 }
 tile(cx-w-10,top-5,2*w+21,9,15,13,12);rect(cx-w-8,top-5,2*w+16,1,17)
 const change=R(sin((T-1.6)*2.381)*(duo?5:3))
 let x=cx+change,yy=y-14-R(change*change*.135)
 for(let d of [-1,1]){
 let o=cx+d*(w-11)
 rope(o,top,x+d*(w-11),yy)
 tile(o-3,top-5,7,10,30,27,25);px(o,top,30)
 rect(cx+w*d-1,top-1,2,2,6)
 }
 oval(cx+change,y-1,w-10,2,duo?24:25)
 for(let i=0;i<3;i++)tile(x-w+11,yy-14+i*5,2*w-21,6,28,26,24)
 tile(x-w+5,yy,2*w-9,7,29,26,24)
 if(duo||wait){
 if(duo)char(x-13,yy+7,false,'sit',false)
 char(x+12,yy+7,true,'sit',true)
 
 }
}
function reeds(seed,sunset=true){
 for(let j=0;j<80;j++){
 let d=j%2==0?1:-1,x=d>0?R(n(j*73+seed)*95):320-R(n(j+seed*3)*89)
 let y=H-F(22*n(j+27)),h=F((6+25*rnd(j*64+3))*min(1,abs(x-160)/134)),u=R(5*sin(j+T*2))
 let c=sunset?[1,12,2,32][j%4]:[12,13,14,15][j%4]
 line(x,y,x+u,y-h,c,2)
 line(x,y,x+u-7,y-h/2,c,2)
 if(j%5==1){rect(x+u-1,y-h-5,3,6,24);px(x+u,y-h-6,29)}
 }
}
function beach(duo=false,wait=false){
 water(duo,0,duo?93:185,51)
 jetty(108)
 swings(159,125,duo,wait)
 if(duo){cat(207,122,true);if(T>19.65&&T<22.75){heart(160,84-R(s(T,19.65,22.775)*25)+R(sin(T*4)),1)}}
 // framing aspens, drifting leaves, pools of reflected sun
 for(let i of [1,-1]){
 let x=i==1?4:318
 line(x,167,x+9*i,13,0,15);line(x-1,152,x+8*i,14,24,7)
 line(x,63,x+36*i,8,1,6)
 for(let j=0;j<4;j++)bushes(x+R(i*22*j),R(15-j*6),24,j+63,duo?[0,1,12,13,14]:undefined)
 bushes(x+12*i,149,32,81,duo?[0,1,2,32,33]:undefined)
 bushes(x+49*i,158,24,19)
 }
 reeds(273,duo)
 for(let j=0;j<49;j++){
 let x=F(n(9+j)*320+3*sin(T*2+j)),y=F(111+n(j+561)*60+3*cos(T+j*6.28))
 if(x>92&&x<236)continue
 if(sin(T*4+j*3)>.13)px(x,y,duo?29:30)
 }
 for(let j=0;j<8;j++){let v=T*(15+n(12+j)*19)+j*84
 let x=mod(v*1.59+21*sin(T*1.85+j),336)-7,y=mod(v+8*cos(j+T),189)-4
 rect(x,y,3,1,duo?28:17);px(x+2,y-1,duo?27:16)}
 if(!duo&&wait){heart(198,63+R(sin(T*6)),1)}
}
function running(){
 let t=T-14,p=F(t*156),x=53+R(t*49)
 water(true,p,215,48)
 for(let i=0;i<=11;i++){
 let xx=i*36-36-p%36
 rect(xx,101,5,21,0);rect(xx+1,102,3,18,24);rect(xx,101,5,2,27);rect(xx-1,104,39,3,1);rect(xx,104,36,1,25);rect(xx-1,115,37,2,1)
 }
 rect(0,122,320,58,12);rect(0,131,320,18,26);rect(0,134,320,10,27)
 for(let j=0;j<144;j++){
 let xx=mod(F(n(89+j)*336)-p,336)-8
 let yy=122+F(n(j+388)*34)
 rect(xx,yy,1+F(n(j)*6),1,yy<131||yy>146?[13,15,16][j%3]:[26,28,25][j%3])
 }
 for(let i=0;i<5;i++){
 let xx=i*121-mod(p,121)-84
 tree(xx,127,81+(i%2)*5,i+784+F(p/121),true);lamp(xx+54,126,true)
 }
 let leap=sin(ph(t,1.08,1.79)*PI)
 for(let i=0;i<13;i++){
 let v=mod(t*3.4+i*.41,1)
 rect(x-9-v*24,137-5*sin(v*PI)-i%5,1+F((1-v)*4),1,i%3?30:26)}
 cat(x-36,139-R(15*sin(ph(t,1.33,1.953)*PI)),false,true)
 char(x,138-23*leap,false,'run',false,t)
 for(let j=0;j<10;j++){let xx=j*53-mod(F(p*1.69),53)-45
 bushes(xx,175,15+mod(j+F(p*1.69/53),3)*3,154+j+F(p*1.69/53))
 for(let k=0;k<5;k++)rect(xx+k*4,166-7*n(k+j),2,2,k%2?28:34)}
}


// Thumbnail is another draw of the same swings, with a tighter crop.
let postcard=null
function makeCard(){
 const old=buf,when=T;buf=new Uint8Array(W*H);T=2.2
 beach(false,false);const img=buf;buf=old;T=when;return img
}
function thumbnail(x,y,w,h){
 if(!postcard)postcard=makeCard()
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(x+i,y+j,postcard[(F(j*130/h)+8)*320+F(i*190/w)+65])
}
function dim(){
 const shade=[0,0,1,2,3,4,5,6,2,8,9,10,1,12,13,14,15,16,1,18,19,20,21,22,1,24,25,26,27,28,29,30,1,32,33,34,36,37,38]
 for(let j=0;j<buf.length;j++){let v=shade[buf[j]];buf[j]=(j+F(j/320))%2?v:shade[v]}
}
function post(){
 let d=T-6
 town(true);dim()
 const y=R((1-out(ph(d,0,.395)))*163)
 const x=22
 win(x,y+14,276,150)
 pin(40,34+y,1);brand(55,y+25,2)
 text('Рита делится местом',286-measure('Рита делится местом'),y+32,7)
 rect(30,46+y,260,1,0);rect(30,47+y,260,1,4)
 tile(32,y+55,114,92,7,3,5);thumbnail(34,y+57,110,88)
 pin(125+3*sin(T*2),y+77+2*sin(6*T),1)
 text('Качели у озера',156,60+y,30)
 text('Озерки',156,76+y,7)
 text('310 м',213,y+76,36)
 rect(201,y+78,2,2,6)
 const accept=d>2.65
 let yy=93+y
 round(153,yy,135,25,0)
 round(154,yy+1,133,22,accept?37:8)
 if(accept){round(155,yy+2,131,19,36);line(160,yy+10,164,yy+14,0,2);line(164,yy+14,171,yy+6,0,2)}
 else pointer(160,yy+11)
 text('Хочу сюда',180,yy+7,accept?0:31,1,false,!accept)
 if(!accept)text('Позвать друга',180,yy+38,6)
 else{let k=F((d-2.65)*36)
 text('Сохранено!'.slice(0,k),178,yy+38,29)
 for(let j=0;j<11;j++){let u=ph(d,2.65,3.396),an=j*.57
 if(u<1)star(164+cos(an)*(5+21*u),yy+11+sin(an)*(6+23*u),2.6*(1-u),31)}}
}
function cottage(x,y,i,sz=0){
 let w=18+sz,h=12+sz,c=[20,32,9,14,26][mod(i,5)],roof=[19,2,8,13,25][mod(i,5)]
 rect(x+2,y, w+2,3,12)
 tile(x,y-h,w,h+1,7,23,26)
 rect(x+w-6,y-h-10,3,6,24);rect(x+w-6,y-h-11,4,2,2)
 for(let j=0;j<7+F(sz/2);j++){
 let xx=x-2+F(j/2),yy=y-h+1-j
 rect(xx,yy,w+4-j,1,j===0?0:roof)
 if(j>0){rect(xx+1,yy,w-j,1,j%2?c:roof);px(xx+1,yy,23)}
 }
 rect(x+3,y-h-6-F(sz/2),w-6,1,1)
 rect(x+F(w/2)-1,y-6,4,7,24)
 rect(x+F(w/2),y-6,2,6,25);px(x+F(w/2),y-3,29)
 for(let o of [x+2,x+w-5]){rect(o,y-8,4,5,2);rect(o+1,y-7,2,3,i%3?10:29);px(o+1,y-7,7)}
}
function villageTree(x,y,i){
 let t=mod(i,5),base=t===1?[18,19,21,28]:t===3?[12,13,15,16]:[12,14,15,17]
 oval(x+2,y,6,2,13);rect(x-1,y-7,3,7,24)
 if(t===0){pine(x,y,20);return}
 for(let k=0;k<3;k++){
 let xx=x+[3,-3,0][k],yy=y-7-3*k
 oval(xx,yy,5,5,base[0]);oval(xx,yy-1,4,4,base[1]);oval(xx-1,yy-2,3,2,base[2]);rect(xx-2,yy-4,2,2,base[3]);px(xx+1,yy-3,base[3])
 }}
function curve(nodes,p){
 p=sat(p)*(nodes.length-1)
 let j=min(F(p),nodes.length-2);p-=j
 return [0,1].map(n=>R(nodes[j][n]*(1-p)+nodes[j+1][n]*p))
}
function road(nodes,portion,r,c,edge,dots=false){
 let last=curve(nodes,0)
 for(let i=0;i<=R(145*portion);i++){
 let [x,y]=curve(nodes,i/145)
 line(...last,x,y,c,r)
 if(dots&&i%7===0)rect(x-1,y-1,3,2,edge)
 last=[x,y]
 }}
function overworld(){
 let d=T-10,u=s(d,.19,3.79),advance=s(d,.34,3.58),p=R(u*118)
 const coast=x=>F(min(1,(x-160)/95)*(64+13*sin((x+20)*.048)+13*sin(.026*(x-70)))+min(0,x-253)*.11)
 buf.fill(15)
 for(let j=0;j<1200;j++){
 let xx=R(474*n(j))-p,yy=F(n(j+3128)*180)
 rect(xx,yy,2,1,j%3?16:14);px(xx+2,yy-1,16)
 }
 // Four blocks of town. The streetcar runs behind the metro.
 for(let i=0;i<3;i++){
 let x=25+i*70-p
 rect(x,0,9,180,4);rect(x+1,0,7,180,5)
 for(let j=0;j<34;j++)rect(x+4,j*6,1,3,6)
 }
 for(let j=0;j<3;j++){
 let y=52+j*51
 rect(0,y,172-p,8,4);rect(0,y+1,172-p,6,5)
 for(let i=0;i<24;i++)rect(i*7-p,y+4,3,1,6)
 }
 rect(0,40,164-p,9,2);rect(0,41,164-p,7,25)
 for(let x=0;x<165;x+=4)rect(x-p,41,2,7,24)
 for(let y of [42,46])rect(0,y,164-p,1,6)
 let tr=R(-47+59*d)-p
 if(tr<141){
 for(let q=0;q<2;q++){
 let x=tr+q*23
 tile(x,32,22,14,30,20,19)
 rect(x+2,34,18,3,29);rect(x+2,37,18,4,0)
 for(let i=0;i<4;i++)rect(x+3+i*4,37,3,3,11)
 for(let i=0;i<2;i++)rect(x+4+i*12,45,3,2,0)
 }}
 tile(136-p,26,30,22,6,3,2);round(139-p,30,24,17,0,4);rect(136-p,26,30,3,7)
 for(let j=0;j<4;j++)for(let i=0;i<6;i++){
 let x=[3,40,68,108,136,184][i],y=[34,91,144,191][j];if(i===4&&j===0)continue
 if(i===5&&j<1||j==1&&i==1)continue
 if(i===5||j===2&&i===4||mod(j*7+i,5)===0)villageTree(x+7-p,y-2,3+i+j)
 else cottage(x-p,y-2,i+j*7,j==1?3:0)
 }
 for(let i=0;i<320;i++){
 let h=coast(i+p)
 if(h<0)continue
 rect(i,0,1,h-1,9);rect(i,h-2,1,5,10);rect(i,h+2,1,1,7);rect(i,h+3,1,6,29)
 rect(i,h+9,1,5,28);rect(i,h+14,1,2,14)
 }
 for(let i=0;i<637;i++){
 let xx=F(n(i+9)*300)+178-p,yy=F(n(i*221)*175)
 if(xx+p>240&&yy>coast(xx+p)+17){rect(xx,yy,2,1,16);if(i%7==1)px(xx,yy,29)}
 if(xx+p>181&&yy<coast(xx+p)-4)rect(xx+2*sin(T*3+i),yy,4,1,i%4?10:11)
 }
 let boat=R(286+6*d)-p,fy=R(32+sin(5*T))
 line(boat-10,fy+2,boat+10,fy+2,11)
 rect(boat-7,fy-1,15,3,24);rect(boat-8,fy-2,17,2,21)
 rect(boat,fy-16,1,14,1)
 for(let j=0;j<10;j++){rect(boat-1-F(.65*j),fy-15+j,1+F(.65*j),1,7);rect(boat+2,fy-13+j,1+F(.53*j),1,29)}
 for(let j=0;j<11;j++)for(let i=0;i<21;i++){
 let x=i*15+154+R(4*n(i+276*j)),y=j*12+63
 if(y<coast(x)+28||x<208)continue
 if(y>99&&y<158&&x<244||x>266&&x<350&&y<142||x>347&&x<397&&y<112)continue
 if(n(i*95+j*78)>.18)villageTree(x-p,y,i+j*2)
 }
 for(let j=0;j<9;j++){rect(345-p,48+4*j,26,4,24);rect(346-p,48+4*j,24,3,27);px(349-p,48+4*j,29)}
 const roadPts=[[48,119],[97,119],[134,119],[156,141],[203,141],[227,117],[273,117],[300,90],[338,90],[358,70]].map(([x,y])=>[x-p,y])
 let len=out(ph(d,.013,3.618))
 road(roadPts,1,9,13);road(roadPts,1,7,29,28,true)
 road(roadPts,len,5,12);road(roadPts,len,3,36)
 let [lx,ly]=curve(roadPts,len)
 for(let i=0;i<11;i++){let th=i*2.25+T*3;star(lx+cos(th)*(3+12*n(i)),ly+sin(th)*9,1+sin(i+T*8),30)}
 for(let i=0;i<2;i++)tile(33-p+i*16,89,16,25,7,6,4)
 rect(30-p,91,36,7,2);rect(36-p,99,23,13,8);text('М',48-p,80,31,2,true)
 if(advance<.945)pin(358-p,51+sin(T*5)*2-19*s(advance,.81,.94),2)
 let [hx,hy]=curve(roadPts,advance)
 char(hx,hy,false,advance>0&&advance<1?'run':'idle',false,d*1.12)
 const end=advance>=1
 let label=end?'Пляж у метро':'Озерки'
 tag(label,9,9,30)
 if(advance>.9)glitter(213,22,67,61,24,33)
 else{win(242,9,69,22);pin(254,18);text('310 м',270,16,31)}
}

function choose(){
 beach(true);dim()
 const d=T-22.75,y=R(181*(1-out(ph(d,0,.276))))
 win(37,34+y,246,112)
 pin(77,y+63,2);brand(123,y+55,2)
 const label='Знаешь такое место?'
 text(label.slice(0,F(d*36)),160,y+88,31,1,true)
 const v=d>1.91
 round(86,106+y,149,25,0)
 round(87,107+y,147,22,v?36:8)
 if(v){
 line(99,118+y,102,121+y,0,2);line(102,121+y,108,113+y,0,2)
 glitter(75,90+y,152,45,19,3)
 }else pointer(96,118+y)
 text('Добавить место',121,114+y,v?0:30,1,false,!v)
}
function night(){
 ramp(0,170,[0,1,2,32,33,21,28])
 for(let i=0;i<118;i++){
 let x=F(n(i*5)*320),y=F(n(i*72+1)*119)
 let k=sin(T*3.1+i*34);px(x,y,k>0?5:3)
 if(k>.91&&i%4===0)star(x,y,1,31)
 }
 const tx=R((T-25.6)*189)
 if(tx<362){line(tx-35,tx*.21,tx,tx*.21+12,5);line(tx-12,tx*.21+8,tx,tx*.21+12,11);star(tx,tx*.21+12,2,31)}
 oval(39,31,13,13,29);oval(44,27,12,12,1)
 for(let row=0;row<2;row++){
 for(let i=-1;i<25;i++){
 let x=i*16-7*row,y=R(88+15*row+37*n(i+704+row)-abs(160-i*16)*.064)
 let c=row?1:3
 rect(x,y,18,151-y,c)
 rect(x+2,y-2,9,3,c);rect(x+5,y-6,1,5,c)
 if(i%3==1)oval(x+7,y-1,5,4,c)
 for(let j=0;j<4;j++)for(let k=0;k<8;k++){
 let v=n(j*63+i*93+k*87)
 if(v>.44)rect(x+2+j*4,y+4+k*5,2,2,v>.74?(row?28:22):33)
 }
 }}
 for(let i of [19,295]){rect(i-4,86,9,61,1);rect(i-3,79,7,10,1);oval(i,78,3,4,0);line(i,61,i,80,0);px(i,60,28);rect(i-1,80,3,6,27)}
 rect(0,137,320,43,0)
}
const glyphs=[
 ['###........###','####......####','#####....#####','##.##....##.##','##..##..##..##','##..######..##','##...####...##','##....##....##','##..........##','##..........##','##..........##','##..........##'],
 ['..######..','.########.','###....###','##......##','##########','##########','##........','###....###','.########.','..######..'],
 ['..######..','.########.','###....###','##......##','##........','##........','##......##','###....###','.########.','..######..'],
 ['##########','##########','....##....','....##....','....##....','....##....','....##....','....##....','....##....','....##....'],
 ['..######..','.########.','###....###','........##','..########','.#########','###.....##','###....###','##########','.#####..##']
]
function bigLetter(x,y,id){
 const g=glyphs[id],z=3
 for(let k=0;k<5;k++)for(let j=0;j<g.length;j++)for(let i=0;i<g[j].length;i++){
 if(g[j][i]!='#')continue
 let u=x+i*z,v=y+j*z
 if(k==0)rect(u-3,v-3,z+6,z+9,0)
 if(k==1)rect(u-1,v+2,z+2,z+3,8)
 if(k==2)rect(u,v+1,z,z+2,9)
 if(k==3)rect(u,v,z,z,j<g.length*.52?31:j<g.length*.83?30:29)
 if(k==4&&g[j-1]?.[i]!='#')rect(u,v,z,1,31)
 }
}
function dash(x,y,angle,c,thickness=3){
 let u=R(cos(angle)*5),v=R(sin(angle)*5)
 line(x-u,y-v,x+u,y+v,0,thickness+2)
 line(x-u,y-v,x+u,y+v,c,thickness)
 line(x-u,y-v-1,x+u,y+v-1,38)
}
function finish(){
 const t=T-25.5,u=s(t,0,1.595),hop=ph(t,1.341,2.486)
 night()
 function pt(x,off){let y=148+(1-u)*(19*sin(x*.023+1)+.124*(178-x))
 return [R(x),R(y+off)]}
 let mark
 for(let j=0;j<18;j++){
 let l=j*21-12,k=ph(t,-.21+j*.092,.145+j*.092)
 if(k<=0)continue
 let shift=R(67*(1-k)**2)
 for(let x=l;x<l+21;x++){
 let [xx,y]=pt(x,shift)
 rect(xx,y-17,1,35,0)
 rect(xx,y-15,1,30,3)
 rect(xx,y-12,1,24,2)
 rect(xx,y-12,1,1,6);rect(xx,y+11,1,1,6)
 rect(xx,y-18,1,2,j%2?7:21);rect(xx,y+15,1,2,j%2?21:7)
 if(j!=12&&x-l>4&&x-l<16)rect(xx,y-1,1,3,30)
 }
 if(j===12)mark=pt(250,shift)
 }
 if(t<1.6){
 let xx=R(-58+t*276)
 for(let i=0;i<4;i++){let [x,y]=pt(xx-8*i,9);star(x,y+3*R(sin(i+T*9)),2,29)}
 }
 let x=68
 for(let j=0;j<5;j++){
 let k=ph(t,.295+j*.161,.807+j*.161)
 let v=R(74-([36,30,30,30,30][j])-(1-k)**2*95+4*sin(PI*k))
 if(j===4&&t>2.486)v+=R(4*sin((t-2.486)*27)*Math.exp(-8*(t-2.486)))
 if(k>0)bigLetter(x,v,j)
 x+=glyphs[j][0].length*3+5
 }
 const ax=236,ay=33
 if(mark){
 let arc=sin(hop*PI),x=R(mix(mark[0],ax,hop)-34*arc),y=R(mix(mark[1],ay,hop)-59*arc-5*max(0,sin((t-2.486)*22))*Math.exp(-6*max(0,t-2.486))*(hop===1?1:0))
 if(hop>0&&hop<1)for(let i=0;i<18;i++){
 let j=max(0,hop-n(i)*.27)
 let xx=R(mix(mark[0],ax,j)-34*sin(j*PI)+(n(i+73)-.5)*12),yy=R(mix(mark[1],ay,j)-59*sin(j*PI)+8*(n(i*32)-.5))
 star(xx,yy,i%3?1:2,i%2?37:30)
 }
 dash(x,y,(TAU-.95)*ease(hop),36,5)
 }
 if(t>2.48){
 let v=ph(t,2.48,3.151)
 if(v<1)for(let i=0;i<12;i++){
 let an=i*TAU/12
 star(ax+cos(an)*(9+21*out(v)),ay+sin(an)*(9+17*out(v)),3*(1-v),i%3===0?36:29)}
 let dy=R(87*(1-out(ph(t,2.546,2.889))))
 round(55,87+dy,211,38,0,4)
 round(56,88+dy,209,36,2,3)
 text('Добавь своё место',160,93+dy,31,1,true)
 text('mesta.city',160,102+dy,36,2,true)
 }
 glitter(44,12,227,71,11,83)
}
const mix=(a,b,u)=>a+(b-a)*u

export function engine(ctx){
 const native=document.createElement('canvas');native.width=320;native.height=180
 const nq=native.getContext('2d',{alpha:false}),img=nq.createImageData(W,H),pix=new Uint32Array(img.data.buffer)
 return (i)=>{
 frame=i;T=i/60
 buf.fill(0)
 if(T<2)town();else if(T<4)beach(false,true);else if(T<6)town(true);else if(T<10)post();else if(T<14)overworld();else if(T<17)running();else if(T<22.75)beach(true);else if(T<25.5)choose();else finish()
 conversation()
 let size=1
 for(let a of [2,4,6,10,14,17,22.75,25.5]){
 let k=abs(T-a);if(k<.133)size=max(size,[1,2,3,5,8][F((1-k/.134)*4.91)])
 }
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 let index=buf[size==1?y*320+x:F(y/size)*size*320+F(x/size)*size]
 pix[y*320+x]=lut[index]
 }
 nq.putImageData(img,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(native,0,0,1920,1080)
 }
}

