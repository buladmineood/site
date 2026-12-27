/* Триизмерната преписка в началото на страницата. Библиотеката three.js се зарежда от нашия адрес
   след самата страница. Докато дойде, или ако устройството не може, стои рисуван лист. */
(()=>{
'use strict';
const pusni=async()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,stage=document.getElementById('stage'),story=document.getElementById('story');
let gl;try{gl=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
try{await Promise.race([Promise.all([document.fonts.load('700 40px Onest','Абв'),document.fonts.load('500 40px Onest','Абв')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
gl.outputEncoding=THREE.sRGBEncoding;gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;gl.domElement.addEventListener('webglcontextlost',e=>e.preventDefault());gl.setPixelRatio(Math.min(devicePixelRatio,1.75));
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,.1,60);cam.position.set(0,0,10.5);
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
/* отражения */
{const e=new THREE.Scene();e.background=new THREE.Color('#8d98a8');for(const[x,y,z,w,h,c]of[[0,8,2,9,9,'#ffffff'],[-9,2,3,5,9,'#fff3dc'],[9,0,2,3,8,'#dfeaff'],[0,-8,0,12,12,'#3a4a66']]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}const pm=new THREE.PMREMGenerator(gl);S.environment=pm.fromScene(e,.04).texture}
S.add(new THREE.AmbientLight('#ffffff',.3));
const sun=new THREE.DirectionalLight('#fff4e0',.62);sun.position.set(-4,6,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:24});sun.shadow.radius=5;sun.shadow.bias=-.0008;S.add(sun);
const W=2.5,H=3.5,F=.56,N='#10294c',G='#b5862a';
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
const shape=()=>{const s=new THREE.Shape();s.moveTo(-W/2,-H/2);s.lineTo(W/2,-H/2);s.lineTo(W/2,H/2-F);s.lineTo(W/2-F,H/2);s.lineTo(-W/2,H/2);s.closePath();return s};
const uv=g=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/W+.5,p.getY(i)/H+.5);return g};
const page=(x,rows,on)=>{x.fillStyle='#fff';x.fillRect(0,0,1000,1400);x.strokeStyle=N;x.lineWidth=14;x.strokeRect(6,6,988,1388);x.beginPath();x.moveTo(1000-F/W*1000-4,0);x.lineTo(1000,F/H*1400+4);x.stroke();
 const l=(a,b,w,c='#e6dccb')=>{x.strokeStyle=c;x.lineWidth=15;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(a+w,b);x.stroke()};
 if(rows){x.fillStyle=N;x.beginPath();x.moveTo(110,100);x.arcTo(260,100,260,250,24);x.arcTo(260,250,110,250,24);x.arcTo(110,250,110,100,24);x.arcTo(110,100,260,100,24);x.fill();x.fillStyle='#fff';x.font='700 62px Onest,sans-serif';x.textAlign='center';x.fillText('BA',185,197);l(310,152,360);l(310,204,220);
 x.textAlign='left';x.fillStyle=N;x.font='700 68px Onest,sans-serif';x.fillText('Вашата преписка',110,396);
 ['Подготвена','Подадена','Проследява се','Получена'].forEach((t,i)=>{const y=520+i*138,d=i<on,c=i==on,k=c?'#80590f':d?N:'#8793a6';x.lineWidth=10;x.strokeStyle=k;x.fillStyle=k;x.beginPath();x.arc(144,y,32,0,7);d?x.fill():x.stroke();if(d){x.strokeStyle='#fff';x.lineWidth=9;x.beginPath();x.moveTo(129,y+1);x.lineTo(140,y+13);x.lineTo(160,y-11);x.stroke()}else if(c){x.beginPath();x.arc(144,y,13,0,7);x.fill()}x.fillStyle=k;x.font=`${c?700:500} 58px Onest,sans-serif`;x.fillText(t,210,y+20)});
 l(110,1130,440);l(110,1180,380);l(110,1230,300)}
 else{l(110,140,360,N);l(110,250,560);for(let i=0;i<13;i++)l(110,330+i*70,i%4==3?420:760,i%5==0?'#c9b27a':'#d6dbe3')}};
const pages=[0,1,2,3,4].map(o=>tex(1000,1400,x=>page(x,1,o)));
const doc=new THREE.Group();S.add(doc);
const body=new THREE.Mesh(new THREE.ExtrudeGeometry(shape(),{depth:.05,bevelEnabled:false}),new THREE.MeshStandardMaterial({color:'#e9e4da',roughness:.7}));body.position.z=-.051;body.castShadow=true;
const front=new THREE.Mesh(uv(new THREE.ShapeGeometry(shape())),new THREE.MeshStandardMaterial({map:pages[0],roughness:.75,envMapIntensity:.9}));front.receiveShadow=true;
const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute([W/2-F,H/2,0,W/2-F,H/2-F,.14,W/2,H/2-F,0],3));fg.computeVertexNormals();
const fold=new THREE.Mesh(fg,new THREE.MeshStandardMaterial({color:'#b9c6d8',roughness:.5,side:2}));fold.position.z=.012;
doc.add(body,front,fold);
/* свободни листове */
const bend=new THREE.PlaneGeometry(W,H,12,16);{const p=bend.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,.16*Math.sin(x*1.1+.5)+.1*Math.cos(y*1.2))}bend.computeVertexNormals()}
const flat=new THREE.PlaneGeometry(W,H);
const sheet=tex(500,700,x=>{x.scale(.5,.5);page(x,0)}),mats=['#ffffff','#ffffff','#f4e6c8','#c8d6e8'].map(c=>new THREE.MeshStandardMaterial({map:sheet,color:c,roughness:.8,side:2}));mats.push(new THREE.MeshStandardMaterial({color:'#1d4274',roughness:.55,side:2}),new THREE.MeshStandardMaterial({color:'#d3a03a',roughness:.45,side:2}));
let sd=11;const R=()=>(sd=sd*16807%2147483647)/2147483647,E=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));
const C=22,loose=[...Array(C)].map((_,i)=>{const m=new THREE.Mesh(bend,mats[i%6]);m.castShadow=true;doc.add(m);
 const a=i*2.4,d=2.1+R()*1.9,ring=i/C*Math.PI*2,f=(i/(C-1)-.5);
 return{m,ph:R()*6.3,k:[
 {p:V(Math.cos(a)*d*1.05,Math.sin(a)*d*.95,-1-R()*3.4+(i%7==0?2.6:0)),q:E(R()*2.4-1.2,R()*2.4-1.2,R()*6),s:.3+R()*.16},
 {p:V(Math.cos(ring)*3.1,Math.sin(ring)*.9-.1,Math.sin(ring)*-2.6-.4),q:E(0,-ring+Math.PI/2,.12),s:.34},
 {p:V(f*4.6,1.15-f*f*6.2,-.35-i*.035),q:E(0,0,-f*1.7),s:.74},
 {p:V(R()*.03,R()*.03,-.09-i*.028),q:E(0,0,(R()-.5)*.02),s:1},
 {p:V(R()*.03,R()*.03,-.09-i*.028),q:E(0,0,(R()-.5)*.02),s:1}]}});
