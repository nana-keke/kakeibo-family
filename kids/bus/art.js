(() => {
  const ink = '#293953', yellow = '#ffda44', orange = '#ffa52c', glass = '#96e5f5';
  const svg = (body,w=100,h=100,line=3.5) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const at = (x,y,s,b) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
  const both = (b,w=100) => b + `<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const e = (x,y,a,b,c,k='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${k}"/>`;
  const r = (x,y,w,h,t,c,k=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${t}" fill="${c}" stroke="${k}"/>`;
  const p = (c,d,k=ink) => `<path fill="${c}" stroke="${k}" d="${d}"/>`;
  const flat = (c,d) => p(c,d,'none');
  const line = (d,k=ink) => p('none',d,k);
  const flower = (x,y,s,c='#fffdf0') => at(x,y,s,
    flat(c,'M-5-5C-7-15 7-15 5-5C15-9 16 5 7 4C13 13 0 16 0 8C-3 16-15 11-7 4C-16 4-14-9-5-5Z')+e(0,0,4,4,'#ffb128'));
  const shadow = (x,y,w,h) => e(x,y,w,h,'#41593555');
  const tree = shadow(51,91,36,7) +
    p('#bc7950','M40 93L43 70L26 50L32 44L49 58L69 42L75 50L57 70L60 93Z') +
    p('#329675','M26 73C1 73 0 46 13 36Q11 17 29 15C39-3 70 2 74 20Q92 22 89 41C108 65 76 86 55 73Q39 83 26 73Z') +
    flat('#5cc67e','M16 37Q14 19 31 17C43-3 70 9 72 22Q87 23 87 42Q83 60 64 52Q47 67 32 52Q13 64 9 49Q10 41 16 37Z') +
    line('M31 25Q20 27 21 37M40 17Q46 12 54 14','#b3eb8a');
  const bed = shadow(50,86,46,10) +
    p('#389976','M9 73Q-2 53 17 44Q15 22 37 27Q50 7 66 28Q87 23 84 46Q103 53 90 76Z') +
    p('#65ca78','M8 68Q6 46 29 54Q37 35 51 53Q68 38 75 56Q93 46 93 68Z') +
    flower(27,40,1.08,'#ff8696')+flower(53,29,1.1)+flower(74,43,1.04,'#ff8696')+
    flower(45,56,.8,'#ffe658')+r(8,67,84,20,7,'#ee9055')+
    line('M34 68V86M66 68V86')+line('M15 73H27M41 73H59M73 73H85','#ffd298');

  // 草の小さな模様は上下の境界から離し、端は同じ地色にする。
  const grass = r(0,0,375,667,0,'#a8df80','none') +
    [[22,66],[292,27],[99,146],[346,201],[23,259],[252,324],[81,389],[330,451],[16,532],[265,587],[114,632]].map(([x,y],i) =>
      at(x,y,1,e(0,0,42,13,i%2?'#b6e88b':'#98d77c')+
        line('M-6 1l-3-4M0 0l2-7M7 1l3-3','#64b966')+
        (i%3?'':flower(20,-6,.48)))).join('');
  const cloud = flat('#fffef6','M0 0Q-19-1-10-13Q-6-18 3-17C8-42 44-41 46-20Q66-26 69-10Q91-6 76 0Z');
  const yard = r(0,0,375,667,0,'#8ddfff','none')+
    flat('#b5edff','M0 100Q186 48 375 96V222H0Z')+
    e(112,53,43,43,'#fffbb451')+e(112,53,30,30,'#ffda66')+e(110,50,27,27,'#fff299')+
    at(248,82,.87,cloud)+at(8,111,.72,cloud)+
    flat('#78c8ab','M0 138Q75 110 184 173Q295 104 375 131V250H0Z')+
    flat('#66bd84','M0 180Q99 138 206 198Q320 149 375 166V300H0Z')+
    flat('#a5dc74','M0 219Q160 190 375 220V667H0Z')+
    both(at(-42,113,1.22,tree)+at(28,169,.76,tree),375)+
    flat('#ffe4ad','M0 305Q65 304 111 254Q128 229 187 229Q250 230 274 266Q307 301 375 305V667H0Z')+
    flat('#ffedc6','M0 486Q108 449 232 471T375 463V667H0Z')+
    at(250,218,.92,bed)+'<g transform="translate(375 0) scale(-1 1)">'+at(-36,243,.96,bed)+'</g>'+
    both(flat('#70c580','M0 348Q12 322 26 352Q47 340 45 377Q75 390 0 416Z')+
      flower(13,351,.85)+flower(32,367,.72,'#ff899a')+flower(16,385,.56),375)+
    line('M51 320h10m142-32h10m-5 6h5m97 22h9M61 446h12m-4 7h6m220-15h13M18 503h10m301 31h13M64 564h9m219 14h5M19 629h16m301-13h10','#efc383');

  const pane = r(0,0,39,42,6,glass)+flat('#d7faff','M2 24L20 2H30L2 35Z')+
    line('M19.5 1V41M1 18H38')+r(-3,40,45,7,3,'#ffad55');
  const school = e(125,161,122,8,'#b2a56b')+
    r(13,76,224,84,6,'#fff2bf')+r(13,144,224,16,4,'#ffaf67')+
    both(at(31,93,1,pane),250)+
    p('#f47858','M6 74L24 44Q27 39 35 39H215Q223 39 226 44L244 74Z')+
    line('M28 48H213','#ffb980')+r(4,72,242,12,5,'#eb5555')+
    line('M125 37V4')+p('#40c7c1','M125 4Q143 1 156 13L125 20Z')+
    p('#fff9de','M84 161V70L125 33L166 70V161Z')+
    p('#ff6362','M74 73L119 29Q125 23 131 29L176 73Q181 80 171 84L125 43L79 84Q69 82 74 73Z')+
    e(125,77,19,19,'#ffcf3e',ink)+e(125,77,14,14,'white')+line('M125 67V77L134 80')+
    p('#51c9c5','M100 159V125A25 25 0 0 1 150 125V159Z')+
    both(r(108,119,11,18,5,'#d6fcff'),250)+line('M125 101V159')+
    both(e(118,145,2.5,2.5,'#fff199'),250)+r(91,157,68,8,4,'#ffc47a');

  const house = shadow(50,89,46,8)+r(13,39,74,50,4,'#fff0be')+
    r(64,9,13,24,2,'#e48660')+
    p('#fc785e','M4 48L21 13Q23 9 30 9H70Q77 9 79 13L96 48Z')+
    line('M26 16H58','#ffc18c')+r(3,44,94,9,4,'#e7534e')+
    at(21,59,.51,pane)+r(54,58,23,32,9,'#4ac5be')+e(61,75,2,2,ink)+r(49,86,33,6,3,'#ed9759');
  const stop = shadow(50,93,26,5)+r(45,44,10,48,3,'#fffbde')+r(33,86,34,9,4,'#66778e')+
    e(50,33,29,29,'#ff6b61',ink)+e(50,33,23,23,'#fffdf3')+
    both(r(37,40,6,8,2,ink))+r(34,19,32,25,5,yellow)+r(38,23,24,11,2,glass)+
    both(e(40,39,2,2,ink));

  // 運転席。輪の外の左右に通風口とランプ。
  const dash = flat('#477fa9','M0 439H375V667H0Z')+
    flat('#72c9da','M0 440H375V599Q187 632 0 599Z')+
    r(-8,432,391,23,10,'#335472')+line('M0 439H375','#6597b5')+
    flat('#60b0cc','M0 506Q187 480 375 506V594Q187 626 0 594Z')+
    e(187.5,561,112,105,'#377899')+e(187.5,551,110,101,'#315571',ink)+
    both(r(16,478,57,37,12,'#3692ae')+line('M26 490H63M26 501H63')+
      r(21,536,48,47,14,'#f9ffec')+e(45,560,15,15,'#39cf98',ink)+line('M39 556l3-3','white')+
      line('M0 616Q46 624 87 624','#8cd8ea'),375);
  const wheel = e(100,100,97,97,'none',ink)+
    p('#495d81','M11 82Q100 103 189 82L188 111Q127 106 120 148L114 188H86L80 148Q73 106 12 111Z')+
    '<circle cx="100" cy="100" r="83" fill="none" stroke-width="32"/>'+
    `<circle cx="100" cy="100" r="83" fill="none" stroke="#536888" stroke-width="24"/>
    <path d="M23 75A81 81 0 0 1 68 26M132 26A81 81 0 0 1 177 75" fill="none" stroke="#8196b4" stroke-width="6"/>`+
    p('#ff6960','M81 5Q100 1 119 5L114 34Q100 31 86 34Z')+
    flat('#fffbe2','M91 22L100 10L109 22Z')+
    e(100,100,47,47,'#a0e7ec',ink)+e(100,100,39,39,'#42bfc5',ink)+
    flower(100,100,2.35,'#ffdc47');
  const rear = shadow(60,120,56,8)+
    both(r(17,100,21,26,6,'#44516b')+line('M17 51L6 44V35')+r(3,27,9,20,4,'#526d85'),120)+
    p(yellow,'M11 48L18 18Q21 5 34 5H86Q99 5 102 18L109 48V98H11Z')+
    line('M24 23Q25 12 36 12H80','#fff7ad')+
    r(33,19,54,13,6,'#ffc23b','#e59b30')+line('M41 25H79','#fff3a1')+
    r(9,37,102,78,13,yellow)+r(14,49,92,37,7,glass)+
    flat('#cef6ff','M16 72L36 51H48L18 82Q16 81 16 77ZM67 84L98 51H102Q104 52 104 56L78 84Z')+
    r(46,40,28,6,3,'#ff6558')+
    flat(orange,'M11 95H109V108H11Z')+r(8,108,104,10,5,'#7392aa')+
    both(r(15,90,15,15,6,'#ff5454')+e(20,95,2.4,2.4,'#fff9e3'),120)+
    r(43,93,34,11,4,'#fffcdf')+flower(60,98,.45,'#ff8569');
  const tire = x => e(x,96,20,20,'#44516a',ink)+e(x,96,11,11,'#e6f5fc',ink)+e(x,96,5,5,'#8aa5be');
  const side = shadow(100,111,94,7)+
    p(yellow,'M7 90V27Q7 10 24 10H153Q166 10 171 24L181 55Q194 58 194 70V92Q194 99 184 99H17Q7 99 7 90Z')+
    line('M16 24Q18 17 27 17H151','#fff9b5')+
    flat(orange,'M9 74H192V91H9Z')+
    [16,55,94].map(x=>r(x,28,33,33,6,glass)+at(x,28,1,flat('#dafaff','M2 19L17 2H26L2 29Z'))).join('')+
    p(glass,'M136 61V28H163L173 61Z')+line('M144 37V49','#fffce3')+
    r(5,68,11,16,4,'#ff5c50')+r(178,66,16,13,5,'#fffbd1')+
    r(4,88,192,11,5,'#7392aa')+flower(100,76,1,'#fffdf0')+
    tire(44)+tire(152);

  // 顔の原画を全身・窓で共用。耳の形に合わせて帽子をかぶせる。
  const animals = {};
  function child(id,fur,shirt,ears,mask,mouth,extra='') {
    const head = ears+
      p(fur,'M9 62C9 35 27 24 50 24S91 35 91 62C97 84 74 95 50 95S3 84 9 62Z')+
      mask+
      both(e(33,61,5,6.3,ink)+e(31.5,59,1.75,2,'white')+
        e(34,64,.95,1,'#a6cbe3')+e(23,73,7.4,4.2,'#ff9189'))+
      mouth+
      p(yellow,'M21 35Q23 12 50 12Q77 12 79 35Z')+
      line('M32 25Q36 20 43 20','#fff9b1')+
      p('#ffae32','M17 37Q50 26 83 37Q89 44 79 45Q50 39 21 45Q11 44 17 37Z')+
      flower(67,29,.56);
    const body = shadow(50,124,39,5)+extra+
      both(r(27,103,19,22,8,fur))+
      p(fur,'M65 78L79 68Q78 54 88 54Q98 53 97 66Q96 80 76 92Z')+
      p(shirt,'M60 76L74 69L84 83L68 95Z')+
      p(fur,'M26 79Q11 82 10 98Q10 108 20 107L34 91Z')+
      p(shirt,'M31 72L16 82L24 95L29 92L25 111Q49 117 72 111L68 78Z')+
      p('white','M32 76Q38 94 49 82Q60 94 66 76Z')+
      '<g stroke-width="9">'+line('M66 79L35 101')+'</g>'+
      line('M66 79L35 101','#ffb64a')+
      r(20,94,29,21,6,'#ee6857')+p('#ff8970','M20 99Q34 110 49 99V97Q49 93 43 93H26Q20 93 20 99Z')+
      e(34,104,3,3,'#ffe589')+at(4,0,.86,head);
    animals['bus/'+id]=svg(body,100,130,4);
    animals['bus/'+id+'_kao']=svg(head,100,100,4);
  }
  const smile = line('M41 76Q50 86 59 76');
  const happy = p('#ed6269','M39 74Q50 70 61 74Q59 85 50 85Q41 85 39 74Z');
  child('usagi','#fffaf1','#fc82ad',
    both(p('#fffaf1','M20 41C3 5 20-13 31 20L37 36Z')+flat('#ffacb9','M23 33Q15 10 21 10Q26 10 30 31Z')),
    '',e(50,70,3.5,2.5,'#d56272')+smile);
  child('kuma','#cd8858','#77c5ff',
    both(e(19,32,15,15,'#cd8858',ink)+e(19,32,8,8,'#85513f')),
    e(50,75,18,14,'#ffe7b9'),e(50,70,6,4,ink)+smile);
  child('neko','#ffb949','#61d6b8',
    both(p('#ffb949','M11 51L8 19Q8 12 14 16L37 31Z')+flat('#ff9280','M15 39L14 24L25 32Z')),
    flat('#fff5db','M17 80Q23 65 37 69Q50 71 63 69Q77 65 83 80Q75 93 50 93Q25 93 17 80Z'),
    e(50,70,4,2.8,ink)+line('M39 77Q44 84 50 77Q56 84 61 77')+both(line('M14 68L4 66M15 75L5 78')),
    p('#ffb949','M66 106Q83 110 82 95Q86 86 92 95Q98 119 66 116Z'));
  child('buta','#ffb5b9','#a99af7',
    both(p('#ff929b','M32 29Q16 17 5 24Q3 39 17 47Z')),
    '',e(50,72,13,9,'#ff8896',ink)+both(e(45,72,2,3,ink))+line('M44 85Q50 89 56 85'));
  child('saru','#ae714e','#ff806b',
    both(e(17,62,14,16,'#ae714e',ink)+e(15,62,7,9,'#ffba98')),
    flat('#ffdeae','M50 51C25 36 13 54 21 68C10 88 36 93 50 93S90 88 79 68C87 54 75 36 50 51Z'),
    happy,'<g stroke-width="7">'+line('M68 112C95 122 97 90 85 96Q81 99 86 103')+'</g>');

  window.ART = Object.assign(window.ART || {}, {
    'bus/bg': svg(grass,375,667,2.6),
    'bus/bg_en': svg(yard,375,667,3),
    'bus/en': svg(school,250,170,3.2),
    'bus/dai': svg(dash,375,667),
    'bus/handle': svg(wheel,200,200,4),
    'bus/bus': svg(rear,120,130),
    'bus/bus_yoko': svg(side,200,120,4),
    ...animals,
    'bus/tei': svg(stop),
    'bus/ki': svg(tree),
    'bus/ie': svg(house),
    'bus/hana': svg(bed),
  });
})();


