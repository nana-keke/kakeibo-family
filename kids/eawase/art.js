(() => {
  const ink = '#293953', cream = '#fff6db', pink = '#ff9189';
  const svg = (w,h,body,line=3) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
      <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`;
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const rect = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
  const pair = (b,w=80) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const star = (x,y,k,c) => at(x,y,p('M0-12L4-4L13-3L6 3L8 12L0 8L-8 12L-6 3L-13-3L-4-4Z',c,'none'),k);
  const leaf = (x,y,k,r,c) => at(x,y,p('M0 0Q-15-12 0-26Q15-12 0 0',c,'none')+p('M0 0V-13','none','#368e82'),k,r);
  const flower = (x,y,k,c='#fffef2') => at(x,y,
    repeat(5,i=>at(0,0,e(0,-6,4.4,5,c),1,72*i))+e(0,0,4,4,'#ffb536'),k);
  const sprig = pair(leaf(47,31,.8,-58,'#9ceb98')+leaf(48,31,.72,-23,'#e1faaf')+
    star(22,42,.52,'#fff4ae')+e(23,21,2,2,'white'),96);
  const plate = c => rect(2,2,92,142,13,c,ink);
  const back = plate('#258e97')+rect(4,4,88,134,11,'#49c6bc')+
    rect(9,9,78,123,8,'none','#dbffdb')+sprig+at(96,142,sprig,1,180)+
    e(48,71,26,26,'#218c91')+e(48,69,26,26,'#fff7d8')+
    star(48,69,1.58,'#ffac35')+star(48,67,1.45,'#ffdb54')+
    pair(e(17,71,2,2,'#fffac6')+e(21,89,2,2,'white')+e(21,53,2,2,'white'),96);
  const front = plate('#edcf96')+rect(4,4,88,135,11,'#fffefa')+
    `<g stroke-width="1.6">${rect(8,8,80,126,8,'none','#efce8c')}</g>`;

  // 顔のパーツを共有し、そろった時だけ目と口を笑顔にする。
  const animals = {
    inu: ['#8ae0fa','#f7bd6d','#914e37'],
    neko: ['#ffdc74','#ff983e','#ae5430'],
    usagi: ['#fda8cd','#fffaf3','#ff9da9'],
    kuma: ['#9ce6ae','#bb754b','#804434'],
    panda: ['#cbb2ff','#fffdf6','#37445b'],
    buta: ['#84e6df','#ffb4b7','#f57688'],
    kaeru: ['#ffb68c','#8ddb69','#57ae67'],
    hiyoko: ['#99bcff','#ffdc49','#ff923b']
  };
  function head(id,happy) {
    const [,fur,accent] = animals[id];
    let ears='', face=e(40,44,32,27,fur,ink), detail='', mouth='';
    let x=27, y=42;
    const muzzle = e(40,53,15,11,cream);
    const nose = p('M35 48Q40 46 45 48Q45 52 40 53Q35 52 35 48',ink,'none');
    const smile = happy ? p('M33 54Q40 56 47 54C46 65 34 65 33 54Z','#ff8482') :
      p('M40 52Q36 59 32 54M40 52Q44 59 48 54');
    switch(id) {
      case 'inu':
        detail=pair(p('M17 23C10 21 1 35 3 49C5 60 16 56 18 45L22 28Q23 23 17 23Z',accent))+
          p('M34 49Q35 32 40 32Q45 32 46 49',cream,'none');
        mouth=muzzle+nose+smile;
        break;
      case 'neko':
        face=p('M10 37L11 14Q12 9 17 12L30 21Q40 18 50 21L63 12Q68 9 69 14L70 37C82 80-2 80 10 37Z',fur);
        detail=pair(p('M16 30L16 18L25 24Z','#ffbeb0','none')+
          p('M3 48L14 50M5 57L15 55','none')+p('M28 23L33 22Q34 39 28 23',accent,'none'))+
          p('M37 21H43Q40 40 37 21',accent,'none');
        mouth=muzzle+nose+smile;
        break;
      case 'usagi':
        face=p('M19 29C1-5 28-9 34 24Q40 23 46 24C52-9 79-5 61 29C83 47 69 71 40 71C11 71-3 47 19 29Z',fur);
        detail=pair(at(23,17,e(0,0,3.6,10,accent),1,-20));
        mouth=nose+smile;
        break;
      case 'kuma':
      case 'panda':
        ears=pair(e(17,23,13,13,id==='panda'?accent:fur,ink)+
          (id==='kuma'?e(17,23,7,7,accent):''));
        if(id==='panda') detail=pair(at(25,42,e(0,0,10,13,accent),1,32));
        mouth=(id==='kuma'?muzzle:'')+nose+smile;
        break;
      case 'buta':
        ears=pair(p('M13 40Q-5 6 10 12L31 22Z',accent));
        mouth=p('M34 60Q40 67 46 60')+e(40,52,13,9,accent,ink)+pair(e(35,52,2,3,ink));
        y=39;
        break;
      case 'kaeru':
        x=23; y=30;
        face=p('M8 40C2 18 24 9 34 24H46C56 9 78 18 72 40C88 81-8 81 8 40Z',fur);
        detail=pair(e(23,31,10,10,'#fffefa'))+e(40,56,23,11,'#ddf79f');
        mouth=p(happy?'M25 49Q40 53 55 49C51 65 29 65 25 49Z':'M25 49Q40 61 55 49',happy?'#ff8585':'none');
        break;
      case 'hiyoko':
        face=p('M32 17C20 6 36 3 41 14C51 1 58 12 49 18C78 24 84 72 40 72C-4 72 2 22 32 17Z',fur);
        mouth=p('M29 51Q40 40 51 51Q40 64 29 51Z',accent)+p('M32 52H48');
        break;
    }
    const eyeColor=id==='panda'?'white':ink;
    const eye=happy ? p('M-5 1Q0-7 5 1','none',eyeColor) :
      e(0,0,3.8,5,eyeColor)+e(-1,-1.8,1.4,1.5,id==='panda'?ink:'white');
    return ears+face+detail+pair(e(20,id==='kaeru'?44:52,5.3,3.3,id==='buta'?'#f57277':pink))+
      pair(at(x,y,eye))+mouth;
  }
  function friend(id) {
    const [,fur,accent]=animals[id], chick=id==='hiyoko', panda=id==='panda';
    const paw=panda||chick?accent:fur;
    const arm=p('M41 89C25 87 23 63 10 67C-6 72 12 104 35 108Z',panda?accent:fur);
    const feet=pair(at(40,127,e(0,0,15,10,paw,ink),1,-17),120);
    return pair(arm,120)+e(60,101,29,30,fur,ink)+e(60,108,20,19,cream)+feet+
      at(7.2,0,`<g stroke-width="2.6">${head(id,true)}</g>`,1.32);
  }

  const crown = p('M-58 0Q-70-30-40-40Q-24-85 9-58Q41-67 45-30Q77-6 46 16Q20 33 0 19Q-39 38-58 0Z','#499f78','none')+
    p('M-58-7Q-66-34-40-40Q-24-85 9-58Q41-67 45-30Q60-6 28 0Q8 17-9 3Q-41 19-58-7Z','#78c970','none')+
    e(-23,-29,7,4,'#bfe97a')+e(-10,-37,4,3,'#bfe97a');
  const tree = p('M-17 0Q-9-34-13-93H13Q8-31 18 0Z','#ac7654','#785752')+
    p('M-6-22L-5-55M5-39L6-12','none','#cc9261')+at(0,-95,crown);
  const meadow = rect(0,0,375,667,0,'#b6ebff')+
    p('M82 67Q68 46 99 44Q113 7 144 34Q168 29 175 53Q194 53 191 67Z','#fffef2','none')+
    p('M0 110Q117 46 204 100Q302 34 375 82V667H0Z','#83cd97','none')+
    at(76,156,tree,.72)+at(293,143,tree,.64)+at(15,180,tree,1.45)+at(363,181,tree,1.4)+
    p('M0 159Q88 121 180 144Q310 164 375 128V667H0Z','#bce87e','none')+
    at(94,-22,crown,.95)+at(273,-26,crown,1.1)+
    repeat(9,i=>at(12+i*44,171+i%3*13,p('M-8-5L0 1L5-9','none','#87c966')))+
    flower(54,192,.8)+flower(73,181,.53,'#ff9fa3')+flower(314,164,.76);
  const table = e(188,489,232,39,'#94cf68')+
    rect(-20,103,415,397,16,'#c07b4d','#755447')+
    rect(-20,94,415,385,14,'#ffda96','#755447')+
    p('M0 100H375','none','#fff0bb')+
    repeat(4,i=>at(0,123+95*i,
      p('M0 0Q64-5 127-2T278-3T390-4M19 38Q49 34 84 37M230 58Q263 56 311 59T391 57','none','#f6c886')+
      e(i%2?16:357,17,13,4,'none','#f6c886')))+
    p('M0 289H375M0 474H375','none','#ecb87c')+
    p('M0 293H375M0 470H375','none','#ffe6ae')+
    repeat(6,i=>e(26+64*i,489,13,1.8,'#a36449'));
  const grass = repeat(10,i=>at(10+i*40,650+i%3*6,p('M-6-4L0 1L5-7','none','#8ac962')))+
    flower(22,569,.9)+flower(42,548,.54,'#ff9393')+flower(351,585,1)+flower(332,562,.6,'#ff9494')+
    flower(126,655,.65)+flower(247,652,.73,'#fff9ac');
  const rug = rect(-8,217,391,435,23,'#98c965')+
    rect(-8,209,391,435,23,'#fff3d6','#d47a65')+
    `<g opacity=".28">${repeat(6,i=>rect(7+i*68,211,34,431,0,'#ff7a78'))+
      repeat(7,i=>rect(0,220+i*65,375,32,0,'#ff7a78'))}</g>`+
    '<path d="M0 218H375M0 635H375" stroke="#ef8b76" stroke-dasharray="7 7"/>';
  const rice = p('M-22 8Q-23 3-9-17Q0-29 10-16Q29 9 19 14Q13 19-15 16Q-23 15-22 8Z','#fffefa')+
    rect(-9,1,18,16,2,'#384f5d')+p('M-8-6l2-2M5-9l2 2','none','#e6d6bf');
  const berry = p('M-12 0C-13-13 13-13 12 0Q0 28-12 0Z','#ff6162')+
    p('M0-6L-9-11L-2-10L1-15L4-10L9-11Z','#61b965','#468363')+pair(e(-4,1,1.2,2,'#ffeb96'),0);
  const lunch = at(138,242,e(0,8,80,39,'#e7ab84')+
    rect(-75,-30,150,69,19,'#e86256',ink)+rect(-75,-37,150,66,18,'#ff9980',ink)+
    rect(-68,-30,136,52,13,'#8ac958')+
    at(-42,-5,rice,1,-7)+at(4,-4,rice,1,7)+
    at(47,-16,rect(-17,-9,34,18,6,'#ffcf44',ink)+p('M-10-3H4','none',cream),1,8)+
    e(42,9,10,10,'#ff564d',ink)+e(39,6,3,2,'#ffce9f')+e(58,9,8,9,'#55ab65',ink),1,-5)+
    at(273,251,e(0,5,44,31,'#dfab88')+e(0,0,44,31,'#73c9ce',ink)+e(0,-3,38,24,'#fffdf1')+
      at(-17,-5,berry,1,-14)+at(13,-7,berry,1,19)+at(1,9,berry,.96,-7),1,9);
  const party = repeat(3,i=>e(85+i*102,422,34,6,'#e6a286'))+
    star(63,302,.8,'#ffae25')+star(319,307,.72,'#ffae25')+
    star(185,167,1,'#ffbf24')+pair(p('M136 177l-7-11M159 159l-2-11','none','#ff855f'),375);

  window.ART = Object.assign(window.ART || {}, {
    'eawase/bg': svg(375,667,meadow+table+grass),
    'eawase/bg_goal': svg(375,667,meadow+rug+lunch+party+grass,2.6),
    'eawase/ura': svg(96,146,back),
    'eawase/omote': svg(96,146,front),
    ...Object.fromEntries(Object.entries(animals).flatMap(([id,[color]])=>[
      ['eawase/kao_'+id,svg(80,80,e(40,40,40,40,color)+head(id,false),2.6)],
      ['eawase/'+id+'_a',svg(120,140,friend(id),3.4)]
    ]))
  });
})();
