(() => {
  const ink = '#293953';
  const svg = (w,h,body,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const path = (d,c='none',stroke=ink) => `<path d="${d}" fill="${c}" stroke="${stroke}"/>`;
  const flat = (d,c) => path(d,c,'none');
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const dot = (x,y,r,c,s) => oval(x,y,r,r,c,s);
  const box = (x,y,w,h,r,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,body,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const cloud = flat('M0 0C-21 0-19-25 2-24C6-56 52-58 57-27C77-33 91-1 69 0Z','#fffefa');
  const tree = (x,y,k) => at(x,y,
    oval(0,0,28,5,'#83c78b') + box(-6,-55,12,56,4,'#c98b63','#65756a') +
    path('M-30-64C-29-87-22-112 0-112S29-87 30-65C39-26-38-25-30-64Z','#56bc88','#44887a') +
    flat('M-27-63Q-24-108 0-109Q19-107 24-79Q4-56-27-63','#87d879') +
    path('M0-31V-70M0-49L-12-61M0-58L11-70','none','#44887a') +
    oval(-9,-90,5,8,'#c1ed8b'),k);
  function house(x,y,k,roof,wall) {
    const edge = '#68839a';
    return at(x,y,box(-39,-78,78,80,5,wall,edge) +
      path('M-46-73L-8-107Q0-114 8-107L46-73Q50-66 41-66H-41Q-50-66-46-73Z',roof,edge) +
      dot(0,-84,7,'#fff9d9',edge) + box(-10,-33,20,35,8,roof,edge) +
      [-24,24].map(a=>box(a-8,-54,16,21,4,'#a1e2f8',edge)+path(`M${a-6}-46h12`,'none','#fff')).join(''),k);
  }
  const flower = (x,y,k,c) => at(x,y,
    flat('M0 20Q-16 20-17 8Q-5 7 0 16Q5 6 16 8Q14 20 0 20','#4bae7e') +
    repeat(5,i=>dot(7*Math.sin(i*1.257),-7*Math.cos(i*1.257),5.8,c)) + dot(0,0,5,'#ffb632'),k);
  const garden = y => repeat(14,i=>flower(i*29,y+[0,10,-4,6][i%4],.62+.1*(i%3),['#fff','#ff8997','#fff5a2'][i%3]));
  function scene(done) {
    const sky = box(0,0,375,667,0,'#a1e5ff','none') +
      dot(249,107,40,'#fff4ab') + dot(249,107,31,'#ffd35a') +
      at(48,140,cloud,1.14)+at(264,157,cloud,.93)+at(145,76,cloud,.52) +
      flat('M0 177Q52 149 115 206Q188 133 279 211Q330 162 375 176V309H0Z','#82cfc2') +
      repeat(9,i=>at(i*48,258,box(-23,-[52,76,61,91][i%4],46,100,6,i%2?'#b8e1ed':'#d0eeef','none') +
        repeat(6,j=>box(-15+12*(j%3),-[52,76,61,91][i%4]+10+16*Math.floor(j/3),6,9,2,'#fffbe1','none')))) +
      flat('M0 247Q105 231 187 248T375 244V667H0Z','#b5e781') +
      house(75,266,.85,'#ff947a','#fff3bf')+house(180,258,.66,'#7ab4e8','#fff8dd')+
      house(301,267,.93,'#ef8592','#ffe7b0')+
      tree(9,274,1.15)+tree(128,271,.76)+tree(232,270,1.03)+tree(366,275,1.24);
    if (!done) return svg(375,667,sky +
      flat('M0 294H375V667H0Z','#f5d5a6') +
      box(0,294,375,55,0,'#ffebca','none') +
      '',2.7);
    return svg(375,667,sky + garden(300) +
      box(-4,330,383,98,0,'#5b6472') +
      repeat(7,i=>box(i*60-10,363,35,6,3,'#fffdeb','none')) +
      [87,187,288].map(x=>oval(x,414,44,5,'#444f63')).join('') +
      garden(447) + garden(655) +
      repeat(6,i=>flower(i%2?349:24,501+Math.floor(i/2)*54,1.05,['#fff','#ff909a','#fff6a5'][i%3])),3);
  }
  const fence = svg(375,60,
    [23,132,242,352].map(x=>at(x,0,oval(0,56,21,4,'#daad80')+
      box(-6,14,12,42,4,'#ffbd38')+box(-15,51,30,7,3,'#526077')+
      dot(0,14,8,'#ff8047')+dot(-2,12,3,'#ffedb1'))).join('') +
    box(-5,36,385,13,1,'#ffda48') +
    repeat(13,i=>at(i*32-8,37,flat('M0 11L8 0H23L15 11Z',ink))),3);

  // The rear tyre sits behind the arch. The drum covers the forward fork.
  const yellow = '#ffcc32';
  const body = svg(170,130,
    box(78,77,53,26,6,'#647589') +
    box(20,31,11,38,4,'#66788c') + box(17,29,17,8,3,'#98abba') +
    path('M42 73V24H96L108 69Z',yellow) +
    path('M53 58V30H88L95 58Z','#83dcf6') +
    flat('M55 32H70L55 49ZM55 55L74 32H81L62 56Z','#d8faff') +
    box(60,3,19,18,7,'#ff793d') + path('M66 11V9','none','#fff4bb') +
    box(34,16,69,12,6,yellow) + path('M42 21H84','none','#fff59a') +
    path('M10 88V69Q10 58 22 58H101L113 51H144Q153 51 155 59L158 72L141 94H98V106H75C75 67 25 56 10 88Z',yellow) +
    flat('M76 92H96V104H77Z','#f49826') +
    path('M10 91C20 58 70 59 78 95L69 97C63 69 26 69 18 94Z','#ffa124') +
    box(79,97,18,9,3,'#526479') +
    path('M112 60H139','none','#fff69e') +
    path('M29 64H45','none','#fff69e') +
    dot(75,72,3.3,ink)+dot(95,72,3.3,ink)+path('M80 80Q85 86 90 80') +
    oval(71,79,4,2.5,'#ff835a')+oval(98,79,4,2.5,'#ff835a'));
  const drum = svg(66,66,dot(33,33,31,'#98afc4',ink) +
    dot(33,33,23,'#d9e7ef',ink)+path('M8 26Q11 15 22 10','none','#f6fcff')+
    dot(33,33,10,yellow,ink)+dot(33,33,3.5,ink)+
    repeat(3,i=>dot(33+16*Math.sin(i*2.094),33-16*Math.cos(i*2.094),2.8,ink)));
  const tyre = svg(56,56,dot(28,28,26,'#40516a',ink) +
    repeat(10,i=>`<g transform="rotate(${36*i} 28 28)">${path('M26 6L30 7','none','#718198')}</g>`) +
    dot(28,28,16,yellow,ink)+dot(28,28,6,'#fff2ae',ink)+dot(28,17,2.4,ink));

  const animals = {
    kuma: ['#c58752','#f95e58','#bb4252'],
    usagi: ['#fffaf2','#ec79bb','#bd4b92'],
    buta: ['#ffb1b6','#46cda3','#228f89'],
    penguin: ['#46678a','#ffac31','#eb6d37'],
    neko: ['#ffb852','#65bafa','#467ad9']
  };
  const both = f => [-1,1].map(f).join('');
  function driver(id,c,happy) {
    let ears = '', face = '', mouth = '';
    if (id==='kuma') {
      ears = both(s=>dot(s*25,-20,12,c,ink)+dot(s*25,-20,6,'#ffcf97'));
      face = oval(0,10,15,12,'#ffe3b6');
      mouth = oval(0,5,6,4,ink);
    } else if (id==='usagi') {
      ears = both(s=>oval(s*14,-31,9,21,c,ink)+oval(s*14,-31,4,15,'#ffb0bc'));
      mouth = dot(0,5,3.5,'#e67080');
    } else if (id==='buta') {
      ears = both(s=>path(`M${s*9}-21Q${s*40}-46 ${s*33}-7Z`,c));
      mouth = oval(0,6,12,8,'#ff869a',ink)+both(s=>oval(s*5,6,2,3,ink));
    } else if (id==='penguin') {
      face = flat('M0-10C-21-33-40 12-16 23H16C40 12 21-33 0-10Z','#fffdf4');
      mouth = oval(0,8,11,happy?9:6,'#ffb733',ink) + (happy?path('M-6 7Q0 10 6 7'): '');
    } else {
      ears = both(s=>path(`M${s*9}-20L${s*29}-34Q${s*34}-35 ${s*32}-5Z`,c));
      face = flat('M-26 15Q-9 16 0 0Q9 16 26 15L14 24H-14Z','#fff2d7') +
        flat('M-11-23L-7-13L-4-24L0-10L4-24L8-13L11-23Q0-27-11-23','#db7945');
      mouth = oval(0,5,4,3,ink)+both(s=>path(`M${s*27} 6l${s*10} -2M${s*27} 12l${s*9} 3`));
    }
    const y = id==='buta'?16:10;
    if (id!=='penguin') mouth += happy
      ? path(`M-8 ${y}h16q-1 13-8 11q-7 0-8-11Z`,'#f5606b')
      : path(`M-6 ${y}q6 7 12 0`);
    const eyes = both(s=>at(s*14,-3,happy?path('M-5 1Q0-8 5 1'):
      oval(0,0,3.6,5,ink)+dot(-1,-2,1.3,'#fff'))) +
      both(s=>oval(s*21,6,5,3.6,'#ff8991'));
    return at(56,54,ears + oval(0,0,33,26,c,ink)+face+eyes+mouth);
  }
  function car(id,happy) {
    const [fur,paint,dark] = animals[id];
    const wheel = x=>dot(x,95,13,'#40516a',ink)+dot(x,95,6,'#e6f6ff');
    return svg(130,110,
      box(17,58,20,29,8,dark) + driver(id,fur,happy) +
      path('M85 75L100 61M94 56L105 66') +
      path('M10 70Q11 65 20 65L35 69H83Q91 69 94 65Q118 64 123 78L124 87Q124 96 114 96H15Q6 96 6 87Z',paint) +
      flat('M9 86Q53 94 122 84V88Q122 94 113 94H16Q8 94 9 86',dark) +
      box(5,73,10,12,4,'#ff7858') + oval(116,76,7,8,'#fff7b7',ink) +
      path('M53 78H68','none','#fff9de')+wheel(31)+wheel(98) +
      oval(79,67,8,7,fur,ink) +
      (happy ? path('M32 67Q26 72 20 61L10 48C3 36 17 29 23 40L33 55Q38 63 32 67Z',fur) :
        oval(33,67,8,7,fur,ink)));
  }
  const cars = {};
  for (const id of Object.keys(animals)) {
    cars['roller/'+id] = car(id,false);
    cars['roller/'+id+'_a'] = car(id,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'roller/bg': scene(false), 'roller/bg_goal': scene(true), 'roller/saku': fence,
    'roller/roller': body, 'roller/mae': drum, 'roller/ushiro': tyre, ...cars
  });
})();