/* полумесеците от логото */
const moon=(R0,r0,d,c,rot)=>{const x=(d*d-r0*r0+R0*R0)/(2*d),a=Math.acos(x/R0),b=Math.acos((x-d)/r0),s=new THREE.Shape(),n=60;for(let i=0;i<=n;i++){const t=a+(2*Math.PI-2*a)*i/n;s[i?'lineTo':'moveTo'](R0*Math.cos(t),R0*Math.sin(t))}for(let i=n-1;i>0;i--){const t=b+(2*Math.PI-2*b)*i/n;s.lineTo(d+r0*Math.cos(t),r0*Math.sin(t))}
 const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.04,bevelSegments:3}),new THREE.MeshStandardMaterial({color:c,metalness:.75,roughness:.28}));m.castShadow=true;const g=new THREE.Group();m.rotation.z=rot;g.add(m);S.add(g);return g};
const m1=moon(2.55,2.4,.42,'#d9a437',.55),m2=moon(2.8,2.66,.4,'#24528f',2.05);
/* печат */
const gold=new THREE.MeshStandardMaterial({color:'#d9a437',metalness:.85,roughness:.25}),navy=new THREE.MeshStandardMaterial({color:'#16386a',roughness:.3,metalness:.2});
const stamp=new THREE.Group();{const a=new THREE.Mesh(new THREE.CylinderGeometry(.6,.62,.2,48),gold),b=new THREE.Mesh(new THREE.LatheGeometry([[0,.1],[.5,.1],[.46,.24],[.2,.42],[.15,.85],[.24,1.12],[.36,1.36],[.36,1.6],[.22,1.8],[0,1.86]].map(q=>new THREE.Vector2(...q)),48),navy);a.position.y=.1;stamp.add(a,b);stamp.children.forEach(m=>m.castShadow=true);stamp.rotation.x=Math.PI/2}
const sg=new THREE.Group();sg.add(stamp);doc.add(sg);
const seal=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(512,512,x=>{x.translate(256,256);x.strokeStyle=x.fillStyle='#80590f';x.lineWidth=13;x.beginPath();x.arc(0,0,236,0,7);x.stroke();x.lineWidth=5;x.beginPath();x.arc(0,0,206,0,7);x.stroke();x.textAlign='center';x.font='800 63px Onest,sans-serif';x.fillText('ПОДАДЕНО',0,22);x.fillRect(-150,-62,300,6);x.fillRect(-150,50,300,6);x.font='700 38px Onest,sans-serif';x.fillText('БУЛАДМИН',0,-88);x.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?18:42;x.lineTo(Math.cos(a)*q,118+Math.sin(a)*q)}x.fill()})}));
seal.position.set(.52,-1.06,.012);seal.rotation.z=.2;doc.add(seal);
/* отметка */
const cs=new THREE.Shape();[[-.75,.02],[-.5,.27],[-.2,-.03],[.58,.75],[.83,.5],[-.2,-.53]].forEach((q,i)=>cs[i?'lineTo':'moveTo'](...q));
const chk=new THREE.Mesh(new THREE.ExtrudeGeometry(cs,{depth:.2,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4}),gold);chk.castShadow=true;doc.add(chk);
S.traverse(o=>{if(o.material&&o.material.color&&!o.material._l){o.material._l=1;o.material.color.convertSRGBToLinear();if(o.material.isMeshStandardMaterial)o.material.envMapIntensity=o.material.metalness>.5?1.25:.5}});
/* пози на документа за всяка стъпка: x-наклон, y-завъртане, z, мащаб */
const P=[[-.04,-.42,.05,.98],[.02,.22,-.02,.88],[.04,-.12,0,.82],[-.78,.12,.3,.94],[.02,-.34,.03,1]];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=t=>(t=cl(t),t*t*(3-2*t)),mix=(a,b,t)=>a+(b-a)*t;
const c0=new THREE.Color('#fbfaf7'),c1=new THREE.Color('#10294c'),bc=new THREE.Color();
let w=0,h=0,cur=0,mx=0,my=0,tx=0,ty=0,seen=true;
const size=()=>{w=stage.clientWidth;h=stage.clientHeight;gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
const draw=(s,t)=>{const i=Math.min(3,s|0),f=s-i,e=sm((f-.12)/.76),narrow=w<861;
 const q=P[i].map((v,j)=>mix(v,P[i+1][j],e));
 doc.rotation.set(q[0]+my*.08,q[1]+mx*.16+Math.sin(t*.6)*.05,q[2]);doc.position.y=Math.sin(t*.9)*.05;doc.scale.setScalar(q[3]);
 loose.forEach((o,n)=>{const d=n/C*.3,g=sm((f-.06-d)/.62),a=o.k[i],b=o.k[i+1],fl=1-cl(s-1.4);o.m.position.lerpVectors(a.p,b.p,g);o.m.position.y+=Math.sin(t*.8+o.ph)*.1*fl;o.m.position.z+=Math.sin(g*Math.PI)*.5*(i<2?1:0);THREE.Quaternion.slerp(a.q,b.q,o.m.quaternion,g);
  if(fl>0){o.m.rotateY(Math.sin(t*.5+o.ph)*.18*fl);o.m.rotateX(Math.cos(t*.4+o.ph)*.14*fl)}o.m.scale.setScalar(mix(a.s,b.s,g));o.m.geometry=s>2.35?flat:bend});
 const z=s*1.25+t*.12;m1.rotation.set(.35+Math.sin(z)*.5,-.3+Math.cos(z*.8)*.6,z*.35);m2.rotation.set(-.3+Math.cos(z)*.45,.35+Math.sin(z*.9)*.6,-z*.3);
 const ms=1-.12*sm(s-1.5);m1.scale.setScalar(ms);m2.scale.setScalar(ms);
 const dn=sm((s-2.35)/.5),up=sm((s-2.98)/.4);sg.visible=s>2.3&&s<3.42;sg.position.set(mix(2.4,.52,dn)+up*1.6,-1.06+up*.6,mix(4.4,0.02,dn*dn)+up*4.4);
 seal.visible=s>2.86;
 const k=sm((s-3.45)/.4);chk.visible=k>.01;chk.scale.setScalar(k*.95);chk.position.set(1.3,1.35,.45);chk.rotation.set(0,(1-k)*5+Math.sin(t)*.2,0);
 const pg=s<2.86?0:s<3.5?2:4;if(front.material.map!==pages[pg]){front.material.map=pages[pg]}
 stage.style.background='#'+bc.copy(c0).lerp(c1,sm((s-.5)/.4)).getHexString();
 const n=sm(s);let ox=narrow?0:.245,oy=narrow?mix(.285,-.17,n):.02;cam.position.z=narrow?mix(h/w>1.3?17:15,h/w>1.3?15.5:14,n):Math.max(1,1.45/(w/h))*mix(12,10.8,n);
 cam.setViewOffset(w,h,-ox*w,-oy*h,w,h);gl.render(S,cam)};
const target=()=>cl(-story.getBoundingClientRect().top/h,0,4);
size();cur=target();stage.appendChild(gl.domElement);document.getElementById('plain').remove();
const ro=new ResizeObserver(()=>{size();draw(cur,0)});ro.observe(stage);
if(still){draw(cur,0);addEventListener('scroll',()=>{draw(target(),0)},{passive:true});return}
let varvi=false;
const io=new IntersectionObserver(v=>{seen=v[v.length-1].isIntersecting;if(seen&&!varvi){varvi=true;requestAnimationFrame(loop)}});
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}});
const loop=t=>{if(seen){cur+=(target()-cur)*.11;mx+=(tx-mx)*.06;my+=(ty-my)*.06;draw(cur,t/1000);requestAnimationFrame(loop)}else varvi=false};
io.observe(story);
};
if(navigator.connection&&navigator.connection.saveData)return;
const zaredi=()=>{const s=document.createElement('script');s.src='/assets/js/three.min.js?v=128';s.onload=pusni;document.head.append(s)};
if(document.readyState==='complete')zaredi();else addEventListener('load',zaredi);
})();
