(() => {
  const ink = '#293953';
  const svg = (w,h,body,line=3.6) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg">
    <g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const scene = body => svg(375,667,body,3);
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const box = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,body) => `<g transform="translate(${x} ${y})">${body}</g>`;
  const pair = (body,w=120) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`;
  const line = (d,c=ink,w=3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const paint = (d,c) => `<path d="${d}" fill="${c}" stroke="none"/>`;

  const jar = (x,y,lid,food) => at(x,y,`
    ${box(0,5,27,34,7,'#fffcee','#996344')}
    ${box(3,16,21,20,4,food)}
    ${box(-1,0,29,9,3,lid,'#996344')}
    ${line('M6 14v9','#fff',3)}
    ${oval(14,26,6,5,'#fff7d7')}`);
  const room = `
    ${box(0,0,375,667,0,'#fff0be')}
    ${line('M19 0V208M63 0V208M312 0V208M356 0V208','#ffe2a4',5)}
    ${box(0,215,375,230,0,'#ceede0')}
    ${line('M0 216H375M0 264H375M0 312H375M0 360H375M20 216V400M68 216V400M116 216V400M164 216V400M212 216V400M260 216V400M308 216V400M356 216V400','#f6ffe9',4)}
    ${box(0,208,375,9,0,'#e7ac67')}
    ${box(99,24,177,147,9,'#ffcf83','#ae7044')}
    ${box(109,34,157,125,2,'#98e2ff','#b6794d')}
    ${oval(226,79,21,21,'#fff9b0')}
    ${paint('M111 103Q115 96 126 97C130 76 157 77 159 95Q174 94 177 103Z M215 119Q217 111 229 112Q240 91 253 109Q262 109 264 119Z','#fffef0')}
    ${paint('M111 127Q155 106 211 142L264 127V157H111Z','#86cba0')}
    ${paint('M111 150Q149 155 197 134Q234 116 264 129V157H111Z','#abda78')}
    ${box(183,31,9,131,1,'#ffde9d','#b6794d')}
    ${box(91,159,193,12,5,'#ffd586','#ae7044')}
    ${Array.from({length:6},(_,i)=>at(94+i*31,0,`<path fill="${i%2?'#fffce2':'#63cfc0'}" stroke="#508e85" stroke-width="2.5" d="M0 -4H31V41C31 62 0 62 0 41Z"/>`)).join('')}
    ${jar(15,105,'#ff9380','#ffbb51')}${jar(51,96,'#68cdb9','#df985c')}
    <g stroke="#598863">
      <path fill="#87ce69" d="M325 113Q295 111 296 88Q317 85 325 113Q311 74 335 72Q347 89 325 113Q342 84 358 96Q356 114 325 113Z"/>
    </g>
    <path fill="#ff9875" stroke="#a76546" d="M306 111H346L341 143H311Z"/>
    ${box(303,109,46,10,4,'#ffb48a','#a76546')}
    ${pair(`${box(46,147,12,18,4,'#dda05b','#ad7147')}${box(-14,143,101,11,4,'#ffc778','#ad7147')}`,375)}
  `;
  const wood = `
    ${box(0,285,375,382,0,'#f8bd79')}
    ${line('M0 360H375M0 469H375M0 612H375','#e59f5e',3)}
    ${line('M0 364H375M0 473H375M0 616H375','#ffd899',3)}
    ${line('M15 324h28m7 0h4M273 342h20m8 0h53M57 406h23m-57 43h18M290 395h40m-24 42h12M0 532h32M339 577h25M72 651h48m10 0h10M283 641h38','#df9455',4)}
    ${line('M54 334h24M11 385h19M318 316h37M333 448h45M13 568h24M332 510h33M174 658h41','#ffdc99',5)}
  `;
  const counter = `
    ${box(-5,283,385,19,4,'#dc8b4b','#955934')}
    ${box(-5,283,385,11,4,'#ffdb91','#955934')}
    ${oval(187,452,82,10,'#cc8348')}
    ${pair(box(133,442,19,12,4,'#46576b',ink),374)}
    ${box(120,415,134,34,10,'#229b9e',ink)}
    ${box(120,413,134,28,9,'#55d7c3',ink)}
    ${box(128,407,118,17,7,'#516178',ink)}
    ${oval(187,422,51,7,'#26364d')}
    ${oval(187,438,10,8,'#fff7d8',ink)}
    ${line('M187 434v4M136 434h13m76 0h13')}
  `;
  const board = `
    ${box(3,12,264,135,21,'#d98a46','#81492d')}
    ${box(3,3,264,132,20,'#ffe3a1','#81492d')}
    ${line('M12 32V24Q12 12 26 12H244M12 43v4','#fff6ce',5)}
    ${line('M25 124h54m12 0h12m78-1h61M205 24h37M21 99h19M230 86h20','#f5c77b',4)}
    ${oval(24,69,8,14,'#f8bd79','#a96738')}
    ${line('M19 71q0-12 8-11','#d58d4f',3)}
  `;
  const table = `
    ${box(0,385,375,282,0,'#ffdf9f')}
    ${box(-5,385,385,46,3,'#fff1bc','#ad6940')}
    ${box(-5,430,385,14,4,'#ec9c56','#ad6940')}
    ${[82,187,292].map(x=>oval(x,419,42,7,'#edc583')).join('')}
  `;
  // 鍋の口は中心 (100,39)、半径 (72,27)。前面は下半周から始まる。
  const back = `
    ${oval(100,39,72,27,'#fff3ca',ink)}
    ${oval(100,40,65,21,'#73504c',ink)}
    ${oval(100,45,57,14,'#a87258')}
    ${line('M51 34q13-8 36-9','#c58e74',4)}
  `;
  const front = `
    ${pair(`<path fill="#ffbd34" d="M35 59H14C0 59 0 81 14 81H37V70H16V69H35Z"/>
      ${line('M10 66q2-3 7-3h9','#fff3aa')}`,200)}
    <path fill="#ff6552" d="M28 39A72 27 0 0 0 172 39L166 103Q164 136 100 136T34 103Z"/>
    ${paint('M36 96Q51 119 108 118Q152 117 166 91L164 103Q161 134 100 134Q39 134 36 103Z','#dc3d40')}
    <path fill="#fff1ca" d="M28 39A72 27 0 0 0 172 39V47A72 27 0 0 1 28 47Z"/>
    ${line('M45 72l1 10m2 11 1 3','#ffb193',6)}
    ${pair(line('M66 104q8 5 18 5','#ffac74',4),200)}
    ${paint('M100 111C70 94 94 80 100 92C106 80 130 94 100 111Z','#fff4c9')}
  `;
  const stew = `
    ${oval(100,42,62,18,'#e89331')}
    ${oval(100,45,57,14,'#bb5d20')}
    <g stroke="#91441e" stroke-width="2.8">
      <path fill="#ff8129" d="M54 43l10-10 15 5-4 10-17 1Z"/>
      <path fill="#ffdb71" d="M97 46l4-14 16-3 9 12-12 8Z"/>
      <path fill="#ff892e" d="M130 49l5-10 11 1 2 7-9 5Z"/>
    </g>
    ${oval(87,38,5,4,'#96d13e','#70662b')}${oval(92,51,4,3,'#97cb3f')}
    ${line('M68 53l8 1m34-17 5-1m9 16 4-1','#ffd975')}
  `;
  const carrot = `
    <path fill="#79c940" d="M134 39Q144 10 155 19Q161 24 152 36Q167 29 167 41Q167 49 153 51Q170 57 161 67Q154 74 135 59Z"/>
    ${line('M135 48l16-6m-15 9 15 6','#459b49')}
    <path fill="#ff8829" d="M11 46C49 35 100 11 124 15C153 20 152 79 127 85C105 90 42 67 11 59Q-3 53 11 46Z"/>
    ${paint('M10 54Q108 74 126 65Q137 62 142 46Q144 79 125 83Q109 87 11 57Z','#f66023')}
    ${line('M39 44l34-12m9-3 9-3','#ffd071',5)}
    ${line('M111 17l-4 15m11 50-3-16M76 73l2-11M52 35l2 9M132 41l-2 7','#c95021',4)}
  `;
  const potato = `
    <path fill="#edb35b" d="M4 56C5 34 23 18 48 16C75 14 80 3 109 6C143 8 169 30 166 57C164 81 144 93 120 92C93 89 78 99 49 94Q2 88 4 56Z"/>
    ${paint('M7 61Q23 87 69 80C96 74 120 85 142 71Q158 61 163 42Q172 89 122 90C90 87 69 99 39 90Q10 82 7 61Z','#d69042')}
    ${line('M20 44Q27 30 45 29m11-1 6-2','#ffe294',6)}
    ${line('M32 63l4 1m33-19 3-1m25 23h5m19-43 4 2m15 22-3 3M61 84h2','#ae692f',5)}
  `;
  const onion = `
    ${line('M148 45Q157 44 163 35M149 50Q159 48 167 51M148 55Q159 57 162 65',ink,5)}
    <path fill="#c56a29" d="M4 38L19 43L13 32Q32 44 49 26C81-9 148-1 151 46Q154 57 146 68C127 106 73 102 48 74Q34 57 8 59L17 50Z"/>
    ${paint('M23 48C51 46 53 6 98 6C126 6 144 25 145 44C140 84 85 99 53 68Q40 55 23 48Z','#ed962e')}
    ${line('M32 48C55 45 72 1 120 20M42 50C74 34 113 32 141 46M39 54C74 67 111 71 141 55M47 62C69 85 104 94 130 73','#ae5420',3)}
    ${line('M62 29Q75 16 92 15','#ffe398',6)}
    ${oval(103,15,4,3,'#ffe398')}
  `;
  const meat = `
    <path fill="#ffe8cd" d="M5 53C10 23 42 8 72 14C98 19 115 1 139 10C162 19 173 50 161 71C143 100 110 96 76 86C45 77 32 98 13 80Q2 70 5 53Z"/>
    <path fill="#fa777a" stroke="#c44d54" stroke-width="3" d="M15 54Q25 19 65 24C99 31 119 7 140 23Q162 41 151 65Q141 88 103 82C74 76 68 68 39 76Q11 82 15 54Z"/>
    ${paint('M18 56Q32 70 61 63Q87 62 113 73Q137 79 153 52Q150 84 117 81Q105 82 76 74Q61 68 35 75Q14 77 18 56Z','#e85865')}
    ${line('M63 23Q51 41 75 51T87 80M75 51Q99 49 107 22M106 62q14-5 19-19','#ffe6cc',6)}
    ${line('M30 42q6-8 15-9m75-3 6 1','#ffb5a3',5)}
  `;
  const dish = `
    <path fill="#59c5cc" d="M4 37Q9 66 49 66Q90 66 95 37Z"/>
    ${oval(49.5,36,45.5,22,'#fffef0',ink)}
    ${oval(49,36,38,16,'#e59837','#995022')}
    <path fill="#fffef3" stroke="#b58153" stroke-width="2.6" d="M14 37Q9 30 16 23Q15 15 24 15Q27 6 36 10Q44 4 51 12Q60 10 60 20Q67 27 60 31Q58 38 47 37Q42 43 33 40Q22 45 14 37Z"/>
    ${line('M25 25l3-2m9 9 3 1m4-14 3 1','#f3d7a8')}
    ${paint('M32 44Q39 35 52 35T63 24Q82 26 85 36Q79 53 42 50Z','#be5b1d')}
    <g stroke="#934116" stroke-width="2.4">
      <path fill="#ff8929" d="M42 43l6-9 10 4-3 8Z"/>
      <path fill="#ffda65" d="M60 37l4-11 11 2 2 9-10 4Z"/>
    </g>
    ${oval(64,45,4,3,'#9acd42')}${oval(79,34,3,3,'#93c438')}
    <path fill="#c0dce7" stroke-width="3" d="M95 30C84 25 91 6 100 6C110 6 111 26 102 30L100 57C100 65 88 65 90 56Z"/>
    ${line('M96 19l2-5','#fff')}
  `;
  const animals = {
    zou: {
      fur:'#84c9ed', bib:'#ffb12e',
      ears:pair(`${oval(26,52,23,36,'#84c9ed',ink)}${oval(23,52,13,24,'#ffa59e')}`),
      head:'M20 55Q19 13 60 13Q101 13 100 55Q101 96 60 96Q19 96 20 55Z',
      marks:line('M53 28h14m-10 7h6','#5198c2',3),
    },
    kuma: {
      fur:'#ba754c', bib:'#37c4bc',
      ears:pair(`${oval(26,29,19,19,'#ba754c',ink)}${oval(26,29,11,11,'#ffbf91')}`),
      head:'M12 60C12 33 33 18 60 18S108 33 108 60Q108 97 60 97Q12 97 12 60Z',
    },
    neko: {
      fur:'#ffa441', bib:'#fa6475',
      ears:pair('<path fill="#ffa441" d="M13 49Q9 26 15 8Q29 9 45 26Z"/>'+paint('M19 37L19 16L35 28Z','#ff927f')),
      head:'M12 60Q12 20 60 20T108 60Q108 95 60 95Q12 95 12 60Z',
      marks:line('M60 23v12M44 25l4 8m28-8-4 8','#c6642f',5)+pair(line('M20 65L6 63m15 9L8 76',ink,3)),
    },
    lion: {
      fur:'#ffc348', bib:'#58b7e6',
      ears:`<path fill="#d46a37" d="M13 32Q9 12 35 15Q46-4 60 8Q78-4 86 15Q111 12 107 32Q125 43 111 59Q124 79 104 86Q101 105 81 99Q63 117 43 101Q21 109 17 88Q-3 84 8 63Q-5 44 13 32Z"/>
        ${pair(oval(32,32,12,12,'#ffc348',ink)+oval(32,32,6,6,'#ff9470'))}`,
      head:'M21 60Q21 24 60 24T99 60Q99 94 60 94Q21 94 21 60Z',
      marks:paint('M45 28Q60 29 68 20Q74 37 54 39L57 33Q49 35 45 28Z','#e48a2c'),
    },
    hitsuji: {
      fur:'#edb884', bib:'#aa88dc',
      ears:`<path fill="#fffdf1" d="M13 43Q6 25 26 22Q26 6 45 10Q58-3 72 10Q89 4 95 23Q114 25 107 44Q124 61 108 74Q112 91 93 92Q84 110 66 102Q48 112 36 99Q14 102 14 83Q-4 73 9 57Q3 48 13 43Z"/>
        ${pair('<path fill="#edb884" d="M28 40Q-2 31 4 51Q11 65 29 52Z"/>')}`,
      head:'M22 61Q22 26 60 26T98 61Q98 95 60 95Q22 95 22 61Z',
      marks:'<path fill="#fffdf1" d="M27 33Q26 19 43 19Q55 8 68 18Q89 14 92 31Q91 44 74 39Q60 49 47 39Q32 46 27 33Z"/>'+line('M52 27q12-9 14 1q0 6-7 4','#e6cda6'),
    },
  };

  function animal(name,happy) {
    const {fur,bib,ears,head,marks=''} = animals[name];
    const eyes = happy ? line('M34 55Q41 42 48 55',ink,5) :
      oval(41,53,5,7,ink)+oval(39.5,50,1.8,2,'white');
    const mouth = happy ? `
      <path fill="#772e40" stroke-width="3" d="M47 71Q60 74 73 71Q72 87 60 87Q48 87 47 71Z"/>
      ${paint('M52 80Q60 75 68 80Q60 91 52 80Z','#ff8b93')}` :
      line('M51 75Q60 85 69 75',ink,3.5);
    const muzzle = name==='zou' ? `
      ${at(0,5,mouth)}
      <path fill="${fur}" stroke-width="3.5" d="M50 62Q56 54 66 60Q73 65 81 58Q92 60 85 68Q70 78 52 70"/>
      ${line('M60 62l-1 5m9-2v4','#4682ae',2.5)}` :
      oval(60,74,23,16,'#fff2d7')+mouth+
      '<path fill="#293953" stroke="none" d="M52 64C52 59 68 59 68 64Q60 75 52 64Z"/>';
    const arms = happy ? `
      <path fill="${fur}" d="M36 121Q19 118 14 88L32 84Q36 97 47 103Z"/>
      ${oval(23,83,14,15,fur,ink)}` :
      `<path fill="${fur}" d="M34 96Q6 108 27 124L45 115Z"/>
      ${oval(42,114,13,12,fur,ink)}`;
    return svg(120,150,`
      ${pair(oval(41,137,17,10,fur,ink))}
      ${oval(60,111,34,29,fur,ink)}
      ${oval(60,116,22,20,'#fff2d7')}
      <path fill="${bib}" d="M29 89H91L77 115Q60 134 43 115Z"/>
      ${oval(60,110,5,5,'#fff9dc')}
      ${ears}
      <path fill="${fur}" d="${head}"/>
      ${marks}
      ${pair(eyes+oval(33,66,8,5,'#ff9083'))}
      ${muzzle}
      ${pair(arms)}
    `,4.5);
  }

  window.ART = Object.assign(window.ART || {}, {
    'curry/bg':scene(room+wood),
    'curry/bg_goal':scene(room),
    'curry/table':scene(table),
    'curry/counter':scene(counter),
    'curry/manaita':svg(270,150,board),
    'curry/nabe_ushiro':svg(200,140,back,4.5),
    'curry/nabe_mae':svg(200,140,front,4.5),
    'curry/ru':svg(200,140,stew),
    'curry/ninjin':svg(170,100,carrot,4),
    'curry/jagaimo':svg(170,100,potato,4),
    'curry/tamanegi':svg(170,100,onion,4),
    'curry/niku':svg(170,100,meat,4),
    'curry/sara':svg(110,70,dish),
    'curry/yuge':svg(60,60,`<g opacity=".92">
      ${line('M11 51C25 36 1 33 13 18M30 43C43 27 19 24 32 7M48 51C60 37 38 34 49 18','#fffef1',6)}
    </g>`),
  });
  for (const name of Object.keys(animals)) {
    window.ART['curry/'+name] = animal(name,false);
    window.ART['curry/'+name+'_a'] = animal(name,true);
  }
})();
