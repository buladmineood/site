/* Картините на услугите, сградата и екраните на системите, и движението им при превъртане.
   Рисунка се слага с <div class="pic" data-kartina="imoti">, екран с <div class="scr" data-ekran="portal">.
   Без JavaScript текстът на страницата остава пълен. */
(()=>{
'use strict';
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const N='#10294c',M='#2b4f80',G='#b5862a',L='#e0b65e';
let sd=7;
const R=()=>(sd=sd*16807%2147483647)/2147483647;
const T=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const r=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
/* слой: d = дълбочина по вертикала, x = по хоризонтала */
const g=(d,c,x=0)=>`<g data-d="${d}" data-x="${x}">${c}</g>`;
const grad=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const binders=(y,h,w0,cols,x0=-20)=>{let x=x0,s='';while(x<830){const w=w0*(.75+R()*.5),hh=h*(.84+R()*.16),c=cols[R()*cols.length|0];s+=r(x,y-hh,w-3,hh,c,'rx="3"')+r(x+w-12,y-hh,9,hh,'#0002')+r(x+w*.2,y-hh*.82,w*.5,hh*.3,'#fdf9ee')+r(x+w*.27,y-hh*.74,w*.35,3,N)+r(x+w*.27,y-hh*.67,w*.25,3,N)+`<circle cx="${x+w*.45}" cy="${y-hh*.2}" r="${w*.13}" fill="#0004"/>`;x+=w}return s};
const tree=(x,y,s,c)=>p(`M${x} ${y-s}Q${x+s*.5} ${y-s*.9} ${x+s*.42} ${y-s*.45}Q${x+s*.4} ${y-s*.15} ${x} ${y-s*.16}Q${x-s*.42} ${y-s*.15} ${x-s*.42} ${y-s*.45}Q${x-s*.5} ${y-s*.9} ${x} ${y-s}Z`,c)+r(x-s*.04,y-s*.4,s*.08,s*.4,'#5a4330');
const house=(x,y,w,wall,roof)=>{const h=w*.62;return r(x,y-h,w,h,wall)+r(x+w*.68,y-h,w*.32,h,'#10294c18')+p(`M${x-w*.1} ${y-h}L${x+w*.12} ${y-h-w*.32}H${x+w*.88}L${x+w*1.1} ${y-h}Z`,roof)+p(`M${x+w*.6} ${y-h}L${x+w*.7} ${y-h-w*.32}H${x+w*.88}L${x+w*1.1} ${y-h}Z`,'#0002')+r(x+w*.7,y-h-w*.46,w*.09,w*.2,'#8a4a32')+T(3,i=>r(x+w*(.1+i*.3),y-h*.82,w*.17,h*.34,'#5a3b26')+r(x+w*(.12+i*.3),y-h*.79,w*.13,h*.28,'#ffe6a3')+r(x+w*(.18+i*.3),y-h*.79,w*.012,h*.28,'#5a3b26'))+r(x+w*.4,y-h*.4,w*.18,h*.4,'#6b4429')+r(x+w*.1,y-h*.36,w*.17,h*.22,'#5a3b26')+r(x+w*.12,y-h*.33,w*.13,h*.16,'#ffe6a3')};
const person=(x,y,s,c,skin='#d9a27c',hair='#3a2a20',bag='')=>`<g transform="translate(${x} ${y}) scale(${s})">${p('M-19 -88L-16 0H-2L0 -70L3 0H17L20 -88Z','#1c2b42')}${p('M-28 -150Q-26 -172 0 -174Q26 -172 28 -150L31 -92Q24 -80 22 -92L21 -76H-21L-22 -92Q-24 -80 -31 -92Z',c)}${p('M6 -174Q26 -172 28 -150L31 -92Q24 -80 22 -92L21 -76H8Z','#0002')}${r(-6,-184,12,14,skin)}<circle cy="-196" r="15" fill="${skin}"/>${p('M-16 -194Q-17 -214 0 -214Q17 -214 16 -194Q15 -182 0 -181Q-15 -182 -16 -194Z',hair)}${bag}</g>`;
const caseBag=r(24,-94,34,26,'#7a4e26','rx="3"')+p('M34 -94V-101H48V-94','none','stroke="#7a4e26" stroke-width="4"');

const scenes={
docs:()=>`<defs>${grad('a1','#e9d9b8','#c9a566')}</defs>`+
 g(26,r(-40,-120,880,900,'#7d5a35')+T(3,i=>r(-40,-90+i*190,880,176,'#4d351f')+binders(82+i*190,140,34,['#6d86a8','#8ea3bf','#a38352','#7b6a55','#56739c'])+r(-40,82+i*190,880,16,'#94693c')))+
 g(-20,T(2,i=>r(-60,236+i*300,920,24,'#b98552')+r(-60,260+i*300,920,10,'#0004'))+binders(236,214,66,[N,M,G,'#e8e0cf','#a33f35',N])+binders(536,216,66,[M,N,'#e8e0cf',G,N,'#a33f35']))+
 g(-75,r(-60,560,920,300,'#5f3f22')+r(-60,560,920,18,'#8a6036')+T(9,i=>p(`M${90+R()*16} ${556-i*13}l250 ${-6+R()*8}l6 12l-252 4Z`,i%3?'#fffdf6':'#e6dcc6'))+p('M112 440L330 424L344 440L118 456Z','#fff')+`<path d="M150 441l120 -8M154 448l150 -11" stroke="${N}" stroke-width="3"/>`+r(560,440,120,120,N,'rx="8"')+r(560,440,38,120,M,'rx="8"')+p('M590 440L574 330M616 440L622 310M648 440L676 340','none',`stroke="${L}" stroke-width="11" stroke-linecap="round"`)),
imoti:()=>`<defs>${grad('b1','#8fb4d6','#fbe3b4')}${grad('b2','#8fae5d','#5d8240')}</defs>`+
 g(40,r(-40,-120,880,900,'url(#b1)')+`<circle cx="600" cy="150" r="54" fill="#fff4cf"/>`)+
 g(26,p('M-40 330L60 210L130 262L250 120L340 226L420 176L560 300L660 216L840 330V700H-40Z','#7f9cc0')+p('M250 120L340 226L300 214L272 236L246 190L214 200L196 184Z','#eef4fa')+p('M660 216L720 254L690 262L664 246L636 252L630 240Z','#eef4fa'))+
 g(10,p('M-40 380Q120 270 300 344T620 320T840 350V760H-40Z','#6f9068')+T(16,i=>tree(-10+i*54+R()*20,372+R()*20,34+R()*16,i%2?'#4d7350':'#587f55')))+
 g(-14,p('M-40 420Q200 356 420 404T840 392V860H-40Z','url(#b2)')+`<g fill="none" stroke="#fffbe8" stroke-width="4" stroke-dasharray="14 9"><path d="M40 620L170 470L420 452L520 610Z"/><path d="M420 452L700 446L800 600L520 610"/></g>`+tree(90,470,110,'#3f6a3b')+tree(700,480,130,'#46733f')+house(230,556,250,'#fbf3e2','#b5502f'))+
 g(-70,p('M-40 650Q180 588 420 636T840 610V900H-40Z','#36582f')+T(26,i=>`<circle cx="${i*33-10}" cy="${640+R()*40}" r="${5+R()*6}" fill="${['#f7e3a0','#fff','#d9573f'][i%3]}"/>`)+`<ellipse cx="610" cy="606" rx="40" ry="10" fill="#0003"/>`+p('M610 604C570 540 548 512 548 476a62 62 0 0 1 124 0C672 512 650 540 610 604Z',N)+p('M610 604C650 540 672 512 672 476a62 62 0 0 0-40-58Q650 520 610 604Z','#0a1c37')+`<circle cx="610" cy="476" r="25" fill="${L}"/>`),
nasl:()=>`<defs>${grad('c1','#fff0c4','#f2b968')}</defs>`+
 g(28,r(-40,-120,880,900,'#8d4d3c')+T(19,i=>r(-40+i*48,-120,20,900,'#9b5947'))+r(80,20,260,330,'#5b3622')+r(98,38,224,294,'url(#c1)')+p('M98 250Q160 200 220 240T322 220V332H98Z','#8e9a62')+r(204,38,12,294,'#5b3622')+r(98,170,224,12,'#5b3622'))+
 g(12,p('M98 38L322 38L700 760H300Z','#ffe9b022')+[[420,40,130,160],[590,90,120,120],[590,238,120,96]].map(([x,y,w,h],i)=>r(x+8,y+10,w,h,'#0003')+r(x,y,w,h,'#c89a3e')+r(x+12,y+12,w-24,h-24,'#efe2c4')+(i<2?`<circle cx="${x+w/2}" cy="${y+h*.42}" r="${w*.14}" fill="#7d6247"/>`+p(`M${x+w*.24} ${y+h-12}Q${x+w*.26} ${y+h*.6} ${x+w/2} ${y+h*.6}T${x+w*.76} ${y+h-12}Z`,'#5b4634'):p(`M${x+12} ${y+h-12}l30 -40l24 22l26 -36l16 54Z`,'#7d6247'))).join(''))+
 g(-20,r(-60,452,920,30,'#7a4a28')+r(-60,482,920,400,'#5a341a')+T(3,i=>r(-20+i*290,510,262,140,'#6b4022','rx="6"')+`<circle cx="${111+i*290}" cy="580" r="11" fill="${L}"/>`)+r(110,322,130,130,'#4a2b17','rx="26"')+`<circle cx="175" cy="380" r="46" fill="#fff8e6"/><path d="M175 380V350M175 380L196 392" stroke="${N}" stroke-width="5" stroke-linecap="round"/>`+r(500,396,170,56,M,'rx="5"')+r(500,396,170,16,N,'rx="5"')+r(574,404,22,24,L))+
 g(-85,`<g transform="translate(250 600) rotate(-16)"><path d="M70 16H400" stroke="#0004" stroke-width="22"/><circle r="66" fill="none" stroke="${L}" stroke-width="26"/><circle r="66" fill="none" stroke="#fff6" stroke-width="5"/><path d="M66 0H410" stroke="${L}" stroke-width="26"/><path d="M66 -8H410" stroke="#fff7" stroke-width="5"/><path d="M340 10V66M376 10V52M402 10V66" stroke="${L}" stroke-width="20"/></g>`),
rep:()=>`<defs>${grad('d1','#f3ead7','#d9c7a2')}</defs>`+
 g(24,r(-40,-120,880,900,'#c9b98f')+r(290,130,220,290,'#fff3cf')+p('M290 420L200 700H600L510 420Z','#e9d7a8')+r(340,190,120,230,'#fffbea')+r(397,190,6,230,'#b59c63'))+
 g(8,p('M-40 -120H290V420L-40 800Z','#e9dcc0')+p('M840 -120H510V420L840 800Z','#d5c39c')+p('M-40 -120H840L510 130H290Z','#f6eedc')+[0,1].map(i=>p(['M60 90L170 130V528L60 630Z','M204 146L262 162V446L204 500Z'][i],'#6b4429')+p(['M76 116L154 144V518L76 588Z','M212 158L254 170V444L212 482Z'][i],'#80532f')+p(['M740 90L630 130V528L740 630Z','M596 146L538 162V446L596 500Z'][i],'#5a3820')+p(['M724 116L646 144V518L724 588Z','M588 158L546 170V444L588 482Z'][i],'#6f4727')).join('')+T(3,i=>p(`M${360-i*40} ${100-i*46}H${440+i*40}L${432+i*40} ${112-i*42}H${368-i*40}Z`,'#fffbe0')))+
 g(-22,r(330,58,140,64,N,'rx="8"')+`<text x="400" y="103" text-anchor="middle" font-family="Onest" font-weight="700" font-size="38" fill="${L}">12</text>`+r(396,-120,8,178,N)+person(470,560,1.35,'#9a8f80')+person(330,540,1.2,'#8d5a4a','#e0b08c','#8a8178'))+
 g(-78,`<ellipse cx="404" cy="706" rx="110" ry="16" fill="#0003"/>`+person(400,704,2.05,N,'#d9a27c','#2b211b',caseBag)),
car:()=>`<defs>${grad('e1','#f2b178','#ffe9c0')}${grad('e2','#3f7aa6','#7fb3cb')}</defs>`+
 g(34,r(-40,-120,880,900,'url(#e1)')+`<circle cx="250" cy="236" r="66" fill="#fff6da"/>`)+
 g(20,p('M-40 300L120 190L230 268L380 150L520 262L640 206L840 300V760H-40Z','#b07f86')+p('M380 150L520 262L460 250L420 270L392 220Z','#94646f'),-20)+
 g(4,r(-60,330,920,430,'url(#e2)')+T(9,i=>r(40+R()*600,344+i*9,60+R()*120,3,'#fff6'))+p('M-60 370Q140 300 300 352T520 372L520 400H-60Z','#4e6b4c')+T(8,i=>tree(-20+i*52,372+(i%2)*8,46,'#3c5a3d')),-46)+
 g(-16,r(-60,470,920,400,'#d8b98a')+r(-60,494,920,160,'#4a5160')+r(-60,494,920,6,'#f4efe2')+T(9,i=>r(-60+i*110,570,64,8,'#f4efe2'))+T(12,i=>r(-60+i*80,440,10,56,'#e9e4d8'))+r(-60,446,920,14,'#f8f5ec'))+
 `<g data-d="-16" data-x="250"><ellipse cx="380" cy="612" rx="220" ry="15" fill="#0005"/>${p('M176 590Q160 520 206 506L272 498Q318 440 372 436H458Q514 440 552 496Q604 502 612 536L614 590Z',G)}${p('M176 590Q168 560 178 544H613L614 590Z','#8d6617')}${p('M292 498Q330 456 372 452H402V498Z','#dcecf5')}${p('M416 498V452H456Q498 456 526 498Z','#cbe0ec')}${p('M176 536H204V552H174Z','#c5412f')}${p('M588 524L611 530V548H594Z','#fff6d0')}${r(424,512,30,6,'#5d430d','rx="3"')}${[258,532].map(x=>`<circle cx="${x}" cy="592" r="38" fill="#1b2230"/><circle cx="${x}" cy="592" r="20" fill="#d5dbe3"/><g class="whl" data-c="${x} 592" stroke="#1b2230" stroke-width="5"><path d="M${x-19} 592H${x+19}M${x} 573V611"/></g>`).join('')}</g>`+
 g(-90,p('M-40 700Q100 640 240 690T560 690T840 670V900H-40Z','#7a5a35')+T(30,i=>p(`M${i*29-10} 720q${-8+R()*16} -50 ${-14+R()*28} ${-60-R()*40}q4 60 14 100Z`,i%2?'#a98544':'#8d6b36')),40),
abroad:()=>`<defs>${grad('f1','#2f6db0','#cfe4f3')}</defs>`+
 g(10,r(-40,-120,880,900,'url(#f1)'))+
 g(30,p('M-40 470L90 400L180 440L300 370L420 440L540 392L680 446L840 400V800H-40Z','#6f93b4')+p('M-40 520Q160 460 360 500T840 490V800H-40Z','#7f9f73')+T(14,i=>p(`M${i*60-20} ${540+R()*110}l50 -10l10 26l-54 10Z`,['#a9b36b','#d5c176','#6c8f58'][i%3])))+
 g(4,[[180,330,1.3],[560,410,1.7],[380,230,.8]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${p('M-90 20Q-96 -10 -60 -12Q-50 -46 -14 -38Q10 -66 40 -38Q78 -40 74 -6Q100 -2 92 20Z','#fff')}${p('M-90 20Q-92 6 -80 0Q0 24 92 6V20Z','#d4e2ee')}</g>`).join(''),60)+
 g(-10,p('M820 560L300 372L262 372L420 500L820 760Z','#e8edf2')+p('M820 640L420 470L330 420L420 500L820 760Z','#b9c4d0')+p('M300 372L262 372L244 312L272 314Z',N)+p('M262 372L244 312L256 313L280 372Z',G),-26)+
 g(-46,`<path fill-rule="evenodd" d="M-200 -300H1000V1000H-200ZM400 40C250 40 190 130 190 320S250 600 400 600S610 510 610 320S550 40 400 40Z" fill="#ece7dd"/><path d="M400 40C250 40 190 130 190 320S250 600 400 600S610 510 610 320S550 40 400 40Z" fill="none" stroke="#cbc3b4" stroke-width="30"/><path d="M400 22C236 22 170 122 170 320S236 618 400 618S630 518 630 320S564 22 400 22Z" fill="none" stroke="#fff" stroke-width="8"/>`+r(-200,690,1200,300,'#d8d1c3'))+
 g(-110,`<g transform="translate(600 660) rotate(12)">${r(-8,8,200,270,'#0003','rx="12"')}${r(-16,-6,200,270,'#7c1f2c','rx="12"')}${r(-16,-6,16,270,'#5f1521','rx="6"')}<circle cx="92" cy="110" r="40" fill="none" stroke="${L}" stroke-width="5"/><path d="M52 110H132M92 70V150M92 70Q60 110 92 150Q124 110 92 70" fill="none" stroke="${L}" stroke-width="4"/>${r(42,30,100,8,L)}${r(58,180,68,7,L)}</g>`)
};
/* Екрани на системите */
const ui=(b,c)=>`<svg viewBox="0 0 560 360" aria-hidden="true">${r(0,0,560,360,'#fdfcf9')}${r(0,0,560,44,b)}<circle cx="24" cy="22" r="6" fill="${L}"/>${r(44,17,110,10,'#fff9','rx="5"')}${c}</svg>`;
const ln=(x,y,w,c='#c5cedb',h=10)=>r(x,y,w,h,c,`rx="${h/2}"`);
const ekrani={
portal:()=>ui('#0a1c37',['Подготвена','Подадена','Проследява се','Получена'].map((t,i)=>`<circle cx="60" cy="${98+i*64}" r="14" fill="${i<2?N:i==2?G:'#fff'}" stroke="${i==3?'#c5cedb':'none'}" stroke-width="3"/>${i<3?r(58,114+i*64,4,32,'#c5cedb'):''}<text x="92" y="${105+i*64}" font-family="Onest" font-weight="600" font-size="21" fill="${N}">${t}</text>`+ln(330,93+i*64,i==3?70:170)).join('')),
cloud:()=>ui(N,r(0,44,110,316,'#e9edf3')+T(6,i=>ln(22,74+i*34,i==1?70:56,i==1?G:'#b3c0d1'))+T(3,i=>r(134+i*138,68,122,270,'#f1f3f7','rx="10"')+ln(148+i*138,84,60,N)+T(3-i%2,j=>r(146+i*138,110+j*72,98,60,'#fff','rx="7" stroke="#d5dce6"')+ln(156+i*138,124+j*72,66)+ln(156+i*138,146+j*72,38,[G,M,'#5f8f63'][i])))),
bulvhod:()=>ui('#5b4310',r(40,74,190,286,'#d9a877')+r(28,64,214,14,'#7a4e26')+T(5,i=>T(3,j=>r(58+j*56,94+i*50,40,32,(i+j)%3?'#ffe9ad':'#46658f')))+r(118,326,34,34,'#5a3820')+T(5,i=>ln(270,96+i*50,120,'#b9a77d')+ln(440,96+i*50,70,i==2?'#c5412f':'#5f8f63')+r(270,120+i*50,250,1.5,'#e3dcc8'))),
booking:()=>ui(N,T(28,i=>{const x=36+i%7*46,y=74+(i/7|0)*66,o=i%7>5;return r(x,y,38,54,i==16?G:o?'#eef0f3':'#dfe7f1','rx="8"')+`<text x="${x+19}" y="${y+34}" text-anchor="middle" font-family="Onest" font-weight="600" font-size="17" fill="${i==16?'#fff':o?'#77849a':N}">${i+1}</text>`})+T(5,i=>r(392,74+i*52,136,40,i==2?N:'#fff',`rx="8" stroke="${N}"`)+`<text x="460" y="${101+i*52}" text-anchor="middle" font-family="Onest" font-weight="600" font-size="17" fill="${i==2?'#fff':N}">${9+i}:00</text>`)),
};
document.querySelectorAll('[data-kartina]').forEach(e=>{const k=e.dataset.kartina;sd=7;e.innerHTML=scenes[k]?`<svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice">${scenes[k]()}</svg>`:''});
document.querySelectorAll('[data-ekran]').forEach(e=>{e.innerHTML=ekrani[e.dataset.ekran]()});

/* Сградата: z = разстояние, камерата минава през вратата */
const col=x=>r(x-24,430,48,310,'#efe6d2')+r(x+6,430,18,310,'#cdbf9f')+r(x-14,430,5,310,'#fff8')+r(x-34,414,68,18,'#f7f0e0')+r(x-34,738,68,18,'#d9cbab');
const Z=[[40,p('M-400 560L-100 420L160 500L420 330L640 470L900 350L1120 470L1360 360L1700 500L2000 440V1000H-400Z','#9db3cd')],
[12,p('M-600 640Q0 540 800 600T2200 620V1000H-600Z','#7d9a7a')+T(26,i=>tree(-300+i*88+R()*30,690,120+R()*50,i%2?'#5b7f5c':'#68895f'))],
[4,r(-900,740,3400,600,'#d9cdb4')+`<path fill-rule="evenodd" fill="#e3d6ba" d="M330 430H1270V760H330ZM730 510V740H870V510Z"/>`+r(330,430,940,18,'#c7b890')+T(3,i=>[380+i*108,936+i*108].map(x=>r(x-6,494,72,124,'#c7b890')+r(x,500,60,112,'#3a567d')+r(x+28,500,4,112,'#e3d6ba')+r(x,552,60,4,'#e3d6ba')).join(''))+p('M720 500H880V740H870V510H730V740H720Z','#a98b4e')+`<g id="dl">${r(730,510,70,230,'#6b4429')}${r(740,524,50,90,'#80532f')}${r(740,630,50,96,'#80532f')}<circle cx="790" cy="626" r="4" fill="${L}"/></g><g id="dr">${r(800,510,70,230,'#623d24')}${r(810,524,50,90,'#75492a')}${r(810,630,50,96,'#75492a')}<circle cx="810" cy="626" r="4" fill="${L}"/></g>`],
[3.1,p('M330 372L800 296L1270 372V416H330Z','#f3ead6')+p('M420 366L800 306L1180 366Z','#d9cbab')+r(330,398,940,18,'#cdbf9f')+[380,520,660,940,1080,1220].map(col).join('')+r(300,752,1000,16,'#efe6d2')+r(270,768,1060,18,'#dccfb0')+r(240,786,1120,20,'#efe6d2')],
[2,[[640,820,'#9a4a3c'],[560,834,'#5f7a56'],[470,846,'#7a6a8c'],[1010,826,G],[1100,842,M]].map(([x,y,c],i)=>person(x,y,.92,c,['#d9a27c','#e6b794','#c78f68'][i%3],['#3a2a20','#8a8178','#6b4a2a'][i%3])).join('')],
[1.35,[[250,930,N],[1370,940,'#8a5a3a']].map(([x,y,c],i)=>person(x,y,1.75,c,'#d9a27c',i?'#1f1a18':'#5a3d28')).join('')]];
if($('#doorsvg'))$('#doorsvg').innerHTML=`<defs>${grad('sk','#b9cfe6','#fdf0d2')}</defs>${r(0,0,1600,900,'url(#sk)')}${Z.map(([z,s])=>(z==4?`<g data-z="4.6">${r(400,450,800,300,'#fbfaf7')}</g>`:'')+`<g data-z="${z}">${s}</g>`).join('')}`;


const pics=[...document.querySelectorAll('.pic')].map(e=>({e,mx:0,my:0,ls:[...e.querySelectorAll('[data-d]')].map(n=>[n,+n.dataset.d,+n.dataset.x]),w:[...e.querySelectorAll('.whl')]}));
const zs=[...document.querySelectorAll('[data-z]')].map(n=>[n,+n.dataset.z]),dl=$('#dl'),dr=$('#dr'),door=$('#door'),dh=$('#dh'),cards=[...document.querySelectorAll('.sys')];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));let cam=0,first=true;
const mv=()=>{const H=innerHeight;
 for(const o of pics){const b=o.e.parentNode.getBoundingClientRect();if(!first&&(b.bottom<-200||b.top>H+200))continue;
  const q=still?0:cl((b.top+b.height/2-H/2)/(H/2+b.height/2),-1.1,1.1);
  for(const[n,d,x]of o.ls)n.setAttribute('transform',`translate(${(-q*x+o.mx*d*-.35).toFixed(1)} ${(-q*d*-1.0+o.my*d*-.2).toFixed(1)})`);
  for(const w of o.w)w.setAttribute('transform',`rotate(${-q*380} ${w.dataset.c})`);
  o.e.style.transform=`rotateX(${(cl(q)*20-o.my*5).toFixed(2)}deg) rotateY(${(o.mx*7).toFixed(2)}deg) scale(${(1-Math.abs(q)*.07).toFixed(3)})`}
 const d=door&&door.getBoundingClientRect();
 if(d&&(first||d.bottom>-50&&d.top<H+50)){const t=still?0:cl(-d.top/(d.height-H*1.75)),to=3.74*(1-(1-t)**1.45);cam=first?to:cam+(to-cam)*.16;
  for(const[n,z]of zs){const k=z-cam;n.style.display=k<.12?'none':'';if(k>=.12){const s=z/k;n.setAttribute('transform',`translate(${800*(1-s)} ${625*(1-s)}) scale(${s})`)}}
  const o=cl((cam-1.4)/1.6);dl.setAttribute('transform',`translate(${730*o} 0) scale(${1-o} 1)`);dr.setAttribute('transform',`translate(${870*o} 0) scale(${1-o} 1)`);
  dh.style.opacity=cl(1-(cam-.9)*1.3);dh.style.transform=`translateY(${-cam*30}px)`}
 cards.forEach((c,i)=>{const s=c.querySelector('.scr svg'),b=c.getBoundingClientRect();if(b.top>H||b.bottom<0||still)return;const n=cards[i+1];
  if(n&&getComputedStyle(c).position=='sticky'){const v=cl(1-(n.getBoundingClientRect().top-b.top)/b.height);c.style.transform=`scale(${1-v*.06})`}
  const q=cl(b.top/H);s.style.transform=`rotateY(${-10-q*28}deg) rotateX(${5+q*18}deg)`});
 first=false};
mv();
if(!still){
 // Рисуваме само докато нещо се движи.
 let k0='',idle=0,varvi=false;
 const loop=()=>{const k=[scrollY,innerWidth,innerHeight,...pics.map(o=>o.mx.toFixed(2)+o.my.toFixed(2))].join();idle=k==k0?idle+1:0;k0=k;if(idle<30){mv();requestAnimationFrame(loop)}else varvi=false};
 const tragni=()=>{idle=0;if(!varvi){varvi=true;requestAnimationFrame(loop)}};
 addEventListener('scroll',tragni,{passive:true});addEventListener('resize',tragni);tragni();
 for(const o of pics){o.e.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const b=o.e.getBoundingClientRect();o.mx=(e.clientX-b.left)/b.width*2-1;o.my=(e.clientY-b.top)/b.height*2-1;tragni()});o.e.addEventListener('pointerleave',()=>{tragni();const k=()=>{o.mx*=.85;o.my*=.85;if(Math.abs(o.mx)+Math.abs(o.my)>.01)requestAnimationFrame(k);else o.mx=o.my=0};k()})}
 for(const a of document.querySelectorAll('.more a')){a.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const b=a.getBoundingClientRect();a.style.transform=`rotateY(${((e.clientX-b.left)/b.width-.5)*14}deg) rotateX(${-((e.clientY-b.top)/b.height-.5)*14}deg) translateZ(20px)`});a.addEventListener('pointerleave',()=>a.style.transform='')}}
})();
