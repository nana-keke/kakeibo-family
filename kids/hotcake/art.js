(() => {
  const ink = '#293953';
  const svg = (w,h,body,line=3.6) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`;
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const r = (x,y,w,h,t,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${t}" fill="${c}" stroke="${s}"/>`;
  const g = (transform,body) => `<g transform="${transform}">${body}</g>`;
  const pair = (body,w=120) => body+g('translate('+w+' 0) scale(-1 1)',body);
  const star = (x,y,size) => g(`translate(${x} ${y}) scale(${size})`,p('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12Z','#fffdf0','none'));
  const kitchen = r(0,0,375,667,0,'#fff0cc') +
    pair(r(13,0,10,370,0,'#ffe6b7')+r(46,0,10,370,0,'#ffe6b7'),375) +
    r(65,52,245,179,18,'#fffdf2','#cf9767')+r(76,63,223,155,10,'#b9ecfa','#efd1a0')+
    e(119,107,32,32,'#fff9c9')+e(119,107,25,25,'#ffda65')+
    p('M204 114Q203 100 222 100C226 76 257 81 258 99Q277 97 279 114Z','#fffefa','none')+
    p('M78 195Q112 156 164 201Q210 221 250 186Q278 167 297 182V216H78Z','#98d9b2','none')+
    pair(p('M0 39H103Q100 104 63 138Q81 171 84 223H0Z','#75d6ca','#549fa0')+
      p('M33 47Q39 104 61 134M77 48Q78 97 64 123M61 155L49 208','none','#b6efe1')+
      r(36,130,39,16,8,'#ffbd68','#c78452'),375)+
    r(45,218,285,16,7,'#ffd69b','#c58d64')+
    r(0,0,375,48,0,'#69c9c0')+
    Array.from({length:9},(_,i)=>e(i*47,46,24,17,'#69c9c0')+e(i*47,45,5,5,'#fffad9')).join('')+
    g('translate(258 250)',r(0,9,36,37,8,'#fffdf0','#c98e62')+r(-2,4,40,11,5,'#ef8880','#c98e62')+
      e(18,30,8,8,'#ffc659')+p('M55 15V-2M67 17L75 0','none','#ad7854')+
      e(54,-6,6,10,'#edb271','#ad7854')+p('M45 13H80L76 46H49Z','#85d5d0','#68999e')+
      r(-15,46,129,12,5,'#ffce90','#c58d64'));
  const counter = r(0,355,375,312,0,'#ffda9c')+p('M0 355H375','none','#c68b5e')+
    r(0,360,375,6,0,'#fff0c1')+e(91,395,50,8,'#e8ac70')+e(284,395,52,8,'#e8ac70')+
    r(-6,421,387,272,28,'#6aadb5','#487486')+r(-6,415,387,236,28,'#a2dedc','#487486')+
    r(13,427,349,210,21,'#c7efea')+
    e(172,507,119,64,'#84c5c5')+e(172,503,113,61,'#56768c',ink)+e(172,503,97,52,'#354962')+
    pair(r(33,598,46,17,8,'#90cece')+e(55,602,16,14,'#ff8170',ink)+p('M55 592V599','none','#fff2cc'),375);
  const table = r(0,371,375,300,0,'#ffb2a2')+p('M0 371H375','none','#cc7564')+
    '<g opacity=".32">'+Array.from({length:8},(_,i)=>r(48*i,373,22,300,0,'#fff9dc')+r(0,380+i*48,375,22,0,'#fff9dc')).join('')+'</g>'+
    e(187,414,168,37,'#f18f7a')+e(187,409,167,35,'#fff4c7')+
    e(80,420,38,7,'#e7ba81')+e(295,420,38,7,'#e7ba81')+e(187,418,68,9,'#e7ba81')+
    star(135,269,1.3)+star(226,249,.9)+star(243,310,.8);
  const hat = p('M37 47L35 35C12 31 22 5 42 12C48 0 72 0 78 12C101 5 106 34 85 35L83 47Z','#fffefa')+
    p('M47 25L49 36M73 25L71 36','none','#bbdbe3')+r(35,36,50,13,5,'#e2f5fc',ink);
  const tools = p('M13 117V86C2 85 3 71 5 60M13 84V59M13 86Q25 85 21 60','none',ink)+
    p('M104 119V95H98Q97 68 110 59Q115 58 114 69L112 119Z','#d6eaf1')+
    r(8,96,10,31,5,'#f9685e',ink)+r(103,96,11,31,5,'#f9685e',ink);
  const animal = (id,color,inner,joy) => {
    const rabbit=id==='usagi', cat=id==='neko', koala=id==='koala', hamster=id==='hamu';
    const ears = rabbit ? g('rotate(-15 26 46)',e(26,35,12,31,color,ink)+e(26,32,5,20,inner)) :
      cat ? p('M16 69L15 31Q16 23 23 27L49 45Z',color)+p('M22 52V36L35 45Z',inner,'none') :
      koala ? e(24,56,21,22,color,ink)+e(23,56,13,14,inner) :
      e(26,43,16,16,color,ink)+e(26,43,9,9,inner);
    const face = p('M60 36C88 36 103 52 104 72C116 96 94 111 60 111C26 111 4 96 16 72C17 52 32 36 60 36Z',color);
    const muzzle = hamster ? p('M17 81Q26 68 42 81Q51 86 52 65Q60 45 68 65Q69 86 78 81Q94 68 103 81Q108 108 60 109Q12 108 17 81Z','#fff8e4','none') :
      e(60,91,20,15,'#fff6df');
    const eye = joy ? p('M32 75Q38 64 45 75') : e(40,73,5,6.5,ink)+e(38.5,71,1.8,2,'white');
    return svg(120,140,
      p('M27 134Q24 88 60 88Q96 88 93 134Z','#fffdf2')+
      p('M38 109L60 123L82 109','#fc6856')+e(60,123,5,5,'#ffba43',ink)+
      pair(ears)+face+muzzle+
      (cat ? pair(p('M24 63L16 59M28 92L9 95M27 86L8 84'))+p('M50 39L52 49M60 38V52M70 39L68 49','none','#bc703b'):'')+
      pair(eye+e(31,84,8,5,'#ff958a'))+
      e(60,koala?77:82,koala?8:5,koala?10:3.6,hamster?'#b35749':ink)+
      (joy ? p('M49 90Q60 93 71 90C70 108 50 108 49 90Z','#f55c69') : p('M51 90Q60 100 69 90'))+
      (joy ? tools : hat)+
      pair(joy ? e(22,115,13,14,color,ink) : e(32,123,14,11,color,ink)),4);
  };
  const pan = p('M186 107L216 116L292 161Q300 169 290 181Q284 187 273 180L202 134L181 127Z','#e4534c')+
    p('M208 115L226 122L211 140L194 130Z','#c3d8dd')+
    p('M232 132L276 160','none','#ffafa0')+e(282,170,5,5,'#b5e1dd',ink)+
    p('M10 85C10 187 220 187 220 85Z','#e8574b')+
    p('M36 131Q63 151 116 151','none','#ffac77')+
    e(115,85,105,56,'#d6edf3',ink)+e(115,85,97,49,'#41546b',ink)+
    e(115,91,91,41,'#526b80')+p('M30 66Q51 43 98 40','none','#899fb1');
  const batter = e(75,46,70,36,'#ebad56',ink)+e(75,42,70,36,'#fff1b2',ink)+
    p('M20 34Q28 21 55 16','none','#fffdf1')+
    [[40,46,5],[53,30,3],[71,55,4],[100,28,5],[113,48,3],[92,47,2],[33,37,2]].map(([x,y,b])=>
      e(x,y,b,b*.85,'#dfaa58')+e(x,y+1,b*.75,b*.61,'#fffdf0')).join('');
  const smile = pair(e(51,39,5.5,6,'#703723')+e(50,37,1.7,1.7,'#fff7c8')+e(39,50,9,5,'#f58258'),150)+
    p('M64 47Q75 62 86 47','none','#703723');
  const baked = e(75,49,70,36,'#ffce68',ink)+e(75,40,70,35,'#ffdf84',ink)+
    e(75,40,65,31,'#da752b')+e(75,41,59,28,'#f59a3b')+
    p('M28 31Q37 21 55 19','none','#ffca62')+smile;
  const edge = r(4,36,142,19,10,'#ffd478',ink)+p('M10 40Q72 35 140 40','none','#b6602c');
  const plate = p('M3 17Q9 37 60 35Q111 37 117 17Z','#64bad3')+
    e(60,17,57,14,'#fffefa',ink)+e(60,17,46,9,'#d2f2f4','#76c7d6');
  const layer = p('M4 13C4 0 116 0 116 13V22C116 36 4 36 4 22Z','#ffcf69')+
    p('M9 20Q20 26 43 26','none','#fff1a2')+e(60,13,56,10,'#ed9136',ink)+
    e(60,13,49,7,'#cf6928');
  const mountain = g('translate(3 99) scale(1.2)',plate)+
    [86,62,38].map(y=>g(`translate(12 ${y}) scale(1.05 1.23)`,layer)).join('')+
    p('M27 54C26 40 121 36 124 54Q124 61 114 63V82C114 92 102 92 102 82V70Q102 64 94 67Q85 68 85 74V99C85 111 71 111 71 99V75Q71 68 62 68L51 67Q46 67 46 74C46 84 34 84 34 74V63Q27 60 27 54Z','#c9641e','#8d411d')+
    p('M40 53Q52 46 78 47M77 74V94M109 69V78','none','#ffb43d')+
    p('M53 32L80 24L99 33V47L70 56L53 46Z','#ffcb32')+
    p('M53 32L80 23L99 33L70 42Z','#fff49b')+p('M70 43V51','none','#fff490')+
    star(27,26,1.1)+star(120,17,.9)+star(105,28,.5);
  const art = {
    'hotcake/bg':svg(375,667,kitchen+counter,3),
    'hotcake/bg_goal':svg(375,667,kitchen+table,3),
    'hotcake/pan':svg(300,200,pan,4),
    'hotcake/h_nama':svg(150,90,batter),
    'hotcake/h_yaki':svg(150,90,baked),
    'hotcake/h_yoko':svg(150,90,edge),
    'hotcake/sara':svg(120,40,plate),
    'hotcake/kasane':svg(120,36,layer),
    'hotcake/yama':svg(150,150,mountain),
    'hotcake/yuge':svg(40,60,'<g opacity=".88">'+p('M22 57C-13 36 36 29 15 3C55 27 5 34 22 57Z','white','#9ad8d8')+'</g>',2),
    'hotcake/ya':svg(60,80,p('M20 66V38L14 44C6 50-1 40 5 33L23 9Q30 0 37 9L55 33C61 40 54 50 46 44L40 38V66C40 79 20 79 20 66Z','white','#298d9e'),4)
  };
  for (const [id,fur,ear] of [
    ['kuma','#c78452','#f8be87'],['usagi','#fffdf5','#ffa4b4'],
    ['neko','#ffbd68','#ff9084'],['koala','#a3bace','#f8d3ca'],['hamu','#edaa60','#ffb3a2']
  ]) {
    art['hotcake/'+id] = animal(id,fur,ear,false);
    art['hotcake/'+id+'_a'] = animal(id,fur,ear,true);
  }
  window.ART = Object.assign(window.ART || {},art);
})();
