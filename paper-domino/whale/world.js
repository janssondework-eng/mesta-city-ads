// Места́. 320x180 indexed screen, 6x nearest-neighbour master.
const W=320,H=180, {round:R,floor:F,min,max,sin,cos,abs,sqrt,PI}=Math
const TAU=2*PI, sat=x=>max(0,min(1,x)),ph=(t,a,b)=>sat((t-a)/(b-a)),ease=x=>x*x*(3-2*x),s=(t,a,b)=>ease(ph(t,a,b)),out=x=>1-(1-x)**3,mod=(x,d)=>(x%d+d)%d
const rnd=i=>{let v=sin(i*42.312+11.753)*41757;return v-F(v)}
const pack=h=>0xff000000|(parseInt(h.slice(4),16)<<16)|(parseInt(h.slice(2,4),16)<<8)|parseInt(h.slice(0,2),16)
// 00 ink, 1..7 cool ramps, 8..11 azure, 12..17 leaf, 18..23 rose, 24..31 honey, 32..35 iris, 36..38 protected marker
const hex=('14132e 242046 312e5c 444576 62689e 949dcb cad9ed fff8ee '+
 '2d60a1 388bc7 65c4e7 aff1ec 163f52 176162 1c8880 40b070 8bd55b d5ee82 '+
 '552248 8f3255 d84559 f97068 ff9991 ffc8ae 67384a 9f4f43 cd7050 f0934f ffc04e ffe484 fff2b6 fffdfb '+
 '523987 9254ba e887be ffc8e3 a3e635 5ca624 e3ff97 203f81 256bd8 25b6db 5be9eb b6fff9 542953 9a4655 ba5858 f0876c f9ab7c').split(' ')
const lut=hex.map(pack), bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
const ids=(x,y)=>(x&3)+((y&3)<<2)
const mix=(a,b,k)=>a+(b-a)*k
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


