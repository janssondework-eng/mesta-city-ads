/* 540 x 960 art coordinates. No wall clock, network or random state between frames. */
function makeFilm(surface, makeCanvas, Path, marks) {
  let c=surface.getContext('2d')
  const W=540,H=960, pi=Math.PI, {sin,cos,abs,pow}=Math, TAU=pi*2
  const paper='#fff1d2', ink='#102a35', dark='#09090b', lime='#a3e635', white='#fafafa'
  function rng(n){ return ()=> ((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296) }
  const clamp=x=>Math.min(1,Math.max(0,x)), ramp=(t,a,b)=>clamp((t-a)/(b-a)), ease=x=>1-(1-clamp(x))**3
  const show=(t,a,d=.45)=>ease((t-a)/d), smooth=x=>clamp(x)**2*(3-2*clamp(x)), mix=(x,y,k)=>x+(y-x)*k
  function group(x,y,s,fn,angle=0){c.save();c.translate(x,y);c.scale(s,s);if(angle)c.rotate(angle);fn();c.restore()}
  function fade(a,fn){if(a<=0)return;c.save();c.globalAlpha*=clamp(a);fn();c.restore()}
  function rect(x,y,w,h,f,r=0){c.fillStyle=f;if(!r){c.fillRect(x,y,w,h);return}c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
  function oval(x,y,rx,ry,f,rot=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fill()}
  function circle(x,y,r,f){oval(x,y,r,r,f)}
  function poly(p,f){c.fillStyle=f;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()}
  function path(d,f,s,w=1){let p=typeof d==='string'?new Path(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
  function line(x,y,a,b,f,w=1){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
  function clip(x,y,w,h,r,fn){c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();fn();c.restore()}
  function grad(y,h,cols){let g=c.createLinearGradient(0,y,0,y+h);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
  function type(txt,x,y,size,color=ink,font='MB',align='center',max=480,spacing=0){
    c.save();c.fillStyle=color;c.textAlign=align;c.textBaseline='alphabetic';c.font=size+'px '+font
    if('letterSpacing' in c)c.letterSpacing=spacing+'px'
    const m=c.measureText(txt).width
    if(m>max){c.translate(x,y);c.scale(max/m,1);c.fillText(txt,0,0)}else c.fillText(txt,x,y)
    c.restore()
  }
  function star(x,y,r,f,angle=0){ group(x,y,r/12,()=>path('M0 -12 Q1.6 -1.6 12 0 Q1.6 1.6 0 12 Q-1.6 1.6 -12 0 Q-1.6 -1.6 0 -12Z',f),angle) }
  function pin(x,y,size){ group(x-size/2,y-size/2,size/32,()=>{path(marks.pin,grad(2,28,[lime,'#65a30d']));path(marks.glint,'#fff')}) }
  function logo(x,y,w,fg=white){group(x,y,w/426,()=>{pin(-153,0,126);group(-94,42,1,()=>{path(marks.word,fg);path(marks.accent,null,'#84cc16',10)})})}
  function imageLayer(w,h,draw,s=2){const a=makeCanvas(Math.round(w*s),Math.round(h*s)),prev=c;c=a.getContext('2d');c.scale(s,s);c.lineCap='round';c.lineJoin='round';draw();c=prev;return a}
  const papergrain=imageLayer(W,H,()=>{let seed=rng(931),im=c.createImageData(1080,1920)
    for(let i=0;i<im.data.length;i+=4){let n=seed();im.data[i]=im.data[i+1]=im.data[i+2]=n>.52?255:0;im.data[i+3]=Math.floor(20*abs(n-.5)+seed()*7)}
    c.putImageData(im,0,0)})
  function printNoise(t,opacity=1){fade(opacity,()=>{c.save();if(Math.floor(t*9)%2){c.translate(W,0);c.scale(-1,1)}c.drawImage(papergrain,0,0,W,H);c.restore()})}
  function sky(t,evening=false){
    rect(-100,-100,740,740,grad(-60,640,evening?['#456683','#ec8c78','#ffb17a','#ffdf9a']:['#639fbd','#a6d8d6','#ffe9b9','#ffb476']))
    const r=rng(32)
    for(let j=0;j<20;j++){
      const y=45+r()*412,x=(r()*980+t*(j%4+1)*4)%980-210,w=44+r()*142
      const fc=j%2?'#fff5ce80':'#fff3d57b'
      poly([x-w*.88,y,x-w*.62,y-2,x-w*.44,y-3,x-w*.21,y-6,x+w*.4,y-5,x+w,y,x+w*.6,y+1,x,y+1],fc)
      rect(x-20,y+4,w*.41,1,fc)
    }
  }
  function birds(t,x,y,size,num){
    for(let i=0;i<num;i++){const u=(t*4+i*2.7),v=(sin(u)+.5)*4
      group(x+(i*32)+t*18,y+sin(i*4.2)*24+sin(u*.22)*8,size*(.7+.35*cos(i*5)),()=>{
        c.beginPath();c.moveTo(-14,-v);c.quadraticCurveTo(-6,-v-3,0,0);c.quadraticCurveTo(6,-v-4,14,-v+2);c.quadraticCurveTo(7,-v-1,0,2);c.quadraticCurveTo(-9,-v, -14,-v);c.fillStyle=ink;c.fill()
      },.13*sin(i*8+t))
    }
  }
  function sun(x,y,r){
    circle(x,y,r*1.25,'#ffecac35');circle(x,y,r*1.12,'#ffecac59');circle(x,y,r,'#fff2bb')
    for(let k=0;k<8;k++){let a=k*r*.07;rect(x-r*.95,y+r*.48+a,1.9*r,1.1+k*.6,'#ffbd8190')}
  }
  // Individually printed roofs, chimneys, cornices and window shadows.
  function block(x,y,w,h,col,seed){
    const r=rng(seed),top='#273e49'
    rect(x,y,w,h,col);rect(x,y+3,w,7,'#1027334a')
    poly([x-2,y,x+6,y-16,x+w-16,y-16,x+w+2,y],top)
    rect(x+10,y-26,7,18,top);rect(x+9,y-27,9,3,top);rect(x-1,y-2,w+2,4,paper)
    const n=Math.max(2,Math.floor(w/19)),p=w/n
    for(let j=0;j<6;j++){
      const yy=y+17+j*31;rect(x,yy+22,w,1.9,'#ffdfaa91')
      for(let i=0;i<n;i++){let xx=x+p*(i+.5)-4
        rect(xx-1,yy-2,11,18,'#ffdfaa98');rect(xx,yy,9,15,top);rect(xx+3,yy+2,5,11,r()>.65?'#ffcd79':'#74868c')
        rect(xx+4,yy,1,15,top);rect(xx,yy+5,9,1,top);rect(xx-2,yy+15,13,1.7,paper)
      }
    }
    rect(x+w-4,y+2,4,h,'#11293144')
  }
  const city=imageLayer(1040,480,()=>{
    let r=rng(1832)
    for(let x=0;x<1040;x+=20){let h=r()*100;rect(x,242-h,23,h+75,'#915f55');rect(x+6,234-h,5,9,'#915f55')}
    for(let x=0;x<1040;){let w=55+Math.floor(r()*76);block(x,188+r()*77,w,310,['#ba6246','#d5945a','#db9f6b','#86a69b','#b86646'][Math.floor(r()*5)],x+21);x+=w}
    group(568,0,1,()=>{
      rect(-67,116,134,170,'#874939');rect(-40,102,80,40,ink)
      for(let i=-4;i<=4;i++){rect(i*14-5,124,9,66,'#db9455');rect(i*14-5,125,2.4,64,paper)}
      rect(-72,111,144,10,ink);rect(-70,109,140,3,paper)
      path('M-65 109 Q-62 54 -11 46 L11 46 Q62 54 65 109Z','#d58e43')
      path('M-65 109 Q-62 56 -11 46 Q-48 61 -42 109Z',ink)
      path('M12 46 Q42 64 41 109 L55 109 Q55 63 12 46','#ffc866')
      for(let a=-2;a<3;a++)path('M'+a*22+' 109 Q'+a*20+' 57 '+a*3+' 46',null,'#704f39',1.8)
      rect(-11,25,22,22,ink);rect(-14,42,28,5,ink);oval(0,25,12,10,'#b26b35');rect(-1.3,1,2.6,20,ink);rect(-6,7,12,2,ink)
      rect(-98,190,196,85,'#d58f56');poly([-121,204,0,158,121,204],ink);poly([-102,201,0,164,102,201],'#f4af62');poly([-87,199,0,168,87,199],'#995442')
      rect(-115,204,230,8,paper);for(let i=-4;i<=4;i++){rect(i*24-8,212,16,80,'#f8c779');rect(i*24-8,212,9,80,'#904e42');rect(i*24-10,212,20,5,ink)}
    })
    for(let x=0;x<1040;){let w=65+Math.round(r()*66);block(x,265+r()*52,w,235,['#a9563e','#d89a64','#407d79','#d8764e'][Math.floor(r()*4)],x+36);x+=w}
  })
  const wagon=imageLayer(840,278,()=>{
    rect(2,8,836,250,ink,18);rect(6,23,828,217,'#186479',12)
    rect(12,13,816,8,'#558891',5);rect(6,37,828,7,paper);rect(6,48,828,4,'#de9d5a')
    for(let k=0;k<2;k++)group(k*411+10,0,1,()=>{
      rect(99,55,127,178,ink,5);rect(103,58,58,171,'#418694',4);rect(164,58,58,171,'#418694',4)
      for(const [x,w] of [[5,88],[109,45],[171,45],[233,82],[321,82]]){
        rect(x,62,w,91,ink,7);rect(x+4,66,w-8,83,'#fab86f',5)
        clip(x+4,66,w-8,83,4,()=>{
          rect(x+2,66,w,10,'#ffe9a7');rect(x+19,66,2,85,'#ad7157');rect(x,90,w,3,'#a86646')
          if(w>50&&!(x===321&&k===1)){
            let a=x+(x===233?53:33),b=x===233?112:120
            oval(a,b,13,15,ink);oval(a-1,154,25,33,ink)
            if(x===5){circle(a-9,b-11,6,ink);rect(a-10,b-4,21,24,ink,8)}
            if(x===233){rect(a-14,b-8,31,5,ink,3);rect(a+8,b-8,13,2,ink,1)}
            if(x===321){circle(a+28,133,10,ink);oval(a+27,155,15,15,ink)}
          }
          poly([x-20,150,x+28,66,x+46,66,x-2,150],'#fff4d359')
          poly([x+3,150,x+50,66,x+58,66,x+11,150],'#fff4d359')
        })
      }
      poly([0,164,92,164,92,178,0,178],paper);poly([230,164,409,164,409,178,230,178],paper)
      for(let n=0;n<4;n++){rect(0,194+n*8,93,3,'#104456');rect(230,194+n*8,179,3,'#104456')}
    })
    rect(22,248,790,26,'#0a1c27',6);rect(6,238,828,5,'#081822')
  })
  function train(t){
    sky(t);sun(390-9*t,495,116)
    c.drawImage(city,-146-29*t,433,1040,480)
    birds(t,338,96,.82,4)
    rect(0,698,540,263,ink)
    for(let i=-1;i<4;i++){let x=i*264-((t*160)%264);rect(x,638,7,120,ink);rect(x-9,632,26,10,ink,3);circle(x+3,616,13,'#fff1c8');rect(x-10,600,26,4,ink);poly([x-14,601,x+3,584,x+17,601],ink)}
    for(let i=-1;i<=1;i++){let x=i*840+((t*596)%840);c.drawImage(wagon,x,697,840,278)}
    rect(-8,933,570,37,ink);rect(-8,939,570,4,'#638081')
    // Rail nameplate travels with the platform, independent of the passing train.
    group(270-22*(t-1.2),660,1,()=>{
      rect(-91,20,6,304,ink);rect(87,20,6,304,ink);rect(-124,-23,248,48,ink,5)
      rect(-123,15,246,7,'#4eafce');circle(-94,-3,13,'#f7edd1');type('М',-94,3,16,ink)
      type('ПЕТЕРБУРГ',-64,5,21,white,'MB','left',167,2)
    })
    let q=1+.028*t
    group(260,254,q,()=>{
      type('Пляж',0,8,136,ink,'MB','center',417,-5)
      type('у метро?',0,105,98,ink,'LI','center',420,-3)
      star(157,-98,21+4*sin(5*t),paper,.15*t)
    })
    logo(268,109,132,ink)
    if(t>2.23)wipe(t-2.5)
  }
  function wipe(t){
    let x=-320+1180*smooth((t+.27)/.54)
    group(x,0,1,()=>{rect(-300,-20,600,1020,ink);rect(256,-20,10,1020,lime);rect(275,-20,25,1020,'#1c424b')})
  }
  // Depth from the far shore to individual pine boughs and the platform.
  function pine(x,y,h,col,r){
    rect(x-h*.014,y-h,h*.028,h,col)
    for(let i=0;i<8;i++){
      let a=h*(.055+i*.018),b=y-h+i*h*.087
      poly([x,b,x-a*.5,b+h*.15,x-a*(.95+r()*.3),b+h*.24,x-a*.22,b+h*.2,x,b+h*.23,x+a*.3,b+h*.2,x+a,b+h*.24,x+a*.5,b+h*.14],col)
    }
  }
  const bank=imageLayer(810,200,()=>{
    const r=rng(731)
    for(let j=0;j<3;j++){
      let col=['#c99172','#785960','#284e56'][j]
      for(let x=0;x<810;x+=3+r()*8){
        const h=13+r()*18+(2-j)*17+(.5+.5*cos(.018*x))*14
        if(j===0&&r()<.32){
          rect(x,173-h,22,h,col)
          for(let n=0;n<6;n++)for(let m=0;m<3;m++)rect(x+4+m*5,177-h+n*6,2,2,r()>.6?paper:'#9b7463')
        }else pine(x,194,h,col,r)
      }
    }
    for(let x=0;x<810;x+=2.6){let h=(x<210?pow((210-x)/210,1.8):x>550?pow((x-550)/260,2):0)*150
      pine(x,198,13+h*(.4+r()*.64),'#122f3d',r)
    }
    rect(-2,191,818,8,ink)
  })
  function lake(t,warm=false){
    let u=t*(warm?.66:1),xx=346-7*u
    sky(u,warm)
    sun(xx,410+6*sin(u*.4),97)
    birds(u,41,354,.83,4)
    birds(u*1.1,352,345,.6,3)
    const water=warm?['#ec9467','#cf7e66','#595474','#19334c']:['#7db8bb','#4895aa','#1c677b','#184552']
    rect(-60,478,660,470,grad(478,420,water))
    c.drawImage(bank,-132-u*3,285,810,200)
    let r=rng(6173)
    for(let j=0;j<215;j++){
      let z=r()**1.65,y=486+z*317,x=-100+r()*746,l=4+r()*83
      const f=sin(u*(2+r())+x*.3)
      rect(x+f*10,y+f*(.65+z*2),l*(1+f*.43),.5+z*2.7,j%3===0?'#ffe9b782':'#1026363b')
    }
    for(let i=0;i<118;i++){
      let z=r()**1.8,b=u*3+r()*9,y=484+z*269,x=xx+(r()-.5)*(69+172*z)+sin(b)*13
      rect(x,y,(.51+sin(b)*.4)*(30+z*60),1+z*2,i%5===0?paper:'#ffe7a3a1')
    }
    // A small distant sail with a broken reflection.
    group(110+u*7.8,517+sin(2.4*u),.85,()=>{
      poly([-22,0,22,-1,15,7,-13,7],ink);line(1,-55,1,1,ink,1.8)
      poly([-1,-53,-20,-6,-1,-5],paper);poly([4,-42,5,-4,20,-7],'#f2845b')
      for(let k=0;k<8;k++)rect(-13+sin(2*u+k)*3,10+k*3,23-k*2,1.5,k%2?'#fce4b5a0':'#092d3e60')
    })
  }
  function platform(t){
    group(270,520,1+.012*t,()=>{
      rect(-410,203,820,320,grad(198,288,['#f5b576','#ad5d47','#75413d']))
      for(let j=-17;j<=17;j++)line(j*27,204,j*71,514,'#70382f80',1.8)
      for(let j=0;j<7;j++){
        let y=204+j*12+j*j*5;rect(-401,y,802,3,'#673936ac');rect(-401,y+4,802,1.3,'#ffe7ac99')
      }
      for(let s of [-1,1]){c.save();c.scale(s,1)
        poly([138,206,405,164,420,220,140,214],'#764235')
        poly([132,181,395,137,409,163,138,206],'#c56d43')
        for(let i=0;i<27;i++)line(136+i*8,182-i*1.35,140+i*8,206-i*1.28,'#914a36',1.7)
        poly([120,178,395,130,410,136,135,184],'#ffd789');c.restore()
      }
      poly([-310,258,-262,245,310,385,310,423],'#18293e5c')
      poly([-310,353,-300,336,300,454,310,492],'#18293e56')
    })
  }
  function canopy(){
    for(let s of [-1,1]){
      c.save();c.translate(270,0);c.scale(s,1)
      path('M241 866 L226 265 Q225 161 108 77 L115 63 Q248 126 263 217 L275 882Z','#0a3540')
      path('M238 859 L224 267 Q221 184 169 143 Q228 165 234 258 L247 853Z','#2e7168')
      path('M239 727 L223 251 Q218 181 163 134 Q230 173 229 252 L243 729Z','#669186')
      rect(226,740,51,95,ink,5);rect(221,829,62,12,ink,3);rect(229,758,4,70,'#578371')
      for(let j=0;j<6;j++)circle(238+j%2*22,756+Math.floor(j/2)*31,2.1,'#78917e')
      c.restore()
    }
    path('M-50 38 Q270 -25 590 38 L590 83 Q270 15 -50 83Z','#0d3139')
    path('M-30 61 Q270 -2 570 61 L570 68 Q270 9 -30 68Z','#52877a')
    for(let i=0;i<7;i++){
      let x=i*106-53;poly([270+(x-270)*.6,0,x+6,63,x+23,61,270+(x-248)*.6,0],'#0c3944')
    }
    rect(-9,69,559,17,'#193d42');rect(0,68,540,5,'#659b84');rect(-2,-20,545,22,ink)
  }
  function friends(t){
    // Local geometry is anchored to the swing, including the sleeves resting on the back rail.
    group(-46,-5,1,()=>{
      path('M-56 4 L-52 -67 Q-51 -84 -28 -94 L-17 -101 L14 -101 L40 -87 Q53 -81 58 -41 L62 4Z','#b1422e')
      path('M-56 4 Q-58 -84 -37 -88 L-19 -100 Q-15 -76 24 -71 L30 -19 L-27 -25 L-38 4Z','#ef693a')
      path('M-56 -12 Q-57 -76 -44 -83 L-36 -85 L-46 -14Z','#ffad61')
      path('M-19 -87 L-19 -119 L13 -118 L17 -88Z','#ad5541')
      path('M-29 -128 Q-29 -158 2 -158 Q28 -157 29 -129 L25 -115 Q23 -102 17 -98 L21 -84 Q-2 -78 -32 -93Z',ink)
      oval(25,-124,4,7,'#b76747')
      path('M-34 -99 Q-5 -90 24 -101 L37 -87 Q7 -72 -17 -80 L-39 -87Z','#ed8c46')
      path('M-32 -121 C-27 -141 -43 -158 -17 -165 C12 -174 29 -155 32 -135 L32 -128Z','#aa4233')
      path('M-32 -131 C-26 -151 -34 -168 -8 -166 Q15 -166 27 -139Z','#f17643')
      path('M-35 -133 L30 -141 L34 -124 L-33 -116Z','#ff9b48')
      for(let i=0;i<14;i++)line(-31+i*4.4,-130-i*.54,-30+i*4.4,-119-i*.54,'#c24c33',1)
      path('M-30 -76 L-24 -38 M18 -61 L24 -47',null,'#b74430',2)
    },.038)
    group(51,-2,1,()=>{
      path('M-59 10 L-53 -65 Q-51 -81 -27 -89 Q-7 -101 22 -88 Q47 -83 51 -62 L61 10Z','#123243')
      path('M-39 -82 Q-57 -67 -49 -2 L-23 -4 L-17 -69Z','#22576a')
      path('M12 -86 Q46 -93 51 -61 L59 -11 L48 -18 L31 -57 L22 -40Z','#245266')
      path('M-24 -113 L-9 -86 L14 -88 L21 -116Z','#a85a40')
      path('M-28 -81 Q-5 -67 34 -95 L40 -79 Q9 -60 -26 -67Z','#9edc3e')
      group(-5,-114,1,()=>{
        path('M-30 0 Q-44 -29 -14 -40 Q18 -56 32 -17 L40 17 Q55 42 21 51 Q1 56 -12 47 Q-45 47 -38 16Z','#311f31')
        let r=rng(37);for(let n=0;n<26;n++){let a=n*TAU/26;circle(28*cos(a),5+34*sin(a),8+r()*9,'#301e2b')}
        path('M-30 -17 Q-13 -50 14 -35 Q-6 -45 -30 -17 M-33 9 Q-48 18 -39 31Z','#bb6848')
        path('M12 -32 Q26 -16 25 3 M24 8 Q27 17 20 24 M-20 -17 Q-28 -10 -27 3',null,'#794137',2.4)
        for(let i=0;i<3;i++){let f=sin(3*t+i)*3;path('M18 5 Q42 '+(16+f)+' 48 30 Q55 '+(39+f)+' 63 '+(25+f),null,'#392131',2.7-i*.4)}
      },-.16)
    },-.08)
  }
  function swing(t,occupied){
    const ang=.15*sin(t*TAU/3+.27)*(occupied?.54:1),drift=sin(ang)*385
    const scale=1+drift*.00104, y=672+drift*.29-(1-cos(ang))*590, x=270-drift*.28
    oval(x+26,803+drift*.42,123*scale,16*scale,'#2b1d315d',.045)
    for(let s of [-1,1]){
      let sx=270+s*196,ex=x+s*116*scale,ey=y-9
      rect(sx-11,74,22,24,ink,5);circle(sx,92,4,'#e2af6a')
      line(sx,94,ex,ey,ink,3.8)
      for(let k=0;k<68;k++){let a=k/68;circle(mix(sx,ex,a),mix(98,ey,a),1.25,'#d7c299')}
      line(mix(sx,ex,(ey-95-94)/(ey-94)),ey-95,ex+12*s,ey+32,ink,3)
    }
    group(x,y,scale,()=>{
      poly([-118,-4,-137,26,137,26,118,-4],'#ffb766')
      if(occupied)friends(t)
      rect(-132,23,264,13,ink,6)
      for(let i=0;i<5;i++){
        rect(-119,-45+i*13,238,12, i%2?'#ac4f2e':'#c26532',3)
        rect(-117,-45+i*13,234,1.6,'#ffb565')
        rect(-115,-36+i*13,230,2,'#803324')
        for(let s of [-1,1])circle(s*104,-39+i*13,1.8,ink)
      }
      for(let s of [-1,1]){rect(s*118-5,-51,10,75,ink,5);rect(s*118-2,-47,2,67,'#41826d');circle(s*118,-42,2,'#ffd696')}
      rect(-115,-51,230,6,'#ffad5c',2)
    })
  }
  function sceneLake(t,occupied=false,mode='full'){
    group(270,490,1.02+.011*t,()=>{
      c.translate(-270,-490);lake(t,occupied)
      if(mode==='wide')return
      platform(t);canopy();swing(t,occupied)
    })
  }
  function route(t){
    // Schematic map behind the two enlarged UI details, no street names or real directions.
    rect(0,0,W,H,dark)
    group(270-6*t,458+4*t,1.3,()=>{
      const r=rng(311)
      for(let i=0;i<20;i++){let x=r()*830-420,y=r()*1000-500
        const a=i%2?pi/4:-pi/4
        group(x,y,1,()=>{
          for(let j=0;j<4;j++)line(0,j*20,234,j*20,'#202125',1)
          for(let j=0;j<8;j++)line(j*33,0,j*33,60,'#202125',1)
        },a)
      }
      path('M-432 -333 L-139 -333 L-38 -232 L202 -232 L325 -109 L325 10 L164 171 L164 362 L68 458',null,'#233127',10)
      path('M-432 22 L-179 22 L-90 111 L-90 307 L-173 390 L-173 551 M-310 -415 L-253 -358 L-253 -145 L-12 96 L-12 266 L288 566',null,'#263323',5)
      for(let [x,y] of [[-139,-333],[202,-232],[164,362],[-90,307],[-173,390],[-253,-145]]){circle(x,y,10,'#343c2c');circle(x,y,6,dark)}
    },-.15)
    rect(0,0,W,H,grad(0,H,['#09090b15','#09090bdd','#09090b39']))
  }
  function textUp(txt,t,x,y,size,delay,color=white,font='MB',width=446){
    let a=show(t,delay,.48);fade(a,()=>type(txt,x,y+34*(1-a),size,color,font,'center',width,-size*.035))
  }
  function under(t,x,y,w,col){
    const u=smooth(ramp(t,.12,.59));if(u<=0)return
    c.save();c.beginPath();c.rect(x-8,y-18,u*(w+18),37);c.clip()
    group(x,y,w/300,()=>path('M0 5 Q145 -17 304 2 Q272 3 260 6 Q118 -2 14 12Z',col))
    c.restore()
  }
  function ripple(x,y,t,k=1){
    const p=ramp(t,0,.49);if(!p||p===1)return
    fade(1-p,()=>{circle(x,y,48*ease(p)*k,'#f9ffd5aa');c.strokeStyle=paper;c.lineWidth=2.2;c.beginPath();c.arc(x,y,(16+41*p)*k,0,TAU);c.stroke()})
  }
  function proof(t){
    sceneLake(t)
    group(270,241,1+.013*t,()=>{
      let z=show(t,-.06,.54)
      group(0,0,.77+.23*z,()=>type('310 м',0,3,111,ink,'MB','center',301,-4))
      textUp('от метро «Озерки»',t,0,51,30,.12,ink,'MB',294)
      under(t-.39,-108,66,210,'#f87040')
    })
    let p=show(t,.78)
    group(270,812+30*(1-p),p,()=>{
      rect(-171,-22,342,45,'#0e2935f5',23);pin(-142,0,31)
      type('Верхнее Суздальское озеро',13,7,19,paper,'MM','center',270,-.3)
    })
    if(t<.27)wipe(t)
  }
  function cropPlace(x,y,w,h,t,mode='full',r=20){
    clip(x,y,w,h,r,()=>{
      let s=Math.max(w/W,h/H)
      group(x+w/2,y+h/2,s,()=>{c.translate(-270,mode==='wide'?-435:-501);sceneLake(t,false,mode)})
    })
  }
  function bookmark(x,y,k,f,inside=null){group(x,y,k,()=>path('M-9 13 L-9 -10 Q-9 -13 -6 -13 L6 -13 Q9 -13 9 -10 L9 13 L0 7Z',inside,f,2.4))}
  function editor(t){
    route(t);logo(270,108,124)
    textUp('Ты делишься',t,269,211,60,-.03)
    textUp('находкой.',t,264,277,68,.10,lime,'LI')
    let e=show(t,0,.57)
    group(270,575+355*(1-e),.93+.07*e,()=>{
      rect(-211,-241,422,496,'#37373a',34);rect(-209,-239,418,492,'#131315',33)
      rect(-29,-226,58,5,'#4e4e53',4)
      type('Новое место',-185,-178,26,white,'MB','left',300,-.7)
      circle(168,-187,17,'#28282d');line(163,-192,173,-182,white,2);line(173,-192,163,-182,white,2)
      type('НАЗВАНИЕ',-182,-139,12,'#b1b1b8','MM','left',128,.65)
      rect(-186,-126,372,48,'#242428',13)
      let n=Math.round(24*ramp(t,.45,1.15))
      type('Пляж и парк у метро Озерки'.slice(0,t>=1.15?99:n),-171,-95,19,white,'MM','left',341)
      fade(show(t,.94),()=>{
        pin(-174,-48,27);type('Выборгское шоссе, 12 с1',-153,-42,17,'#dfdfe0','MM','left',305)
        rect(-186,-20,121,34,lime,25);type('Погулять',-126,3,16,dark)
        rect(-56,-20,123,34,'#273415',25);type('Парк и сад',5,3,16,lime)
      })
      for(let i=0;i<2;i++){
        let a=i===0?Number(t>=.7):show(t,1.65,.42)
        if(a>0)group(-95+i*190,94+40*(1-a),.78+.22*a,()=>fade(a,()=>{
          cropPlace(-90,-64,180,128,2+i*.9,i?'wide':'full',14)
          rect(-82,-54,23,23,'#0d111aaa',15);type(''+(i+1),-70.5,-38,13,white)
        }),(.14-i*.25)*(1-a))
      }
      let push=sin(pi*ramp(t,3.15,3.43)),a=show(t,2.08,.32)
      group(0,205,1-push*.043,()=>{
        rect(-186,-26,372,52,'#303034',29);fade(a,()=>rect(-186,-26,372,52,lime,29))
        let fg=a>.55?dark:'#9c9ca2'
        type('Опубликовать · +50',-10,7,20,fg)
        circle(111,0,10,'#de9d19');circle(111,0,7,'#ffd64b');star(111,0,4,paper)
      })
      ripple(31,204,t-3.21)
    })
    // The full-size landscape is carried into the first image slot.
    if(t<.7){let k=smooth(t/.7)
      cropPlace(85*k,605*k,mix(540,180,k),mix(960,128,k),mix(3.5,2,k),'full',k*14)
    }
  }
  function card(t){
    route(4+t);logo(270,105,143)
    textUp('А у кого-то…',t,267,222,58,-.12)
    let k=show(t,-.12,.54),drop=smooth(ramp(t,1.5,2.55)),x=270+drop*7
    group(x,527+(1-k)*214+drop*84,.91+.09*k-.043*drop,()=>{
      rect(-199,-262,398,524,'#454749',29)
      cropPlace(-197,-260,394,520,3.8+t,'full',28)
      clip(-197,-260,394,520,28,()=>{
        rect(-197,-260,394,520,grad(-260,520,['#0d202962','#0d202900','#0d202900','#10212f8c','#09090bee']))
      })
      rect(-181,-239,149,32,'#0b1722b8',22);type('Санкт-Петербург',-107,-217,14,white,'MB','center',134)
      rect(54,-239,125,32,lime,20);type('Парк и сад',116,-217,15,dark)
      for(let m=0;m<4;m++){
        rect(-170+86*m,95,82,3,'#ffffff70',3)
        if(!m)rect(-170,95,82*clamp(t/4),3,lime,3)
      }
      type('Пляж и парк',-170,144,36,white,'MB','left',326,-1)
      type('у метро Озерки',-170,181,36,white,'MB','left',326,-1)
      type('м. Озерки',-168,226,16,'#ebebeb','MM','left')
      rect(50,198,120,37,white,21);type('Читать',110,223,17,dark)
      if(drop>0)fade(show(drop,0,.65),()=>group(-4,-61,(.77+.23*show(drop,0,.72)),()=>{
        rect(-152,-36,304,72,ink,18);rect(-149,-33,298,66,lime,15)
        bookmark(-115,0,1.04,ink,ink);type('ХОЧУ СЮДА',17,12,32,ink,'MB','center',218,-.6)
      },-.09))
    },drop*.042)
    let a=show(t,.3,.28)*(1-show(t,1.5,.28))
    fade(a,()=>{for(let i=0;i<4;i++){let x=160+72*i;circle(x,832,26,i===3?lime:'#262629')
      if(i===0){line(x-6,826,x+6,838,'#aaa',2);line(x+6,826,x-6,838,'#aaa',2)}
      if(i===1)bookmark(x,832,.7,lime)
      if(i===2)for(let y of [827,834]){line(x-7,y+3,x,y-3,white,2);line(x,y-3,x+7,y+3,white,2)}
      if(i===3)group(x,832,1,()=>path('M0 9 C-25 -5 -8 -17 0 -7 C8 -17 25 -5 0 9Z',null,ink,2))
    }})
    if(t>3.56){
      let a=smooth((t-3.56)/.44)
      clip(80*(1-a),362*(1-a),mix(380,540,a),mix(475,960,a),32*(1-a),()=>sceneLake(t-4,true))
    }
  }
  function lastLake(t){
    sceneLake(t,true)
    textUp('…появился',t,270,173,54,-.13,ink,'MB',306)
    textUp('план',t,269,235,70,-.01,ink,'LI',278)
    textUp('на вечер.',t,267,295,60,.11,ink,'LI',260)
    under(t-.35,203,307,157,'#fff2cd')
    if(t>2.58){let k=smooth((t-2.58)/.44)
      group(270,511,Math.max(k*65,.001),()=>path('M0 -22 Q3 -3 22 0 Q3 3 0 22 Q-3 3 -22 0 Q-3 -3 0 -22Z',dark))
    }
  }
  function outro(t){
    route(t+11)
    const s=show(t,0,.39)
    group(270,492,.78+.22*s,()=>{
      fade(s,()=>logo(0,-232,305))
      textUp('Соцсеть городских открытий',t,0,-141,24,.10,'#deded8','MM',379)
      textUp('Добавь своё',t,0,-53,57,.16)
      textUp('место',t,-3,27,84,.27,white,'LI')
      let f=show(t,.53,.42)
      fade(f,()=>group(0,135+(1-f)*32,.93+.07*f,()=>{
        rect(-173,-45,346,90,lime,48)
        type('mesta.city',-19,13,43,dark,'MB','center',239,-1.7)
        path('M106 12 L129 -11 M109 -11 H129 V9',null,dark,5)
      }))
      for(let [x,y,r,d] of [[157,13,14,.43],[-147,48,10,.64],[133,-3,6,.71]])star(x,y,r*show(t,d,.4)*(1+.12*sin(5*t+d)),lime,t*.45)
    })
  }
  return function draw(t){
    c.save();c.scale(surface.width/W,surface.height/H);c.lineJoin='round';c.lineCap='round'
    rect(0,0,W,H,dark)
    if(t<2.5)train(t)
    else if(t<6)proof(t-2.5)
    else if(t<10)editor(t-6)
    else if(t<14)card(t-10)
    else if(t<17)lastLake(t-14)
    else outro(t-17)
    printNoise(t,t<6||t>=14&&t<17?.98:.32)
    c.restore()
  }
}
if(typeof module!=='undefined')module.exports=makeFilm
