(() => {
  const ink = '#293953', cream = '#fff6d9';
  const svg = (body, bg=false) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${bg?'0 0 375 667':'0 0 120 150'}"${bg?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p = (d,c='none',line=ink,w=3.6) => `<path d="${d}" fill="${c}" stroke="${line}" stroke-width="${w}"/>`;
  const paint = (d,c) => p(d,c,'none');
  const o = (x,y,a,b,c,line='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${line}"/>`;
  const box = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="none"/>`;
  const at = (x,y,s,b) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
  const pair = b => b + '<g transform="translate(120 0) scale(-1 1)">'+b+'</g>';
  const star = (x,y,s,c) => at(x,y,s,paint('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12',c));
  const flower = (x,y,s,c) => at(x,y,s,[0,72,144,216,288].map(a =>
    `<g transform="rotate(${a})">${o(0,-7,5.2,6,c)}</g>`).join('')+o(0,0,4.8,4.8,'#ffb72e'));

  // 奥の棚。車輪や積み木の下を同じ棚板にそろえる。
  const wheel = x => o(x,120,11,11,'#8b8391')+o(x,120,5,5,'#fff1ca');
  const train = box(107,96,76,22,6,'#e88a76')+box(113,66,38,43,4,'#80bab7')+
    box(107,61,49,10,5,'#e88a76')+box(121,76,21,18,4,'#fff7da')+
    box(162,80,13,17,2,'#e9ae59')+box(158,77,21,7,3,'#e88a76')+
    box(103,111,85,8,4,'#edb454')+wheel(123)+wheel(165)+
    p('M188 113H207','none','#ab8a72',5)+box(209,79,27,29,4,'#edb454')+
    o(248,89,15,15,'#f29998')+box(201,96,66,22,5,'#80bab7')+wheel(216)+wheel(251);
  const blocks = box(19,101,31,30,3,'#9fcbbc')+box(53,101,31,30,3,'#f7c472')+
    paint('M17 98L51 68L86 98Z','#ee9a91')+o(51,88,5,5,cream);
  const shop = box(0,0,375,667,0,'#ffe2b9')+box(0,0,375,249,0,'#e6ab79')+
    box(0,0,375,225,0,'#ffedcf')+box(0,146,375,13,0,'#f5d3ab')+
    p('M-5 5Q184 70 380 5','none','#c39278',3)+
    ['#ed968a','#8dc8bb','#f8bf57','#b5abdc','#e89696','#8dc8bb','#f8bf57'].map((c,i)=>{
      const x=43+48*i, y=37-(x-187)**2/550;
      return at(x,y,1,`<g transform="rotate(${(187-x)/6})">${paint('M-17 0H17L0 24Z',c)}</g>`);
    }).join('')+blocks+train+
    [0,1,2,3].map(i=>box(289+i*7,117-i*15,73-i*14,14,7,['#93c9bd','#f6c16d','#e99696','#b9addd'][i])).join('')+
    o(325,62,10,10,'#f6c16d')+
    [0,92,277,368].map(x=>box(x,146,9,81,2,'#edbc8f')).join('')+
    [131,224].map(y=>box(-5,y,385,16,5,'#efb482')+box(-5,y,385,6,3,'#ffd49a')).join('')+
    [0,1,2,3].map(i=>at(7+93*i,0,1,box(4,176,75,48,7,['#bedaca','#f6c9aa','#d5cce4','#bedaca'][i])+
      box(0,173,83,12,5,'#fff6dd')+box(28,193,27,8,4,'#fff6dd'))).join('')+
    box(0,249,375,7,2,'#f7cc9d');
  const rug = o(187,449,274,202,'#e9b988')+o(187,443,274,202,'#66bdb6')+
    o(187,440,269,199,'#90d9c9')+o(187,440,254,187,'#fff4cb')+
    o(187,440,249,182,'#bcebd9')+
    '<ellipse cx="187" cy="440" rx="237" ry="173" stroke="#fff9df" stroke-width="4" stroke-dasharray="8 12" fill="none"/>';
  const party = [[55,265,1],[93,233,.7],[140,278,1],[193,249,1.4],[229,304,.8],[288,262,1],[320,323,1.1]].map(
    ([x,y,s],i)=>star(x,y,s*1.4,'#fffdf0')+at(x+15,y-24,1,`<g transform="rotate(${i%2?32:-32})">${box(-4,-8,8,16,2,['#ff787e','#ffb22d','#9084e1'][i%3])}</g>`)).join('');
  const art = {'matoryo/bg':svg(shop+rug,true),'matoryo/bg_goal':svg(shop+rug+party,true)};

  // 顔の色、胴の塗り、陰、耳、顔の模様
  const dolls = {
    kuma:['#de9354','#fa5750','#cf3944',
      pair(o(27,23,16,16,'#de9354',ink)+o(27,23,9,9,'#995136')),
      o(60,60,20,14,'#ffe2af')],
    panda:['#fffdf1','#35b9ae','#198b93',
      pair(o(26,23,17,17,ink)+o(22,17,6,3,'#536077')),
      pair('<g transform="rotate(26 39 47)">'+o(39,47,13,16,'#39465d')+'</g>')],
    neko:['#ffb343','#5298ed','#396bc0',
      pair(p('M14 43L15 12Q16 4 23 8L45 22Z','#ffb343')+paint('M21 32L22 15L35 24Z','#ff8a78')),
      paint('M48 14Q50 28 54 25L56 13M61 13Q62 31 67 25L70 14','#e57d35')+
      paint('M16 60Q22 51 37 56Q60 42 83 56Q98 51 104 60L107 75Q60 85 13 75Z',cream)+
      pair(p('M18 52L26 55M16 62H25','none','#924e3e',2.8))],
    usagi:['#fff8ee','#f871a5','#ce4782',
      pair(p('M32 38C9 0 39-14 50 30Z','#fff8ee')+paint('M34 27C22 4 37 3 41 25Z','#ffacaf')),''],
    hiyoko:['#ffdc46','#ff9a31','#ed6c32',
      p('M51 21C32 3 53-3 60 12C72-5 88 9 68 21','#ffdc46'),'']
  };
  const face = (id,happy) => {
    const panda=id==='panda', cat=id==='neko', chick=id==='hiyoko';
    const eye = panda?'#fffdf5':ink;
    const eyes = happy ? p('M32 49Q40 35 48 49','none',eye,5) :
      (panda?o(40,46,7.5,9,cream):'')+o(40,46,5.6,7.4,ink)+o(38.5,43.4,2.2,2.2,'white');
    const mouth = happy ? p('M49 57Q60 60 71 57C70 76 50 76 49 57Z','#a53646',ink,3)+
      paint('M53 65Q60 60 67 65Q60 74 53 65','#ff9890') :
      p(cat?'M49 60Q53 68 60 60Q67 68 71 60':'M53 61Q60 69 67 61','none',ink,3);
    return pair(eyes+o(29,62,8.4,5.1,'#ff9187'))+
      (chick ? p(happy?'M45 57Q60 43 75 57Q60 83 45 57Z':'M45 57Q60 43 75 57Q60 71 45 57Z','#ff8435',ink,3)+
        p('M47 57Q60 60 73 57','none','#a84a30',2.5) :
        mouth+paint('M54 54C54 50 66 50 66 54Q60 63 54 54',ink));
  };
  // 弧の両端は y=76、正面の合わせ目は y=82。
  const seam='M8 76A52 6 0 0 0 112 76';
  const lower='M8 76C3 117 19 146 60 146S117 117 112 76A52 6 0 0 1 8 76Z';
  const lid = (id,[fur,,,ears,marks],happy) => {
    const y=id==='usagi'?21:12;
    return ears+p(`M8 76C12 40 23 ${y} 60 ${y}S108 40 112 76A52 6 0 0 1 8 76Z`,fur)+
      marks+paint('M90 26Q106 44 110 75Q101 79 87 79Q111 66 90 26','#9e4d3426')+
      p('M25 37Q29 30 35 27','none','#ffffff99',4)+face(id,happy)+p(seam);
  };
  const base = (id,[fur,c,dark],happy) => {
    const paw=id==='panda'?ink:fur;
    const hands=happy?'M32 109C23 109 12 91 19 88Q29 84 36 103Q37 108 32 109Z':
      'M20 95C24 89 43 101 37 109C31 116 15 101 20 95Z';
    return p(lower,c)+paint('M104 81Q112 126 61 137Q32 140 18 123C37 159 119 151 110 79Z',dark)+
      p('M14 84Q60 94 106 84','none','#fff1ba',3)+
      pair(p(hands,paw,ink,2.7)+p('M33 132Q39 121 49 131Q53 141 36 136Z',paw,ink,2.6))+
      pair(p('M40 120Q48 111 55 123Q45 126 40 120Z','#a9edaa','none'))+
      flower(60,108,1.18,'#fffbea')+pair(o(31,118,2.8,2.8,'#fff4cb'))+
      p('M14 91L14 98','none','#ffffff80',4);
  };
  const rim=o(60,76,52,6,'#ffdc99',ink)+o(60,76,44,3.8,'#a66237')+
    o(60,77,39,2.4,'#d59557');
  for(const [id,colors] of Object.entries(dolls)){
    const key='matoryo/'+id, top=lid(id,colors,false), bottom=base(id,colors,false);
    art[key]=svg(bottom+top);
    art[key+'_u']=svg(top+p(seam+'A52 3 0 0 1 8 76Z','#ffd697',ink,2));
    art[key+'_s']=svg(bottom+rim);
    art[key+'_a']=svg(base(id,colors,true)+lid(id,colors,true));
  }
  window.ART = Object.assign(window.ART || {},art);
})();
