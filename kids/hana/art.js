(() => {
  const ink = '#293953', cream = '#fff9db';
  const svg = (w,h,b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
  const p = (d,f='none',s=ink,w=3.3) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const dot = (x,y,a,b,f,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}"/>`;
  const at = (x,y,b,k=1,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
  const pair = (b,w=100) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const ring = (n,b) => repeat(n,i=>at(0,0,b,1,i*360/n));
  const face = (x,y,k=1,happy=false) => at(x,y,
    pair(dot(-16,5,5,3.4,'#ff8986')+(happy?p('M-14 0q4-7 8 0'):dot(-10,-2,3,4.5,ink)+dot(-10.6,-3.6,1.1,1.3,'white')),0)+
    (happy?p('M-6 4Q0 6 6 4C5 15-5 15-6 4Z','#a54053',ink,2.5)+dot(0,9,3,1.6,'#ff9893'):p('M-5 4Q0 11 5 4','none',ink,2.8)),k);
  const leaf = p('M0 0Q-6-30-38-29Q-36 3 0 0Z','#66cc65')+
    p('M-3-2Q-21-2-29-20Z','#2da56e','none')+p('M-2-2L-23-17','none','#22855e',2.7);
  const stem = (top,k=1) => p(`M50 143V${top}`,'none',ink,10)+p(`M50 143V${top}`,'none','#6ccc58',4)+
    at(46,136,leaf,k)+`<g transform="translate(54 124) scale(-1 1)">${at(0,0,leaf,k,-6)}</g>`;
  const heads = {
    chu:p('M21 51Q27 21 50 6Q74 22 79 51Z','#ed425d')+
      p('M50 34Q28 13 11 14C6 58 13 85 50 85S94 57 89 14Q70 15 50 34Z','#ff6167')+
      p('M14 43Q22 74 52 74Q80 73 87 43Q85 83 50 83Q16 83 14 43','#ed4057','none')+
      p('M19 25l1 10','none','#ffb7a0',5)+face(50,52,1.23),
    hima:at(50,49,ring(12,p('M-8-23C-18-51 18-51 8-23L0-16Z','#ffda39',ink,2.8)+p('M0-28v-7','none','#ffac22',4))+
      dot(0,0,28,28,'#c66c35',ink)+dot(0,1,23,22,'#ffbd60')+face(0,-1,.97,true)),
    asa:p('M50 12C70-1 93 17 88 37C104 55 86 80 67 78C56 96 27 88 23 71C1 65 2 37 15 31C16 12 35 3 50 12Z','#8071e8')+
      at(50,48,ring(5,p('M-15-8Q-7-16 0-33Q7-14 15-8L0 2Z','#beb7ff','none')))+
      dot(50,48,22,21,'#e8deff')+face(50,48,.96),
    cosmos:at(50,49,ring(8,p('M-9-14C-28-39-11-51 0-42C11-51 28-39 9-14L0-8Z','#ff90bf',ink,2.8)+
      p('M0-18v-12','none','#ef639e',4))+dot(0,0,22,22,'#ffe077',ink)+face(0,0,.89,true)),
    bara:p('M12 38Q6 17 30 17C41-1 68 5 75 19Q96 20 88 43L51 66Z','#ffad40')+
      p('M28 34C33 13 73 12 70 34Q67 48 47 37Q40 29 55 29','#ff7b37')+
      p('M50 41Q71 39 86 29C104 49 83 88 50 88C15 88-1 52 13 28Q28 41 50 41Z','#ff983c')+
      p('M15 57Q46 89 87 55Q78 86 50 86Q23 85 15 57','#fa7033','none')+
      p('M20 42l2 6','none','#ffda7c',5)+face(50,57,1.12)
  };
  const plants = {
    me_0: p('M50 144v-15','none',ink,8)+p('M50 144v-15','none','#70c951',2.5)+
      at(49,117,leaf,.52,8)+dot(51,123,18,15,'#ace768',ink)+
      p('M40 121q3 4 6 0m10 0q3 4 6 0','none',ink,2.4)+dot(51,129,2,2.5,ink)+pair(dot(39,127,3,2,'#ff9490'),102),
    me_1: p('M50 143V110','none',ink,10)+p('M50 143V110','none','#72cf58',4)+
      pair(p('M50 116C22 128 5 109 10 84Q44 80 50 116Z','#8edd5d')+
        p('M49 116L25 97','none','#349e66',3)+p('M18 92h9','none','#d6f78d',4)),
    me_2: stem(80,.83)+dot(50,69,23,29,'#abe857',ink)+
      p('M50 91Q39 67 22 65Q24 102 50 102Q76 102 78 65Q61 67 50 91Z','#51bd66')+
      p('M38 59q2-6 8-9','none','#edffb1',5)
  };
  for(const [key,head] of Object.entries(heads)) plants[key]=stem(69)+head;
  const soil = wet => svg(110,36,
    dot(55,27,51,7,'#aa5c40')+
    p('M6 24Q7 16 19 15Q23 7 36 9Q52-2 69 8Q83 5 92 16Q104 16 104 24C101 36 10 37 6 24Z',wet?'#88503b':'#e6a45f','#703e32',3)+
    dot(55,22,13,3,wet?'#603a32':'#b16c3d')+
    p('M18 21l5-2m9-5h3m46 1 4 2','none',wet?'#c58a69':'#ffda91',3)+
    dot(72,25,3,2,'#87482f')+dot(36,24,2,1.6,'#87482f')+
    (wet?p('M68 12h4m16 10h5','none','#ffe3bb',2.5):''));
  const can = svg(130,110,
    p('M88 46C134 16 142 93 91 92L91 80C123 81 121 43 94 58Z','#2db9cc')+
    p('M53 79L13 48L19 38L65 58Z','#59dce1')+
    p('M4 51Q9 28 24 39Q32 46 20 62Z','#ffbf36')+
    at(13,56,dot(0,0,11,4,'#ffdf71',ink)+[-6,0,6].map(x=>dot(x,0,1.5,1.4,ink)).join(''),1,23)+
    p('M46 42C41-6 104-9 100 42H89C94 7 52 9 57 42Z','#49d6de')+
    p('M41 40L105 40L108 88Q108 103 74 103Q37 103 38 88Z','#4cd9de')+
    p('M40 84Q72 99 106 83L106 89Q105 101 74 101Q39 101 40 88Z','#239fc1','none')+
    dot(73,40,34,8,'#9af4e7',ink)+dot(73,40,25,4,'#227fa4')+
    p('M48 54l-1 12','none','#c1ffef',5)+face(75,68,1.1,true));
  const wings = (
    pair(p('M29 23C6-15-9 19 13 28C-2 44 20 55 30 34Z','#ff9d44')+
      dot(14,16,6,7,'#fff089')+dot(18,36,5,5,'#fa5982')+p('M29 19Q29 9 23 7','none',ink,2.5),60)+
    dot(30,30,4,12,'#815065',ink)+dot(30,21,6,6,'#ffdf65',ink));
  const animal = kind => {
    const rabbit=kind==='usagi', cat=kind==='neko', chick=kind==='hiyoko', squirrel=kind==='risu';
    const fur={usagi:'#fff9ee',kuma:'#bc784c',risu:'#ed9052',hiyoko:'#ffdf52',neko:'#ffbd70'}[kind];
    const ears = chick?'':pair(rabbit?
      dot(39,30,11,27,fur,ink)+dot(39,27,5,17,'#ffa8ae'):
      cat?p('M20 63L19 24Q21 19 46 40Z',fur)+p('M25 44V31L36 40Z','#ff9386','none'):
      dot(28,42,15,16,fur,ink)+dot(28,42,9,9,'#ffb39a'),120);
    const hat = at(60,rabbit?44:39,
      p('M-34 3Q-34-29 0-29Q34-29 34 3Z','#ffdc70')+
      p('M-32-10Q0-16 32-10L34 2H-34Z','#ef6153',ink,2.6)+
      p('M-50 6C-50-7 50-7 50 6Q50 16 0 10Q-50 16-50 6Z','#ffdf78')+
      p('M-17-17l4-4m9 3 4-5m9 5 3-3M-40 5h11','none','#da963e',2.5)+
      at(29,-6,ring(5,dot(0,-6,4,5,cream))+dot(0,0,4,4,'#ff9f23')),1,-5);
    return svg(120,140,dot(60,133,44,6,'#bc7845')+
      (squirrel?p('M76 125C109 129 126 90 109 74C92 56 69 86 91 94Q103 95 102 86Q112 105 75 106Z',fur):'')+
      pair(p('M42 101Q24 91 18 80C8 68-3 85 10 99Q22 113 39 115Z',fur),120)+
      dot(60,107,30,27,fur,ink)+dot(60,114,19,16,cream)+
      pair(dot(40,129,14,8,chick?'#ff9632':fur,ink),120)+ears+
      p('M19 70C19 43 39 34 60 34S101 43 101 70C111 112 9 112 19 70Z',fur)+
      (squirrel?pair(p('M23 76Q33 63 47 78L60 83V97Q29 97 23 76',cream,'none'),120):'')+
      (cat?pair(p('M29 81l-17-3m17 8-15 4','none',ink,2.6),120)+p('M50 53l3 7m8-8v8m10-9-2 7','none','#d77637',4):'')+
      hat+pair(p('M35 73Q41 62 48 72','none',ink,4)+dot(35,81,7,4.5,'#ff9182'),120)+
      (chick?p('M48 79Q60 68 72 79Q60 94 48 79Z','#ff9738'):
       dot(60,81,14,12,cream)+p('M52 80Q60 83 68 80C68 96 52 96 52 80Z','#f77376',ink,2.6)+dot(60,76,4,3,ink)));
  };
  const cloud = p('M0 0C-22 0-20-23 1-23C8-53 44-51 50-30Q72-36 78-17C102-17 103 0 85 0Z','#fffefa','none');
  const flower = color => ring(5,dot(0,-7,5,6,color))+dot(0,0,5,5,'#ffae39');
  const sun = at(127,115,ring(12,p('M0-48V-59','none','#ffb83b',7))+
    dot(0,0,38,38,'#ffdf56','#f79a32')+p('M-25-17q5-8 15-10','none','#fff598',5)+face(0,2,1.33,true));
  const sky = p('M0 0H375V331H0Z','#93def8','none')+
    p('M0 163Q185 106 375 154V300H0Z','#b8ecfb','none')+
    at(-40,178,cloud,1.13)+at(255,128,cloud,.92)+at(208,179,cloud,.46)+
    p('M0 207Q65 180 148 241Q269 162 375 209V336H0Z','#9fda91','none')+
    p('M0 225Q93 198 198 258Q332 214 375 229V335H0Z','#74c68a','none');
  const hedge = repeat(13,i=>dot(i*32,290-(i%3)*6,31,39,'#49ad77'))+
    repeat(18,i=>dot(i*23,275+8*Math.sin(i*2),21,22,'#73cb76'))+
    repeat(12,i=>at(i*34,270+8*Math.sin(i*3),flower(i%2?cream:'#ffb1ac'),.49))+
    p('M-5 291H380V340H-5Z','#49ad77','none')+
    p('M-5 263H380V275H-5ZM-5 300H380V312H-5Z','#faf7df','#99c9ac',2)+
    repeat(11,i=>at(i*39-8,231,p('M-12 99V12L0 0L12 12V99Z','#fffdf0','#a4cdaf',2)+dot(0,38,2,2,'#bdd5c4')))+
    repeat(19,i=>dot(i*22,333,20,12+i%3*3,'#87ce66'));
  const bricks = y => at(0,y,repeat(7,i=>at(i*64-6,0,
    p('M0 6Q0 0 6 0H57Q63 0 63 6V22H0Z',i%2?'#df7752':'#ee8960','#aa5842',2)+
    p('M5 6H57','none','#ffba83',5))));
  const bed = bricks(330)+p('M0 351H375V667H0Z','#efb574','none')+
    p('M0 359Q181 349 375 359V351H0Z','#d9955f','none')+
    repeat(43,i=>at((i*83)%375,365+(i*47)%252,dot(0,0,4,2,i%2?'#df995f':'#ffcd91')+dot(8,-3,2,1.5,'#df995f')))+
    bricks(627)+p('M0 650H375V667H0Z','#8dce67','none');
  const rainbow = ['#ff777d','#ffab53','#ffe76a','#79db87','#56c8ed','#b79af6'].map((c,i)=>{
    const r=163-10*i;
    return p(`M${187-r} 216a${r} ${r} 0 0 1 ${2*r} 0`,'none',c,11);
  }).join('')+at(-24,227,cloud,.85)+at(326,227,cloud,.85);
  const garden = rainbow+hedge+bed+
    p('M0 301Q188 260 375 301V352H0Z','#419e63','none')+
    repeat(13,i=>at(i*32,320+8*Math.sin(i),flower(['#ff8b95',cream,'#ffe06c'][i%3]),.85))+
    [['chu',61,250],['cosmos',119,204],['hima',187,169],['bara',255,204],['asa',314,250]].map(([key,x,y])=>
      p(`M${x} ${y}V333`,'none','#27774e',8)+at(x-40,y-39,plants[key],.8)).join('')+
    at(53,124,wings,.62,-19)+
    at(296,107,wings,.68,19)+
    pair(repeat(8,i=>at(13+i%2*19,450+i*26,flower(i%2?cream:'#ff838d'),1.1)),375);
  const art = {
    'hana/bg':svg(375,667,sky+sun+hedge+bed),
    'hana/bg_goal':svg(375,667,sky+garden),
    'hana/tsuchi':soil(false),'hana/tsuchi_m':soil(true),
    'hana/jouro':can,'hana/chou':svg(60,50,wings),
    'hana/mizu':svg(20,28,p('M10 2C8 7 2 12 2 18A8 8 0 0 0 18 18C18 12 12 7 10 2Z','#52ceff','#207bb5',2.5)+p('M6 18l2-5','none','white',2.5))
  };
  for(const [key,b] of Object.entries(plants)) art['hana/'+key]=svg(100,150,b);
  for(const key of ['usagi','kuma','risu','hiyoko','neko']) art['hana/'+key+'_a']=animal(key);
  window.ART = Object.assign(window.ART || {}, art);
})();
