(() => {
  const ink = '#293953', white = '#fffef8';
  const svg = (body,w=170,h=160,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const scene = body => svg(body,375,667,2.6);
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`;
  const flat = (d,c) => p(d,c,'none');
  const o = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const rect = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const eye = (x,y) => o(x,y,5.4,6.8,ink)+o(x-1.5,y-2.5,1.9,2,'white');
  const food = {
    u_ume: p('M5 31C4 14 16 5 29 8C48 1 60 21 54 38C48 60 7 59 5 31Z','#e83e58')
      +flat('M8 31Q9 11 28 11Q44 6 50 21C47 42 19 49 8 31','#ff6868')
      +p('M16 23Q18 18 24 18','none','#ffe4bf')+p('M35 44Q42 43 45 37','none','#b82d50'),
    u_sake: p('M5 36L13 19L24 17L30 8L46 13L55 30L49 47L31 53L11 48Z','#f57445')
      +p('M10 35L23 21L35 19L43 11M17 48L28 34L42 30L51 21M35 49L42 42L51 40','none','#ffcf91'),
    u_tamago: p('M5 23L29 9L54 19V41L30 53L5 44Z','#f7ae32')
      +p('M5 23L29 9L54 19L30 33Z','#ffed73')+p('M30 33V52')
      +p('M13 34L22 37M13 40L20 42','none','#fff399'),
    u_edamame: p('M6 36Q6 21 22 20C30 0 56 7 53 25Q53 35 40 38C33 58 5 56 6 36Z','#64bc51')
      +p('M22 20Q36 19 40 38')+p('M14 34Q15 29 21 29M32 18L37 16','none','#e5ff92'),
    u_corn: p('M16 25L18 11Q31 3 43 11L44 27Z','#ffca31')
      +p('M7 24Q17 19 30 27L31 49Q19 57 7 46Z','#ffe258')
      +p('M30 27Q43 18 54 24L52 45Q42 55 30 49Z','#ffc32a')
      +p('M14 30L20 31M38 31L45 29M25 15L31 14','none','#fffac1')
  };
  const art = {};
  for (const [key,b] of Object.entries(food)) art[key]=svg(b,60,60,3.8);
  // The filling is centred at (85,51). Leave the band below it for the smile.
  const rice = [
    'M7 109Q1 97 9 87Q5 74 17 65Q15 52 30 46Q34 32 48 32Q55 19 70 24Q84 13 98 22Q113 17 122 31Q140 30 143 46Q159 50 156 66Q169 74 162 89Q170 100 163 112',
    'M7 109Q3 98 12 85Q11 75 21 65L38 41Q42 32 52 31Q59 20 71 20Q84 14 98 19Q112 17 122 31L145 57Q158 71 158 84Q168 99 163 112',
    'M7 109Q7 95 19 79L55 28Q68 10 85 11Q103 10 115 28L151 79Q163 97 163 112',
    'M7 109Q8 98 17 84L58 25Q70 8 85 8Q100 8 112 25L153 84Q163 99 163 112'
  ];
  rice.forEach((d,i) => {
    art['g_'+i]=svg(p(d+'C166 137 149 150 125 150H45C20 150 2 135 7 109Z',white)
      +flat('M9 111Q16 136 47 136H121Q153 136 161 108Q164 148 125 148H45Q6 148 9 111','#dce8ef')
      +pair(p('M27 94q-4 1-4 6M37 74q-1-4 4-6M41 118q4 5 9 1M57 39q-4 0-5 5','none','#e1e9ec'),170)
      +p('M75 128q5 3 8-1M108 111q4 0 5-5M45 94q3 5 7 2','none','#e1e9ec'));
  });
  art.nori=svg(p('M54 112Q54 106 60 106H110Q116 106 116 112V150H54Z','#265455')
    +flat('M56 134Q86 140 114 134V148H56Z','#1d4048')
    +p('M64 125V115H79M89 115H92','none','#53877b'));
  art.kao=svg(pair(eye(58,82)+o(44,93,10,5.5,'#ffaaa1'),170)+p('M75 88Q85 101 95 88'));
  art.te=svg('<g transform="translate(15 0) scale(.78 1)">'+
    p('M22 113C12 98 11 73 19 49L28 25C33 14 44 15 46 24L51 13C57 2 71 7 69 19L65 32C73 21 86 28 82 42L71 72C84 59 96 72 88 86L77 105Q69 119 54 124Z','#fffcf2')
    +flat('M20 54Q13 98 51 106Q69 110 86 85Q73 116 54 122L24 112Q11 91 20 54','#d3e6f2')
    +p('M46 24L37 49M65 32L55 57M71 72Q58 81 57 91')
    +p('M18 103L62 116Q68 118 66 126L62 139Q60 146 52 144L12 132Q5 130 7 123L10 110Q12 102 18 103Z','#40bfb6')
    +p('M21 113L18 123M33 117L30 127M45 121L42 131M56 124L53 134','none','#a7f4d8')+'</g>',96,150,3.8);

  const animals = {
    kuma:['#c7824e','#864b3c','#ffe0ac'],
    usagi:['#fffaf4','#ffabae','#fffaf4'],
    buta:['#ffb7b2','#ef7882','#ffd8c8'],
    neko:['#ffbe62','#da7036','#fff6da'],
    tanuki:['#b98768','#604354','#ffedc7'],
    risu:['#ec9957','#ab5434','#fff0ce']
  };
  for(const [id,[fur,dark,cream]] of Object.entries(animals)){
    const ears = {
      kuma:o(26,32,17,17,fur,ink)+o(26,32,10,10,dark),
      usagi:p('M32 40C18 -5 49 -13 51 37Z',fur)+o(39,23,5,14,dark),
      buta:p('M18 47Q2 43 10 25Q15 15 37 29Z',fur)+flat('M15 39Q10 19 30 30Z',dark),
      neko:p('M12 51L15 14Q17 8 24 13L47 31Z',fur)+flat('M20 39L21 20L36 32Z','#ff9184'),
      tanuki:o(25,30,15,16,dark,ink)+o(25,31,8,9,'#e9b998'),
      risu:p('M16 48Q10 27 24 12Q43 16 43 38Z',fur)+o(27,31,7,10,dark)
    }[id];
    const markings = {
      kuma:o(60,68,21,14,cream),
      usagi:'',
      buta:'',
      neko:pair(p('M41 29L44 36','none',dark)+p('M5 59L20 62M7 71L21 68'))+p('M60 27V35','none',dark)+o(60,68,20,14,cream),
      tanuki:pair(o(36,55,21,16,dark)+o(39,54,11,11,cream))+o(60,68,21,14,cream),
      risu:pair(o(36,68,22,14,cream)+p('M47 27L50 36','none',dark))+o(60,68,20,14,cream)+p('M60 26V36','none',dark)
    }[id];
    const body = (id==='risu'?p('M80 127C118 131 127 77 102 77Q78 78 88 99Q103 92 80 113Z',fur):'')
      +p('M25 112Q25 77 60 75Q95 77 95 112Q95 134 60 134Q25 134 25 112Z',fur)
      +o(60,110,26,21,cream)+pair(o(36,128,16,9,fur,ink))
      +pair(ears)
      +p('M10 59C10 33 33 22 60 22C87 22 110 33 110 59C110 81 87 87 60 87C33 87 10 81 10 59Z',fur)
      +markings+pair(o(28,68,9,5,id==='buta'?'#fa7b81':'#ff998b'));
    const nose = id==='buta'?o(60,61,14,8,dark,ink)+pair(o(55,61,2,3,ink)):
      p('M55 59Q60 56 65 59Q60 67 55 59Z',id==='usagi'?'#ef7788':ink);
    for(const happy of [false,true]){
      const face = pair(happy?p('M32 55Q39 43 46 55'):eye(39,52))
        +(happy?at(0,id==='buta'?4:0,p('M49 67Q60 70 71 67C69 82 51 82 49 67Z','#ad4053')+flat('M54 74Q60 70 66 74Q60 80 54 74','#ff9692')):
          at(0,id==='buta'?5:0,p('M52 68Q60 77 68 68')))+nose;
      const paws = pair(happy?p('M23 97C19 106 32 119 44 112C54 104 43 89 33 95Z',fur)
        :p('M26 103C26 115 44 118 48 104C52 89 31 86 26 103Z',fur));
      art[id+(happy?'_a':'')]=svg(body+face+paws,120,140,3.8);
    }
  }

  const cloud = flat('M0 0C-16 0-13-19 3-18C5-43 41-43 44-21C59-26 76 0 56 0Z',white);
  const wood = '#995837';
  const pot = p('M-38 0L-33 41Q0 53 33 41L38 0Z','#e5a45e',wood)
    +p('M-22 8L-20 43M1 9V46M24 8L21 43','none','#bb753e')
    +p('M-36 15Q0 26 36 15M-34 33Q0 44 34 33','none','#725257')
    +o(0,0,38,10,'#ffde8a',wood)
    +p('M-32 0Q-34-9-23-10Q-16-21-6-16Q3-25 13-15Q24-17 27-8Q34-7 32 1Q0 12-32 0Z',white,'#bb8053')
    +'<g stroke-width="5">'+p('M-13-26C-23-37-5-38-13-49M6-30C-4-41 14-44 6-56M22-22C13-31 29-35 22-43','none',white)+'</g>';
  const jar = (x,c) => rect(x,61,30,36,8,'#fff6db',wood)+rect(x-2,56,34,10,4,c,wood)
    +o(x+15,82,8,8,c)+o(x+12,79,2,2,white);
  art.bg=scene(
    rect(0,0,375,667,0,'#ffdfaa')
    +Array.from({length:10},(_,i)=>rect(i*42,0,4,221,2,'#f9ce97')).join('')
    +rect(-8,108,392,130,0,'#cde7d6')
    +p('M0 150H375M0 193H375M45 108V150M135 108V150M225 108V150M315 108V150M90 150V193M180 150V193M270 150V193','none','#fff5cf')
    +rect(115,-12,145,138,10,'#fff6cf',wood)+rect(124,-4,127,118,4,'#8cdbea')
    +at(136,47,cloud,.78)+at(222,68,cloud,.4)
    +flat('M124 85Q151 58 192 88Q226 62 251 80V114H124Z','#91cf85')
    +rect(184,0,7,114,1,'#fff6cf')+rect(124,56,127,7,1,'#fff6cf')
    +rect(108,114,159,13,5,'#eaaa65',wood)
    +jar(30,'#69c7b6')+jar(72,'#fb8171')+at(309,52,pot,.94)
    +pair(rect(-10,98,121,14,5,'#eaaa65',wood),375)
    +pair(rect(-6,99,111,4,2,'#ffda92'),375));

  const saucers = Object.values(food).map((b,i)=>at(77+i*55,504,
    o(1,6,24,10,'#b66e42')+o(0,2,24,11,'#8cd3d5','#456079')
    +o(0,0,23,9,white,'#456079')+at(-16,-23,b,.53))).join('');
  const place = x => at(x,621,o(0,0,39,7,'#a4483e')+
    flat('M-41-1Q-22-15 0-5Q19-15 41-1Q23 9 0 4Q-24 9-41-1','#78ad60')
    +p('M-32-1H32','none','#b7d678'));
  art.dai=scene(
    rect(-6,214,387,460,2,'#e49c5c',wood)+rect(-4,217,383,7,1,'#ffda8f')
    +p('M0 272H375M0 386H375M0 478H375M0 598H375','none','#c77c47')
    +p('M14 242Q56 236 95 241M238 237Q286 242 324 237M346 492L368 490M6 521Q25 516 41 519M110 659Q180 654 223 658','none','#f7bb77')
    +rect(17,263,343,211,31,'#c57a43')
    +rect(16,256,343,213,30,'#da904f',wood)
    +rect(16,249,343,210,30,'#ffda91',wood)
    +p('M23 288Q22 256 51 256H323M24 296V307','none','#fff0b3')
    +p('M45 313Q75 309 119 314M227 277Q260 283 313 277M264 434Q302 429 330 432M45 421L78 423','none','#f3bd72')
    +o(46,279,13,8,'#b47340',wood)+o(46,281,11,5,'#e69b58')
    +o(188,443,82,10,'#edb56b')+saucers
    +rect(30,538,317,112,26,'#b36a41')
    +rect(28,531,319,113,24,'#93394a',ink)
    +rect(28,526,319,111,24,'#fa7656',ink)
    +rect(38,536,299,92,17,'#c95340','#893c3d')
    +rect(41,542,293,84,15,'#e76b4e')
    +p('M48 532H316','none','#ffb278')+[92,187,282].map(place).join(''));

  const flower = (x,y,c,k=1) => at(x,y,
    flat('M-5-5C-6-15 6-15 5-5C16-9 16 5 6 4C14 13 0 16 0 7C-5 17-15 9-7 3C-17 3-14-10-5-5',c)
    +o(0,0,4,4,'#ffc83a'),k);
  const tree = at(0,0,p('M-8 0L-5-68H6L10 0Z','#bd8256','#805652')
    +p('M0-34C-52-23-57-78-34-89C-38-146 35-146 34-88C67-62 35-17 0-34Z','#59b585','#45877a')
    +flat('M-36-63C-48-85-25-88-29-95C-19-139 28-129 25-86Q17-57-7-70Q-18-52-36-63','#92d773'));
  art.bg_goal=scene(
    rect(0,0,375,667,0,'#83dcf6')+rect(0,178,375,138,0,'#afeaf6')
    +o(237,94,46,46,'#ffef9a')+o(237,94,36,36,'#ffcf50')
    +at(53,132,cloud,1.5)+at(255,163,cloud,1.45)+at(-12,73,cloud,.8)
    +flat('M0 211Q77 162 196 232Q305 165 375 215V351H0Z','#6cbd92')
    +flat('M0 247Q86 203 245 249L375 227V342H0Z','#a0d976')
    +at(32,265,tree,1.1)+at(339,257,tree,.9)
    +flat('M0 274Q190 234 375 274V667H0Z','#c6e983')
    +pair(flower(24,312,'#fffbe3')+flower(51,284,'#ff8d88',.7)+flower(94,269,white,.55)
      +p('M115 295l-6-7M115 295l5-10M8 366l-6-7M8 366l7-11','none','#78bf67'),375)
    +p('M-60 670L35 396Q38 388 50 388H325Q337 388 340 396L435 670Z','#fff3d4','#e08b66')
    +'<g opacity=".36" stroke-width="25">'+p('M38 403H337M21 461H353M0 526H375M0 601H375M56 402L-9 667M108 402L71 667M161 402L150 667M214 402L225 667M267 402L304 667M319 402L384 667','none','#ff7d6f')+'</g>'
    +[87,187,287].map(x=>o(x,422,39,7,'#d99f78')).join(''));
  window.ART = Object.assign(window.ART || {},
    Object.fromEntries(Object.entries(art).map(([key,value])=>['onigiri/'+key,value])));
})();
