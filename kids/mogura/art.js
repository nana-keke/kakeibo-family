(() => {
  const ink = '#293953', cream = '#fff3d5', pink = '#ff958c', earth = '#f4be82';
  const svg = (w,h,b,t=3.6) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${t}" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
  const p = (d,c='none',s=ink,t='inherit') => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`;
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
  const pair = (b,w=110) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const colors = ['#ff5363','#ffcc34','#61c8ff','#ff94c5','#b097ff'];
  const bloom = i => p('M-6-12C-6-23 7-23 7-12C17-18 24-5 14 1C24 9 14 20 5 13C2 24-12 20-9 10C-21 14-24-1-13-3C-22-11-12-20-6-12Z',colors[i],ink,2.6)
    +e(0,0,7.6,7.6,i===1?'#ff8b32':'#ffdf51',ink)+e(-2,-2,2.5,2,'#fff7bb');
  const stem = p('M22 67Q24 45 21 29','none',ink,6)+p('M22 67Q24 45 21 29','none','#65b958',2.5)
    +p('M22 58Q6 58 4 42Q20 41 22 58M23 52Q23 36 40 36Q39 51 23 52','#72ce64');
  const vase = svg(76,70,e(38,65,33,4,'#cd865d')+
    e(38,8,25,6,'#2684a5',ink)+p('M13 8C13 16 63 16 63 8L59 23C79 42 70 60 56 65Q38 69 20 65C6 60-3 42 17 23Z','#55d7dc')
    +p('M60 28Q76 51 55 63Q39 67 22 63Q62 60 60 28','#2cb5c7','none')
    +p('M17 22Q38 28 59 22','none',ink,3)+p('M15 45Q14 40 19 35','none','#e0ffff',5)
    +at(38,44,bloom(1),.62),3.2);

  // The opening is 96 by 30 in field coordinates.
  const hole = e(0,5,52,19,'#cd8753')+
    p('M-51 1Q-53-9-42-12Q-39-21-28-19Q-19-28-6-23Q6-29 16-22Q30-25 36-17Q51-16 51 1','#d78a50','#a65b38',2.6)
    +p('M-39-12l6-3M-17-19l6-1M18-17l4 1','none','#ffcb84',3)
    +e(0,0,48,15,'#603943','#904a34')+e(0,3,44,11,'#442f39');
  const rim = svg(120,40,p('M9.5 8A50.5 15.8 0 0 0 110.5 8Q118 16 106 22Q105 30 92 29Q85 37 73 33Q62 40 50 34Q39 38 30 31Q17 33 15 25Q2 21 9.5 8Z','#dc8c51','#a65b38')
    +p('M18 21l5 3M34 27l7 2M65 29l6-1M92 24l6-3','none','#ffc780',3.8)
    +e(51,30,3,1.8,'#b96940')+e(81,28,2,1.6,'#b96940'),2.6);
  const cloud = p('M0 0C-17-2-13-21 2-19C6-45 42-42 44-21C57-29 70-17 68-10Q86-7 76 0Z','#fffefa','none');
  const sprout = p('M0 0Q-16 0-15-12Q-3-13 0 0Q1-18 16-17Q16-2 0 0','#79bf50','#548443',2.3);
  const sky = p('M0 0H375V667H0Z','#a6e6fa','none')
    +at(136,70,repeat(10,i=>at(0,0,p('M0-34v-7','none','#ffb737',5),1,i*36))
      +e(0,0,27,27,'#ffdf5c','#ffa632')+p('M-17-7Q-14-15-6-17','none','#fff6a4',4))
    +at(222,98,cloud,1.05)+at(41,113,cloud,.64)
    +p('M-10 158Q58 96 164 160Q304 68 390 142V230H-10Z','#76c895','none')
    +p('M-10 151Q80 124 217 174Q312 138 390 157V230H-10Z','#afdb70','none')
    +repeat(10,i=>at(3+i*42,173-i%3*7,sprout,.52))
    +p('M-5 174Q186 187 380 174V185Q186 198-5 185Z','#f5c183','#b16e4e',2.4)
    +repeat(10,i=>at(7+i*40,0,p('M-9 209V167L0 159L9 167V209Z','#ffdb9f','#b16e4e',2.4)+e(0,181,2,2,'#b97953')))
    +p('M-5 204Q14 190 31 201Q60 190 84 204Q113 190 137 201Q162 191 184 204Q211 193 233 203Q259 189 285 201Q314 190 345 203Q364 191 380 199V242H-5Z','#88c756','none')
    +p('M-5 215Q187 224 380 215V667H-5Z',earth,'none');
  const flecks = repeat(57,i=>at((i*137+17)%375,230+(i*71)%431,
    e(0,0,3+i%4,2,i%2?'#e6a56c':'#ffda9e')+e(8,3,1.6,1.4,'#e6a56c')));
  const edges = pair([262,404,555,636].map((y,i)=>at(12+i%2*7,y,e(0,1,14,4,'#de9960')+sprout,.85,i%2?10:-12)).join(''),375);
  const field = sky+flecks+edges;
  const garden = field+repeat(6,i=>at(80+i%3*107,i<3?325:480,hole))
    +e(187,651,49,9,'#dc965e');
  const finish = field+e(187,421,152,13,'#df9a63')
    +repeat(9,i=>at(47+35*i,263-[0,27,10,34,16][i%5],i%2?bloom(i%5):p('M0-13Q2-2 10 0Q2 2 0 13Q-2 2-10 0Q-2-2 0-13','#fff9b9','none'),i%2?.52:.9,i*25));

  // Faces share a registration point so a wave never moves the eyes or ears.
  const names = ['mogura','usagi','risu','hiyoko','kaeru','harinezumi'];
  const fur = ['#956457','#fffaf1','#e78b43','#ffdc50','#83d969','#ad7052'];
  const paw = i => i===0?'#ffb5a1':i===5?cream:fur[i];
  const eye = (x,y,happy,dir) => at(x,y,happy
    ? p('M-6 1Q0-9 6 1','none',ink,4.4)
    : e(dir,0,4.7,6.3,ink)+e(dir-1.3,-2.4,1.7,2,'white'));
  function head(i,happy) {
    const c=fur[i], y=[57,65,59,58,44,61][i];
    let b='';
    if(i===1) b=pair(p('M31 48C18 29 18 4 30 4Q44 2 46 43Z',c)
      +p('M33 39Q22 13 31 12Q37 11 39 38Z','#ffb3bb','none'));
    if(i===2) b=pair(e(27,35,14,16,c,ink)+e(27,35,8,10,'#ffb29a'));
    if(i===3) b=p('M43 31Q29 9 50 19C50 2 69 7 62 24L69 27Z',c);
    if(i===5) b=p('M16 89L6 80L12 70L4 61L13 53L7 41L20 38L19 24L33 25L38 12L50 19L60 7L68 20L80 15L82 29L96 28L94 42L105 48L98 59L106 68L97 76L99 86L86 94Z',c)
      +pair(p('M22 49l5-5M34 34l4-4M47 28l1-3','none','#eeb77f',3));
    if(i===4) {
      b=p('M14 57C6 24 40 15 51 35H59C70 15 104 24 96 57C112 86 80 95 55 95S-2 86 14 57Z',c)
        +pair(e(33,45,14,14,'#ffffee'))+e(55,77,33,16,'#d6f59c');
    } else if(i===5) {
      b=p('M55 51C36 34 15 52 16 73C17 102 93 102 94 73C95 52 74 34 55 51Z',cream);
    } else {
      const top=[18,35,25,23][i];
      b+=p(`M55 ${top}C82 ${top} 94 45 97 65C102 105 8 105 13 65C16 45 28 ${top} 55 ${top}Z`,c);
      if(i===0) b+=p('M39 32Q45 27 54 27','none','#c68d73',4)
        +e(55,75,26,16,'#ffddb5')+pair(p('M23 69l-14-3M24 75L9 79','none',ink,2.5));
      if(i===2) b+=p('M18 67Q36 71 46 63Q55 56 64 63Q74 71 92 67C95 98 15 98 18 67',cream,'none')
        +p('M45 28l4 11M55 27v14M65 28l-4 11','none','#a55432',4);
    }
    const dx=i===4?22:17;
    b+=eye(55-dx,y,happy,i%2?1:-1)+eye(55+dx,y,happy,i%2?1:-1)
      +pair(e(28,i===4?65:y+10,7,4.4,pink));
    if(i===3) return b+p(happy?'M42 68Q55 54 68 68Q55 94 42 68Z':'M42 68Q55 54 68 68Q55 80 42 68Z','#ff963d',ink,3)+p('M43 68Q55 71 67 68','none',ink,2.2);
    const my=i===4?65:i===1?76:73;
    b+=at(55,my,happy?p('M-9 0Q0 3 9 0C7 15-7 15-9 0Z','#ff7879',ink,2.7)
      :p(i===4?'M-16 0Q0 14 16 0':'M-8 2Q-4 7 0 1Q4 7 8 2','none',ink,2.7));
    if(i===4) b+=pair(e(51,56,1.5,2,ink));
    else if(i===0) b+=e(55,64,12,8.5,'#ff8185',ink)+e(51,61,3.5,2,'#ffdbcb');
    else b+=e(55,my-5,5,3.6,i===1?'#db7769':ink);
    return b;
  }
  const hand = i => e(0,0,11,12,paw(i),ink)+(i===0? p('M-4-9v4M3-10v4','none','#ab625a',2):'');
  function peek(i,happy) {
    const body=p('M18 116Q15 77 55 78Q95 77 92 116',fur[i])
      +e(55,115,23,23,cream);
    const wave=p('M74 102Q85 102 87 85L102 86Q104 110 83 114',fur[i])
      +at(96,80,hand(i),.95,16)+p('M93 59l3-6M100 64l6-4','none','#b45e31',3);
    return svg(110,116,body+head(i,happy)+at(26,98,hand(i),.92,-20)
      +(happy?wave:at(84,98,hand(i),.92,20))
      +p('M16 110Q55 117 94 110L94 116H16Z','#603943','none'));
  }
  const feet = (i,w,y) => pair(e(w/2-17,y,15,8,paw(i),ink),w);
  function friend(i) {
    const tail=i===2?p('M81 127C110 133 123 99 111 87C95 70 78 97 94 102Q107 106 97 95Q110 115 78 111Z',fur[i]):'';
    return svg(120,140,e(60,134,42,5,'#bd784d')+tail+feet(i,120,129)
      +pair(p('M40 93Q25 90 21 71L8 73Q8 104 39 111Z',fur[i])+at(14,68,hand(i),.94),120)
      +e(60,103,30,27,fur[i],ink)+e(60,108,19,19,cream)
      +at(10.5,i===1?1:-7,head(i,true),.9));
  }
  const bouquet = p('M22 92L53 137L81 137L108 91Z','#fff0b5')
    +pair(at(34,99,sprout,1.15,-35),130)
    +[[26,93,4],[103,93,2],[47,89,1],[84,89,3],[65,103,0]].map(([x,y,i])=>at(x,y,bloom(i),.77,i*19)).join('')
    +p('M65 124C41 103 39 140 65 128C91 140 89 103 65 124Z','#fa5160',ink,3)
    +e(65,125,6,6,'#ff8873',ink);
  const hero = svg(130,150,e(65,144,49,5,'#bd784d')+feet(0,130,139)
    +e(65,105,44,37,fur[0],ink)+at(11,-13,head(0,true),.98)
    +bouquet+pair(at(29,114,hand(0),1.08,-28),130));
  const art = {
    'mogura/bg':svg(375,667,garden,2.5),
    'mogura/bg_goal':svg(375,667,finish,2.5),
    'mogura/fuchi':rim,'mogura/kabin':vase,
    'mogura/mogura_g':hero,'mogura/usagi_g':friend(1),'mogura/risu_g':friend(2)
  };
  names.forEach((name,i)=>{
    art['mogura/'+name]=peek(i,false);
    art['mogura/'+name+'_a']=peek(i,true);
  });
  ['aka','ki','ao','momo','murasaki'].forEach((name,i)=>{
    art['mogura/h_'+name]=svg(44,70,stem+at(22,22,bloom(i),.98),2.5);
  });
  window.ART = Object.assign(window.ART || {}, art);
})();