// Series sprite rig: Rita, Max and the ginger cat. Portraits use the sprite silhouettes and a second pass for expressions.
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
function dim(){
 const shade=[0,0,1,2,3,4,5,6,2,8,9,10,1,12,13,14,15,16,1,18,19,20,21,22,1,24,25,26,27,28,29,30,1,32,33,34,36,37,38,2,39,40,41,42,18,44,45,46,47]
 for(let j=0;j<buf.length;j++){let v=shade[buf[j]];buf[j]=(j+F(j/320))%2?v:shade[v]}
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

// Pixel hulls are scan-converted on the same integer grid as the character sprites.
function poly(pts,c){
 let y0=max(0,F(min(...pts.map(v=>v[1])))),y1=min(179,R(max(...pts.map(v=>v[1]))))
 for(let y=y0;y<=y1;y++){
 let cuts=[]
 for(let j=0;j<pts.length;j++){
 let [x,a]=pts[j],[xb,b]=pts[(j+1)%pts.length]
 if((a<=y&&y<b)||(b<=y&&y<a))cuts.push(x+(xb-x)*(y-a)/(b-a))
 }
 cuts.sort((a,b)=>a-b)
 for(let j=1;j<cuts.length;j+=2)rect(R(cuts[j-1]),y,R(cuts[j])-R(cuts[j-1])+1,1,c)
 }}
function ring(x,y,r,h,c){
 if(h<=0||r<1)return
 for(let j=-r;j<=r;j++){
 let f=R(h*sqrt(1-j*j/r/r))
 if(abs(j)>r*.72&&n(j+17)>.68)continue
 px(x+j,y-f,c);px(x+j,y+f,c)
 }}
function spout(x,y,q,a){
 let z=ph(a,0,1.31)
 if(z===0||z>=1)return
 for(let i=0;i<38;i++){
 let k=ph(z,i%5*.03,.79+.21*n(i))
 let dx=(i%2?1:-1)*q*(6+17*n(87+i))*k**1.54
 let dy=q*(-(29+13*n(i*735))*sin(k*PI)+k*3)
 if(k>0&&k<1)rect(x+dx,y+dy,1+(i%3===0?1:0),i%4?2:4,[7,42,10,43][i%4])
 }
}
function leviathan(x,y,z=1,beat=0,paint=false,mirror=false){
 const step=paint?.8:F(beat*10)*.1,phase=step*3.1
 const L=mirror?-1:1, bend=u=>R(sin(phase+u*.026)*14*max(0,(22-u)/90)**1.85)
 const X=u=>R(x+L*u*z),Y=(u,v)=>R(y+z*(v+bend(u)))
 const pt=(u,v)=>[X(u),Y(u,v)]
 const hull=(a,c)=>poly(a.map(([u,v])=>pt(u,v)),c)
 const stroke=(a,c,k=1)=>{for(let i=1;i<a.length;i++)line(...pt(...a[i-1]),...pt(...a[i]),c,k)}
 // Flukes, far pectoral fin and dorsal crest.
 hull([[-60,0],[-70,-10],[-83,-12],[-91,-18],[-89,-10],[-85,-4],[-76,1],[-88,7],[-96,16],[-84,16],[-75,13],[-67,7],[-58,3]],0)
 hull([[-63,1],[-71,-8],[-82,-10],[-89,-15],[-85,-6],[-73,1],[-85,9],[-92,14],[-80,13],[-69,7]],40)
 stroke([[-89,-15],[-82,-10],[-71,-8],[-63,0],[-78,11],[-92,14]],42)
 stroke([[-87,-11],[-80,-7],[-70,-5]],41)
 hull([[39,12],[23,14],[28,22],[36,29],[51,36],[44,23]],0)
 hull([[39,14],[27,14],[32,24],[47,32],[41,22]],40)
 hull([[-18,-9],[-26,-17],[-16,-16],[-5,-12],[4,-6]],0)
 hull([[-18,-8],[-23,-15],[-16,-14],[-5,-10],[4,-4]],41)
 // Shape through a set of transverse sections. Light travels over the back.
 let knots=[[-65,3,3],[-51,4,0],[-38,6,-3],[-24,9,-4],[-8,15,-3],[7,20,-2],[23,24,0],[44,25,0],[62,23,0],[76,19,0],[85,13,1],[89,6,0],[90,1,0]]
 let j=0
 for(let u=-65;u<=90;u+=1/max(1,z)){
 while(j<knots.length-2&&knots[j+1][0]<u)j++
 let [a,h,b]=knots[j],[aa,hh,bb]=knots[j+1],k=ph(u,a,aa),height=mix(h,hh,k),cy=mix(b,bb,k)
 let top=Y(u,cy-height),bot=Y(u,cy+height),xx=X(u)
 let mouth=Y(u,cy+(.6-.57*ph(u,-12,79))*height+2*sin((u-27)*.053))
 let light=Y(u,cy-height*.56),deep=Y(u,cy-height*.16)
 rect(xx,top-1,1,bot-top+3,0)
 for(let yy=top;yy<=bot;yy++){
 let c=yy<light?40:yy<deep?39:39
 if(yy<=top+z*2)c=42
 else if(yy<light-2)c=41
 else if(yy<light+3&&bayer[ids(xx,yy)]<(light+3-yy)*2)c=41
 else if(yy<deep+4&&bayer[ids(xx,yy)]<(deep+4-yy)*2)c=40
 if(yy>=mouth){
 c=yy>bot-z*4?10:yy>bot-z*9?43:7
 if(u>33&&yy>=mouth+1&&yy<=bot-z*2){
 let v=(yy-mouth)/z,fold=mod(R(u+v*.45+.009*v*v),6)
 if(fold===0)c=10
 }
 if(yy==mouth&&u>45)c=0
 }
 px(xx,yy,c)
 }
 }
 stroke([[-49,-2],[-29,-11],[-19,-14]],43)
 stroke([[19,-23],[32,-24],[45,-24],[55,-23]],7)
 stroke([[67,-20],[76,-18],[82,-14]],43)
 // A constellation and drifting freckles.
 let dots=[[-35,-5],[-17,-6],[-6,-2],[10,-12],[27,-7],[39,-14],[50,-11]]
 stroke(dots,40)
 for(let [u,v]of dots)star(...pt(u,v),1+(u===10||u===39?1:0),u===10||u===39?29:43)
 for(let i=0;i<48;i++){
 let a=F(100*n(i+641))-26,b=R((n(i+166)-.61)*min(21,8+.23*(a+26)))-3
 if(a>38&&b>0||a>59&&b<-15)continue
 rect(...pt(a,b),i%5===0?2:1,1,[10,43,41,40][i%4])
 }
 // Smiling eye, rosy cheek.
 let eye=pt(54,-2)
 if(paint||mod(step,3.2)<2.9){
 oval(...eye,4*z,4*z,41);oval(eye[0],eye[1]+z,3*z,3*z,0)
 oval(eye[0]+L*z,eye[1],max(1,z),max(1,z),31);px(eye[0]-L*z,eye[1]+3*z,11)
 }else stroke([[50,-1],[53,-3],[56,-2],[57,-1]],0,2)
 stroke([[60,1],[66,0]],22,2)
 stroke([[75,0],[83,-1],[88,-3]],0)
 // Near fin follows the body half a beat later.
 let v=R(5*sin(phase+.61))
 hull([[16,6],[27,11],[17,25+v],[5,32+v],[-7,35+v],[-19,34+v],[-13,26+v],[2,13]],0)
 hull([[16,6],[25,10],[14,25+v],[0,31+v],[-15,33+v],[-10,25+v],[4,13]],40)
 hull([[15,8],[6,22+v],[-14,32+v],[-10,25+v],[4,13]],41)
 stroke([[22,13],[15,23+v],[2,29+v],[-14,33+v]],43)
 stroke([[7,14],[-5,24+v],[-10,29+v]],42)
 star(...pt(11,17+v*.6),2,30)
}

function dusk(t,dx=0){
 ramp(0,123,[0,1,39,32,33,34,22,28,30])
 for(let i=0;i<94;i++){
 let x=mod(F(n(i+17)*320)-dx,320),y=F(n(i+102)*84)
 if(n(819+i)>.75&&sin(t*3+i*8)>.69)star(x,y,1+(i%7===0?1:0),i%5?7:29)
 else px(x,y,i%3?6:11)
 }
 let cx=245-R(dx*.1)
 for(let r=43;r>25;r-=6)glow(cx,54,r,34)
 oval(cx,54,25,25,29);oval(cx,53,24,24,30)
 for(let i=0;i<20;i++){let x=cx+R((n(i*54)-.5)*34),y=54+R((n(i*874)-.5)*31);rect(x,y,2,1,29)}
 for(let j=0;j<15;j++){
 let x=mod(F(n(333+j)*424-67-dx*.53-t*1.93),424)-52,yy=R(42+n(j+71)*54)
 let c=yy<66?32:34
 for(let k=0;k<8;k++){
 let w=F(10*n(k+j*27)+6),v=F(5*n(53+k+j*17)+1)
 oval(x+k*7,yy-v,w,v,c)
 rect(x+k*7-w,yy,w*1.8,1,22)
 }
 rect(x+15,yy+3,33,1,yy<66?33:23)
 }
}
function cityscape(shift=0,base=112){
 for(let f=0;f<2;f++)for(let j=-1;j<21;j++){
 let id=j+F(shift/18)+f*238,x=j*18-R(mod(shift,18)),b=base-3+(f?3:-4)
 let h=F(n(id+121)*11)+8,y=b-h,c=f?2:32
 rect(x,y,19,h+1,c);rect(x+3,y-2,11,3,c);rect(x+2,y-5,3,7,c)
 line(x,y,x+10,y-4,c);line(x+10,y-4,x+18,y,c)
 for(let k=0;k<4;k++)for(let row=0;row<2;row++)if(n(id*36+row+4*k)>.37)rect(x+1+4*k,y+2+row*5,2,3,f?k%2?28:22:34)
 }
 rect(0,base-3,320,4,1);rect(0,base,320,1,27)
}
function isaac(x,y){
 rect(x-24,y-15,49,15,2);rect(x-25,y-15,51,2,0)
 for(let j=-4;j<=4;j++){rect(x+5*j-1,y-12,3,11,4);rect(x+5*j-1,y-11,1,9,22)}
 for(let k=0;k<8;k++)rect(x-17+k*2,y-15-k,35-k*4,1,k===6?28:3)
 for(let i of [-1,1]){
 let u=x+i*20
 rect(u-3,y-21,7,8,1);oval(u,y-22,3,4,26);rect(u-3,y-22,7,3,1)
 rect(u,y-31,1,6,28);rect(u-1,y-29,3,1,28)
 }
 for(let j=-3;j<=3;j++){rect(x+j*3-1,y-30,3,11,1);rect(x+j*3-1,y-30,1,9,27)}
 oval(x,y-31,11,12,24);oval(x+1,y-32,10,11,27);oval(x+3,y-33,7,9,28)
 for(let j=-2;j<=2;j++)line(x+j*4,y-32,x+j*2,y-41,25)
 rect(x-12,y-32,25,3,1);rect(x-11,y-32,22,1,28)
 rect(x-2,y-45,5,4,24);oval(x,y-46,2,2,28);rect(x,y-52,1,6,29);rect(x-1,y-50,3,1,29)
}
function spire(x,y){
 rect(x-14,y-6,29,6,1)
 for(let i=0;i<4;i++){let w=10-2*i
 rect(x-w,y-7*i-12,w*2+1,8,2);rect(x-w,y-7*i-13,w*2+1,2,1)
 for(let j=-1;j<=1;j++)rect(x+j*3,y-7*i-10,1,3,27)
 }
 oval(x,y-35,3,4,25)
 poly([[x-3,y-37],[x,y-67],[x+3,y-37]],26)
 line(x,y-35,x,y-70,29);star(x,y-70,1,30)
}
function bridge(t){
 let lift=.51+.19*sin(t*.59)
 for(let i of [-1,1]){
 let x=160+i*75,b=116,dx=-i
 rect(i<0?0:235,108,85,7,0);rect(i<0?0:235,108,85,1,28)
 for(let k=0;k<4;k++){
 let u=x+i*(13+k*22);rect(u,102,2,8,1);rect(u-1,102,4,2,29);px(u,101,31)
 }
 let end=x+dx*R(cos(lift)*65),ye=b-R(sin(lift)*65)
 let at=u=>[R(mix(x,end,u)),R(mix(b-4,ye-4,u))]
 line(...at(0),...at(1),0,3)
 for(let j=0;j<10;j++){
 let [a,v]=at(j/10),[e,q]=at((j+1)/10)
 let th=R(5+3*sin(j*.36))
 line(a,v,e,q+th,1,2);line(e,q+th,e,q,1,2);line(a,v+th,e,q+th,1,2)
 rect(a,v-3,2,2,29)
 }
 line(x,b-6,end,ye-6,26);line(x,b-7,end,ye-7,29)
 rect(x-11,111,23,9,0);rect(x-10,113,21,5,3);rect(x-9,114,19,1,5)
 for(let j of [-7,6]){rect(x+j,100,2,15,1);rect(x+j-1,99,4,4,29);star(x+j,100,1,31)}
 }}
function neva(y,t,dx=0){
 let saved=buf.slice()
 for(let j=y;j<180;j++){
 let k=j-y
 for(let i=0;i<320;i++){
 let xx=R(i+sin(k*1.62+2*t+i*.047)*(.8+.117*k)+sin(t*3.1+k*.78)*2)
 let v=saved[max(0,y-1-R(k*.77))*320+mod(xx,320)]
 buf[j*320+i]=v==29||v==28||v==27?27:v<=4||v===32?1:v===33?32:v===34?33:39
 }}
 for(let j=0;j<380;j++){
 let a=n(j*496),u=R(mod(339*n(218+j)-dx+sin(t*2+j)*3,341))-11,v=R(y+a*(180-y))
 rect(u,v,1+F(n(j+178)*8),1,[3,39,8,4,32][j%5])
 }
 for(let j=0;j<72;j++){
 let u=F(n(j+9)*5),l=[27,86,163,232,288][u]
 rect(l+sin(8*j+t*4)*7,y+mod(j*6.71,60),R(n(124+j)*8)+1,1,j%2?21:28)
 }}
function ship(x,y,t){
 y+=R(sin(4*t));poly([[x-21,y-5],[x+24,y-5],[x+19,y+1],[x-17,y+1]],0)
 rect(x-17,y-9,33,5,6);rect(x-15,y-13,17,5,1)
 rect(x-20,y-5,42,1,21);for(let i=0;i<7;i++)rect(x-14+i*4,y-8,3,2,i%2?28:30)
 rect(x-1,y-22,1,10,1);rect(x-1,y-22,6,3,21)
 rect(x-27,y+2,49,1,10)
}
function magic(x,y,z,t){
 for(let i=0;i<48;i++){
 let u=mod(i*2.479+t*.43,1),v=R(y+z*((n(i+15)-.5)*56+9*sin(i+t*2)))
 let dx=R(x-z*(59+u*137))
 if(i%5==0)star(dx,v,2*(1-u),30);else if(i%4==0)ring(dx,v,3,3,42);else rect(dx,v,1+F(6*(1-u)),1,i%3?11:34)
 }
 for(let i=0;i<3;i++){let u=F(t*10)/10
 let a=R(x+z*(82+i*13)),b=R(y+z*(-18+sin(i+u*4)*3+i*5))
 oval(a,b,3,1,30);line(a-5,b+(F(u*10)%2?1:-1),a-2,b,28)}
 leviathan(x,y,z,t)
}
function harbour(){
 let t=T
 dusk(t);cityscape(0,114);isaac(36,114);spire(283,114)
 magic(R(91+t*43),R(48+sin(t*1.92)*5),.94,t)
 spout(91+t*43+34,25+sin(t*1.92)*5,.68,t-.96)
 bridge(t);neva(120,t);ship(124+t*17,127,t)
 tag('Санкт-Петербург',8,7,30)
}

function parasol(x,y,red=false){
 let edge=red?18:24,shade=red?19:26,lit=red?21:28,top=red?23:30
 line(x,y,x,y+21,0,2);line(x,y,x,y+21,29)
 for(let i=-21;i<=21;i++){
 let h=F(12*sqrt(1-(i/22)**2)),p=F(2.5*abs(cos(i*.22)))
 rect(x+i,y-h,1,h+p,0)
 rect(x+i,y-h+1,1,h+p-2,i<-12?lit:abs(i)<7?lit:i>14?shade:top)
 px(x+i,y-h+p-1,shade)
 }
 rect(x,y-14,2,3,edge);rect(x-6,y-10,5,1,7)
}
function wet(t,amount=1,ground=122){
 for(let j=0;j<93*amount;j++){
 let a=j*47+18,b=mod(n(a+8)*193+t*(94+n(a)*102),194)
 let x=mod(n(j+713)*340-b*.31,340)-9
 if(b<180)line(x,b,x-1,b+3,j%4?5:10)
 if(j%3==0){let f=mod(t*1.54+n(j+71),1)
 if(f<.36)ring(n(j+18)*320,ground+n(j+275)*(180-ground),1+R(10*f),1,6)}
 }}
function rostral(x,y){
 rect(x-12,y-11,25,11,0);rect(x-11,y-10,23,7,3);rect(x-13,y-12,27,3,2)
 for(let i=0;i<64;i++){
 let w=F(5.5+i*.05)
 rect(x-w,y-76+i,2*w+1,1,18);rect(x-w+1,y-76+i,2*w-3,1,20);rect(x-2,y-76+i,3,1,21)
 }
 for(let j=0;j<4;j++)for(let d of [-1,1]){
 let yy=y-65+j*14
 poly([[x+5*d,yy],[x+10*d,yy],[x+14*d,yy-5],[x+11*d,yy+4],[x+4*d,yy+6]],0)
 line(x+6*d,yy+1,x+11*d,yy+1,14,2);line(x+6*d,yy+3,x+11*d,yy+2,13)
 px(x+12*d,yy-2,28);rect(x-5,yy+1,10,1,18);oval(x,yy+1,2,2,25);px(x,yy,28)
 }
 for(let j of [-78,-75,-16]){rect(x-8,y+j,17,3,1);rect(x-7,y+j,15,1,27)}
 rect(x-6,y-82,13,5,2);rect(x-7,y-83,15,2,13);rect(x-4,y-87,9,5,1);rect(x-8,y-89,17,3,0)
 rect(x-6,y-89,13,1,27)
}
function curb(t,p,cut=120){
 rect(0,cut,320,180-cut,2)
 for(let i=0;i<10;i++){
 let y=cut+7*i
 for(let j=-1;j<16;j++){
 let x=j*25+12*(i%2)-mod(p,25),id=j+F(p/25)+i*73
 let c=[3,3,4,3,2][F(n(id)*5)]
 rect(x,y,24,6,c);rect(x+1,y,22,1,c===3?4:5);rect(x+2,y+2,4,1,4)
 }}
 for(let j=0;j<17;j++){
 let x=mod(j*53-p,371)-20,y=cut+n(j)*54
 oval(x,y,13,2,39);rect(x-7+sin(t*3+j)*4,y,11,1,j%2?34:10)
 }
}
function race(rita){
 let t=T-(rita?21.5:6.5),p=R(t*115),x=R(mix(34,255,s(t,-.25,rita?2.75:3.26)))
 dusk(t,17*t);cityscape(28*t,91);isaac(105-24*t,91);spire(266-24*t,91)
 neva(94,t,p*.25);ship(175-16*t,101,t)
 let k=R(p*.7)
 for(let j=-2;j<19;j++){
 let x=j*20-mod(k,20)
 rect(x,105,3,13,1);rect(x-1,104,5,2,3)
 for(let a=1;a<4;a++){rect(x+5*a,107,1,11,1);px(x+5*a,109,27)}
 line(x+2,108,x+10,115,2);line(x+10,115,x+19,108,2)
 }
 rect(0,105,320,2,0);rect(0,105,320,1,27)
 rect(0,116,320,5,0);rect(0,117,320,2,4)
 for(let j=0;j<6;j++){
 let xx=109*j+13-k
 if(j==2)rostral(xx,120);else lamp(xx,119,true)
 }
 curb(t,p,121)
 let b=(rita?10:0)+R(18*sin(ph(t,.92,1.56)*PI))
 let fx=x-33,fy=136-R(12*sin(ph(t,1.1,1.72)*PI))
 if(!rita)cat(fx,fy,false,true)
 for(let j=0;j<14;j++){
 let k=mod(t*2.7+j*.283,1)
 rect(x-6-k*25,135-sin(PI*k)*(3+j%7),2,1,j%3?11:6)
 }
 if(rita)parasol(x+11,134-b-38+F(t*10)%2)
 char(x,134-b,rita,'run',false,t*1.2)
 if(rita){
 line(x+11,134-b-38,x+9,134-b-16,0,2);line(x+11,134-b-38,x+9,134-b-16,27)
 rect(x+7,134-b-18,4,3,23)}
 if(!rita){let g=R(566-p)
 rect(g-3,93,6,36,0);tile(g-15,84,38,15,7,8,2)
 rect(g-10,90,20,3,30);for(let i=0;i<6;i++)rect(g+9+i,86+i,1,11-i*2,30)
 pin(g,68+sin(T*5)*3,1)
 }
 wet(t,rita?.32:1)
 for(let j=0;j<6;j++){
 let xx=j*140+15-mod(F(p*1.63),140)
 bushes(xx,179,19,j+235+F(p*1.63/140),[0,1,12,13,14])
 for(let j=0;j<140;j+=4){let a=xx-20+j,y=144+R(14*sin(PI*j/140));rect(a,y,5,2,0);px(a+1,y,4)}
 rect(xx-21,139,3,39,0);rect(xx-22,140,5,2,4)
 }
 tag(rita?'Рита':'Васильевский остров',8,8,30)
}
function litwindow(x,y,z=1,c=29,bars=true){
 const w=17*z,h=27*z
 rect(x-2,y-2,w+4,h+5,44);rect(x-2,y-3,w+4,h+3,48)
 tile(x,y,w,h,4,1,2)
 let cl=c===29?27:c===22?21:8
 rect(x+2,y+2,w-4,h-4,cl);rect(x+4,y+2,w-7,h-6,c)
 rect(x+3,y+3,w-7,1,7);rect(x+3,y+3,1,h-8,6)
 rect(x+5,y+h-6,5,4,cl)
 if(bars){rect(x+w/2,y,2,h,1);rect(x,y+7*z,w,2,1)}
 rect(x-3,y+h,6+w,3,24);rect(x-3,y+h,6+w,1,23)
}
function masonry(x,y,w,h){
 rect(x,y,w,h,46)
 for(let j=0;j<h;j+=5){
 for(let i=0;i<w+6;i+=12){
 let xx=i-6*F((j%10)/5),k=n(85*j+i)
 let c=k>.85?47:k>.6?45:46
 rect(x+max(0,xx),y+j,min(11+min(0,xx),w-xx),4,c)
 if(k>.76)rect(x+max(0,xx),y+j,min(10+min(0,xx),w-xx),1,48)
 if(k>.88)rect(x+max(0,xx)+2,y+j+2,3,1,46)
 }}
}
function pipe(x,y,h){
 rect(x-1,y,8,h,24);rect(x,y,5,h,1);rect(x+1,y,3,h,4);rect(x+1,y,1,h,6)
 for(let i=9;i<h;i+=37){rect(x-1,y+i,7,4,1);rect(x,y+i,5,1,5)}
}
function alley(){
 let d=T-9.5,p=R(19*s(d,0,3))
 masonry(0,0,320,100)
 for(let x of [3,37,236,271,305])for(let y of [-8,39])litwindow(x-p,y,1,y<0?29:8)
 for(let k=0;k<2;k++){
 let x=135+k*14-p
 tile(x,28,14,47,24,27,25);rect(x+2,31,9,27,18);rect(x+2,61,9,9,44)
 for(let j=0;j<2;j++)rect(x+3+j*4,32,3,23, j==k?28:27)
 }
 rect(0,76,320,15,44);rect(0,76,320,2,24);rect(0,78,320,1,47)
 for(let k=0;k<4;k++){rect(124-p-k*3,74+k*4,49+k*6,5,3);rect(124-p-k*3,74+k*4,49+k*6,1,6)}
 pipe(69-p,0,91);pipe(211-p,0,91)
 for(let j=0;j<5;j++){
 let x=F(j*60-p)
 line(x-60,4+F(5*sin(j-1)),x,4+F(5*sin(j)),1)
 rect(x,4+F(5*sin(j)),2,4,0);oval(x+1,10+F(5*sin(j)),2,3,30)
 }
 curb(d,p,91)
 for(let x of [87,188,273]){
 bushes(x-p,84,13,x,[0,12,13,14,16]);tile(x-12-p,86,26,10,48,26,24)
 }
 let cx=191-p
 oval(cx,118,63,12,2);oval(cx,117,61,11,9);oval(cx+3,117,58,9,10)
 for(let j=0;j<24;j++)rect(cx-42+R(n(j*74)*75),111+n(j+165)*13,3+n(35*j)*12,1,j%2?11:9)
 ring(cx+14,117,R(mod(T*13,15)),R(mod(T*13,15)*.27),31)
 let k=s(d,0,1.05),xx=R(44+k*61)-p
 char(xx,117,false,k<1?'run':'idle',false,d)
 cat(R(260-41*s(d,.4,2.4))-p,108,true,d>.4&&d<2.34)
 if(k==1){round(xx-6,64+F(sin(T*4)),14,14,0);round(xx-5,65+F(sin(T*4)),12,12,7);text('?',xx+1,67+F(sin(T*4)),19,1,true,false)}
 for(let i=0;i<2;i++){
 let x=i?300:0
 for(let j=0;j<8;j++){rect(x-8,j*19,28,19,0);rect(x-6,j*19+2,22,15,1)}
 }
 bushes(7,7,34,441,[0,1,2,12,13]);bushes(303,5,36,79,[0,1,12,13,14])
 wet(d,.45,90)
}

function critter(x,y,f=1){
 for(let d of [-1,1]){let h=n(d+x)*2;line(x,y,x+d*3,y-3-h,17)}
 rect(x-1,y,2,2,13)
}
function yard(t,final=false){
 // North wall, cornices and downpipes. The painted whale holds its pose.
 masonry(0,0,320,103)
 for(let x of [1,28,270,296]){
 rect(x-4,0,2,98,45);for(let y of [6,53])litwindow(x,y,1,x===28?22:29)
 }
 for(let x of [52,260])pipe(x,0,100)
 rect(0,94,320,8,44);rect(0,93,320,1,24)
 let k=final?s(t,.06,1.3):0
 for(let j=0;j<20;j++){
 let a=n(j+90)*TAU,u=158+cos(a)*(79+n(j+43)*27),v=45+sin(a)*(32+n(j+42)*13)
 if(j%3==0)star(u,v,2,30);else ring(u,v,2,2,43)
 }
 for(let j=0;j<4;j++){
 let a=81+51*j
 line(a,89,a+4,84,29);line(a+4,84,a+9,89,29);line(a+9,89,a+14,84,29)
 }
 leviathan(157,47,.88,.8,true)
 // Paint marks between individual bricks
 for(let i=0;i<148;i++){
 let x=F(80+n(i*66)*145),y=F(20+n(i+416)*38)
 if(n(i+614)>.4&&buf[y*320+x]===39)px(x,y,40)
 }
 if(final){
 dusk(t)
 cityscape(0,100)
 spire(257,99);isaac(61,99)
 for(let i of [0,275]){
 masonry(i,0,45,103)
 for(let y of [7,54])litwindow(i+14,y)
 }
 magic(141+17*t,55-14*k+2*sin(4*t),.94,t)
 }
 for(let j=0;j<17;j++){
 let x=18*j,y=F(4+6*cos(.038*x)+10*abs(160-x)/160)
 let ny=F(4+6*cos(.038*(x+18))+10*abs(142-x)/160)
 line(x,y,x+18,ny,1)
 rect(x,y,2,3,1);oval(x+1,y+4,2,2,29);px(x+1,y+4,31)
 }
 let wall=buf.slice()
 curb(t,0,101)
 for(let x of [24,283]){
 bushes(x,93,15,x,[0,12,13,14,16]);tile(x-17,94,35,10,47,26,24)
 lamp(x-14,109,true)
 }
 let ground=buf.slice()
 // Reflection is drawn from the actual wall with a separately articulated swimming whale.
 if(!final){
 masonry(62,0,191,92)
 leviathan(R(146+sin(t*2.7)*7),46,.89,t*1.4)
 for(let j=0;j<19;j++){
 let xx=R(65+186*n(32+j)),yy=R(9+82*n(j+81))
 star(xx,yy,sin(t*4+j)*1.47,30)
 }
 wall=buf.slice()
 }
 buf=ground

 for(let y=103;y<180;y++)for(let x=0;x<320;x++){
 let v=((x-160)/142)**2+((y-141)/37)**2+.04*cos(y*.36+x*.08)+.015*sin(x*.53)
 if(v>1)continue
 if(v>.948){px(x,y,10);continue}
 let offset=R((.8+.65*sin(t*4))*sin(.59*y+t*5+x*.033)+sin(1.7*y-t*5))
 let sx=R(x+offset*.9),sy=R(101-(y-103)*1.42+.45*offset)
 let col=wall[mod(sx,320)+320*max(0,sy)]
 if(col==46||col==45||col==47||col==48)col=[32,33,34,35][col-45]
 px(x,y,col==31?11:col)
 }
 for(let j=0;j<48;j++){
 let a=54+n(j+73)*205,b=117+46*n(j+44)
 if(abs(a-165)<40&&b>132&&b<150)continue
 rect(a+3*sin(j+t*4),b,1+n(j*23)*7,1,j%2?11:10)
 }
 for(let x of [86,221]){let r=mod(t*1.43+x*.47,1);if(r<.71)ring(x,151,R(15*r),R(6*r),11)}
 for(let j=0;j<25;j++)critter(n(j+81)*316,98+n(j+701)*4)
 if(!final){
 char(58,116,false,'back',false,t)
 cat(249,114,true,false)
 if(t>2.12){
 let v=R(56+2*sin(t*3))
 round(52,v,15,16,0,3);round(53,v+1,13,14,7,2);text('!',60,v+4,19,1,true,false)
 pin(247,33+sin(t*3)*2,1);glitter(213,32,48,29,12,4)
 }
 }else{
 for(let i of [-1,1]){
 let a=i<0?143:172
 char(a,123,i===1,'back',i===1)
 }
 cat(195,124,true)
 if(t>.36)heart(151,81-R(5*s(t,.36,.95)),2)
 glitter(83,18,162,100,38,5)
 }
 for(let i of [-1,1]){
 let x=i<0?0:320
 bushes(x,0,30,17,[0,1,12,13,14])
 for(let j=0;j<4;j++)bushes(x-i*F(n(9+j)*13),j*10,8,571+j,[0,1,12,13,14])
 bushes(x,179,29,87,[0,1,12,13,14]);bushes(x-i*37,183,16,849,[0,1,12,13,14])
 }
}
function zoom(x,y,scale){
 let old=buf.slice(),l=min(320-320/scale,max(0,x-160/scale)),top=min(180-180/scale,max(0,y-90/scale))
 for(let j=0;j<180;j++)for(let i=0;i<320;i++)buf[j*320+i]=old[F(top+j/scale)*320+F(l+i/scale)]
}
function reveal(){
 let t=T-15,q=s(t,.25,2.24)
 yard(t)
 zoom(160,139-49*q,1.85-.85*q)
}
function together(){
 let t=T-24
 yard(t,true)
 if(t<.5){
 let r=R(201*s(t,-.21,.5));for(let j=0;j<180;j++)for(let i=0;i<320;i++){
 if((j-96)**2+(i-155)**2>r*r)px(i,j,0)
 }}
}

// Closeup: a paw disturbs a sheet of reflected light, ripples propagate from the contact point.
function kitten(t){
 let k=s(t,.25,.78)-s(t,.93,1.35)
 let bob=R(k*4+sin(t*3)*2)
 let y=34+bob,x=245,outline=18
 // Tail and hunched back
 let trail=[]
 for(let a=0;a<39;a++)trail.push([299+R(a*.56+sin(a*.14+t*3)*6),58-a])
 for(let [X,Y]of trail)oval(X,Y,7,7,0)
 for(let [j,[X,Y]]of trail.entries())oval(X,Y,5,5,(j%13>8)?26:27)
 oval(288,y+14,38,27,0);oval(288,y+13,36,26,27)
 oval(290,y+4,28,16,28)
 for(let j=0;j<3;j++)line(289+j*10,y-10+j*3,285+10*j,y+2+j,26,4)
 oval(273,72,16,8,0);oval(273,71,14,7,30);rect(264,73,2,5,23);rect(271,73,2,5,23)
 oval(255,y+16,27,25,0);oval(255,y+16,25,23,30)
 // Extended arm, white toes
 let pawX=202-R(k*15),pawY=R(74+k*20)
 line(250,y+22,pawX,pawY,0,19);line(250,y+22,pawX,pawY,27,16)
 line(250,y+16,pawX,pawY-4,28,5)
 for(let j=0;j<2;j++){let v=.36+j*.14,xx=R(mix(250,pawX,v)),yy=R(mix(y+22,pawY,v));line(xx,yy-7,xx+4,yy+1,26,4)}
 oval(pawX,pawY,12,10,0);oval(pawX,pawY,10,8,30);oval(pawX-3,pawY-2,7,5,31)
 for(let j=0;j<2;j++)line(pawX-6+6*j,pawY+4,pawX-5+6*j,pawY+7,23)
 // Cheeks, ears and whiskers
 for(let d of [-1,1]){
 let a=x+23*d
 poly([[a+7*d,y-3],[a+9*d,y-34],[a-10*d,y-20]],0)
 poly([[a+5*d,y-6],[a+7*d,y-30],[a-7*d,y-18]],27)
 poly([[a+3*d,y-9],[a+5*d,y-25],[a-5*d,y-14]],22)
 }
 oval(x,y+1,32,25,0);oval(x,y,30,24,27);oval(x-3,y-3,26,20,28)
 oval(x-6,y+11,21,12,30);oval(x-13,y+8,13,9,30)
 for(let i=0;i<3;i++){let xx=x-10+i*8;line(xx,y-21,xx-2,y-14-(i%2?0:3),26,4)}
 for(let i of [-1,1]){
 let a=x-6+12*i
 if(t<.78||t>1.03){
 oval(a,y+2,6,8,18);oval(a,y+2,5,7,14);oval(a-1,y+1,4,6,0)
 rect(a-3,y-3,3,3,31);px(a+1,y+3,31)
 }else line(a-4,y+2,a+4,y+2,0,2)
 rect(a-3,y+11,6,2,22)
 for(let j=0;j<3;j++)line(x-6+i*19,y+10+j*2,x-6+i*34,y+6+j*6,7)
 }
 poly([[x-10,y+8],[x-3,y+8],[x-6,y+12]],19)
 for(let i of [-1,1]){line(x-6,y+12,x-6+3*i,y+15,24);line(x-6+3*i,y+15,x-6+6*i,y+13,24)}
}
function touch(){
 let d=T-12.5
 curb(d,0,0)
 for(let i=0;i<44;i++)rect(F(n(i)*310),F(n(i+36)*96),1+R(13*n(i*754)),1,[5,6,33,8][i%4])
 let ground=buf.slice()
 ramp(31,155,[39,9,10,41,9,8,39,2])
 for(let j=0;j<34;j++){let x=n(j+213)*320,y=n(j+75)*180
 rect(x,y,2,14,9);rect(x,y+3,1,7,10)}
 let still=buf.slice()
 ramp(35,145,[32,33,34,41,9,39,2])
 for(let j=0;j<72;j++)star(n(j+7)*320,n(j+3)*180,1,j%2?11:30)
 leviathan(98+24*d,106+6*sin(4*d),1.08,d*1.35)
 let w=buf.slice(),prop=out(ph(d,.76,2.4))*275
 buf=ground
 for(let y=33;y<180;y++)for(let x=0;x<320;x++){
 let v=((x-141)/172)**2+((y-124)/78)**2+.046*sin(y*.35+x*.04)+.02*cos(.34*x)
 if(v>1)continue
 if(v>.95){px(x,y,11);continue}
 let r=sqrt((x-187)**2+((y-99)*1.85)**2),k=prop-r
 let dst=y*320+x
 if(k<0){buf[dst]=still[dst];continue}
 let ripple=R(sin(k*.19)*max(0,7-k*.058))
 buf[dst]=k<2||k>15&&k<17?43:w[min(179,max(0,y+ripple))*320+mod(x+R(ripple*.75),320)]
 }
 for(let j=0;j<60;j++){
 let a=F(320*n(39+j)),b=80+F(113*n(j+55))
 if(b<100&&a>190)continue
 rect(a+3*sin(j+d*4),b,1+n(j*23)*7,1,j%2?11:10)
 }
 kitten(d)
 if(d>.75){
 for(let j=0;j<3;j++){
 let v=ph(d,.75+j*.24,1.58+j*.24)
 if(v>0&&v<1)ring(187,101,R(57*out(v)),R(21*out(v)),43)
 }
 for(let j=0;j<13;j++){
 let v=ph(d,.75,1.38)
 if(v<1)rect(187+v*(n(j*4)-.5)*55,101-sin(PI*v)*(9+21*n(j)),2,3,j%2?10:7)
 }
 }
 if(d>1.34){star(205,32,3,30);star(194,24,2,29)}
}

const talks=[
 [0,3,0,'Кит?! На Васильевском?!',3],
 [9.5,12.5,0,'Тут только кот и лужа.',1],
 [21.5,24,0,'Рита, бегом! А то кит высохнет!',1]]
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



function post(found){
 const t=T-(found?19.5:3),u=out(ph(t,0,.4)),y=R((1-u)*154)
 if(found)yard(3.54+t);else{dusk(T);cityscape(0,115);isaac(42,114);spire(275,114);bridge(2.2);neva(120,T)}
 dim()
 const active=t>(found?1.14:2.55)
 win(17,12+y,286,155);pin(36,33+y,1);brand(51,y+25,2)
 let by=found?'Макс делится местом':'Соня добавила место'
 text(by,288-measure(by),y+31,7)
 rect(25,46+y,268,1,0);rect(25,47+y,268,1,4)
 let saved=buf.slice()
 if(!found){
 ramp(55+y,98,[32,33,34,41,9,39,2])
 for(let i=0;i<69;i++)star(30+F(111*n(i+57)),y+55+F(96*n(i+854)),1,i%3?43:7)
 leviathan(44,103+y,1.31,T)
 for(let j=0;j<20;j++)rect(31+n(j+18)*117,y+124+n(j+45)*31,3+n(j)*11,1,j%2?7:10)
 }else{
 masonry(26,53+y,119,108)
 leviathan(90,96+y,.55,.8,true)
 for(let i=0;i<4;i++){star(36+i*26,y+66+sin(i*6)*4,2,29)}
 rect(26,122+y,119,34,3)
 oval(88,y+137,49,12,39);oval(89,y+136,47,10,9)
 cat(114,136+y,true)
 }
 let pic=buf;buf=saved
 tile(28,55+y,118,98,31,4,0)
 for(let k=57+y;k<151+y&&k<180;k++)buf.set(pic.subarray(k*320+30,k*320+144),k*320+30)
 pin(129,y+67+sin(T*4),1)
 let label='Кит во дворе'
 text(label,155,59+y,30,2)
 if(!found){
 text('После дождя',156,y+87,31)
 text('смотри под ноги.',156,y+100,31)
 }else{
 head(156,86+y,true,false,1,2)
 text('Рита',181,90+y,35)
 }
 let yy=117+y
 round(154,yy,135,32,0);round(155,yy+1,133,29,active?37:8);round(156,yy+2,131,26,active?36:4)
 if(!active)pointer(162,yy+15)
 else{
 line(163,yy+14,167,yy+18,0,2);line(167,yy+18,174,yy+10,0,2)
 glitter(145,yy-3,148,34,26,96,7)
 }
 let button=found?(active?'Отправлено!':'Позвать друга'):(active?'Сохранено!':'Хочу сюда')
 text(button,182,yy+11,active?0:31,1,false,!active)
 if(active&&found){
 let q=ph(t,1.14,1.84),x=R(194+152*q),v=R(128-98*q-25*sin(PI*q))
 for(let i=0;i<9;i++)star(x-i*4,v+i,1,30)
 poly([[x-12,v-2],[x+10,v-8],[x-3,v+8],[x-3,v+1]],0)
 poly([[x-10,v-2],[x+9,v-7],[x-2,v+6],[x-2,v]],7)
 }
}

function finale(){
 const d=T-26.5
 ramp(0,122,[0,1,2,32,33,21,28])
 for(let i=0;i<78;i++){
 let xx=R(n(i+217)*320),yy=R(n(i+136)*93)
 if(i%5==1&&sin(T*3+i)>.46)star(xx,yy,1,31)
 else px(xx,yy,i%3?5:6)
 }
 oval(35,32,14,14,30);oval(40,28,13,13,1)
 cityscape(0,118);isaac(33,119);spire(286,119)
 for(let i of [-1,1]){
 let a=s(d,0,.92),x=160+i*95,y=126
 rect(i<0?0:254,120,67,10,0);rect(i<0?0:254,120,67,1,28)
 let an=.63*(1-a)
 for(let j=0;j<96;j++){
 let xx=R(x-i*j*cos(an)),yy=R(y-j*sin(an))
 rect(xx,yy-6,1,12,0);rect(xx,yy-6,1,1,29);rect(xx,yy-4,1,7,3)
 if(j%15<7)rect(xx,yy-1,1,1,30)
 if(j%14==2)rect(xx,yy+4,1,1,28)
 }
 }
 neva(131,T,0)
 const q=s(d,0,2.1)
 let wx=R(58+412*q),wy=R(148-27*sin(q*PI))
 for(let i=0;i<24;i++)star(wx-67+sin(i*4)*20,wy+5*cos(T*4+i),1,11)
 leviathan(wx,wy,.59,d)
 spout(wx+24,wy-14,.72,d-.65)
 let a=68
 for(let j=0;j<5;j++){
 let k=ph(d,.06+j*.105,.61+j*.105)
 let yy=R(69-([36,30,30,30,30][j])-(1-k)**2*84+5*sin(PI*k))
 if(j===4&&d>1.47)yy+=R(4*sin((d-1.47)*27)*Math.exp(-8*(d-1.47)))
 if(k>0)bigLetter(a,yy,j)
 a+=glyphs[j][0].length*3+5
 }
 let k=ph(d,.81,1.485)
 if(d>.81){
 let loc=u=>[R(mix(216,236,u)+33*sin(u*PI)),R(mix(109,28,u)-49*sin(PI*u))]
 if(k>0&&k<1)for(let i=0;i<15;i++){
 let [x,y]=loc(max(0,k-n(i)*.27))
 star(x+4*sin(5*i),y+4*cos(i),i%4?1:2,i%2?36:31)
 }
 let [x,y]=loc(k)
 dash(x,y,(TAU-.95)*ease(k),36,5)
 }
 if(d>1.48){
 let v=ph(d,1.48,2.1)
 if(v<1)for(let i=0;i<12;i++){
 let an=i*TAU/12
 star(236+cos(an)*(9+21*out(v)),28+sin(an)*(9+17*out(v)),3*(1-v),i%3===0?36:29)}
 }
 let dy=R(105*(1-out(ph(d,1.09,1.54))))
 round(67,81+dy,187,36,0,4)
 round(68,82+dy,185,34,2,3)
 text('Покажи своё место',160,86+dy,31,1,true)
 text('mesta.city',160,97+dy,36,2,true)
 glitter(54,14,205,61,17,243)
 ship(-35+F((d-1.26)*59),152,T)
}
export function engine(ctx){
 const native=document.createElement('canvas');native.width=320;native.height=180
 const nq=native.getContext('2d',{alpha:false}),img=nq.createImageData(W,H),pix=new Uint32Array(img.data.buffer)
 return (i)=>{
 frame=i;T=F(i/3)/20
 buf.fill(0)
 if(T<3)harbour()
 else if(T<6.5)post(false)
 else if(T<9.5)race(false)
 else if(T<12.5)alley()
 else if(T<15)touch()
 else if(T<19.5)reveal()
 else if(T<21.5)post(true)
 else if(T<24)race(true)
 else if(T<26.5)together()
 else finale()
 conversation()
 let size=1
 for(let a of [3,6.5,9.5,12.5,15,19.5,21.5,24,26.5]){
 let k=abs(T-a);if(k<.11)size=k<.01?5:k<.06?3:2
 }
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 let index=buf[size==1?y*320+x:F(y/size)*size*320+F(x/size)*size]
 pix[y*320+x]=lut[index]
 }
 nq.putImageData(img,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(native,0,0,1920,1080)
 }
}
