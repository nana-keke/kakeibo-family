(() => {
  const ink='#293953', white='#fffefa', ice='#c7e7f8';
  const svg=(w,h,b,l=3.6)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`;
  const p=(d,f='none',s=ink,l='inherit')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${l}"/>`;
  const flat=(d,f)=>p(d,f,'none');
  const e=(x,y,a,b,f,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}"/>`;
  const at=(x,y,b,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
  const pair=(b,w=120)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const sparkle=(x,y,k)=>at(x,y,flat('M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10Z','#fff'),k);
  const colors={
    usagi:[white,'#f55479','#ffbec4'], kuma:['#df995c','#23bba6','#a95738'],
    neko:['#ffb745','#5486ec','#fa9071'], panda:[white,'#a375e5',ink],
    fox:['#ff8c43','#39bfae','#9c543d'], penguin:['#42618b','#ffac32','#42618b']
  };
  function head(id,happy){
    const [fur,,inner]=colors[id], dark=id==='panda', cat=id==='neko', fox=id==='fox';
    let ears='';
    if(id==='usagi') ears=pair(p('M34 36C9 7 31-16 44 24L47 34Z',fur)+p('M30 12L38 28','none',inner,6));
    if(id==='kuma'||dark) ears=pair(e(30,31,14,14,dark?ink:fur,ink)+e(30,31,7,7,inner));
    if(cat||fox) ears=pair(p('M20 51L21 19Q22 12 29 16L50 29Z',fur)+flat('M27 40L28 24L41 33Z',inner));
    const face='M17 56C17 35 35 23 60 23S103 35 103 56C103 75 83 81 60 81S17 75 17 56Z';
    let marks='';
    if(dark) marks=pair(at(42,54,e(0,0,11,14,ink),1,33));
    if(cat) marks=flat('M44 25Q51 41 54 24L58 24Q60 47 65 24L69 24Q72 39 77 26Q60 21 44 25','#dc7634')+pair(p('M14 59L25 61M15 68L26 66','none',ink,2.8));
    if(fox) marks=flat('M19 52Q45 53 60 65Q75 53 101 52Q103 79 60 80Q19 79 19 52',white);
    if(id==='penguin') marks=flat('M24 58C24 33 48 31 60 45C72 31 96 33 96 58Q96 80 60 80Q24 80 24 58',white);
    const eye=happy?p('M35 55Q41 44 48 54','none',dark?white:ink,4):
      e(42,52,4.5,6,dark?white:ink)+e(41,50,1.6,1.8,dark?ink:white);
    return ears+p(face,fur)+marks+(id==='kuma'||cat?e(60,63,16,12,'#fff1d2'):'')+
      pair(eye+e(32,63,7,4,'#ff9395'))+
      (id==='penguin'?p('M49 60Q60 52 71 60Q60 76 49 60Z','#ffb630'):
      flat('M55 57Q60 54 65 57Q65 60 60 62Q55 60 55 57',ink)+
      p(happy?'M51 64Q60 67 69 64C68 78 52 78 51 64Z':'M53 64Q60 72 67 64',happy?'#ff7c85':'none',ink,2.8));
  }
  const collar=c=>p('M32 71Q60 78 88 71Q96 80 87 86Q60 94 33 86Q25 80 32 71Z',c)+pair(p('M41 76L39 86','none','#fff4cc',4));
  function ride(id){
    const [fur,c]=colors[id];
    return svg(120,130,
      pair(p('M26 67L15 113Q14 126 24 126H32L40 68Z','#b63849'))+
      p('M27 58Q60 47 93 58L110 105Q116 127 60 127T10 105Z','#fa4945')+
      p('M33 65H87L98 105Q60 118 22 105Z','#ffab63')+
      p('M77 82C111 54 71 26 106 5L116 27C93 29 125 70 89 89Z',c)+
      p('M98 16L107 29M95 24L102 33','none','#fff3bf',4)+
      e(60,86,30,21,c,ink)+collar(c)+
      pair(at(41,99,e(0,0,11,13,fur,ink)+e(0,2,6,6,'#ffb6a0'),1,-24))+
      p('M19 89Q60 120 101 89','none',ink,8)+p('M19 89Q60 120 101 89','none','#ffe287',4)+
      pair(e(26,88,10,10,fur,ink))+
      p('M10 99Q60 119 110 99Q118 112 106 117Q60 134 14 117Q2 112 10 99Z','#ff5146')+
      p('M17 107Q36 114 54 114','none','#ffb987',4)+head(id,false),4);
  }
  function cheer(id,friend=false){
    const [fur,c]=colors[id];
    const pose=pair(p('M44 87Q33 88 21 75C8 60-3 77 10 94Q22 109 41 109Z',fur)+
      e(42,135,16,9,id==='penguin'?'#ffb135':fur,ink))+
      p('M39 79Q20 105 30 126Q37 136 60 136T90 126Q100 105 81 79Z',fur)+
      e(60,111,21,20,'#fff4dc')+
      p('M70 84L81 111L96 105L83 80Z',c)+p('M81 103L91 99','none','#fff4cc',4)+
      collar(c)+head(id,true);
    return friend?svg(120,140,at(6,6,pose,.9),4.3):svg(130,150,at(5,0,pose),4);
  }
  const tree=p('M36 85H54V114H36Z','#ac7051')+
    [[0,0,1],[8,-13,.82],[15,-26,.67]].map(([x,y,k])=>at(x,y,
      p('M45 44Q61 70 86 92Q81 108 59 100Q44 113 30 100Q8 107 4 92Z','#319d93')+
      p('M45 43C36 48 25 69 6 85Q0 98 23 93Q34 103 48 93Q62 101 71 92Q92 97 84 84Q62 62 53 47Q49 41 45 43Z','#faffff')+
      flat('M10 89Q28 86 34 79Q38 90 51 86Q70 82 79 89Q69 87 62 93Q55 95 47 90Q35 99 24 89Q13 93 10 89',ice),k)).join('');
  function snowman(hit){
    const hat=p('M21 24L26 10Q40 5 54 10L59 24Z','#f45e51')+e(40,7,5,4,'#ffce50',ink)+
      p('M21 20Q40 15 59 20Q65 24 59 29Q40 25 21 29Q15 24 21 20Z','#ffbd42');
    return svg(80,96,p('M22 68L5 52M11 58L12 50M58 68L75 51M69 57L68 49','none','#855542',4)+
      e(40,70,27,20,ice,ink)+e(38,67,23,18,white)+
      e(40,68,3,3,ink)+e(40,79,3,3,ink)+
      p('M47 55L55 76L66 70L56 52Z','#21b6b1')+
      p('M18 48Q40 54 62 48Q68 57 61 60Q40 66 19 60Q12 57 18 48Z','#23c7bd')+
      e(40,37,23,18,white,ink)+pair(e(24,42,4,3,'#ffa3a0')+
        (hit?p('M32 35q-3-4-4 0t6 3q5-9-6-9','none',ink,2.3):e(30,35,2.6,3.5,ink)),80)+
      p('M35 46Q40 52 46 46',hit?'#fa8186':'none',ink,2.4)+
      p('M38 37L52 41L38 43Q34 40 38 37Z','#ff8a32',ink,2)+
      (hit?at(39,-2,hat,.6,12):hat),3.3);
  }
  const slope=svg(375,667,flat('M0 0H375V667H0Z','#effaff')+
    pair(flat('M0 0H41C41 104 18 137 35 232S20 390 34 480S41 600 41 667H0Z','#dceffc')+
      flat('M0 0H32C32 104 9 137 26 232S11 390 25 480S32 600 32 667H0Z','#fff')+
      flat('M0 0H15C15 80 3 166 14 230S2 410 12 496S15 620 15 667H0Z','#f3fbff'),375));
  const hut=p('M106 173H268V265H106Z','#c67a52','#754f4c')+
    [190,208,226,244,260].map(y=>p('M108 '+y+'h158','none','#aa6147',3)).join('')+
    p('M224 145V106H248V156Z','#b26852')+
    p('M219 109Q215 98 228 98H247Q259 98 254 109Z',white)+
    p('M93 183L187 107L281 183Z','#efa969')+
    p('M89 170L174 103Q187 95 201 103L285 170Q297 189 274 187L187 123L99 188Q76 192 89 170Z',white)+
    e(187,158,13,13,'#ffe792',ink)+p('M187 146V170M175 158H199')+
    p('M163 266V211C163 181 211 181 211 211V266Z','#4c9699')+e(199,231,4,4,'#ffd353',ink)+
    pair(p('M117 202H149V235H117Z','#ffdf81')+p('M133 203V234M118 218H148')+
      p('M112 236Q113 227 134 231Q160 227 154 240H114Z',white),374);
  const flags=p('M26 72Q187 132 349 72','none','#526986',2.5)+
    ['#ff685a','#ffc33a','#22b4ac','#ff685a','#ffc33a','#22b4ac','#ff685a'].map((c,i)=>{
      const d=i-3;
      return at(187+d*42,102-2.04*d*d,p('M-15 0H15L0 25Z',c,ink,2.5),1,-d*5.5);
    }).join('');
  const goal=svg(375,667,flat('M0 0H375V667H0Z','#ade4fa')+
    e(81,105,32,32,'#fff3af')+
    flat('M0 165L51 110Q60 98 70 111L145 184L269 83Q278 73 290 86L375 171V340H0Z','#86bfdf')+
    flat('M22 141L51 110Q60 98 70 111L99 140L70 130L58 144L49 133ZM226 119L269 83Q278 73 290 86L329 125L294 114L276 129L259 112Z',white)+
    flat('M0 213Q80 173 200 219T375 193V667H0Z','#dbf4ff')+
    at(-17,136,tree,1.21)+at(296,138,tree,1.24)+hut+
    flat('M0 248Q39 226 103 256T213 263Q292 233 375 256V667H0Z','#f4fcff')+
    flat('M0 304Q75 269 168 289T375 280V293Q290 320 168 296T0 321Z','#e0f3fd')+
    [82,187,292].map(x=>e(x,421,x===187?55:41,9,'#cbe7f7')).join('')+
    pair(flat('M0 472Q74 445 101 487Q58 475 0 507ZM0 568Q58 521 108 551Q66 545 0 602Z','#def2fc')+
      e(78,479,10,4,white)+e(54,487,5,3,white),375)+flags,3.2);
  const art={
    'sori/bg':slope,'sori/bg_goal':goal,
    'sori/hoshi':svg(60,60,p('M26 7Q30-1 34 7L41 19L54 21Q61 23 55 29L45 39L47 52Q47 59 40 55L30 49L18 55Q11 58 13 50L15 38L5 28Q0 22 7 21L20 19Z','#ffca2e',ink,3.2)+
      flat('M16 52L18 43Q32 44 43 31L42 39L44 52L30 46Z','#ff982e')+
      p('M11 25L23 23L29 11','none','#fff8aa',4)+sparkle(33,28,.8)),
    'sori/hoshi_0':svg(60,60,e(30,30,26,26,'#e1f1fa','#a0cadd')),
    'sori/daruma':snowman(false),'sori/daruma_b':snowman(true),
    'sori/ki':svg(90,120,tree),
    'sori/yama':svg(110,50,p('M3 40Q14 36 26 19C42-3 72-1 88 22Q98 37 107 40Q101 46 55 46T3 40Z',white,'#7ab4d7',3)+
      flat('M10 40Q42 36 58 26Q72 20 76 14Q85 19 90 30L101 40Q53 49 10 40',ice)+
      p('M28 29Q35 17 47 14','none','#d8f2ff',5)),
    'sori/sen':svg(50,80,p('M7 0V80M43 0V80','none','#cee9f8',5)+p('M10 0V80M46 0V80','none',white,3)),
    'sori/kemuri':svg(70,50,p('M16 45C-3 44 0 22 12 22C7 7 30 3 34 16C47 5 60 18 56 28C71 25 72 45 57 45Z',white,'#aed9f2',2.5)+
      e(48,5,4,4,white)+e(63,17,4,4,white)+e(5,10,3,3,white)),
    'sori/tomo_1':cheer('fox',true),'sori/tomo_2':cheer('penguin',true)
  };
  for(const id of ['usagi','kuma','neko','panda']){
    art['sori/'+id]=ride(id);
    art['sori/'+id+'_a']=cheer(id);
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
