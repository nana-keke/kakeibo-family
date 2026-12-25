(() => {
  const ink = '#293953', cream = '#fff7dc', pink = '#ff9290';
  const svg = (w,h,line,body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const oval = (x,y,w,h,c,s='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${s}"/>`;
  const path = (c,d,s=ink) => `<path fill="${c}" stroke="${s}" d="${d}"/>`;
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const both = b => b + `<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const petals = c => [0,72,144,216,288].map(a =>
    `<ellipse transform="rotate(${a})" cy="-9" rx="6.7" ry="8.3" fill="${c}" stroke="none"/>`).join('');
  const bloom = (x,y,k,c) => at(x,y,k,petals(c)+oval(0,0,6,6,'#ffb635')+oval(-1,-2,2.5,1.6,'#fff495'));
  const hana = svg(40,50,2.4,
    path('none','M20 49V22','#286850') +
    path('#50c774','M20 47Q4 47 4 33Q18 32 20 47M20 44Q22 29 36 30Q36 43 20 44Z','#286850') +
    at(20,19,1, path('#ff6884','M-7-10C-7-20 7-20 7-10C17-14 22 0 12 3C19 13 6 21 0 12C-6 21-19 13-12 3C-22 0-17-14-7-10Z') +
      oval(0,1,7,7,'#ffdb48',ink)+oval(-2,-1,2.5,2,'#fff9c6')));
  const cloud = path('#fffef4','M0 0C-20 0-18-23 2-22C7-53 49-56 55-28C70-36 82-26 83-16C106-18 109 0 93 0Z','none');
  const grass = path('none','M-7-5L-3 0M1-2L3-9M6 0L11-4','#83c575');
  const sky = path('#a1e5fa','M0 0H375V667H0Z','none') +
    path('#bfedfa','M0 132Q175 96 375 152V432H0Z','none') +
    path('#d9f6f6','M0 234Q190 190 375 235V440H0Z','none') +
    at(14,154,1.14,cloud)+at(285,113,.95,cloud)+at(171,77,.54,cloud) +
    path('#a1ddbb','M0 324Q53 316 137 372Q233 408 300 351Q342 320 375 318V445H0Z','none') +
    path('#80cba0','M0 363Q20 338 34 365Q58 361 61 388Q196 416 322 381Q325 352 347 362Q356 340 375 353V437H0Z','none') +
    path('#c6ed91','M0 399Q180 386 375 399V667H0Z','none') +
    path('#b4e58c','M0 433Q110 416 235 435T375 426V667H0Z','none') +
    [[15,420],[356,411],[112,445],[272,438],[22,525],[351,564],[135,650],[252,610],[55,655]].map(([x,y])=>at(x,y,.8,grass)).join('');
  const garden = [[17,333],[49,305],[106,282],[150,241],[230,269],[311,274],[357,314],
    [11,389],[112,356],[226,341],[365,380],[41,461],[92,475],[275,455],[331,486],
    [8,536],[66,545],[296,550],[366,515],[28,603],[352,629],[83,658],[288,659]]
    .map(([x,y],i)=>{
      const k = y<400 ? .56+i%3*.13:.85+i%3*.24;
      return at(x,y,k,y<300 ? '' : path('#50b781','M0 31Q-17 29-16 17Q-4 16 0 28Q3 15 17 15Q17 29 0 31','none')+path('none','M0 31V10','#50b781')) +
        bloom(x,y,k,['#fffdf1','#ff849d','#ffeb62','#ffac65'][i%4]);
    }).join('');
  const art = {
    'seesaw/bg':svg(375,667,3,sky+oval(187,431,56,7,'#91cf75')),
    'seesaw/bg_goal':svg(375,667,3,sky+garden+[[72,26],[170,46],[284,46]].map(([x,r])=>oval(x,425,r,6,'#91cf75')).join('')),
    'seesaw/hana':hana,
    'seesaw/dai':svg(84,60,3.3,
      path('#3597cc','M34 5Q42-2 50 5L81 49Q85 58 74 58H10Q0 58 3 49Z')+
      path('#5cd1dd','M36 7Q42 2 48 7L74 46H8Z','none')+
      oval(42,12,10,10,'#fff8dc',ink)+oval(42,12,4,4,'#5283b8')+
      oval(42,37,6,6,'#247cae')),
    'seesaw/ita':svg(300,24,3.2,
      path('#ffab32','M10 5H290Q298 5 298 12T290 19H10Q2 19 2 12T10 5Z')+
      path('#ffda50','M10 7H290Q296 7 296 12H4Q4 7 10 7','none')+
      path('none','M15 9H41M48 9H51M253 9H283','#fff2a3')+oval(150,12,9.8,9.8,'#ff7357',ink)+oval(150,12,4,4,cream))
  };

  // 左右の足と顔の基準点は喜んだときも固定。
  function animal(id,size,c,belly,head,joy) {
    const line = [6,4.5,3][size], r = [5.8,5,4.5][size];
    const eye = (x,y) => joy
      ? path('none',`M${x-6} ${y+1}q6-10 12 0`)
      : oval(x,y,r,r*1.28,ink)+oval(x-1.3,y-2,r*.35,r*.39,'white');
    const face = (x,y) => both(eye(x,y)+oval(x-9,y+12,8,4.8,pink));
    const smile = y => at(60,y,1,joy
      ? path('#ed6871','M-10 0Q0 3 10 0C9 17-9 17-10 0Z')
      : path('none','M-7 0Q0 8 7 0'));
    const muzzle = y => at(60,y,1,oval(0,3,21,14,cream)+
      path(ink,'M-6-4Q0-7 6-4Q7-1 0 3Q-7-1-6-4','none')+
      (joy?smileLocal():path('none','M-10 5Q-5 10 0 4Q5 10 10 5')));
    function smileLocal() { return path('#ff7972','M-7 4Q0 6 7 4Q5 19-5 13Q-7 10-7 4Z'); }
    const wide = size===2, chick = id==='hiyoko';
    const arm = both(path(c,joy
      ? 'M37 91C24 90 16 60 7 69C-4 80 12 105 32 111Z'
      : wide?'M30 75C4 83 1 115 18 114Q30 114 33 94Z'
      :'M38 81C14 85 6 109 19 112Q32 116 41 95Z'));
    const body = oval(60,wide?91:96,wide?40:31,wide?35:29,c,ink)+
      oval(60,wide?100:104,wide?26:20,wide?22:17,belly);
    const foot = both(oval(wide?35:39,117,wide?18:14,13-line/2,chick?'#ffac37':c,ink));
    const drawing = head({face,eye,smile,muzzle,joy,c});
    art['seesaw/'+id+(joy?'_a':'')] = svg(120,130,line,arm+body+foot+drawing);
  }
  for (const joy of [false,true]) {
    const draw = (...args) => animal(...args,joy);
    draw('zou',2,'#79c4ed','#baebfa',({c,face}) =>
      both(oval(24,47,22,34,c,ink)+oval(23,48,14,24,'#b7def7'))+
      oval(60,46,40,43,c,ink)+path('none','M44 15Q49 11 56 11','#c4f5ff')+
      face(42,46)+path('#973e57','M42 66Q57 74 72 67Q60 95 42 66Z')+
      path(c,joy?'M50 61C48 99 104 97 102 61Q96 55 87 60C89 77 70 79 70 61':
        'M50 61L51 86C52 112 89 107 88 87Q82 82 74 86Q68 94 69 81L70 61')+
      path('none','M57 69H63M58 76H63','#427ca8'));
    draw('kaba',2,'#b29bdf','#d7c8f7',({c,face}) =>
      both(oval(24,21,13,14,c,ink)+oval(24,21,7,8,'#faadc2'))+
      oval(60,47,45,44,c,ink)+face(39,36)+
      path('#dfb8e1','M60 52C87 42 115 49 115 71C115 95 88 96 60 96S5 95 5 71C5 49 33 42 60 52Z')+
      both(oval(39,63,5,4,'#795d90'))+
      path(joy?'#f47581':'none',joy?'M31 75Q60 81 89 75Q60 108 31 75Z':'M31 75Q60 88 89 75')+
      both(path('white','M40 79V86Q46 90 51 87V81Z')));
    draw('kuma',2,'#ce854d','#ffdc9f',({c,face,muzzle}) =>
      both(oval(22,23,19,19,c,ink)+oval(22,23,11,11,'#ffcf94'))+
      oval(60,51,52,43,c,ink)+face(38,46)+muzzle(65));
    draw('usagi',1,'#fffaf0','#ffdfdb',({c,face,smile}) =>
      both(joy?path(c,'M34 56C-14 15 16-24 48 37L53 52Z')+
        path('#ffabc0','M36 42C2 4 24-6 43 40Z','none'):
        oval(38,33,14,30,c,ink)+oval(38,32,7,21,'#ffabc0'))+
      oval(60,70,48,32,c,ink)+face(40,66)+oval(60,71,4,3,'#bc6273')+smile(79));
    draw('neko',1,'#ffb347',cream,({c,face,muzzle}) =>
      path(c,'M14 48L16 12Q17 5 24 9L44 24Q60 20 76 24L96 9Q103 5 104 12L106 48C122 80 98 96 60 96S-2 80 14 48Z')+
      both(path('#ff8b83','M23 36L24 19L37 29Z','none')+
        path('none','M5 63L21 66M7 80L22 75'))+
      path('none','M60 26V38M46 27L48 34M74 27L72 34','#dd7635')+face(39,55)+muzzle(72));
    draw('inu',1,'#fff2cd','#ffdb9f',({c,face,muzzle}) =>
      oval(60,54,45,43,c,ink)+oval(40,50,16,20,'#e8a45e')+
      both(path('#a96040',joy?'M36 19C5-3-5 49 10 53Q23 55 36 19Z':
        'M36 19C11 9-6 65 10 73Q31 81 36 19Z'))+face(41,52)+muzzle(70));
    draw('hiyoko',0,'#ffdb45','#fff197',({c,face}) =>
      path(c,'M46 25Q30 2 56 13Q71-6 69 20C129 28 135 101 60 101C-13 101-12 37 46 25Z')+
      face(38,56)+path('#ff9432',joy?'M45 71Q60 53 75 71Q60 101 45 71Z':'M45 71Q60 53 75 71Q60 85 45 71Z'));
    draw('nezumi',0,'#adbce3','#edf3ff',({c,face,smile}) =>
      both(oval(28,31,24,25,c,ink)+oval(28,31,15,16,'#ffb2bf'))+
      oval(60,64,45,37,c,ink)+face(40,59)+oval(60,68,7,5,ink)+smile(77));
    draw('kaeru',0,'#73da85','#edffbf',({c,eye}) =>
      path(c,'M16 48C8 7 45 0 60 23C75 0 112 7 104 48C133 81 98 100 60 100S-13 81 16 48Z')+
      both(oval(37,37,15,17,'#fff')+eye(37,37)+oval(24,65,9,5,pink))+
      path(joy?'#ff8189':'none',joy?'M31 65Q60 71 89 65Q60 112 31 65Z':'M31 65Q60 89 89 65'));
  }
  window.ART = Object.assign(window.ART || {},art);
})();
