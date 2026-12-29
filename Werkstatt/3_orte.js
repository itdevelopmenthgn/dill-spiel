// ===== Orte: Grundlagen, Schotterweg, Hof =====
let O;const B3=(w,h,d)=>new THREE.BoxGeometry(w,h,d),W=0xffffff;
const ort=(name,extra)=>O=Object.assign({name,g:new THREE.Group(),box:[],wat:[],sl:[],tick:[],start:[0,0,0,0]},extra);
function teil(g,m,x,y,z,p){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(p||O.g).add(o);return o}
function koll(x,y,z,w,h,d,e){const b=Object.assign({x0:x-w/2,x1:x+w/2,y0:y,y1:y+h,z0:z-d/2,z1:z+d/2},e);O.box.push(b);return b}
function kiste(x,y,z,w,h,d,m,e){const o=teil(B3(w,h,d),m,x,y+h/2,z);if(!e||!e.leer)koll(x,y,z,w,h,d,e);return o}
function boden(w,d,m,x,z,y=0){const o=teil(new THREE.PlaneGeometry(w,d),m,x,y,z);o.rotation.x=-PI/2;o.castShadow=false;return o}
const slm=(...p)=>p.forEach(([x,y,z])=>O.sl.push({x,y,z}));
function himmel(o,u,wolken){
  const t=male(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h*.55);g.addColorStop(0,o);g.addColorStop(1,u);x.fillStyle=g;x.fillRect(0,0,w,h);
    for(let i=0;i<wolken;i++){const X=zu()*w,Y=zr(60,h*.42),r=zr(24,80),c=zu()<.5?'255,255,255':'120,128,146';for(const dx of[-w,0,w]){x.save();x.translate(X+dx,Y);x.scale(1,.42);const q=x.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(${c},.26)`);q.addColorStop(1,`rgba(${c},0)`);x.fillStyle=q;x.fillRect(-r,-r,2*r,2*r);x.restore()}}});
  const m=new THREE.Mesh(new THREE.SphereGeometry(90,32,20),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false}));m.renderOrder=-5;O.g.add(m)}
let tanM;
function tanne(x,z,h){tanM=tanM||new THREE.MeshStandardMaterial({map:TX.tanne,alphaTest:.4,side:THREE.DoubleSide,roughness:1});const g=new THREE.Group();
  for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(h*.55,h),tanM);p.rotation.y=i*PI/3+x;p.position.y=h/2-.1;p.castShadow=i===0;g.add(p)}g.position.set(x,0,z);O.g.add(g)}
function busch(x,z,r){const m=mat(zu()<.5?0x4c6a30:0x5d7a3a),g=new THREE.IcosahedronGeometry(r,3),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const q=1+.18*Math.sin(p.getX(i)*13+p.getY(i)*17)*Math.cos(p.getZ(i)*15);p.setXYZ(i,p.getX(i)*q,p.getY(i)*q*.85,p.getZ(i)*q)}const nn=g.attributes.normal,q9=new V3();for(let i=0;i<p.count;i++){q9.fromBufferAttribute(p,i).normalize();nn.setXYZ(i,q9.x,q9.y,q9.z)}teil(g,m,x,r*.55,z);koll(x,0,z,r*1.6,r*1.3,r*1.6)}
function waechter(o){const w=Object.assign({x:0,z:0,y:0,blick:0,an:1,fov:.62,reich:7,seh:0,i:0,pau:0},o);if(w.weg)[w.x,w.z]=w.weg[0];w.K=o.K||kind(o.k);O.g.add(w.K.G);const n=20,P=[0,0,0],I=[];
  for(let i=0;i<=n;i++){const a=-w.fov+2*w.fov*i/n;P.push(Math.sin(a),0,Math.cos(a));if(i)I.push(0,i,i+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);
  w.ke=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffe34a,transparent:true,opacity:.26,side:THREE.DoubleSide,depthWrite:false}));w.ke.scale.set(w.reich,1,w.reich);O.g.add(w.ke);O.wat.push(w);return w}
const BLOND={lang:1,haar:0xe9c766,pulli:0x2f5fa8,hose:0x4a5a78},BRAUN={haar:0x5a3820,pulli:0xb8422e,hose:0x3c4048,handy:1};
function rad(x,z,ry,f,g=1){const q=new THREE.Group(),r=mat(0x18181a),m=mat(f,null,1,1,{roughness:.4}),s=mat(0xc8ccd0,null,1,1,{roughness:.3,metalness:.6});
  const st=(a,b,R1,mm)=>{const v=new V3().subVectors(b,a),o=new THREE.Mesh(new THREE.CylinderGeometry(R1,R1,v.length(),6),mm);o.position.copy(a).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(_u,v.normalize());o.castShadow=true;q.add(o)};
  for(const X of[-.42,.42]){const o=new THREE.Mesh(new THREE.TorusGeometry(.25,.032,8,28),r);o.position.set(X,.28,0);o.castShadow=true;q.add(o);for(let i=0;i<4;i++){const a=i*PI/4;st(new V3(X+Math.cos(a)*.24,.28+Math.sin(a)*.24,0),new V3(X-Math.cos(a)*.24,.28-Math.sin(a)*.24,0),.003,s)}}
  const a=new V3(-.42,.28,0),b=new V3(-.05,.27,0),c=new V3(-.16,.62,0),d=new V3(.3,.64,0),e=new V3(.42,.28,0);[[a,b],[a,c],[b,c],[b,d],[c,d],[d,e]].forEach(([u,v])=>st(u,v,.018,m));
  st(d,new V3(.27,.8,0),.014,s);st(new V3(.27,.8,-.2),new V3(.27,.8,.2),.014,s);st(c,new V3(-.18,.74,0),.013,s);const sa=new THREE.Mesh(new THREE.SphereGeometry(.09,10,6),r);sa.scale.set(1.25,.35,.75);sa.position.set(-.18,.76,0);q.add(sa);
  q.position.set(x,0,z);q.rotation.y=ry;q.scale.setScalar(g);O.g.add(q);koll(x,0,z,Math.abs(Math.cos(ry))*1.25*g+.15,.62*g,Math.abs(Math.sin(ry))*1.25*g+.15);return q}
// ---------- 1 Schotterweg ----------
function schotterweg(){
  ort('Der Schotterweg',{start:[0,0,-1.5,0],tipp:'Schleich den Weg entlang bis zum Hof. Guckt jemand? Dann lass alles los und stell dich tot!',ziel:p=>p.z<-41});sd=11;
  himmel('#7d8ba6','#dfe4ea',34);S.fog=new THREE.Fog(0xd3d9e0,22,75);sonne(-7,13,6,0xfff0d8,9);HEMI.intensity=.78;SUN.intensity=.95;
  boden(120,120,mat(W,TX.gras,34,34),0,-20,-.02);boden(5.2,52,mat(W,TX.schotter,2.4,22),0,-20);
  for(let i=0;i<110;i++)teil(new THREE.DodecahedronGeometry(zr(.02,.055),0),mat([0x9a9a98,0x787c84,0xb8ac98][i%3]),zr(-2.6,2.6),.01,zr(-44,3));
  // Weißes Gebäude mit dunklem Dachrand
  kiste(-5,0,-8,3.6,3.2,9,mat(W,TX.putz,4,2));kiste(-5,3.15,-8,4.4,.22,9.8,mat(0x5a4030,TX.bretter,1,1),{leer:1}).rotation.z=-.16;kiste(-3.17,0,-3.55,.14,3.1,.12,mat(0x8a5236,TX.bretter),{leer:1});for(let i=0;i<8;i++)kiste(-3,2.75,-12.2+i*1.2,.35,.12,.1,mat(0x4a3426),{leer:1});
  // Trampolin mit Netz, ein Kind springt
  const X=-5,Z=-19;teil(new THREE.TorusGeometry(1.7,.06,8,36),mat(0x2a8a6a),X,.8,Z).rotation.x=PI/2;const tu=teil(new THREE.CircleGeometry(1.65,32),mat(0x17191c),X,.8,Z);tu.rotation.x=-PI/2;
  for(let i=0;i<8;i++){const a=i*PI/4;kiste(X+Math.sin(a)*1.72,0,Z+Math.cos(a)*1.72,.05,2.5,.05,mat(0x30343a),{leer:1})}
  const net=new THREE.Mesh(new THREE.CylinderGeometry(1.72,1.72,1.65,32,8,true),new THREE.MeshBasicMaterial({color:0x10141a,wireframe:true,transparent:true,opacity:.25}));net.position.set(X,1.65,Z);O.g.add(net);koll(X,0,Z,3.3,.7,3.3,{glas:1});
  const w1=waechter({k:BLOND,x:X,z:Z,y:.8,reich:8,fov:.5});O.tick.push((dt,t)=>{const q=t*2.6%PI;w1.y=.82+Math.sin(q)*.75;w1.blick=PI/2+Math.sin(t*.55)*2.3;w1.K.ar.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.5+Math.sin(q)*1.1));tu.position.y=.8-(q<.25||q>2.9?.1:0)});
  // Grüner Zaun links, kleine Garage und Tannen rechts
  const zm=mat(0x2f6a4a);for(let z=-23;z>-42;z-=1.6)kiste(-3.1,0,z,.05,1.1,.05,zm,{leer:1});for(const y of[.25,.6,1])kiste(-3.1,y,-32,.025,.03,18.4,zm,{leer:1});koll(-3.1,0,-32,.2,1.2,19,{glas:1});
  kiste(4.7,0,-7,2.6,2.2,3.4,mat(0xe2e2dc,TX.putz,2,2));kiste(4.7,2.2,-7,2.9,.14,3.7,mat(0x55595e),{leer:1});kiste(3.38,.05,-7,.06,1.95,2.5,mat(0x7a5c40),{leer:1});for(let i=0;i<10;i++)kiste(3.33,.05,-8.15+i*.255,.03,1.95,.05,mat(0x5e4630),{leer:1});
  for(let i=0;i<30;i++)tanne(zr(3.9,13),zr(-46,-10.5),zr(4.5,9.5));for(let i=0;i<16;i++)tanne(zr(-22,-9),zr(-48,2),zr(4,8));for(let i=0;i<14;i++)tanne(zr(-16,16),zr(-66,-52),zr(6,10));
  koll(3.4,0,-28,.3,3,37,{glas:1});koll(3.4,0,-2,.3,3,8,{glas:1});koll(-3.4,0,-1,.3,3,6,{glas:1});koll(0,0,1.2,8,3,.3,{glas:1});koll(-3.15,0,-14.8,.3,3,5,{glas:1});koll(-3.2,0,-20,.2,3,7,{glas:1});
  // Verstecke
  busch(1.7,-13,.55);busch(-2.1,-16.4,.5);busch(2.2,-22,.62);busch(-1.9,-28,.55);busch(1.3,-35.5,.55);
  const hz=mat(W,TX.kiefer);for(let i=0;i<5;i++)teil(new THREE.CylinderGeometry(.13,.13,1.5,10),hz,-1.2+(i%3)*.27+(i>2?.13:0),i>2?.36:.13,-21.4).rotation.x=PI/2;koll(-.95,0,-21.4,.85,.5,1.5);kiste(.2,0,-31.5,1.1,.55,.6,mat(W,TX.bretter,1,.5));
  waechter({k:BRAUN,weg:[[-1.2,-26],[.9,-33],[-.6,-39.5],[1.2,-33]],v:1.05,reich:6.2});
  for(const s of[-1,1]){kiste(s*2.6,0,-42,2.4,2.3,.25,mat(W,TX.bretter,1,1.4));kiste(s*1.35,0,-42,.2,2.6,.3,mat(0x4a3426))}
  slm([.6,0,-6],[-1.8,0,-12],[1.7,0,-15],[-2.2,0,-18.2],[1.2,0,-20],[-.95,.5,-21.4],[2.5,0,-25],[-1.9,0,-30],[.2,.55,-31.5],[-1.6,0,-36],[1.6,0,-38.5],[0,0,-40.5]);return O}
// ---------- 2 Hof ----------
function hof(){
  ort('Der Hof',{start:[0,0,7.2,0],tipp:'Versteck dich hinter Tonnen und Kisten. Die Haustür ist ganz hinten links, beim grünen Pfeil.',ziel:p=>p.z<-7.1&&p.x<-3.6&&p.x>-5.6});sd=23;
  himmel('#8aa4c8','#f0e2c8',18);S.fog=new THREE.Fog(0xe4ddd0,25,80);sonne(8,12,5,0xffe2b0,10);HEMI.intensity=.75;SUN.intensity=1.05;
  boden(60,60,mat(W,TX.gras,18,18),0,0,-.03);boden(17,17,mat(W,TX.pflaster,5,5),0,0);
  const ho=mat(W,TX.bretter,3,2);kiste(-5.5,0,-8.6,6,4.6,.4,mat(0xf4ead2,TX.putz,4,2));kiste(.75,0,-8.6,6.5,3.4,.4,ho);kiste(8.65,0,-8.6,2.1,3.4,.4,ho);kiste(5.8,2.45,-8.6,3.6,.95,.4,ho,{leer:1});koll(5.8,0,-8.75,3.6,3.4,.3,{glas:1});
  // Die offene Holzgarage aus Kapitel 1, vom Hof aus gesehen
  const gb=mat(W,TX.kiefer);for(const x of[4.05,7.55])kiste(x,0,-8.45,.18,2.5,.2,gb,{leer:1});kiste(5.8,2.4,-8.45,3.7,.16,.2,gb,{leer:1});boden(12,5.6,mat(0xb0aca4,TX.putz,5,3),3.6,-11.5,-.005);kiste(3.6,0,-14.3,12.2,3.4,.2,ho,{leer:1});for(const x of[-2.4,9.6])kiste(x,0,-11.5,.2,3.4,5.6,ho,{leer:1});kiste(3.6,3.4,-11.5,12.8,.14,6.4,mat(0x8a6a4a,TX.bretter,4,2),{leer:1});auto(.9,-11.3,-PI/2);
  for(const[x,y,z,w,h,d,f]of[[8.6,0,-13.4,1.1,.8,.9,0xd8262e],[8.5,.8,-13.4,.9,.6,.8,0xc8a878],[7.3,0,-13.7,.8,.55,.7,0xc8a878],[8.9,0,-11.9,.8,.9,.9,0x2a2c30],[8.9,.9,-11.9,.7,.4,.7,0xf0f0ea],[6.2,0,-13.8,.7,1.1,.5,0xc8a878]])kiste(x,y,z,w,h,d,mat(f),{leer:1});rad(7.1,-10.6,.9,0xc03a3a);O.box.pop();rad(6.1,-9.9,.5,0xe8c820,.7);O.box.pop();kiste(-8.6,0,0,.4,2.4,17.5,ho);kiste(8.6,0,0,.4,2.4,17.5,mat(0xf0f0ea,TX.putz,6,1));kiste(-5.2,0,8.6,7,2.3,.4,ho);kiste(5.2,0,8.6,7,2.3,.4,ho);koll(0,0,8.7,4,3,.2,{glas:1});
  // Haustür mit Stufe
  kiste(-4.6,0,-7.95,1.9,.12,1,mat(0x8f949c));kiste(-4.6,.12,-8.38,1.5,2.3,.04,mat(0xf4f4f0),{leer:1});kiste(-4.6,.12,-8.34,1.25,2.15,.08,mat(0xd0a080,TX.kiefer),{leer:1});teil(new THREE.SphereGeometry(.05,10,8),mat(0xd8b04a,null,1,1,{metalness:.7,roughness:.3}),-4.12,1.15,-8.27);
  const pf=new THREE.Mesh(new THREE.ConeGeometry(.16,.34,4),new THREE.MeshBasicMaterial({color:0xb6ff3a}));pf.rotation.x=PI;O.g.add(pf);O.tick.push((d,t)=>pf.position.set(-4.6,1.15+Math.sin(t*3)*.1,-7.5));
  kiste(-7,1.25,-8.38,1.16,1.2,.04,mat(0xf4f4f0),{leer:1});kiste(-7,1.3,-8.36,1,1.1,.06,mat(0x9fc4d8,null,1,1,{roughness:.15,metalness:.3}),{leer:1});
  const tonne=(x,z,f)=>{const m=mat(0x3a3f46,null,1,1,{roughness:.6});kiste(x,.06,z,.6,.98,.62,m);kiste(x,1.04,z,.68,.09,.7,mat(f,null,1,1,{roughness:.5}),{leer:1}).rotation.x=.06;for(const s of[-1,1])teil(new THREE.CylinderGeometry(.1,.1,.08,14),mat(0x111111),x+s*.27,.1,z-.26).rotation.z=PI/2};
  tonne(-1.6,-7.6,0x2f7a3a);tonne(-.85,-7.6,0xe8c820);tonne(-.1,-7.6,0xe8c820);tonne(.65,-7.6,0x26282c);tonne(-5.6,-1.2,0x3a62a8);tonne(-6.35,-1.2,0x26282c);tonne(3.2,3.1,0x2f7a3a);
  const fass=(x,z)=>{const m=mat(W,TX.rost,2,1,{roughness:.8});teil(new THREE.CylinderGeometry(.3,.3,.9,22),m,x,.45,z);for(const y of[.04,.3,.6,.88])teil(new THREE.TorusGeometry(.305,.018,6,26),m,x,y,z).rotation.x=PI/2;koll(x,0,z,.56,.9,.56)};fass(1.7,-6.4);fass(-2.4,1.2);
  const al=mat(0xc4cad0,null,1,1,{metalness:.6,roughness:.35}),bl=mat(0x3a78c8),lg=new THREE.Group();for(const s of[-1,1])teil(B3(.05,2.9,.07),al,s*.24,1.45,0,lg);for(let i=0;i<9;i++)teil(B3(.48,.035,.06),i%2?al:bl,0,.25+i*.3,0,lg);lg.position.set(3,0,-7.6);lg.rotation.x=-.22;O.g.add(lg);koll(3,0,-7.7,.6,2.6,.6,{glas:1});
  rad(-3.6,4.2,.5,0x3fae4a);rad(-4.6,5.4,.35,0xd84a8a,.85);rad(5.6,-4.6,1.1,0xc03a3a);rad(4.9,-1.4,-.5,0xf0c030,.72);rad(1.1,5.1,1.35,0xe86aa8,.68);
  const rt=mat(0xd8262e,null,1,1,{roughness:.35});kiste(2.4,.42,.2,.5,.06,.5,rt);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])kiste(2.4+a*.2,0,.2+b*.2,.06,.43,.06,rt,{leer:1}).rotation.set(b*.12,0,-a*.12);
  const du=mat(0x2a2c30);kiste(6.8,0,-6.9,1.2,.5,.8,rt);kiste(6.8,.5,-6.9,1,.45,.7,du);kiste(.4,0,2.4,.9,.62,.7,mat(W,TX.bretter));kiste(-.1,0,-2.3,1.2,.75,.7,mat(W,TX.kiefer));kiste(4.6,0,1.6,.8,.7,.8,du);kiste(-6.6,0,3.1,1.4,.8,.9,mat(W,TX.bretter));
  for(let i=0;i<9;i++)teil(i%3?B3(.14,.1,.2):new THREE.SphereGeometry(.13,14,10),mat([0xf0c030,0x3a78c8,0xd8262e,0x3fae4a][i%4],null,1,1,{roughness:.4}),zr(-1,6),.09,zr(-6,6.5)).rotation.y=zu()*6;
  for(let i=0;i<40;i++)teil(new THREE.ConeGeometry(.02,.14,4),mat(0x6f9a3a),zr(-8,8),.06,zr(-8,8)).castShadow=false;
  tanne(-12,-13,9);tanne(12,-14,8);tanne(-13,3,8);tanne(13,6,9);tanne(2,-18,8);tanne(7,-17.5,10);
  waechter({k:BRAUN,weg:[[-1.5,3.2],[-1.3,-.6],[-4,-3.6],[1.2,-4.4],[3.9,-3],[1.5,-.9]],v:1.2,reich:6.4});waechter({k:BLOND,weg:[[6.6,4.6],[6.4,-2.6],[3.4,-5.2],[3.7,5.4]],v:.95,reich:5.6,fov:.55});
  slm([-2,0,6],[2.4,.48,.2],[4.6,.7,1.6],[.4,.62,2.4],[-.1,.75,-2.3],[-6.6,.8,3.1],[-7.6,0,-.2],[6,0,6.8],[7.6,0,-3.6],[1.7,.9,-6.4],[-7.4,0,-6.4],[-3.1,0,-4.8]);return O}
