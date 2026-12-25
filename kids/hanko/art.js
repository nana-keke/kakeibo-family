(() => {
  const ink = '#293953', cream = '#fff8df', gold = '#ffca46', red = '#ed5146', blue = '#3487c3';
  const svg = (w,h,body,line=3.5) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g fill="none" stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,f='none',s=ink,l='') => `<path d="${d}" fill="${f}" stroke="${s}" ${l}/>`;
  const e = (x,y,a,b,f,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}"/>`;
  const r = (x,y,w,h,a,f,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}" stroke="${s}"/>`;
  const at = (x,y,b,k=1,t=0) => `<g transform="translate(${x} ${y}) rotate(${t}) scale(${k})">${b}</g>`;
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const many = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const mail = (f=cream) => r(-20,-13,40,26,4,f,ink)+p('M-18-10L-3 1Q0 4 3 1L18-10');
  const eye = (x,y) => e(x,y,4.5,6,ink)+e(x-1,y-2,1.5,1.7,'white');
  const cloud = p('M0 0C-17-2-10-22 6-19C10-47 49-45 51-21C73-29 87-1 69 0Z','#ffffef','none');
  const box = (x,y,w,h,c) => r(x,y,w,h,5,c,'#a27253')+r(x+w*.4,y+1,w*.2,h-2,1,'#ffe5a7')+
    r(x+6,y+h*.5,16,10,2,cream)+p(`M${x+2} ${y+12}h${w-4}`,'none','#b88058','stroke-width="2"');
  const shelf = at(258,51,
    r(0,0,151,145,9,'#e8a86e','#a47154')+r(9,10,138,125,4,'#bb805e')+
    box(12,27,53,41,'#ffca83')+box(68,17,72,51,'#eeb36f')+box(13,83,69,51,'#f6bb71')+
    box(85,95,54,39,'#ffc889')+r(-4,68,160,10,4,'#ffda93','#ab7656')+r(-5,135,158,12,5,'#ffda93','#ab7656'));
  const windowPane = r(-26,33,167,151,14,'#fff9dc','#bb8e68')+r(-15,43,145,128,8,'#9bdef4')+
    at(31,106,cloud,.94)+p('M-5 141Q31 109 73 149Q98 128 130 132V171H-5Z','#92d5a1','none')+
    r(52,41,9,133,2,cream)+r(-8,112,140,8,2,cream)+r(-19,174,166,13,5,'#ffdd98','#b58058');
  const belt = r(-10,376,395,143,5,'#486987',ink)+r(-7,386,390,110,0,'#87c8cb',ink)+
    many(8,i=>p(`M${-42+i*64} 388l${(i-3.5)*8} 106`,'none','#69aeb8'))+
    r(-5,495,390,28,3,'#537796',ink)+r(-4,498,384,4,1,'#95b6cc')+
    many(9,i=>e(11+i*44,510,8,8,'#c6dce5','#324f6d')+e(11+i*44,510,3,3,'#60839d'));
  const bg = svg(375,667,
    r(0,0,375,667,0,'#fff0cb')+many(12,i=>r(i*34,0,13,340,0,'#ffeac0'))+
    windowPane+shelf+r(0,327,375,68,0,'#acd9c9')+r(-5,318,385,12,3,'#83bbae','#659e9a')+
    r(0,523,375,144,0,'#ffda9b')+many(6,i=>p(`M${i*76} 524l${(i-2.5)*32} 150`,'none','#edbf84'))+
    r(0,523,375,17,0,'#e9b57b')+belt+
    e(92,653,45,8,'#dba36b')+e(282,651,57,9,'#dba36b'),3);
  const house = (x,y,c,roof) => at(x,y,r(0,0,83,84,4,c,'#936d61')+
    p('M-7 4L41-34L90 4Q92 11 84 11H-2Q-10 11-7 4Z',roof,'#936d61')+
    r(14,26,24,27,4,'#92d5ea','white')+r(50,32,22,51,9,'#bd8264')+e(55,58,2,2,gold));
  const tree = (x,y,k) => at(x,y,r(-6,-68,12,68,5,'#aa7358')+
    e(0,-83,37,53,'#51b388','#408771')+e(-7,-97,28,36,'#83cf84')+
    p('M-24-100q1-12 10-17','none','#c4ea94'),k);
  const post = at(262,239,r(25,78,16,63,3,'#ac4850',ink)+r(11,133,44,10,5,'#647991',ink)+
    r(2,8,62,89,12,'#d73942',ink)+r(4,10,53,81,10,red)+r(-1,4,68,15,7,'#ff6653',ink)+
    r(11,30,44,12,5,ink)+r(12,28,42,4,2,'#ffb08a')+at(33,65,mail(),.78));
  const street = svg(375,667,r(0,0,375,667,0,'#a6e4f7')+
    e(121,103,38,38,'#fff1a3')+e(121,103,30,30,'#ffda62')+at(5,144,cloud,1.2)+at(215,118,cloud,1.4)+
    p('M0 210Q80 125 207 216Q300 150 375 190V315H0Z','#91d7ae','none')+
    house(26,214,'#ffedbe','#f48668')+house(148,224,'#fff8de','#50a5be')+
    house(269,205,'#ffdc9f','#ed7970')+r(0,287,375,380,0,'#a7da7f')+
    tree(6,315,1.3)+tree(127,297,.73)+tree(357,311,1.25)+
    many(11,i=>e(i*38,313,30,19+i%3*5,'#62bb7d'))+
    p('M-5 343Q189 314 380 356V670H-5Z','#ffe2a8','#e3b77f')+
    p('M-5 360Q189 331 380 373','none','#fff3cd')+
    many(12,i=>e((i*103)%375,446+i*19,8+i%3*5,3,'#f6cc91'))+
    e(295,382,41,7,'#dfad78')+post+e(166,422,94,9,'#dfad78'),3);
  const letter = c => svg(130,92,r(2,2,126,88,10,c,ink)+r(8,8,114,76,5,'#fffdf1')+
    p('M19 42H48M19 54H41','none','#8996a8','stroke-width="4"')+
    r(17,17,19,14,3,c)+e(26.5,24,4,4,cream),3);
  const wood = svg(110,150,
    p('M33 59Q44 82 30 106H80Q66 82 77 59Z','#cb7941')+
    p('M42 75Q47 88 41 101H54L53 75Z','#f7b662','none')+
    e(55,40,42,38,'#d68845',ink)+e(53,36,38,33,'#ffbf66')+
    p('M25 24Q31 14 44 12','none','#ffe7a4','stroke-width="6"')+
    pair(eye(40,38)+e(29,50,8,5,'#f48760'),110)+p('M47 48Q55 60 63 48')+
    r(5,118,100,28,7,'#b63143',ink)+r(8,134,94,8,3,red)+
    r(2,99,106,31,8,'#ce7439',ink)+r(4,101,102,21,6,'#ffb75e')+
    p('M12 108H36M44 108H50','none','#ffe5a2')+p('M70 118q12-6 27-4','none','#dc8841'));
  const stamp = body => svg(64,64,`<g stroke="#dd333d"><circle cx="32" cy="32" r="29"/>${body}</g>`,3.8);
  const face = d => stamp(`<path d="${d}"/>`+pair(e(25,34,2.6,3.2,'#dd333d'),64)+
    '<path d="M29 40Q32 44 35 40" stroke-width="3"/>');
  const flower = many(5,i=>at(32,32,e(0,-13,7,8,'#dd333d'),1,i*72))+e(32,32,4,4,'#dd333d');
  const bag = svg(116,96,r(4,13,108,77,16,'#b83437',ink)+e(58,13,54,11,'#773540',ink));
  const front = svg(116,96,
    p('M4 13A54 11 0 0 0 112 13L114 74Q114 94 95 94H21Q2 94 2 74Z','#bd3941')+
    p('M6 19Q58 36 110 19L109 72Q108 86 93 86H22Q7 86 7 72Z',red,'none')+
    p('M5 17Q8 31 58 31T111 17','none','#ffb579')+
    pair(r(16,26,13,27,5,'#ad6947',ink)+e(22.5,44,3,3,gold),116)+
    p('M12 61V72Q12 81 23 81H93Q104 81 104 72V61','none','#ffaf80','stroke-width="2.5" stroke-dasharray="5 6"')+
    at(58,57,mail(),1.22));
  const colors = {inu:'#f6bf76',usagi:'#fff7ed',kuma:'#bb734b',penguin:'#415877',risu:'#ed9047'};
  const cap = p('M27 37C15 13 95 10 93 34L86 44H33Z',blue)+
    p('M33 35Q60 29 88 35Q96 44 77 44H41Q24 44 33 35Z','#215782')+
    at(60,27,mail(gold),.45);
  function head(id,happy) {
    const c=colors[id], bunny=id==='usagi', bird=id==='penguin', dog=id==='inu', squirrel=id==='risu';
    const ears = bird?'':pair(bunny?
      p('M33 39C11 2 34-16 45 30Z',c)+p('M34 25L29 12','none','#ffa9ad','stroke-width="6"'):
      dog?p('M35 30C17 16 1 53 10 65Q22 76 32 52Z','#ae5b36'):
      squirrel?p('M23 42Q13 0 42 29Z',c)+p('M26 32L24 24L33 29Z','#9e5035','none'):
      e(29,32,14,14,c,ink)+e(29,32,7,7,'#874432'));
    const mask = bird?p('M60 50C31 25 10 81 60 82C110 81 89 25 60 50Z',cream,'none'):
      squirrel?pair(p('M24 62Q38 58 60 70V81Q33 83 24 62Z',cream,'none')):
      dog?p('M51 39Q58 44 52 60Q28 71 60 81Q92 71 68 60Q62 44 69 39Z',cream,'none'):
      e(60,69,16,11,cream);
    return ears+ p('M20 57C20 33 38 24 60 24S100 33 100 57C100 94 20 94 20 57Z',c)+mask+
      pair((happy?p('M37 57Q42 47 47 57'):eye(42,55))+e(34,66,7,4.5,'#ff9392'))+
      (bird?p('M49 66Q60 56 71 66Q61 80 49 66Z',gold):
      e(60,63,5,3.5,ink)+(happy?p('M52 68H68Q60 86 52 68Z','#ef6866',ink,'stroke-width="2.5"'):
      p('M52 69Q56 74 60 68Q64 74 68 69','none',ink,'stroke-width="2.6"')))+cap;
  }
  const tail = p('M83 119C126 117 126 64 103 67C84 69 93 96 105 83Q101 97 80 94Z','#ec8841')+
    p('M96 108Q109 101 111 93','none','#ffcd80','stroke-width="5"');
  const coat = p('M32 119Q29 72 60 72Q91 72 88 119Q61 129 32 119Z',blue)+
    p('M40 80L60 98L80 80',cream)+p('M40 85L83 117','none',ink,'stroke-width="9"')+
    p('M40 85L83 117','none','#ad6541','stroke-width="4"')+e(58,112,3,3,gold);
  function carrier(id,up) {
    const c=colors[id], foot=id==='penguin'?gold:c;
    const arm = up?p('M44 88Q34 106 12 86L23 74Z',blue)+e(13,76,10,11,c,ink):
      p('M40 84Q25 83 20 105L36 111L43 98',blue)+e(28,111,10,10,c,ink);
    return svg(120,140,(id==='risu'?tail:'')+
      pair(e(44,127,14,11,foot,ink))+coat+pair(arm)+head(id,up),3.8);
  }
  const wheel = x => at(x,112,e(0,0,24,24,'#fff9e1',ink)+
    many(4,i=>at(0,0,p('M0-20V20','none','#b4c5ce','stroke-width="2"'),1,i*45))+
    e(0,0,21,21,'none','#51687a')+e(0,0,5,5,gold,ink));
  const frame = 'M30 112L61 82L77 112H30M77 112L119 85L132 112M119 85L111 69H102M77 112L58 76';
  function ride(id) {
    return svg(160,140,wheel(30)+wheel(132)+
      p(frame,'none',ink,'stroke-width="8"')+p(frame,'none',red,'stroke-width="4"')+
      r(43,74,29,8,4,'#784334',ink)+e(77,112,9,9,gold,ink)+p('M77 112L87 119H97')+
      (id==='risu'?at(101,0,`<g transform="scale(-1 1)">${tail}</g>`,.76):'')+
      at(28,-7,coat,.78)+p('M64 85Q86 79 90 96L96 109L78 114L66 99Q51 99 52 87Z','#385373')+
      e(90,110,12,7,id==='penguin'?gold:colors[id],ink)+
      p('M80 64L103 62L105 75Q79 82 75 74',blue)+e(105,68,8,8,colors[id],ink)+
      at(23,0,head(id,false),.84)+
      at(23,58,mail('#ffdf7e'),.88,-24)+at(34,56,mail('#bde9ff'),.85,17)+at(24,65,mail(),.96,-7)+
      p('M3 67H52L48 89H8Z',red)+r(2,65,51,6,3,'#ff9261',ink)+at(28,79,mail(),.47),3.4);
  }
  const animals = {};
  for (const id of Object.keys(colors)) {
    animals['hanko/'+id] = carrier(id,false);
    animals['hanko/'+id+'_a'] = carrier(id,true);
    animals['hanko/'+id+'_g'] = ride(id);
  }
  window.ART = Object.assign(window.ART || {}, {
    'hanko/bg':bg, 'hanko/bg_goal':street,
    'hanko/t_aka':letter('#f36452'), 'hanko/t_ao':letter('#55ade9'),
    'hanko/t_ki':letter(gold), 'hanko/t_momo':letter('#ff91ba'),
    'hanko/hanko':wood, 'hanko/kaban':bag, 'hanko/kaban_mae':front,
    'hanko/s_kuma':face('M16 30C5 20 20 10 25 21Q32 18 39 21C44 10 59 20 48 30C58 57 6 57 16 30Z'),
    'hanko/s_usagi':face('M20 27C9 7 28 4 29 24H35C36 4 55 7 44 27C66 57-2 57 20 27Z'),
    'hanko/s_neko':face('M14 34L16 16L26 23Q32 21 38 23L48 16L50 34C53 56 11 56 14 34Z'),
    'hanko/s_hana':stamp(flower),
    'hanko/s_hoshi':stamp(p('M32 10L39 24L54 26L43 37L46 52L32 45L18 52L21 37L10 26L25 24Z','#dd333d','none')),
    'hanko/s_heart':stamp(p('M32 52C-10 23 22 5 32 23C42 5 74 23 32 52Z','#dd333d','none')),
    ...animals
  });
})();

