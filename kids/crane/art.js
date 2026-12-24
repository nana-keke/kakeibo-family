(() => {
  const ink = '#293953', gold = '#ffcd39', orange = '#f79729', red = '#ff6357';
  const glass = '#8ee6f6', cream = '#fff9df', white = '#fffefa';
  const svg = (w,h,body,line=3.5) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
      <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const path = (d,c='none',s=ink,l='inherit') =>
    `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`;
  const paint = (d,c) => path(d,c,'none');
  const box = (x,y,w,h,r,c,s=ink) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const oval = (x,y,a,b,c,s='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,body,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
  const pair = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`;
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const shadow = (x,y,w,h) => `<g opacity=".22">${oval(x,y,w,h,'#32415b')}</g>`;
  const cloud = paint('M0 0Q-9-1-5-7Q-3-12 8-12C10-35 42-38 47-16Q67-22 70-7Q89-3 76 0Z','#fffef1');
  const city = (x,y,w,c) => at(x,y,box(0,0,w,120,5,c,'none') +
    repeat(3,j=>repeat(3,i=>box(6+i*(w-10)/3,9+17*j,7,10,2,'#e5f8f4','none'))));
  const tree = at(0,0,
    path('M-6 0L-4-39H4L7 0Z','#c18a54','#487373',2.6)+
    path('M-28-36Q-36-52-23-62C-23-94 21-94 22-66Q43-44 23-31Q11-24 0-30Q-17-23-28-36Z','#42a77e','#387477',2.7)+
    paint('M-28-45Q-30-54-21-61C-20-92 19-90 20-65Q32-53 22-45Q13-39 5-45Q-5-34-15-43Q-24-39-28-45','#73cc78')+
    path('M-14-65Q-11-75-3-75','none','#bcec92',4));
  const fence = at(0,0,
    repeat(5,i=>box(i*45,0,8,46,2,'#ecb06b','#855e46'))+
    [6,26].map(y=>box(-8,y,202,11,2,'#ffd68a','#855e46')).join(''));
  const cone = at(0,0,shadow(0,0,20,4)+
    path('M-13-6L-4-36Q0-42 4-36L13-6Z','#ff7448')+
    paint('M-5-25H5L7-17H-7Z',cream)+box(-17,-8,34,8,3,red));
  const bg = svg(375,667,
    paint('M0 0H375V330H0Z','#88ddff')+
    paint('M0 165Q180 96 375 152V330H0Z','#b9edff')+
    oval(253,49,39,39,'#adebe5')+oval(253,49,27,27,'#ffdb61')+oval(250,46,25,25,'#fff49c')+
    at(108,64,cloud,.88)+at(300,186,cloud,1.1)+at(-15,219,cloud,1.2)+
    paint('M0 263Q57 198 161 273Q269 204 375 243V345H0Z','#88cfc0')+
    city(-9,248,51,'#80bed4')+city(52,226,47,'#93cadc')+city(105,258,54,'#79b6cf')+
    city(217,248,51,'#87bfd3')+city(275,217,43,'#98cddd')+city(324,254,59,'#77bbcf')+
    paint('M0 296Q45 278 102 300Q215 274 375 296V390H0Z','#92d575')+
    at(12,325,tree,1.13)+at(87,318,tree,.82)+at(277,322,tree,.8)+at(353,325,tree,1.14)+
    paint('M0 342Q183 313 375 342V520H0Z','#ffe4a5')+
    at(-61,295,fence)+at(241,295,fence)+
    paint('M110 382H254L266 424Q263 430 246 430H118Q101 430 99 424Z','#f4c17a')+
    path('M105 420L114 388H250L259 420Z','#ffda8b','#fffbda',3)+
    at(67,367,cone,.76)+at(351,374,cone,.9)+
    path('M6 387h13m75-31h10m108-13h10m61 48h9m37 38h13M50 443h15m192-1h9','none','#eab26b',4)+
    paint('M0 453H375V667H0Z','#657991')+
    paint('M0 462H375V667H0Z','#8a9aae')+
    box(0,468,375,5,0,'#fffbed','none')+
    repeat(6,i=>box(i*82-40,549,49,9,3,'#ffe278','none'))+
    path('M21 504h18m6 0h3m260 112h27m7 0h6M4 603h23m289-110h12M52 633h9','none','#788ba2',5)+
    box(0,655,375,6,0,'#fffbed','none'),2.6);

  // 塔と梁は空が透けるトラス。吊り線の始点は下弦材の中心。
  const strut = d => path(d,'none',ink,9)+path(d,'none','#ffb332',4);
  const crane = svg(375,667,
    shadow(34,424,43,7)+
    strut('M22 406L46 378L22 350L46 322L22 294L46 266L22 238L46 210L22 182L46 154L22 126')+
    box(16,104,10,312,3,gold)+box(42,104,10,312,3,gold)+
    box(9,397,50,22,4,orange)+box(3,412,62,13,4,'#586b81')+
    path('M43 87L97 37L226 87M97 37L143 87','none',ink,3)+
    strut('M73 87L95 38L113 87')+oval(95,37,7,7,red,ink)+
    strut('M25 108L45 86L65 108L85 86L105 108L125 86L145 108L165 86L185 108L205 86L225 108L245 86L265 108L285 86L305 108L325 86L341 108')+
    box(12,80,333,10,4,gold)+box(10,105,339,11,4,gold)+
    path('M22 84H328','none','#fff39c',2.5)+
    box(7,116,62,54,7,orange)+box(27,121,36,35,5,glass)+
    paint('M29 141L45 123H55L29 152Z','#dbfbff')+path('M45 122V155M14 134H19M14 142H19')+
    box(4,164,69,9,3,gold)+box(331,92,11,12,2,red),3);
  const hook = svg(60,70,
    box(24,2,12,15,3,'#647d99')+
    path('M24 32H36V41C36 48 25 46 25 54C25 61 36 61 40 52Q45 44 48 51C50 68 28 73 18 63Q7 49 24 39Z','#9ab6ca')+
    path('M19 54Q18 49 25 45','none','#e6fcff',3)+
    path('M7 12Q7 7 13 7H47Q53 7 53 12V24L43 37H17L7 24Z',gold)+
    paint('M9 20L19 9H28L11 26ZM32 35L51 14V24L42 35Z',ink)+
    oval(30,22,8,8,orange,ink)+oval(29,21,3,3,cream));
  const wheel = x => at(x,89,oval(0,0,19,19,'#415570',ink)+oval(0,0,11,11,'#a6c5d9',ink)+oval(0,0,5,5,white));
  const truck = svg(230,110,
    shadow(115,103,110,7)+box(9,65,203,23,5,'#556983')+
    box(6,58,134,17,3,'#27bcb5')+box(3,57,139,8,3,'#7ce4d1')+
    box(4,73,13,10,3,red)+
    path('M146 85V18Q146 7 157 7H185Q195 7 199 16L214 49Q225 51 225 62V85Z',gold)+
    path('M155 49V21Q155 17 159 17H185Q189 17 191 22L203 49Z',glass)+
    paint('M157 38L174 19H184L159 47H157ZM167 47L189 23L191 28L175 47Z','#defaff')+
    path('M179 18V49M156 59H166')+path('M154 12H182','none','#fff4ac',3)+
    box(211,60,14,12,4,cream)+box(201,77,27,12,4,orange)+
    box(67,79,54,15,4,'#a6bdce')+path('M78 86H110','none','#617790',3)+
    wheel(40)+wheel(181));

  // 各階の外周線は上下の枠に接する。屋根だけ高さ75。
  const floor = body => svg(120,65,body,4);
  const top = body => svg(120,75,body,4);
  const star = (x,y,r,c=gold) => at(x,y,path('M0-12L4-4L12-3L6 3L8 12L0 8L-8 12L-6 3L-12-3L-4-4Z',c,ink,2.8),r);
  const pane = (x,y) => at(x,y,
    box(0,0,30,33,5,glass)+paint('M2 18L16 2H25L2 28Z','#eaffff')+
    path('M15 1V32M1 16H29','none',ink,3)+box(-3,32,36,7,3,'#ffb44b'));
  const wall = box(10,2,100,61,2,'#fff1bb')+
    paint('M12 4H108V10H12Z','#ffd68d');
  const roundWindow = (x,y,r,c) => at(x,y,
    oval(0,0,r,r,c,ink)+oval(0,0,r-6,r-6,'#69d4f3',ink)+
    path('M-7 0Q-7-5-2-7','none','#e5ffff',3));
  const house = [
    floor(wall+box(4,53,112,10,3,'#e48c61')+
      path('M39 55V31C39 2 81 2 81 31V55Z','#36c2b6')+
      path('M60 13V54','none','#25767d',3)+pair(oval(54,38,3,3,cream))+
      pair(box(19,21,11,20,5,glass))+box(32,55,56,8,3,cream)),
    floor(wall+pane(22,14)+pane(68,14)+box(7,56,106,7,2,'#fa9664')),
    floor(wall+roundWindow(60,31,21,white)+path('M46 31H74M60 17V45','none',ink,3)+
      pair(path('M19 23H28M26 31H33M18 47H26','none','#f2b46a',4))+
      box(7,56,106,7,2,'#fa9664')),
    top(box(83,13,19,47,2,'#ca6051')+box(80,8,25,10,3,'#ffae72')+
      path('M4 64L53 9Q60 1 67 9L116 64V73H4Z',red)+
      path('M13 58L59 8','none','#ffb78a',4)+
      path('M40 43Q50 51 60 43Q70 51 80 43','none','#d84643',4)+
      box(2,62,116,11,4,'#ed4946'))
  ];
  const stone = '#e3dcff', lilac = '#b5a3ea';
  const castleWall = box(9,2,102,61,2,stone)+
    pair(paint('M11 4H22V61H11Z','#c8bdf5')+path('M13 23H23M20 34H29M13 46H21','none','#9687cc',3));
  const arch = (x,y) => at(x,y,path('M0 34V12Q0 4 10 0Q20 4 20 12V34Z','#5089ca')+
    path('M6 20V12L10 7','none','#a6eeff',3));
  const castle = [
    floor(castleWall+box(3,52,114,11,3,lilac)+
      path('M32 63V37C32 0 88 0 88 37V63Z',cream)+
      path('M41 63V38C41 12 79 12 79 38V63Z','#bd7049')+path('M60 20V62')+
      pair(oval(53,46,3,3,gold))+box(53,5,14,14,3,gold)),
    floor(castleWall+pair(arch(29,12))+box(6,52,108,11,3,lilac)+
      path('M49 4H71V29L60 38L49 29Z',red)+star(60,18,.54)),
    floor(path('M6 63V5H25V20H37V2H83V20H95V5H114V63Z',stone)+
      pair(box(15,31,10,18,5,'#625f9a'))+arch(50,12)+
      box(3,53,114,10,3,lilac)),
    top(path('M60 35V5')+path('M60 5Q72 0 82 6L94 12Q81 11 73 17Q67 20 60 18Z',red)+
      path('M24 68L55 26Q60 19 65 26L96 68Z','#7285ef')+
      paint('M60 26L46 66H29Z','#96bdff')+star(60,49,.78)+
      box(21,64,78,9,4,'#5362ca')+
      pair(path('M3 68L15 42L28 68V73H3Z','#8982eb')+oval(15,42,4,4,gold,ink)))
  ];
  const shell = box(29,2,62,61,2,white)+paint('M77 4H89V61H77Z','#c6e5ef');
  const rocket = [
    floor(pair(path('M36 6H55L51 27H26Z','#627f9b')+
      path('M31 32Q41 60 51 32Z',gold,'#f68433',3))+
      box(24,2,72,11,4,'#35bcb7')+box(5,46,110,11,3,'#6f8fa9')+
      pair(box(11,55,27,8,2,'#485e78'))+
      path('M18 49L14 54M35 49L31 54M52 49L48 54M69 49L65 54M86 49L82 54M103 49L99 54','none',gold,5)),
    floor(pair(path('M34 5Q6 17 4 59Q4 64 10 62L34 49Z',red)+
      path('M13 43Q16 28 24 23','none','#ffbc98',4))+
      shell+star(60,25,1.27)+box(26,48,68,15,4,red)),
    floor(shell+roundWindow(60,31,23,'#36c6c2')+
      pair(oval(39,56,2.4,2.4,'#7393b2'))),
    top(path('M29 73C29 40 42 16 56 5Q60 1 64 5C78 16 91 40 91 73Z',red)+
      path('M41 46Q45 28 56 17','none','#ffb898',5)+
      box(28,59,64,14,4,'#33bfbe')+path('M36 65H58','none','#a3f6e4',3))
  ];

  const coats = {
    kuma: ['#ba7848','#53baf0'],
    neko: ['#ffb34c','#3fc6ae'],
    usagi: ['#fffefa','#ff7890'],
    saru: ['#ad6946','#65c495'],
    inu: ['#ffda97','#5aa4ed']
  };
  function worker(id,up) {
    const [fur,coat] = coats[id];
    const ears = {
      kuma: oval(24,40,17,17,fur,ink)+oval(24,40,10,10,'#ffa884'),
      neko: path('M16 57L13 21Q13 15 19 18L44 35Z',fur)+paint('M20 44L19 26L32 36Z','#ff9480'),
      usagi: path('M33 42C-1-1 33-16 45 31Z',fur)+path('M32 25L26 12','none','#ffa2b5',6),
      saru: oval(17,65,14,17,fur,ink)+oval(17,65,8,10,'#ffb58d'),
      inu: path('M34 34Q10 24 5 66Q4 85 21 79L33 62Z','#a96545')
    };
    const arms = up ?
      path('M37 96Q27 91 21 78L5 85Q7 110 36 119Z',coat)+oval(13,79,10,11,fur,ink) :
      path('M38 94Q18 98 23 119L41 118Z',coat)+oval(33,119,10,11,fur,ink);
    const muzzle = id==='saru' ?
      paint('M20 68C20 43 49 43 60 57C71 43 100 43 100 68Q99 93 60 93Q21 93 20 68Z','#ffdaaa') :
      paint('M23 76Q30 67 44 73Q60 59 76 73Q90 67 97 76Q91 94 60 94Q29 94 23 76Z','#fff9e9');
    const eye = up ? path('M34 65Q40 54 47 65','none',ink,5) :
      oval(41,62,5.2,6.7,ink)+oval(40,60,1.9,2,white);
    const hat = path('M21 44C21 3 99 3 99 44Z',gold)+
      path('M32 33Q37 24 47 23','none','#fff8b1',5)+
      path('M54 35V20Q60 16 66 20V35',orange,'#d8892b',3)+
      path('M18 42Q60 31 102 42Q108 48 101 52Q60 44 19 52Q12 49 18 42Z',gold);
    return svg(120,150,
      shadow(60,144,45,6)+
      pair(box(34,124,23,23,10,fur))+
      path('M32 130L34 99Q60 83 86 99L88 130Q61 138 32 130Z',coat)+
      pair(paint('M41 97H48V130H41Z',cream))+
      box(32,115,56,8,2,gold,'none')+path('M60 98V132','none',ink,3)+
      pair(arms)+pair(ears[id])+
      path('M17 65C17 36 36 29 60 29S103 36 103 65Q105 96 60 96Q15 96 17 65Z',fur)+
      muzzle+(id==='inu'?oval(41,62,13,13,'#c28351'):'')+
      pair(eye+oval(32,74,7,4,'#ff9185'))+
      (id==='neko'?pair(path('M24 73L12 70M24 78L13 81','none',ink,3)):'')+
      (up?path('M51 78Q60 80 69 78C68 91 52 91 51 78Z','#ff7973',ink,3):
        path('M52 79Q60 87 68 79','none',ink,3.5))+
      path('M55 71Q60 68 65 71Q60 78 55 71Z',ink,ink,2)+hat,4.6);
  }
  const parts = {};
  for (const [name,levels] of Object.entries({ie:house,shiro:castle,rocket})) {
    levels.forEach((body,i)=>{ parts[`crane/${name}_${i+1}`] = body; });
  }
  for (const id of Object.keys(coats)) {
    parts['crane/'+id] = worker(id,false);
    parts['crane/'+id+'_a'] = worker(id,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'crane/bg': bg, 'crane/crane': crane, 'crane/hook': hook, 'crane/truck': truck,
    ...parts
  });
})();
