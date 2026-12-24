(() => {
  const ink = '#293953', white = '#fffdf3';
  const svg = (w,h,body,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const path = (d,fill='none',stroke=ink,width) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}"${width?' stroke-width="'+width+'"':''}/>`;
  const flat = (d,c) => path(d,c,'none');
  const oval = (x,y,rx,ry,c,s='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}"/>`;
  const box = (x,y,w,h,r,c,s=ink) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const group = (t,b) => `<g transform="${t}">${b}</g>`;
  const at = (x,y,k,b) => group(`translate(${x} ${y}) scale(${k})`,b);
  const pair = (w,b) => b+group(`translate(${w} 0) scale(-1 1)`,b);
  const glint = (d,w=5,c='#fffde8') => path(d,'none',c,w);
  const flower = (x,y,k,c) => at(x,y,k,
    flat('M-4-4C-6-13 6-13 4-4C13-8 14 4 6 3C12 11 1 14 0 6C-2 14-12 10-6 3C-15 4-12-8-4-4',c)+oval(0,0,3.4,3.4,'#ffb52f'));
  const stall = (x,y,k,c,shade) => at(x,y,k,
    oval(0,0,58,6,'#75be75')+
    pair(0,box(-46,-63,6,58,2,'#d5925f','#91665a'))+
    box(-46,-26,92,26,3,'#ffc16c','#946359')+
    pair(0,box(-39,-20,9,17,2,'#ffdb91','none'))+
    box(-50,-30,100,8,3,'#ffedb3','#946359')+
    [-31,-11,9,29].map((a,i)=>oval(a,-38,9,9,['#ff907f','#ffd559','#73d5cb','#ffad76'][i],'#996d60')).join('')+
    path('M-55-62L-36-89Q-34-92-29-92H29Q34-92 36-89L55-62Z',c,shade)+
    pair(0,flat('M-22-91H-8L-11-62H-34Z',white))+
    [-44,-22,0,22,44].map(a=>at(a,-62,1,path('M-11 0H11V5C11 20-11 20-11 5Z',Math.abs(a)===22?white:c,shade))).join(''));
  const flags = Array.from({length:14},(_,i)=>{
    const x=i*29-1, y=51-0.00135*(x-187)**2;
    return group(`translate(${x} ${y}) rotate(${(187-x)*.15})`,
      flat('M-11 0H11L1 23Q0 25-1 23Z',['#ff9183','#fff6cf','#54cabb','#ffda58'][i%4]));
  }).join('');
  const bg = svg(375,667,
    flat('M0 0H375V667H0Z','#88dcff')+
    flat('M0 116Q184 62 375 106V280H0Z','#b7edff')+
    oval(136,114,37,37,'#fff5b866')+oval(136,114,26,26,'#ffdc69')+oval(133,111,23,23,'#fff397')+
    at(215,126,1,flat('M0 0Q-10-10 11-13C15-42 49-41 54-19Q75-25 78-10Q104-5 89 0Z',white))+
    at(-18,113,.85,flat('M0 0Q6-18 23-14C32-47 65-36 67-17Q86-20 90-8Q115-3 99 0Z',white))+
    flags+glint('M-5 1Q187 101 380 1',3,'#fff7d9')+
    flat('M0 155Q60 114 129 172Q177 135 245 172Q323 107 375 148V269H0Z','#7fceba')+
    flat('M0 181Q72 159 157 189Q250 156 375 179V325H0Z','#b2df7c')+
    stall(32,211,.92,'#ff9380','#a35d58')+stall(340,220,1,'#55cac7','#487c87')+
    flat('M0 225Q85 195 168 224Q283 246 375 216V667H0Z','#90d779')+
    flat('M0 332Q72 287 126 236Q167 203 245 219C192 271 311 316 375 350V667H0Z','#ffedba')+
    flat('M0 249Q68 223 111 278Q121 306 103 319Q55 340 0 332Z','#73c778')+
    flat('M0 383Q166 350 375 387V667H0Z','#ffe5a7')+
    flat('M0 534Q170 575 375 523V667H0Z','#fbd18a')+
    pair(375,flat('M0 468Q13 433 30 457Q57 442 60 477Q32 469 0 496Z','#65be78')+
      flower(17,462,.9,white)+flower(36,466,.65,'#ff9ba0')+
      flat('M0 557Q22 531 39 580Q61 560 72 619Q94 609 111 667H0Z','#82ce71')+
      flat('M0 589Q28 565 40 624Q63 602 85 667H0Z','#4faf79')+
      flower(28,617,1.25,white)+flower(53,644,.9,'#ff9d94')+
      glint('M57 520h12m7 6h5M15 362h8M85 568h9',4,'#efba70'))+
    flower(21,299,1,white)+flower(35,311,.7,'#ffad91')+flower(352,274,.9,white)+flower(333,267,.7,'#ff9fa3'),2.6);

  // The hose and nozzle share the pump frame. Leave the centre clear for the shaft.
  const hose = 'M51 166C-6 166 8 121 8 65Q8 8 54 8H75V4';
  const pump = svg(150,200,
    oval(75,191,74,8,'#da9c60')+
    glint(hose,13,ink)+glint(hose,6.5,'#51c9be')+
    box(66,2,18,12,4,'#ffc744')+
    box(10,172,130,21,10,'#278ba3')+
    box(14,169,122,15,7,'#54d5c8')+
    pair(150,glint('M24 176h9',3,'#ccfff1'))+
    box(42,119,66,61,12,'#ee554c')+
    box(44,123,54,47,9,'#ff795a','none')+
    glint('M53 135v12m0 6v2',5,'#ffbb89')+
    box(37,114,76,14,7,'#ffbe39')+glint('M47 119h34',4)+
    box(37,161,76,16,7,'#ffc647')+
    oval(75,144.5,13,13,white,ink)+
    path('M75 136L77.6 141.5L83.5 142.3L79.2 146.5L80.3 152.3L75 149.5L69.7 152.3L70.8 146.5L66.5 142.3L72.4 141.5Z','#29b7b2','#29b7b2',1.5),3.6);
  const totte = svg(110,120,
    box(45,17,20,100,5,'#8fb3cc')+glint('M51 28v81',5,'#def7ff')+
    box(3,3,104,26,12,'#e94e48')+box(6,5,98,17,8,'#ff7959','none')+
    glint('M16 10h45m9 0h5',4)+pair(110,glint('M21 21v6M29 21v6',3,'#af4141')));
  const eye = (x,y,k=1) => at(x,y,k,oval(0,0,5,7,ink)+oval(-1,-3,2,2,'white'));
  const smile = (x,y,k=1) => at(x,y,k,path('M-10 0Q0 3 10 0C9 15-9 15-10 0Z','#ff8681',ink,3));
  const balloon = (c,b) => svg(160,180,
    path('M80 140L89 174Q80 180 71 174Z',c)+b+box(74,163,12,6,3,c,ink),3.8);
  const face = pair(160,eye(52,110,1.2)+oval(38,123,10,6,'#ff817d'))+
    flat('M73 116Q80 112 87 116Q80 129 73 116',ink)+
    path('M80 121Q74 132 65 124M80 121Q86 132 95 124','none',ink,3.5);
  const usagi = balloon('#ff86ab',
    path('M41 72C-7-3 49-27 65 48L68 61Q80 59 92 61C103-23 167-9 119 72C166 103 146 161 80 165C14 161-6 103 41 72Z','#f0598c')+
    flat('M42 75C-4 2 48-26 64 51L67 64Q80 62 94 64C104-19 162-7 116 74C172 119 114 156 67 153C15 150-6 107 42 75','#ff96b7')+
    pair(160,path('M49 62Q29 20 42 25Q51 28 56 59Z','#ffdae1','none')+oval(50,93,10,5,'#ffbcd0'))+
    glint('M29 30Q26 17 37 12M27 104Q30 89 46 83',6)+oval(25,115,3,4,'white')+face);
  const kuma = balloon('#ed9941',
    pair(160,oval(33,44,28,29,'#ffb44d',ink)+oval(33,44,16,17,'#ffdf93',ink))+
    path('M80 35C167 35 179 158 80 165C-19 158-7 35 80 35Z','#e88336')+
    flat('M16 102C16 27 125 10 141 90C150 163 18 174 16 102','#ffb84e')+
    oval(80,121,30,23,'#fff0be')+face+glint('M31 85Q38 61 62 55M15 40Q17 29 27 26',6)+oval(72,53,4,3,'white'));
  const kuruma = balloon('#ff5049',
    path('M23 77Q30 32 67 31H89Q113 31 128 76Q157 80 156 111Q158 139 131 143Q112 151 80 165Q53 152 25 146Q4 143 4 112Q3 86 23 77Z','#d63646')+
    flat('M7 112Q6 88 26 79Q33 34 67 34H89Q111 34 126 79Q153 82 153 111Q152 132 129 132H26Q7 132 7 112','#ff574e')+
    path('M39 78Q44 47 64 47H72V78ZM84 47H90Q105 47 114 78H84Z','#98e9fa')+
    glint('M51 70l12-14M92 67l6-7',5)+glint('M15 106Q15 94 27 91M39 53Q46 41 59 40',5)+
    oval(140,100,9,10,'#ffe662',ink)+
    pair(160,oval(41,137,23,24,'#465577',ink)+oval(41,137,11,12,'#9de7ed',ink)+glint('M27 134q2-8 9-10',4))+smile(80,105));
  const hoshi = balloon('#ffcc29',
    path('M55 52C69-9 92-9 105 52C169 45 173 72 126 102C154 163 120 182 80 153C38 183 7 161 34 102C-13 72-9 45 55 52Z','#ffa72c')+
    flat('M57 54C70-5 91-4 103 55C164 49 168 70 121 98C144 154 122 165 80 140C38 165 17 153 39 98C-8 67 0 49 57 54','#ffdd39')+
    path('M68 150Q80 145 92 150L84 164H76Z','#ffa72c','none')+
    pair(160,eye(57,93,1.2)+oval(45,108,9,6,'#ff9581'))+smile(80,104,1.2)+
    glint('M66 48Q70 26 79 24M16 72Q19 63 37 63',6)+oval(48,63,4,3,'white'));
  const hana = balloon('#ae79fa',
    path('M49 49C44-8 115-11 111 49C162 24 178 98 126 102C174 146 103 193 84 153L82 163H78L76 153C55 193-14 145 34 102C-18 97-2 24 49 49Z','#8953db')+
    flat('M51 53C47-6 113-6 109 53C157 27 171 91 118 96C166 138 107 177 80 134C50 177-4 137 42 96C-11 90 3 27 51 53','#c295ff')+
    oval(80,88,37,38,'#ffcc42',ink)+oval(78,84,32,31,'#ffe579')+
    pair(160,eye(65,85,.85)+oval(58,95,6,4,'#ff9981'))+smile(80,94,.8)+
    glint('M61 37Q63 20 79 18M15 75Q16 60 30 59M56 74l6-7',5));
  const sakana = balloon('#37bff1',
    path('M49 53Q73-2 101 21Q110 32 102 56Z','#46dcd2')+
    path('M116 80C147 26 170 56 148 97C171 141 143 161 115 116Z','#45ddd4')+
    path('M6 94C6 27 106 20 132 96Q121 139 80 164Q7 153 6 94Z','#248ed9')+
    flat('M8 94C8 30 105 23 130 96Q114 139 74 148Q10 142 8 94','#50cdf7')+
    path('M88 58Q106 66 110 80M93 125Q106 118 112 106','none','#b3f6fa',9)+
    path('M67 103C102 77 104 123 82 127Q71 124 67 103Z','#63e7d1')+
    eye(41,88,1.45)+oval(52,104,10,6,'#ff9695')+path('M18 105Q28 119 38 106')+
    glint('M24 76Q31 58 52 55M139 72l5-7',6)+oval(63,55,4,3,'white'));
  const animals = {
    zou: ['#88c7f0','#ff855d',
      pair(120,oval(25,56,22,33,'#88c7f0',ink)+oval(21,56,11,21,'#ffc1bc')),
      'M60 16C107 16 110 72 91 84Q60 103 29 84C10 72 13 16 60 16Z',
      glint('M47 32q12-4 22 0M52 40h12',3,'#519bce')],
    neko: ['#ffb755','#4cc8b8','',
      'M15 52L12 13Q12 4 21 9L42 24Q60 19 78 24L99 9Q108 4 108 13L105 52C123 114-3 114 15 52Z',
      pair(120,flat('M20 20L33 29L20 38Z','#ff8b7e')+glint('M15 65l12 3m-10 7l9-1',3,ink))+
      flat('M47 25Q51 44 55 24L64 24Q68 44 73 25Q60 21 47 25','#df7840')],
    panda: ['#fffdf7','#f67580',
      pair(120,oval(26,26,19,19,'#40506a',ink)),
      'M60 15C115 15 135 96 60 96C-15 96 5 15 60 15Z',
      pair(120,group('rotate(27 37 57)',oval(37,57,15,19,'#3e4f69')))],
    hitsuji: ['#ffd4a4','#b38aed',
      pair(120,path('M26 42C-9 38 0 79 23 65Z','#efac7c')),
      'M60 17C73 1 91 11 91 24C111 22 116 41 105 50C119 61 107 80 96 79Q93 99 74 93Q60 106 46 93Q28 99 24 79C10 79 2 60 15 50C3 40 11 22 29 24C29 9 49 3 60 17Z',
      path('M27 61Q27 43 40 39Q52 44 60 34Q67 44 80 39Q94 44 93 61C93 96 27 96 27 61Z','#ffd4a4',ink,3)+path('M52 22q10-10 16 0q2 8-6 7','none','#e6b986',3)],
    buta: ['#ffabb7','#549edc',
      pair(120,path('M41 26Q12-3 6 23Q3 43 22 46Z','#f58199')),
      'M60 16C113 16 137 96 60 96C-17 96 7 16 60 16Z',
      pair(120,glint('M34 41q4-4 9-3',3,'#d76a86'))]
  };
  const sweat = path('M20 51C19 58 8 60 11 67C15 74 26 69 20 51Z','#71ddff','#27678b',2.5)+
    glint('M15 64l2-3',2,'white');
  const flusteredEye = oval(40,54,10,10,'white',ink)+oval(41,54,5,5,ink)+
    oval(42,52,1.7,1.7,'white')+path('M32 39Q36 33 44 34','none',ink,3.5);
  const gasp = path('M-12 2C-12-4-8-8-3-5Q0-3 3-5C10-10 16 5 9 6Q5 7 2 5Q0 4-3 6C-8 8-12 6-12 2Z','#843952',ink,3.5)+
    flat('M-9 3Q-5-2 2 2Q6 0 9 3Q7 5 2 3Q0 2-4 4Q-8 6-9 3','#ff9796');
  function child(id,happy,floating=false) {
    const [fur,shirt,ears,head,details] = animals[id];
    const panda=id==='panda', sheep=id==='hitsuji', elephant=id==='zou', pig=id==='buta';
    const paw=panda?'#40506a':fur;
    const arm = path('M37 96C14 91 15 129 32 122Q41 117 37 96Z',paw);
    const hand = path('M40 105Q32 116 17 99C-3 96 3 69 19 75Q29 76 28 88L42 94Z',paw)+
      path('M11 90q3-5 9-2','none',ink,3);
    const eyes = floating ? flusteredEye : happy ? path('M33 58Q40 45 47 58','none',panda?'white':ink,5) :
      (panda?oval(40,55,8,10,'white'):'')+eye(40,53,1.13);
    const mouth = elephant ?
      path('M51 66C49 97 76 109 87 86Q86 77 76 78Q67 88 69 66','#88c7f0')+
      glint('M58 74h5m-2 7h4',2.6,'#4883ba') :
      pig ? oval(60,68,17,11,'#ff8299',ink)+pair(120,oval(54,68,2.5,4,ink))+
        (floating?'':path('M53 83Q60 89 67 83','none',ink,3)) :
      flat('M54 65Q60 62 66 65Q60 77 54 65',ink)+(floating?'':smile(60,74,happy?1:.76));
    const wave = path('M82 97Q92 98 100 90C113 77 125 96 110 105Q99 113 83 113Z',paw)+
      path('M103 80l5-6M111 83l5-3','none',ink,3);
    const dangling = path('M37 121C35 130 27 143 40 146C52 149 53 135 54 125Z',paw)+
      path('M66 124Q70 147 83 141C95 135 81 126 81 119Z',paw);
    return svg(120,150,
      (floating?'':oval(60,143,49,6,'#73402540'))+
      (id==='neko'?path('M81 121Q103 122 100 102C102 87 118 94 115 109Q111 137 81 135Z',fur):'')+
      (floating?dangling:pair(120,oval(44,135,14,11,paw,ink)))+
      path('M36 88Q16 136 60 135Q104 136 84 88Z',shirt)+
      box(45,108,30,18,7,white,'none')+flower(60,116,.74,shirt)+
      (floating?wave:group('translate(120 0) scale(-1 1)',arm))+(happy?'':arm)+
      ears+path(head,sheep?white:fur)+details+
      pair(120,eyes+oval(sheep?37:31,68,7,4.5,pig?'#f46a83':'#ff907e'))+
      mouth+(floating?pair(120,sweat)+(elephant?at(42,80,.72,gasp):
        pig?at(60,87,.7,gasp):at(60,78,sheep ? .8 : 1,gasp)):'')+(happy?hand:''),4.5);
  }
  const kids = {};
  for (const id of Object.keys(animals)) {
    kids['fusen/'+id] = child(id,false);
    kids['fusen/'+id+'_a'] = child(id,true);
    kids['fusen/'+id+'_b'] = child(id,true,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'fusen/bg': bg, 'fusen/pump': pump, 'fusen/totte': totte,
    'fusen/f_usagi': usagi, 'fusen/f_kuma': kuma, 'fusen/f_kuruma': kuruma,
    'fusen/f_hoshi': hoshi, 'fusen/f_hana': hana, 'fusen/f_sakana': sakana,
    ...kids
  });
})();
