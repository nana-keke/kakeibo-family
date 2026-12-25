(() => {
  const ink = '#293953', cream = '#fff4d9';
  const svg = (w,h,body,line=3.6) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const scene = body => svg(375,667,body,3);
  const p = (d,c='none',s=ink,w=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const r = (x,y,w,h,c,rx=0,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const both = b => b + `<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const join = (a,f) => a.map(f).join('');
  const star = (x,y,k) => at(x,y,p('M0-12Q2-1 9 0Q1 2 0 12Q-2 2-9 0Q-2-1 0-12','#fff5ac','none'),k);
  const lantern = (x,y,k,gold) => at(x,y,
    p('M0-23V-51','none',ink,3)+
    `<g opacity=".13">${e(0,0,38,40,'#ffcb71')}${e(0,0,29,32,'#fff2af')}</g>`+
    r(-10,-27,20,54,ink,4)+e(0,0,20,24,gold?'#ffa943':'#f45748',ink)+
    e(-2,-2,15,20,gold?'#ffe990':'#ff9961')+
    p('M-16-12Q0-8 16-12M-19-1Q0 3 19-1M-17 10Q0 14 17 10','none',gold?'#fdb440':'#f26a48',2)+
    e(-8,-8,3,6,'#fff5bb'),k);
  const night = r(0,0,375,667,'#303866')+
    p('M0 110Q190 44 375 110V360H0Z','#454d88','none')+
    p('M0 179Q190 133 375 179V360H0Z','#6865a0','none')+
    join([[55,113],[105,142],[159,108],[247,145],[301,121],[331,70],[131,47],[216,29],[28,61],[192,167]],([x,y],i)=>star(x,y,.35+i%3*.23));
  const lights = join([0,1,2,3,4,5,6,7,8],i=>at(i*47,0,
    r(-20,196,40,96,'#ffcb84',5)+r(-17,204,34,48,'#ffe6a2',4)+
    r(-23,172,46,29,i%2?'#bd6579':'#488f9c',7)+e(0,190,5,5,'#fff4ac')));
  const curtain = r(0,0,375,16,'#ad354b')+join([0,75,150,225,300],x=>at(x,0,
    p('M0-5H75V78Q39 96 0 78Z','#bf3752')+
    p('M2-4H73V70Q36 86 2 70Z','#f55555','none')+
    p('M4 63Q38 78 71 63','none','#ffcf87',4)+
    p('M10 0L8 41Q16 30 16 0','#ff7970','none')));
  // Central octopus crest on the stall curtain.
  const crest = at(187.5,35,
    e(0,0,27,27,'#fff2be')+
    p('M-16 4C-20-26 20-26 16 4Q27 7 18 13Q13 15 10 10Q6 22 0 12Q-6 22-10 10Q-13 16-19 13Q-26 6-16 4','#ed564f','none')+
    e(-7,-3,2.4,3,ink)+e(7,-3,2.4,3,ink)+e(0,4,6,4,'#ffc184')+e(0,4,3,2,'#9e3940'));
  const bg = scene(night+lights+
    join([29,108,267,346],(x,i)=>lantern(x,i===1||i===2?115:129,(i===1||i===2) ? .77 : 1.05,i===1||i===2))+
    curtain+crest);
  const hole = (x,y) => at(x,y,
    e(0,1,46,46,'#8996a9')+e(0,-1,46,46,'#202b40')+e(0,3,42,40,'#354258')+
    p('M-35 15Q-30 28-19 32','none','#536077',3));
  const dai = scene(
    r(-3,271.5,381,400,'#ed9c56',0,'#984a36')+r(0,274,375,8,'#ffd18a')+
    p('M0 347H375M0 452H375M0 570H375','none','#c47143',3)+
    p('M0 350H375M0 455H375M0 573H375M27 290H102M287 290H340M12 617H90M246 643H362M47 655H119M300 598H375','none','#ffbc75',4)+
    r(35,313,306,251,'#c87843',26)+r(37.5,313,300,245,'#354157',20,ink)+
    r(37.5,301.5,300,244,'#647388',19,ink)+
    p('M45 325Q45 309 60 309H315','none','#a2b1c0',4)+
    p('M52 533H316Q328 533 330 521','none','#49566e',4)+
    join([370,480],y=>join([93,187,281],x=>hole(x,y)))+
    join([56,319],x=>join([316,536],y=>e(x,y,4,4,'#39485c')+e(x-1,y-1,2,2,'#b8c3cc'))));
  const stall = at(187,190,
    r(-101,17,202,101,'#a1544e',3,ink)+r(-90,26,180,70,'#ffdc94')+
    r(-82,40,164,45,'#ffefb4',6)+r(-109,89,218,32,'#ce7051',5,ink)+
    p('M-120 14L-91-25H91L120 14Z','#ed5557')+
    join([-100,-60,-20,20,60,100],(x,i)=>at(x,14,p('M-20 0H20V10Q0 26-20 10Z',i%2?'#fff0bf':'#fa6960')))+
    join([-65,-39,-13,13,39,65],x=>e(x,79,12,10,'#c97b41','#914833'))+
    lantern(-94,53,.68,false)+lantern(94,53,.68,false));
  const bgGoal = scene(night+lights+r(0,285,375,382,'#f6bd84')+
    p('M0 332Q182 297 375 332V667H0Z','#ffda9d','none')+stall+
    p('M-5 1Q188 144 380 1','none',ink,4)+
    join([25,89,154,221,286,350],(x,i)=>lantern(x,[62,96,113,113,96,62][i],.86,i%2))+
    join([[48,216],[314,162],[145,265],[232,282],[37,290],[335,260]],([x,y])=>star(x,y,.9))+
    join([87,187,288],x=>e(x,423,44,7,'#e7a675'))+
    join([[47,466],[331,494],[29,583],[298,658],[91,529],[306,368]],([x,y])=>e(x,y,16,4,'#f5bc81')+e(x+20,y-7,5,2,'#f5bc81')));
  const sauce =
    p('M9 34C16 10 34 5 47 6Q75 7 81 34C83 45 74 46 70 39C65 32 59 36 53 39Q46 44 38 38C32 34 26 35 23 42C17 52 6 46 9 34','#853933','#6d3028',2.5)+
    p('M15 33Q24 27 31 17M28 33Q40 25 46 12M45 34Q55 27 61 17M61 31L72 25','none','#fff1b6',5)+
    p('M24 18Q33 18 35 12L41 18Q36 25 27 24ZM49 24L54 16Q62 22 69 18L66 26Q58 29 49 24','#ffa477','#d17746',1.4)+
    p('M20 27l4 1M39 29l2 2M49 13l-3 3M56 31l4-1M68 21l2 3M33 13l2 1','none','#589739',3.8);

  const ball = stage => {
    const [base,light] = [['#edc77e','#fff5cd'],['#e09945','#ffd781'],['#bc5726','#f69a36'],['#bc5726','#ffa43e']][stage];
    return e(45,45,42,42,base,ink)+e(42,40,37,35,light)+
      (stage===0 ?
        p('M13 44Q21 26 37 34T66 26Q73 24 76 33Q72 47 55 49Q36 53 22 57Z','#ffe7a7','none')+
        p('M33 45C46 41 45 20 61 20C77 20 76 39 67 40Q60 41 60 34Q52 56 33 55Z','#ee5950','#ae4242',2.6)+
        e(53,39,4,4,'#ffc7ac')+e(46,47,3.5,3.5,'#ffc7ac')+
        p('M14 52Q23 41 37 49T62 51Q71 46 76 55Q64 75 40 74Q19 71 14 52','#fff5cd','none')+
        p('M19 51Q24 45 36 50T59 53','none','#ffdf9b',3)+e(28,62,4,3,'#f4d797')+e(66,59,2,2,'#edc986')
      : join([[20,46,4],[33,20,3],[60,24,6],[69,41,3],[32,64,5],[56,68,3],[45,35,2]],([x,y,a])=>
          e(x,y,a,a*.74,stage===1?'#edb45c':'#da702a')))+
      (stage===3 ? sauce+e(30,52,4,5,ink)+e(60,52,4,5,ink)+
        e(20,59,6,4,'#ff7960')+e(70,59,6,4,'#ff7960')+
        p('M38 58Q45 68 52 58','none',ink,3.5)+e(20,22,4,2,'#ffdcaa')
      : p('M16 33Q18 25 26 20','none','#fffbe2',5)+e(32,16,3,2.5,'#fffbe2'));
  };
  const fune = svg(100,60,
    p('M2 25Q50 4 98 25L90 39H10Z','#dc8f4f')+
    join([3,33,63],x=>at(x,1,ball(3),.38))+
    p('M2 26Q50 43 98 26L83 52Q50 62 17 52Z','#ffc778')+
    p('M10 32Q50 46 90 32','none','#fff1bc',4)+
    p('M23 47Q44 52 59 49M70 47L79 45','none','#e79447',2.5));

  // Fur, inner ear, happi, lapel.
  const colors = {
    kuma:['#c78953','#80493b','#269cbe','#154f87'],
    usagi:['#fff9ef','#ff9da9','#fc6682','#ae375e'],
    tanuki:['#bd8059','#794739','#45b892','#186767'],
    neko:['#ffbc5b','#ff907c','#6379d4','#37448e'],
    penguin:['#405982','#ffb338','#e96749','#98354b'],
    buta:['#ffb4b2','#ed7983','#48b4b3','#256589']
  };
  function guest(id,happy) {
    const [fur,inside,coat,trim] = colors[id];
    const bird = id==='penguin', pig = id==='buta', cat = id==='neko', raccoon = id==='tanuki';
    const paw = bird ? '#ffbb43' : fur;
    const body = both(e(39,130,16,8,paw,ink))+
      p('M28 82Q8 85 8 111L24 116L24 128Q60 136 96 128V116L112 111Q112 85 92 82Z',coat,ink,4)+
      p('M37 88L60 130L83 88',cream)+
      p('M37 90L56 128M83 90L64 128','none',trim,10)+
      both(p('M15 98L26 103M14 105L24 110','none',cream,3));
    const ear = bird ? '' : both(
      id==='usagi' ? p('M29 43C3-4 40-16 45 35Z',fur,ink,4)+p('M33 33Q24 9 33 12Q38 13 39 34Z',inside,'none') :
      cat ? p('M15 53L16 14Q17 8 23 12L51 32Z',fur,ink,4)+p('M22 38V20L38 32Z',inside,'none') :
      pig ? p('M43 32Q25 6 9 29Q4 36 17 50Z',fur,ink,4)+p('M17 42Q12 27 29 28Z',inside,'none') :
      e(28,32,17,17,fur,ink)+e(28,32,10,10,inside));
    const head = p('M10 65C10 36 30 23 60 23S110 36 110 65C110 88 89 96 60 96S10 88 10 65Z',fur,ink,4);
    const mask = bird ? p('M18 67C18 43 45 34 60 54C75 34 102 43 102 67C102 85 82 93 60 93S18 85 18 67',cream,'none') :
      raccoon ? e(60,76,41,17,cream)+both(p('M17 67Q33 42 53 56Q61 70 37 78Q21 80 17 67','#664039','none')) :
      cat ? p('M25 81Q43 81 52 61Q60 49 68 61Q77 81 95 81Q87 93 60 93T25 81',cream,'none')+
        both(p('M13 58L25 62L12 65M15 71L26 71L18 76','#d97832','none')) :
      id==='kuma' ? e(60,76,23,16,'#ffe2ad') : '';
    const band = p('M17 43Q21 34 29 31Q60 21 91 31Q99 34 103 43Q60 33 17 43Z','#fffcdf',ink,2.6)+
      p('M24 37Q60 26 96 37','none',coat,3.5)+e(60,33,7,7,'#fffbe2',ink)+e(60,33,4,4,coat);
    const eyes = both((happy ? p('M30 64Q38 51 46 64','none',ink,5) :
      e(39,61,5.6,7.4,ink)+e(37.5,58,2,2,'#fff'))+e(28,74,8,5,'#ff8b83'));
    const mouth = happy ?
      p('M48 74Q60 77 72 74C72 95 48 95 48 74Z','#732f41',ink,3)+
      p('M53 84Q60 78 67 84Q60 91 53 84','#ff8590','none') :
      p('M52 76Q60 86 68 76','none',ink,3.6);
    const nose = bird ? p('M48 69Q60 58 72 69Q60 80 48 69Z',paw,ink,2.6) :
      pig ? e(60,67,13,8,'#fa8595',ink)+both(e(55,67,2,3,ink)) :
      e(60,68,cat?4.5:5.5,3.8,cat?'#aa5051':ink);
    const hands = both(happy ? e(25,119,11,11,fur,ink) : e(30,99,11,12,fur,ink));
    return svg(120,140,body+ear+head+mask+band+eyes+mouth+nose+hands);
  }
  const animals = {};
  for (const id of Object.keys(colors)) {
    animals['takoyaki/'+id] = guest(id,false);
    animals['takoyaki/'+id+'_a'] = guest(id,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'takoyaki/bg':bg, 'takoyaki/bg_goal':bgGoal, 'takoyaki/dai':dai,
    'takoyaki/t_nama':svg(90,90,ball(0)), 'takoyaki/t_han':svg(90,90,ball(1)),
    'takoyaki/t_yaki':svg(90,90,ball(2)), 'takoyaki/t_sauce':svg(90,90,ball(3)),
    'takoyaki/fune':fune, ...animals
  });
})();

