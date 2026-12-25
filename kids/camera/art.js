(() => {
  const ink = '#293953', cream = '#fff1cd', pink = '#ff8990';
  const svg = (body,w=120,h=140) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,w=3.5) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const flat = (d,c) => p(d,c,'none');
  const o = (x,y,rx,ry,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}"/>`;
  const rect = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const group = (t,b) => `<g transform="${t}">${b}</g>`;
  const at = (x,y,b,k=1) => group(`translate(${x} ${y}) scale(${k})`,b);
  const flip = b => group('translate(120 0) scale(-1 1)',b);
  const both = b => b+flip(b);
  const tilt = (a,b,y=52) => group(`rotate(${a} 60 ${y})`,b);
  const join = (a,f) => a.map(f).join('');
  const cloud = flat('M0 0C-13-1-10-15 5-15C9-38 39-37 44-19Q65-25 68-10C87-10 85 1 75 0Z','#fffdee');
  const tree = flat('M-9 0Q-2-22-7-42L-38-66L-34-69L-5-53L-12-83H-6L3-56L28-78L32-73L7-45L5-26L11 0Z','#88654f')+
    flat('M-69-67Q-71-82-47-86Q-39-102-13-99C4-112 29-104 36-96Q63-96 67-81C91-68 62-59 36-63Q14-54-8-63Q-57-54-69-67Z','#548966')+
    flat('M-69-69Q-70-83-47-86Q-39-102-13-99C4-112 29-104 36-96Q62-96 67-81Q48-84 32-76Q9-84-12-74Q-34-80-49-70Z','#95b94f')+
    p('M-38-88q9-6 19-5M-7-96l6-2','none','#c6d963',5);
  const tuft = flat('M-13 0Q-17-8-22-12Q-10-12-5-6Q-6-16 0-22Q5-17 4-6Q11-15 21-14L12 0Z','#82b44e')+
    flat('M-9 0L-12-7L-2-2L0-12L4-3L12-7L9 0Z','#b5d757');
  const stone = o(0,1,24,4,'#a7b95b')+flat('M-21 0L-15-12L-4-17L11-15L21-3L17 1Z','#a69b83')+flat('M-21 0L-15-12L-4-17L11-15L3-7L-3 0Z','#ded1ab');
  const bloom = o(-4,0,4,4,'#fff7d9')+o(4,0,4,4,'#fff7d9')+o(0,-4,4,4,'#fff7d9')+o(0,4,4,4,'#fff7d9')+o(0,0,3,3,'#ffac34');
  const grassland = rect(0,0,375,240,0,'#96dff3')+
    flat('M0 129Q184 153 375 114V238H0Z','#c3eef1')+
    at(12,113,cloud,.85)+at(259,128,cloud,.62)+at(144,107,cloud,.38)+
    flat('M0 193Q57 181 107 145Q118 138 130 145L198 186L262 152Q275 145 283 151L375 187V233H0Z','#91c6b6')+
    flat('M0 184Q52 164 138 191Q221 207 280 180Q328 166 375 176V233H0Z','#abc76e')+
    at(39,215,tree,1.08)+at(335,212,tree,.8)+at(221,212,tree,.42)+
    flat('M0 215Q102 208 196 215T375 215V667H0Z','#e7e784')+
    flat('M0 250Q160 289 375 243V667H0Z','#d9e67b')+
    flat('M0 367Q151 340 375 377V667H0Z','#cbe374')+
    flat('M0 500Q182 563 375 476V667H0Z','#b6d968')+
    join([[20,243,22],[191,264,12],[332,278,25],[55,316,42],[208,310,13],[309,360,42],[109,383,18],[48,447,55],[285,464,32],[77,512,21],[301,548,72],[81,598,26],[237,653,48]],([x,y,r])=>o(x,y,r,r*.09,'#f2ed91'))+
    join([[118,290,36],[257,336,38],[175,496,44]],([x,y,r])=>o(x,y,r,r*.16,'#a3bc59')+o(x,y,r*.76,r*.11,'#8eae51'))+
    join([[39,266,.56],[183,237,.35],[338,296,.65],[95,354,.6],[298,411,.85],[44,482,1.08],[319,571,1.2],[48,629,1.5]],([x,y,k])=>at(x,y,stone,k))+
    join([[9,227,.42],[64,226,.42],[191,251,.45],[304,231,.4],[357,264,.65],[26,269,.7],[51,308,.55],[166,316,.55],[72,355,.8],[321,347,.76],[287,415,.85],[22,409,1],[64,486,.9],[268,485,.8],[97,540,1],[349,528,1.5],[296,576,1.2],[15,636,1.9],[76,640,1.3],[346,657,2.3]],([x,y,k])=>at(x,y,tuft,k))+
    join([[46,304,.53],[84,351,.72],[310,406,.8],[57,478,.84],[84,537,.9],[279,572,1],[305,559,.82],[64,626,1.15],[325,642,1.4]],([x,y,k])=>at(x,y,bloom,k));
  const leaves = p('M0 0Q9 30 41 53','none','#629171',3)+
    flat('M9 21Q-13 22-10 4Q7 3 9 21M15 28Q8 9 26 7Q32 20 15 28M27 41Q8 48 2 33Q16 26 27 41M35 47Q27 28 42 25Q52 37 35 47','#76ac79');
  const wall = rect(0,0,375,667,0,'#d0e8db')+
    join([13,71,129,187,245,303,361],x=>p(`M${x} 0V667`,'none','#bfdbcf',3))+
    rect(13,85,349,352,19,'#9cbdae')+rect(12,78,351,352,18,'#e7ab6a','#865c4a')+
    rect(23,89,329,330,10,'#c98e5d','#ab7149')+
    join(Array.from({length:18},(_,i)=>i),i=>join([0,1,2,3,4,5,6,7,8,9],j=>o(34+j*33+(i*7+j*11)%15,99+i*18+(j*7)%10,2,1.4,(i+j)%2?'#da9f6a':'#ba8053')))+
    p('M29 84H342','none','#ffdc98',4)+at(44,44,leaves)+group('translate(331 44) scale(-1 1)',leaves)+
    at(49,318,leaves,1.15)+group('translate(324 329) scale(-1.1 1.1)',leaves);
  const photo = rect(1,2,118,138,3,'#976747')+rect(1,0,118,137,3,'#fffef7')+
    rect(10,10,100,98,1,'#b5e9f6')+at(16,32,cloud,.38)+at(75,42,cloud,.32)+
    flat('M10 78Q37 62 70 76Q90 80 110 68V108H10Z','#c4e08a')+
    flat('M10 83Q72 92 110 79V108H10Z','#e4ed9b')+at(19,95,tuft,.32)+at(99,88,tuft,.3)+o(60,105,28,3,'#b6cf79');
  const shutter = o(50,50,48,48,'#8497ab',ink)+o(50,47,46,45,'#f1f8ff',ink)+
    o(50,48,38,37,'#bd3547',ink)+o(50,44,36,33,'#ff5953')+
    p('M24 33Q28 23 39 20M47 18h2','none','#ffa794',5)+
    flat('M32 35H40L44 29H56L60 35H68Q72 35 72 40V57Q72 62 67 62H33Q28 62 28 57V40Q28 35 32 35Z','#fff')+
    o(50,48,11,11,'#ed474a')+o(50,48,7,7,'white')+o(65,41,2,2,'#ed474a');

  // 目とほおは顔の中心から左右対称。ポーズでは頭を傾けても足の高さを保つ。
  const eye = (x,y) => o(x,y,4.8,6.2,ink)+o(x-1.5,y-2.1,1.65,1.65,'white');
  const happy = (x,y) => at(x,y,p('M-6 2Q0-9 6 2','none',ink,4));
  const face = (x,y,mode,blush=pink) => {
    const left = mode==='squint' ? at(x,y,p('M-5-6L6 0L-5 6')) :
      mode==='cross' ? o(x,y,9,10,'white',ink)+eye(x+4,y+1) :
      mode==='laugh' ? happy(x,y) : eye(x,y);
    return both(left+o(x-7,y+11,7,4,blush));
  };
  const smile = p('M52 0Q60 9 68 0');
  const open = p('M47 0Q60 4 73 0C71 20 49 20 47 0Z','#74374a')+flat('M51 8Q60 3 69 8Q60 18 51 8',pink);
  const tongue = p('M51 0V8C51 23 69 23 69 8V0Z','#ff7284')+p('M60 1v7','none','#c1435b',2.4);
  const limb = (d,c,w=14) => p(d,'none',ink,w+7)+p(d,'none',c,w);
  const paw = (x,y,c) => at(x,y,o(0,0,13,9,c,ink)+p('M-4 7v-4M4 7v-4','none',ink,2.2));
  const roundBody = (c,bib) => o(60,101,30,30,c,ink)+o(60,106,19,20,bib);
  const ear = (x,y,r,c,inner) => both(o(x,y,r,r,c,ink)+o(x,y,r*.59,r*.59,inner));
  const lion = (a,b) => {
    const fur='#ffb838', mane='#de642f';
    return limb('M79 115Q105 125 103 97',fur,6)+p('M103 102Q86 94 106 79Q123 94 103 102Z',mane)+
      roundBody(fur,cream)+paw(44,129,fur)+(b?tilt(-22,paw(85,117,fur),117):paw(76,129,fur))+
      (b?both(limb('M39 99L16 84',fur,13)+paw(16,82,fur)):both(limb('M39 98L34 111',fur,13)))+
      tilt(b?-11:0,
        p('M60 10C73-4 89 7 89 17C107 12 116 30 108 42C123 52 117 69 106 73C110 91 93 98 82 94C74 108 49 108 40 95C26 101 10 88 15 74C0 70-1 50 12 42C4 28 15 12 31 17C34 4 50 0 60 10Z',mane)+
        flat('M10 56Q7 47 18 43Q9 24 33 23Q41 4 60 16Q75 4 86 23Q107 19 103 40Q87 23 60 26Q24 22 10 56','#ff9340')+
        ear(29,33,12,fur,'#f38751')+o(60,56,39,34,fur,ink)+
        flat('M46 24Q45 34 57 37L57 30L69 36L74 24','#ed842a')+
        face(42,51,a?'squint':b?'laugh':'')+o(60,69,22,15,cream)+
        (a?at(0,71,tongue):'')+p('M46 68Q52 77 60 67Q68 77 74 68M60 67V63','none',ink,2.9)+
        p('M53 60Q60 57 67 60Q60 71 53 60Z',ink));
  };
  const gorilla = (a,b) => {
    const fur='#515777', skin='#b3b2ce';
    const arm = b ? p('M36 84Q23 71 19 80L19 66H7C-1 95 10 115 36 105Z',fur)+
      rect(4,51,24,22,8,skin,ink)+p('M11 53v7M18 53v7M27 64h-8','none',ink,2.5) :
      limb('M34 83Q15 92 17 116',fur,24)+rect(5,108,26,21,8,skin,ink)+p('M13 127v-7M21 127v-7','none',ink,2.4);
    return both(paw(43,129,skin))+both(arm)+o(60,95,34,34,fur,ink)+
      o(60,98,24,23,'#868baa')+p('M45 99Q52 102 60 98Q68 102 75 99','none','#626988',3)+
      tilt(b?7:0,ear(21,47,10,fur,skin)+
        p('M19 49Q16 18 44 13L53 5L58 10L68 4L71 12Q102 16 101 49Q103 85 60 86Q17 85 19 49Z',fur)+
        p('M60 34C34 18 19 45 33 58C16 75 39 88 60 88C81 88 104 75 87 58C101 45 86 18 60 34Z',skin,ink,3)+
        face(43,47,a?'cross':b?'laugh':'','#f28a9b')+both(o(55,59,3.2,2.7,ink))+
        (a?o(60,74,8,9,'#733952',ink)+o(60,78,5,3,pink):at(0,69,b?open:smile)));
  };
  const hippo = (a,b) => {
    const c='#aa92db', light='#d9bbeb';
    return both(paw(40,129,c))+o(60,98,39,33,c,ink)+o(60,109,24,17,light)+
      (b?limb('M32 95L15 79',c,17)+limb('M88 95L105 79',c,17):both(limb('M32 94L26 109',c,16)))+
      tilt(b?9:0,ear(31,18,11,c,'#f599b0')+
        p('M17 62Q14 38 28 30Q30 9 48 17Q60 21 72 17Q90 9 92 30Q106 38 103 62Z',c)+
        face(40,36,a?'laugh':b?'squint':'')+
        (a?p('M17 65C17 117 103 117 103 65Z','#793e5e')+o(60,89,22,9,'#ff829a')+
          both(rect(38,65,14,17,4,'white',ink)):'')+
        o(60,a?57:68,49,a?17:26,light,ink)+
        both(o(36,a?55:62,5,4,'#735a96')+o(23,a?61:72,7,4,pink))+
        (a?'':both(rect(43,78,11,12,3,'white',ink))+p('M32 74Q60 86 88 74')));
  };
  const hoof = (x,y,c) => at(x,y,rect(-9,-26,18,34,8,c,ink)+p('M-9-3H9V4Q9 9 4 9H-4Q-9 9-9 4Z','#565064',ink,3));
  const longEar = (c,inside) => both(p('M33 31Q10 36 9 12Q25 8 33 31Z',c)+flat('M27 27Q15 27 14 17Q22 17 27 27',inside));
  const giraffe = (a,b) => {
    const gold='#ffca4e', spot='#bf6736';
    return limb('M77 108Q107 114 102 87',gold,5)+p('M102 92Q87 80 107 73Q118 87 102 92Z',spot)+
      (b?group('rotate(58 44 105)',hoof(44,129,gold)):hoof(44,129,gold))+
      hoof(76,129,gold)+o(60,105,29,20,gold,ink)+
      p('M43 100Q49 80 44 48H76Q71 80 77 100',gold)+
      flat('M46 76Q61 72 58 84Q54 91 46 88ZM74 88Q60 84 63 98Q68 103 76 98ZM33 102Q47 94 46 107Q41 116 33 108Z',spot)+
      tilt(b?-10:0,longEar(gold,'#ff9564')+
        both(limb('M44 24L41 11',gold,6)+o(41,10,6.6,6.6,spot,ink))+
        p('M25 44Q22 16 60 17Q98 16 95 44L90 58H30Z',gold)+
        flat('M49 19L56 29L60 23L66 28L72 19Z',spot)+face(43,38,a?'squint':b?'laugh':'')+
        o(60,59,33,16,cream,ink)+both(o(45,55,3,2.5,spot))+
        (a?at(0,62,p('M49 0Q60 6 71-2')+group('rotate(-28 60 2)',tongue)):at(0,62,smile)),43);
  };
  const monkey = (a,b) => {
    const c='#b66b3e', tan='#ffdaa0';
    const tail = limb('M75 119C118 139 122 83 100 91C90 94 95 107 102 102',c,7);
    const arms = b ? both(limb('M42 101Q17 102 14 67',c,11)+o(14,66,10,11,tan,ink)) :
      both(limb('M42 94L26 109',c,12)+o(26,111,9,9,tan,ink));
    return tail+roundBody(c,tan)+arms+paw(44,129,tan)+(b?paw(80,115,tan):paw(76,129,tan))+
      tilt(b?10:0,ear(20,49,17,c,'#f79974')+
        p('M20 49Q16 14 51 12L48 5Q61 3 66 13L74 7L73 15Q104 21 100 54Q98 87 60 87Q20 86 20 49Z',c)+
        p('M60 37C42 13 17 37 32 55C10 76 42 88 60 88C78 88 110 76 88 55C103 37 78 13 60 37Z',tan,ink,2.8)+
        face(43,49,a?'squint':b?'laugh':'')+o(60,59,4,3,'#8d4a36')+
        (a?both(o(35,69,13,10,'#ff9480'))+p('M55 67L63 70L55 74'):at(0,67,b?open:smile)));
  };
  const zebra = (a,b) => {
    const coat='#fffdf3', stripe='#414961';
    const leg = hoof(45,129,coat)+flat('M38 115L52 119V123L38 120Z',stripe);
    return limb('M80 109Q98 118 103 95',coat,5)+p('M103 99Q92 90 109 78Q117 92 103 99Z',stripe)+
      leg+(b?group('rotate(-49 75 105)',flip(leg)):flip(leg))+
      roundBody(coat,'#e9e6eb')+both(flat('M32 92L52 98L32 99ZM33 104L51 110L36 112Z',stripe))+
      tilt(b?10:0,longEar(coat,'#ee99a3')+
        p('M43 25L35 13L49 15L46 4L62 10L71 3L71 12L85 10L77 28Z',stripe)+
        p('M21 50Q14 20 60 19Q106 20 99 50Q96 80 60 85Q24 80 21 50Z',coat)+
        both(flat('M24 36L40 41L22 43ZM23 50L35 53L25 57ZM36 25L50 37L46 22Z',stripe))+
        flat('M53 20H67L60 41Z',stripe)+face(43,49,a?'cross':b?'laugh':'')+
        o(60,73,33,20,'#858ba7',ink)+both(o(44,67,3.6,3,ink))+
        (a?p('M38 74Q60 79 82 74C80 94 40 94 38 74Z','white')+p('M52 77v10M60 77v11M68 77v10','none',ink,2):at(0,76,smile)));
  };

  const art = {
    'camera/bg': svg(grassland,375,667),
    'camera/bg_goal': svg(wall,375,667),
    'camera/shutter': svg(shutter,100,100),
    'camera/shashin': svg(photo)
  };
  for (const [name,draw] of Object.entries({raion:lion,gorilla,kaba:hippo,kirin:giraffe,saru:monkey,shimauma:zebra})) {
    for (const suffix of ['','_a','_b']) {
      art['camera/'+name+suffix] = svg(draw(suffix==='_a',suffix==='_b'));
    }
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
