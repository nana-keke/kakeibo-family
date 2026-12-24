(() => {
  const ink = '#293953';
  const svg = (w,h,body,line=4) =>
    `<svg viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p = (d,c='none',s='none',a='') => `<path d="${d}" fill="${c}" stroke="${s}" ${a}/>`;
  const e = (x,y,r,t,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${t}" fill="${c}" stroke="${s}"/>`;
  const box = (x,y,w,h,r,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const mirror = (b,w=120) => at(w,0,`<g transform="scale(-1 1)">${b}</g>`);
  const pair = (b,w) => b+mirror(b,w);
  const dots = (list,c) => list.map(([x,y,r])=>e(x,y,r,r,c)).join('');
  const glint = (x,y,k,c='#fff9bf') => at(x,y,p('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12',c),k);
  // 星雲は上下の境界の手前で地色に戻す。
  const bg = svg(375,667,
    box(0,0,375,667,0,'#414e9f','none')+
    p('M0 117C137 161 211 28 375 59V335C215 269 120 442 0 392Z','#5255ae')+
    p('M0 212C110 247 226 63 375 114V238C245 194 115 371 0 325Z','#685bb9')+
    p('M0 254Q45 266 76 237Q88 200 126 211C158 162 217 212 259 151Q293 111 331 137Q352 122 375 130V166Q343 152 318 181Q288 174 266 203C222 245 175 201 135 250Q105 243 80 272Q32 304 0 285Z','#7767c4')+
    p('M0 488Q48 456 98 489C215 537 279 365 375 398V533Q282 507 218 579Q120 646 0 580Z','#485eaf')+
    dots(Array.from({length:83},(_,i)=>[(i*137+19)%375,5+(i*83+i*i*7)%657,1+i%3*.45]),'#aebdf7')+
    dots([[107,38,3],[231,24,2],[291,114,3],[63,192,2],[26,305,3],[126,286,2],[349,368,3],[307,256,2],[203,274,2],[74,381,2],[255,69,2],[51,554,3],[327,629,2],[195,640,2]],'#fffbe1')+
    [[76,109,.85],[30,231,.55],[315,169,1],[254,285,.65],[61,326,.84],[329,315,.45],[137,76,.42],[303,392,.8],[115,617,.8],[304,482,1]].map(a=>glint(...a)).join('')+
    glint(95,254,.56,'#9ef4ff')+glint(273,46,.7,'#c5f8ff')+glint(355,215,.45,'#ffcae9'));

  const land = (c,rim,b) => svg(375,270,
    p('M-2 48Q187.5-32 377 48V272H-2Z',c)+
    p('M-2 48Q187.5-32 377 48V59Q187.5-20-2 59Z',rim)+b);
  const grass = (x,y,k) => at(x,y,p('M-10 0l-5-7M0-4l2-10M10 0l6-5','none','#58ab61'),k);
  const bloom = (x,y,k,c) => at(x,y,
    p('M0 1V21Q-14 22-15 12Q-6 11 0 21Q5 10 14 11Q14 22 0 22','#45aa68','#419663')+
    p('M-6-7C-5-19 8-17 7-6C19-9 20 5 9 6C16 16 2 20 0 10C-6 20-17 12-10 5C-21 2-16-11-6-7',c)+e(0,0,5,5,'#ffb630'),k);
  const earth = land('#a7db70','#d6f18a',
    p('M0 180Q87 136 196 165T375 147V270H0Z','#8bd16e')+
    p('M0 199Q83 172 181 209T375 185V270H0Z','#6cc67b')+
    p('M0 249Q39 228 93 249T212 253Q303 209 375 224V270H0Z','#52b477')+
    [[42,76,.7],[133,129,.8],[308,96,.7],[222,154,.7],[56,195,1],[266,228,1],[168,244,1],[356,152,.9]].map(a=>grass(...a)).join('')+
    bloom(74,110,.84,'#fffbe9')+bloom(295,138,1,'#ff8a9f')+bloom(323,150,.66,'#fffbe9')+
    bloom(29,211,1.3,'#ff92ad')+bloom(103,209,.96,'#fffadd')+bloom(323,213,1.32,'#fffade')+bloom(132,225,.68,'#ffae68'));
  const crater = (x,y,r) => at(x,y,e(0,4,30,13,'#fff9dc')+e(0,0,30,13,'#b59ca6')+e(1,3,26,9,'#debdac'),r);
  const moon = land('#f5dfbf','#fff5d5',
    p('M0 159Q84 131 191 175T375 144V270H0Z','#eacbaa')+
    [[39,87,.9],[84,111,.43],[297,83,1.14],[240,139,.46],[118,167,.7],[7,211,1.6],[209,238,1.35],[327,182,1.5],[273,211,.55],[82,252,.65]].map(a=>crater(...a)).join('')+
    dots([[111,84,4],[56,139,6],[64,149,3],[341,119,5],[160,218,6],[350,243,8]],'#d3ad9d'));
  const saturn = land('#ffbc79','#ffe9a8',
    p('M0 95Q185 33 375 95V125Q185 63 0 125Z M0 217Q180 157 375 217V270H0Z','#ed8971')+
    p('M0 137Q185 75 375 137V148Q185 86 0 148Z M0 232Q180 172 375 232V252Q180 192 0 252Z','#ffe7a2')+
    p('M0 178Q185 116 375 178','none','#ffdb9c','stroke-width="14"')+
    [[65,113,-23],[295,158,17],[112,211,-12],[334,83,22],[28,236,-26]].map(([x,y,a])=>at(x,y,
      e(0,9,17,4,'#d27e69')+`<g transform="rotate(${a})">`+box(-15,-7,30,13,6,'#a1f2ef','#577d9c')+p('M-9-2H2','none','white')+'</g>')).join(''));
  const gold = land('#ffdb62','#fff7af',
    p('M0 101Q180 34 375 103V270H0Z','#ffcb4c')+
    p('M0 161Q87 115 190 147T375 130V270H0Z','#ffdf72')+
    p('M0 233Q93 188 196 222T375 190V270H0Z','#ffc34c')+
    [[47,85,1],[97,140,.6],[305,85,.85],[348,156,1.15],[36,206,.75],[239,246,.7],[118,211,1.2],[298,191,.65]].map(([x,y,k])=>at(x,y,e(0,0,19,19,'#fff8b0','none').replace('<ellipse','<ellipse opacity=".36"')+glint(0,0,1.3,'#fffce0'),k)).join('')+
    dots([[77,97,4],[332,113,3],[57,176,5],[282,221,4],[189,160,4],[233,76,3]],'#fff7bb'));
  const face = (happy,blush='#ff9385') =>
    pair(e(34,89,9,5,blush)+(happy ?
      p('M36 77Q42 65 48 77','none',ink) :
      e(42,75,5,7,ink)+e(43,73,1.9,2,'white')))+
    p('M50 85Q60 87 70 85C68 101 52 101 50 85Z','#ff7886',ink,'stroke-width="3.5"');
  const planetFace = at(17,21,face(false),1.05);
  const tsuki = svg(160,160,
    e(80,80,66,66,'#ebbe85',ink)+e(76,75,60,59,'#fff1b5')+
    [[46,49,11],[65,36,5],[111,57,8],[42,113,7],[93,128,9]].map(([x,y,r])=>
      e(x,y+2,r,r*.8,'#fffadc')+e(x,y,r,r*.8,'#eac582')+e(x,y+2,r*.8,r*.6,'#f6d996')).join('')+
    p('M26 76Q26 69 29 64','none','#fffef1','stroke-width="6"')+planetFace);
  const dosei = svg(160,160,
    p('M17 84C-23 123 38 138 113 111C167 91 173 48 126 61L126 75Q160 72 110 95Q26 125 17 103Z','#8de6ef',ink)+
    e(80,80,65,65,'#ffbf70',ink)+
    p('M27 46Q67 60 126 37Q132 43 136 52Q76 77 20 62Q22 53 27 46M20 98Q74 114 143 80Q143 91 138 103Q86 131 30 118Z','#f18c72')+
    p('M37 34Q61 41 114 27Q75 4 37 34M18 70Q69 85 142 63L143 70Q71 92 17 78Z','#ffeb99')+
    at(20,3,face(false))+
    p('M16 85C-7 108 0 134 58 128C111 123 177 86 152 65L145 62L147 77C129 100 33 126 15 105Z','#91e8f1',ink)+
    p('M12 113Q31 131 97 108','none','#efffff'));
  const star = svg(160,160,
    p('M65 23Q80 1 95 23L110 50L141 55C158 58 160 71 148 83L126 104L130 134Q132 154 112 147L80 132L48 147Q28 154 30 134L34 104L12 83C0 71 2 58 19 55L50 50Z','#ffad32',ink)+
    p('M66 25Q80 4 93 25L108 52L140 57Q151 59 151 68L117 99L119 129Q120 137 110 134L80 120L45 136Q34 140 34 128L37 103L13 81Q-2 61 21 57L52 52Z','#ffe452')+
    p('M59 53L71 32M26 65L39 63','none','#fffbbb','stroke-width="7"')+
    at(20,6,face(false))+glint(109,110,.63,'#fffde1'));
  const rocket = svg(120,180,
    pair(p('M34 96Q3 112 4 157Q4 169 14 161Q28 145 42 145Z','#ff6256',ink)+
      p('M11 143Q13 131 20 123','none','#ffb58c'))+
    p('M42 145H78L85 172Q85 177 79 177H41Q35 177 35 172Z','#607692',ink)+
    p('M46 166H74','none','#b0d2dc')+
    p('M60 4C25 26 14 87 32 140H88C106 87 95 26 60 4Z','#fffdf0',ink)+
    p('M74 33Q94 88 71 138H86Q102 80 80 37Z','#c6e8f1')+
    p('M60 4Q41 17 32 44Q60 36 88 44Q79 17 60 4Z','#ff5b51',ink)+
    p('M48 29L55 20','none','#ffb393')+
    e(60,75,26,26,'#ffca45',ink)+e(60,75,20,20,'#50c7ed',ink)+
    p('M42 76Q42 58 61 57L70 60L46 86Z M51 90L74 64L77 70L57 93Z','#c3f8ff')+
    box(29,133,62,17,6,'#ff5e52')+p('M37 140H51','none','#ffb398')+
    box(54,111,12,48,6,'#ffb832'),5);
  const fire = svg(60,80,
    p('M8 2H52C62 30 46 61 30 77C16 64-2 32 8 2Z','#ff8138','#c95239')+
    p('M15 4H45Q51 34 30 63Q10 35 15 4','#ffe34b')+
    p('M22 4H38Q42 23 30 40Q19 25 22 4','#fffce6'));
  const dai = svg(190,110,pair(
    e(20,104,20,5,'#29395340')+
    box(9,24,22,72,5,'#45c6c8')+p('M15 45V77','none','#a9f4ec')+
    box(6,85,28,15,4,'#ffac32')+box(2,95,36,11,4,'#637fa1')+
    box(5,11,30,31,9,'#ffbf36')+e(20,26,9,9,'#f87b48',ink)+e(18,24,3,3,'#fff6b7'),190),3.6);

  // 手と表情だけを替え、頭・胴・足の位置は共通にする。
  const friends = {
    tako: {
      c:'#ff827f', light:'#ffc2ac',
      head: p('M15 80C15 14 105 14 105 80Q105 112 60 112T15 80Z','#ff827f',ink)+
        p('M32 57Q36 48 46 46','none','#ffd0bc','stroke-width="6"')+
        e(60,90,16,13,'#ffbb92'),
      feet: pair(p('M60 128Q52 153 40 141Q24 153 16 141C9 126 31 137 34 120Z','#ff827f',ink))
    },
    mimi: {
      c:'#ad98f9', light:'#eee4ff',
      head: pair(p('M34 59C-5-7 45-18 50 47Z','#ad98f9',ink)+
        p('M34 43C12 3 38-1 41 44Z','#ffbfdb'))+
        e(60,76,45,36,'#ad98f9',ink)+e(60,81,38,27,'#fff4e2')
    },
    tsuno: {
      c:'#51d6ae', light:'#d4ffc0',
      head: pair(p('M27 63Q-1 42 9 73Q13 85 27 81Z','#51d6ae',ink))+
        box(18,39,84,73,31,'#51d6ae')+
        p('M46 43L55 13Q60 3 65 13L74 43Q60 52 46 43Z','#ffce4a',ink)+
        p('M54 31L65 26','none','#fff4a0')+
        pair(e(32,60,4,4,'#b7f78d')+e(40,55,3,3,'#b7f78d'))
    },
    mofu: {
      c:'#fff1cd', light:'#ffc080',
      head: p('M19 91C1 89 1 63 16 59Q8 36 33 34Q40 13 60 24Q80 11 89 34Q112 32 105 58C121 63 118 87 103 90Q103 112 82 108Q73 125 59 113Q41 126 34 108Q15 111 19 91Z','#fff1cd',ink)+
        e(60,80,36,27,'#ffc080')+
        p('M46 44Q51 32 63 39Q68 45 62 48','none','#ecba86')
    },
    robo: {
      c:'#77dafa', light:'#fff3bc',
      head: p('M60 42V23','none',ink)+e(60,17,10,10,'#ff7264',ink)+
        pair(box(6,62,18,29,7,'#ffbd48'))+
        box(16,39,88,74,20,'#77dafa')+box(24,56,72,48,14,'#edfff8')+
        p('M50 48H70','none','white')
    }
  };
  const poses = {};
  for (const [name,{c,light,head,feet}] of Object.entries(friends)) {
    const up = p('M36 112Q16 104 17 92C20 78 3 78 3 93Q3 119 30 128Z',c,ink);
    const down = p('M33 101Q16 104 10 118C4 133 21 138 25 125L36 120Z',c,ink);
    const body = (feet || pair(e(43,137,15,10,c,ink)))+
      e(60,113,30,24,c,ink)+e(60,121,17,12,light);
    for (const happy of [false,true]) {
      poses['rocket/'+name+(happy?'_a':'')] = svg(120,150,
        (happy?up:down)+mirror(up)+body+head+face(happy,name==='tako'?'#e65469':'#ff908b'),5);
    }
  }
  window.ART = Object.assign(window.ART || {}, {
    'rocket/bg': bg,
    'rocket/ji_chikyu': earth, 'rocket/ji_tsuki': moon,
    'rocket/ji_dosei': saturn, 'rocket/ji_kira': gold,
    'rocket/hoshi_tsuki': tsuki, 'rocket/hoshi_dosei': dosei, 'rocket/hoshi_kira': star,
    'rocket/rocket': rocket, 'rocket/hi': fire, 'rocket/dai': dai,
    ...poses,
  });
})();
