(() => {
  const ink = '#293953', white = '#fffef5';
  const svg = (w,h,body,line=3.6) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,w=3.6) =>
    `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const flat = (d,c) => p(d,c,'none');
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,s,b) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const shine = (x,y,s) => at(x,y,s,flat('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12Z','#fff'));
  const flower = (x,y,s,c) => at(x,y,s,
    flat('M-5-5C-6-15 6-15 5-5C15-9 16 4 7 4C13 12 1 16 0 7C-3 16-14 10-7 4C-17 3-13-9-5-5Z',c)+e(0,0,4,4,'#ffb637'));
  const cloud = flat('M0 0C-15 0-14-20 4-19C8-49 48-50 53-21C72-29 88-1 66 0Z','#fffef3');
  const leaves = flat('M0 77V0H93Q85 20 66 16Q69 39 43 39Q41 62 20 56L13 79Z','#49b68b')
    +flat('M0 58V0H75Q68 13 48 11Q50 30 28 29Q22 50 0 58Z','#8ed967')
    +e(15,19,9,5,'#c2f581')+e(31,9,5,3,'#c2f581');
  const lawn = flat('M0 393H375V667H0Z','#bce779')+
    flat('M0 394H375V418Q304 429 208 418T0 425Z','#94d477')+
    [[19,463],[336,436],[316,594],[62,614],[255,652],[112,585],[14,559],[364,534],[221,440],[80,648]].map(([x,y])=>
      at(x,y,1,p('M-8-5L-4 0M1-2L4-9M8 0L13-4','none','#82c763',3))).join('')+
    flower(44,441,.77,white)+flower(322,457,.66,'#fff69b')+flower(78,590,.83,white)+flower(56,580,.62,'#ff9990')+
    flower(294,625,.87,'#fff79b')+flower(318,615,.6,white);
  const garden = (goal) => {
    const top = goal ? 198 : 80;
    return flat('M0 0H375V406H0Z','#87e1ff')+
      at(75,top-12,.88,cloud)+at(245,top-26,.65,cloud)+pair(leaves,375)+
      (goal ? e(189,82,49,49,'#fff1a0')+e(189,82,40,40,'#ffda52')+
        at(2,141,1.1,cloud)+at(305,100,1,cloud)+
        pair(flat('M0 211V135Q25 112 47 151Q73 147 78 175Q118 156 135 211Z','#74cb80')+
          flower(30,166,.89,white)+flower(61,182,.7,'#ffaca1'),375) : '')+
      flat(`M0 ${top}H375V400H0Z`,'#fff0ce')+
      at(0,top,1,flat('M0 0H375V16H0Z','#f4d598')+flat('M0 0H375V9H0Z','#fff9e4'))+
      (goal?[268,335]:[144,208,272,336]).map(y=>at(0,y,1,
        p('M0 0H375','none','#efd6ac',2)+p('M0 3H375','none','#fff9e6',3)+
        pair(e(19,14,3,3,'#eacc9c'),375))).join('')+
      lawn+pair(flat('M0 414V353Q20 346 25 372Q50 361 56 390Q79 382 85 410Q48 421 0 414Z','#61c383')+
        flat('M0 390Q12 372 29 394Q44 378 61 405Q21 414 0 407Z','#8ad967')+flower(39,392,.83,white),375);
  };
  const faucet =
    e(38,40,26,22,'#91b4cc',ink)+e(38,40,20,17,'#62859e',ink)+
    p('M31 16H45V32Q55 36 55 47V54H21V47Q21 36 31 32Z','#cceafb')+
    flat('M42 32Q54 37 53 47V52H44Q48 42 42 32Z','#86b5ce')+
    p('M27 46Q27 40 34 38','none','#fff',4)+
    p('M24 54H52Q55 54 55 58V64Q55 68 51 68H25Q21 68 21 64V58Q21 54 24 54Z','#a0c7df')+
    p('M27 59H37','none','#fff',3)+
    p('M21 4Q38 1 55 4C70 6 68 24 55 23L45 21Q38 26 31 21L21 23C8 24 6 6 21 4Z','#ff5358')+
    p('M16 13Q16 9 23 9','none','#ffb3a3',4)+e(38,13,6,6,'#ffdf66',ink);
  // 手前の縁と水面の境界は同じ楕円を使う。
  const back = e(148,20,144,18,'#a2dbe8',ink)+e(148,24,128,12,'#dcf9ff')+
    p('M12 18Q23 11 71 8','none',white,3);
  const arc = 'M4 20A144 18 0 0 0 292 20';
  const front =
    p(arc+'Q298 27 290 42Q298 56 290 66Q297 77 287 89C260 117 36 117 9 89Q-1 77 6 66Q-2 56 6 42Q-2 27 4 20Z','#ffb737')+
    p('M6 42C29 68 267 68 290 42Q298 56 290 66C260 94 36 94 6 66Q-2 56 6 42Z','#36c6c8')+
    p(arc+'Q298 27 290 42C267 68 29 68 6 42Q-2 27 4 20Z','#ffdf55')+
    p('M15 34Q34 44 92 45M107 46H119','none','#fff8b9',4)+
    pair(e(29,65,6,6,'#b2f6eb')+e(65,70,7,7,white)+e(106,73,6,6,'#b2f6eb')+
      p('M17 79Q23 86 44 88','none','#ffe87b',4),296)+e(148,74,7,7,white);
  const goalBack = garden(true)+e(188,548,219,36,'#89cc71')+
    e(187.5,432,234,103,'#ffdf55',ink)+e(187.5,432,222,82,'#47bfe9',ink)+
    e(187.5,436,218,78,'#84e2fc');
  const splash = at(0,0,1,
    flat('M37 420Q58 413 43 394Q40 379 53 387Q62 391 66 405Q83 397 83 413Q118 409 131 417Q152 389 158 412C179 398 188 419 160 424Q97 433 37 420Z','#ecffff')+
    e(69,383,4,5,white)+e(167,393,5,7,white)+e(151,384,3,4,white)+
    p('M58 417Q94 424 127 418','none','#73d8ee',4));
  const goalFront =
    flat('M0 392Q23 401 57 389T125 387T194 390T265 388T331 388Q360 394 375 384V511H0Z','#84e2fc')+
    flat('M0 427Q74 449 173 430T375 425V514H0Z','#55cff5')+
    pair(splash,375)+shine(40,453,.82)+shine(289,467,1)+shine(310,445,.5)+
    p('M-35 432A222.5 82 0 0 0 410 432V510A222.5 70 0 0 1-35 510Z','#ffb737')+
    p('M-35 432A222.5 82 0 0 0 410 432V486A222.5 70 0 0 1-35 486Z','#36c6c8')+
    p('M-35 432A222.5 82 0 0 0 410 432V466A222.5 70 0 0 1-35 466Z','#ffdf55')+
    pair(e(33,525,8,8,white)+e(83,537,8,8,'#abf7ed')+p('M28 502L57 513','none','#fff9ba',5),375);
  const eyes = (happy,x=39,y=44) => pair(at(x,y,1,happy ?
    p('M-6 1Q0-9 6 1','none',ink,4.6) :
    e(0,0,5,6.7,ink)+e(-1.3,-2.6,1.7,2,white)));
  const cheeks = (x=29,y=56) => pair(e(x,y,7,4,'#ff9292'));
  const smile = (happy,y=58) => at(60,y,1,happy ?
    p('M-10-2Q0 0 10-2C9 14-9 14-10-2Z','#9b4253',ink,3)+
    flat('M-6 5Q0 1 6 5Q0 12-6 5Z','#ff9091') :
    p('M-6 0Q0 7 6 0','none',ink,3.2));
  const cap = (c) =>
    p('M19 32C20-6 99-6 101 32Q60 21 19 32Z',c)+
    p('M17 28Q60 16 103 28L101 36Q60 25 19 36Z',white,ink,3)+
    p('M34 18L43 14','none',white,4)+flower(84,20,.86,'#fff6aa');
  const bill = (happy) =>
    (happy?p('M45 56Q60 89 75 56Z','#ff7775',ink,3):'')+
    p('M39 58C38 53 49 55 53 50Q60 46 67 50C71 55 82 53 81 58C80 68 40 68 39 58Z','#ffb53a',ink,3);
  const animals = {
    ahiru: ['#fffdf0','#ffac38','#ff7471',happy =>
      p('M18 46Q14 25 42 18Q38 3 53 13Q65-4 63 15C96 14 103 34 102 47C115 84 7 86 18 46Z','#fffdf0')+
      eyes(happy,41,41)+cheeks(29,53)+bill(happy)],
    rakko: ['#b97750','#915536','#5edeca',happy =>
      pair(e(24,28,13,13,'#b97750',ink)+e(24,28,7,7,'#814935'))+
      e(60,45,45,34,'#c9895c',ink)+
      flat('M22 51C24 31 50 24 60 37C72 24 97 31 98 51C98 85 22 85 22 51Z','#ffe2ae')+
      eyes(happy,40,43)+cheeks(29,55)+smile(happy,60)+
      e(60,52,8,5,ink)+e(58,50,2,1,white)+
      pair(p('M29 59L16 57M30 64L20 68','none',ink,2.4))],
    wani: ['#78d870','#78d870','#ff8f4d',happy =>
      p('M21 50C12 12 34 2 50 15Q60 20 70 15C86 2 108 12 99 50Z','#78d870')+
      pair(e(39,34,13,15,'#fffdda'))+eyes(happy,39,34)+
      p('M12 56C12 40 31 41 43 44Q60 48 77 44C89 41 108 40 108 56Q108 79 60 79T12 56Z','#a5e964')+
      pair(e(51,52,2.6,3.6,'#38785d'))+cheeks(25,55)+
      p(happy?'M32 60Q60 64 88 60Q60 91 32 60Z':'M32 60Q60 70 88 60',happy?'#ef7770':'none',ink,3)+
      pair(p('M36 61L41 70L47 63Z',white,ink,2.3))],
    kame: ['#75d799','#75d799','#ffda52',happy =>
      e(60,46,43,34,'#8fe3a4',ink)+cap('#ff7969')+
      eyes(happy,39,46)+cheeks()+pair(e(55,54,1.7,2.3,'#38836e'))+smile(happy,61)],
    penguin: ['#395785','#ffb236','#ff779e',happy =>
      p('M17 53C17-7 103-7 103 53C103 91 17 91 17 53Z','#395785')+
      flat('M25 52C25 23 49 22 60 37C71 22 95 23 95 52C95 84 25 84 25 52Z',white)+
      eyes(happy,42,46)+cheeks(34,58)+
      p(happy?'M47 57Q60 45 73 57Q60 83 47 57Z':'M47 57Q60 45 73 57L60 65Z','#ffb236',ink,3)+
      (happy?p('M49 58Q60 61 71 58','none',ink,2.6):'')+
      p('M47 17Q53 11 65 12','none','#7896bd',4)],
    kaba: ['#ab96df','#947bc6','#ffda52',happy =>
      pair(e(26,19,11,11,'#ab96df',ink)+e(26,19,5,5,'#ffb1bc'))+
      e(60,43,42,31,'#ab96df',ink)+eyes(happy,41,36)+
      p('M14 59C14 41 35 42 60 46C85 42 106 41 106 59C106 86 14 86 14 59Z','#efbade')+
      pair(e(44,54,4.5,3.6,'#885787'))+cheeks(26,60)+
      smile(happy,62)+pair(p('M41 65V71Q46 74 50 71V66Z',white,ink,2.4))]
  };
  const kids = {};
  for (const [id,[fur,feet,ring,head]] of Object.entries(animals)) {
    const body = pair(e(41,128,17,10,feet,ink))+
      e(60,94,36,35,fur,ink)+e(60,100,24,24,'#fff3ce')+
      p('M10 97C10 86 21 83 30 86Q60 96 90 86C112 79 120 107 96 112Q60 122 24 112Q10 109 10 97Z',ring)+
      pair(flat('M29 88L42 91L38 113L25 110Z',white))+
      p('M51 97L65 98','none',white,4);
    for (const happy of [false,true]) {
      const arms = pair(p(happy ?
        'M32 89C19 93 2 76 3 58C4 47 14 49 19 61L35 72Z' :
        'M27 72C9 75 13 101 27 99Q39 98 36 78Z',fur));
      kids['suidou/'+id+(happy?'_a':'')] = svg(120,140,body+arms+head(happy));
    }
  }
  window.ART = Object.assign(window.ART || {}, {
    'suidou/bg': svg(375,667,garden(false)),
    'suidou/bg_goal': svg(375,667,goalBack),
    'suidou/mae_goal': svg(375,667,goalFront),
    'suidou/jaguchi': svg(76,70,faucet),
    'suidou/pool_oku': svg(296,112,back),
    'suidou/pool_mae': svg(296,112,front),
    ...kids
  });
})();
