(() => {
  const ink = '#293953', cream = '#fff9df', gold = '#ffce42';
  const svg = (w,h,body,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,w) => `<path d="${d}" fill="${c}" stroke="${s}"${w?' stroke-width="'+w+'"':''}/>`;
  const flat = (d,c) => p(d,c,'none');
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const r = (x,y,w,h,a,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,body,k=1,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${body}</g>`;
  const many = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const mirror = (body,w) => body+`<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`;
  const colors = ['#ff6369','#ffb638','#89d752','#35cabc','#7495ff'];
  const star = flat('M0-12L4-5L12-4L6 2L7 10L0 6L-7 10L-6 2L-12-4L-4-5Z',cream);
  const bloom = (x,y,k,c) => at(x,y,many(5,i=>at(0,0,e(0,-6,5,6,c),1,i*72))+e(0,0,4,4,'#ffae28'),k);
  const cloud = flat('M0 0C-13 0-10-14 5-14C7-39 41-44 47-19Q67-26 70-9C88-9 86 0 75 0Z','#fffdf0');
  const sky = r(0,0,375,333,0,'#8cdfff','none')+
    flat('M0 117C95 117 104 86 193 86S295 117 375 117V330H0Z','#bfedff')+
    e(108,73,42,42,'#b2ece4')+e(108,73,30,30,'#ffdb66')+e(105,70,27,27,'#fff39d')+
    at(235,100,cloud,.95)+at(12,135,cloud,.7)+at(313,154,cloud,.62)+
    flat('M0 206C83 206 103 148 192 198C263 236 300 206 375 206V330H0Z','#80cdbc')+
    r(0,265,375,68,0,'#a9dc78','none');
  const flags = (length,drop,n) => {
    const y = x => 4*drop*x*(length-x)/(length*length);
    return p(`M0 0Q${length/2} ${2*drop} ${length} 0`,'none','#485879',3)+many(n,i=>{
      const x=(i+.5)*length/n;
      return at(x,y(x),p('M-13 0H13L0 25Z',colors[i%5],'#435274',2),length/n/34,
        Math.atan(4*drop*(length-2*x)/(length*length))*180/Math.PI);
    });
  };
  const tree = e(0,0,30,5,'#82bb68')+p('M-8 0L-4-58H4L9 0Z','#ba7950')+
    p('M-29-69C-28-107 27-108 29-69C58-34 23-14 0-28C-25-13-56-43-29-69Z','#369879')+
    flat('M-27-68C-26-104 25-105 27-68C48-45 21-33 4-46C-19-29-48-46-27-68Z','#60c883')+
    p('M-17-71Q-14-82-5-83','none','#bce780',4);
  const pane = r(-13,0,26,32,6,'#8ce1ed')+flat('M-11 22L4 2H10L-10 29Z','#dfffff')+
    p('M0 1V31M-12 16H12','none',ink,2)+r(-16,30,32,6,3,'#ffbc65');
  function house(x,y,wall,roof) {
    const h=299-y;
    return at(x,y,r(-50,0,100,h,4,wall)+r(-53,h-8,106,10,4,'#eda96d')+
      p('M-57 0L-40-38Q-38-43-30-43H30Q38-43 40-38L57 0Z',roof)+
      p('M-35-34H23','none','#fff2bb',3)+r(-58,-5,116,10,5,roof)+
      at(-23,16,pane)+at(23,16,pane)+
      r(-34,h-50,34,39,4,'#93e2ec')+p(`M-17 ${h-47}v34`)+
      r(12,h-54,26,45,5,'#65c7bb')+e(19,h-24,3,3,cream)+
      at(0,h-62,many(7,i=>at(-42+i*12,0,p('M0 0H12V15Q6 24 0 15Z',i%2?cream:roof,'#42536a',2)))));
  }
  const street = house(65,181,'#fff0b9','#ff8065')+house(187.5,154,'#ffe2ba','#53c5cb')+
    house(310,177,'#fff4c9','#f88a9a')+at(0,305,tree,1.16)+at(375,305,tree,1.16)+
    at(0,9,flags(375,37,11))+
    r(-2,313,379,18,0,'#fff5ce','none')+r(-2,325,379,6,0,'#d99f72','none')+
    many(9,i=>p(`M${19+i*42} 315l-2 8`,'none','#edc68d',3));
  const road = r(0,331,375,337,0,'#ffe5a9','none')+
    [[15,371],[131,350],[237,392],[335,353],[89,421],[356,414],[25,492],[309,550],[42,643]].map(([x,y])=>
      at(x,y,p('M0 0h11m5 6h5','none','#f3bf78',4))).join('');
  const bg = svg(375,667,sky+street+road,3);
  const garden = at(20,308,tree,1.24)+at(68,305,tree,.79)+
    flat('M0 301Q26 265 47 297Q70 284 82 319L0 365Z','#57b77e')+
    bloom(22,309,1,cream)+bloom(54,305,.83,'#ff8195')+bloom(38,329,.67,cream);
  const archLine='M74 307V215A113.5 113.5 0 0 1 301 215V307';
  const arch = p(archLine,'none',ink,32)+p(archLine,'none','#389e78',26)+
    p(archLine,'none','#83cf60',16)+at(89,160,flags(197,42,7))+
    many(13,i=>at(187.5,215,bloom(0,-114,i%2?.88:1.18,['#ff8191',cream,'#ffe359'][i%3]),1,i*15-90))+
    mirror(bloom(74,245,1.15,cream)+bloom(74,275,1.12,'#ff8495')+r(52,290,44,22,6,'#ffc063'),375)+
    at(187.5,100,e(0,0,26,26,gold,ink)+at(0,0,star,1.65));
  const goal = svg(375,667,sky+road+flat('M128 271H247L375 367V667H0V367Z','#ffe5a9')+
    mirror(garden,375)+arch+at(0,1,flags(375,26,11))+
    mirror(flat('M0 451Q30 422 43 465Q61 460 70 492L0 530Z','#77cb80')+
      bloom(19,465,.92,cream)+bloom(41,481,.68,'#ff8294'),375)+
    many(18,i=>at(14+(i*73)%350,111+(i*47)%164,r(-3,-6,6,12,2,colors[i%5],'none'),.85,i*51)),3);
  const dai = svg(375,667,r(-4,432,383,245,10,'#84e2df')+
    flat('M0 449H375V471H0Z','#52c5cb')+r(-6,432,387,20,8,'#fff2bd')+
    p('M0 439H375','none','#fffef3',5)+
    flat('M0 622Q187 687 375 622V667H0Z','#56c4cb')+
    mirror(at(31,486,star,.8)+at(80,630,star,.65)+at(26,612,star,.45),375));
  const taiko = svg(200,200,e(100,177,72,20,'#50b8bb')+
    e(100,103,96,94,'#d74a50',ink)+e(100,98,96,94,'#ff6960',ink)+
    many(12,i=>at(100,98,e(0,-86,5,5,gold,ink),1,i*30))+
    e(100,98,78,78,'#ffda8d',ink)+e(100,102,74,72,'#fff5cf')+
    p('M40 84Q47 51 78 42M91 39L97 38','none','#fff',7),5);
  const cymbal = svg(110,130,e(55,119,47,8,'#50b8bb')+
    r(49,40,12,66,5,'#8eb2ce')+
    p('M50 94H60L87 111Q94 120 83 120H27Q16 120 23 111Z','#6385ac')+
    r(39,86,32,12,6,'#ff8263')+
    e(55,52,51,29,'#f69d22',ink)+e(55,46,51,28,'#ffdb43',ink)+
    e(55,45,40,19,'none','#efa42e')+
    p('M33 42Q39 37 40 29C43 13 68 13 70 29Q71 37 77 42Q57 54 33 42Z','#ffb62d')+
    p('M13 43Q17 34 28 31M46 31L50 26','none','#fff7a8',5)+
    r(49,5,12,21,6,'#6897b4')+e(55,9,10,6,'#ff7665',ink),4.5);
  const bars = many(5,i=>at(60,21+i*22,
    r(-55+i*5,-11,110-i*10,21,6,colors[i])+
    p(`M${-43+i*5}-5h${65-i*10}`,'none','#ffffff',2)+
    e(-45+i*5,1,3,3,ink)+e(45-i*5,1,3,3,ink)));
  const mokkin = svg(120,130,e(60,121,43,7,'#50b8bb')+
    mirror(p('M11 6H29L52 124H33Z','#c58251'),120)+bars);
  const small = body => svg(80,70,body,4);
  const drum = small(p('M9 21L14 56Q39 69 66 56L71 21Z','#ff645e')+
    p('M13 30L23 55L33 32L45 58L56 31L65 54','none',gold,4)+
    p('M12 51Q40 62 68 51V59Q40 71 12 59Z',gold)+
    e(40,24,33,12,gold,ink)+e(40,20,33,11,cream,ink)+
    p('M5 8L29 22','none',ink,8)+p('M5 8L29 22','none','#f3b565',3)+e(29,22,6,6,'#ff7979',ink));
  const brass = at(0,0,e(0,0,18,28,gold,ink)+e(-3,-1,9,13,'#ffab27',ink)+
    p('M-9-15L-6-19','none',cream,3));
  const discs = small(at(57,32,brass,.94,18)+at(24,37,brass,1,-18));
  const bells = small(r(6,24,68,34,5,'#bb794e')+
    many(5,i=>r(5+i*14,15+i*2,13,46-i*4,4,colors[i]))+
    p('M5 9L34 25','none',ink,7)+p('M5 9L34 25','none',cream,3)+e(34,25,7,7,'#ff816c',ink));

  // 毛色、耳の内側、上着、帽子のつば
  const suits = {
    kuma:['#c98552','#ffbd96','#ff6464','#be394e'],
    usagi:['#fffdf8','#ffa4ae','#ff85b4','#d74879'],
    neko:['#ffb446','#ff9988','#37c6b4','#188882'],
    buta:['#ffacaa','#f67d89','#65adff','#406db6'],
    lion:['#ffc34e','#f88c55','#ad89f6','#7553be']
  };
  const eye = (x,happy) => happy ? at(x,64,p('M-6 0Q0-9 6 0','none',ink,4.5)) :
    e(x,61,5.2,6.6,ink)+e(x-1.4,59,1.8,2,'white')+e(x+1,64,1,1,'#bfd9ff');
  function player(id,happy) {
    const [fur,inner,coat,trim]=suits[id];
    const pig=id==='buta', cat=id==='neko', lion=id==='lion', rabbit=id==='usagi';
    const ear = rabbit ? p('M29 47C9 10 22-13 36 14Q43 26 42 44Z',fur)+
      flat('M32 38Q18 4 30 14Q36 24 37 38Z',inner) :
      cat ? p('M15 57L17 22Q17 16 23 20L47 39Z',fur)+flat('M22 43L22 27L34 37Z',inner) :
      pig ? p('M20 54Q-4 14 36 29L42 41Z',fur)+flat('M21 45L16 31L32 35Z',inner) :
      e(25,39,15,15,fur,ink)+e(25,39,8.5,8.5,inner);
    const mane = lion ? p('M21 36Q16 16 40 19Q60 2 78 19Q101 13 101 37Q122 40 112 61Q123 81 101 86Q96 106 76 97Q59 112 43 97Q19 105 18 85Q-3 80 8 61Q-4 42 21 36Z','#dc7438') : '';
    const hat = at(happy?0:4,0,
      p('M32 38L27 20Q26 12 36 11Q61 5 84 11Q94 12 93 20L88 38Z',coat)+
      p('M32 31Q60 25 88 31L88 39H32Z',gold)+
      p(happy?'M30 38Q60 32 90 38Q87 49 60 46Q33 49 30 38Z':'M31 38Q61 31 100 38Q107 45 83 46Q56 46 31 38Z',trim)+
      at(happy?60:69,22,star,.79)+p('M36 18L45 16','none',cream,3));
    const face = at(happy?0:9,0,
      (rabbit?'':e(60,75,cat?32:23,13,'#fff2d7'))+
      eye(42,happy)+eye(78,happy)+e(31,71,7,4,'#ff827d')+e(89,71,7,4,'#ff827d')+
      (pig?e(60,69,13,8,'#f98691',ink)+e(55,69,2,3,ink)+e(65,69,2,3,ink):
        flat('M54 67Q60 64 66 67Q66 70 60 72Q54 70 54 67Z',ink))+
      (pig?p('M55 81Q60 86 65 81','none',ink,3):
        p('M51 75Q60 78 69 75C68 86 52 86 51 75Z','#ff797b',ink,2.8))+
      (cat?mirror(p('M15 65L26 67M15 76L25 73','none',ink,3),120):''));
    const head = at(happy?0:-4,0,mane+mirror(ear,120)+
      p('M16 60C18 36 36 30 60 30S101 36 104 60C112 81 92 92 60 92S8 81 16 60Z',fur)+
      (cat?flat('M32 45L42 43Q42 61 32 45M22 52L31 49Q33 64 22 52','#e58133'):'')+
      face+hat);
    const feet = happy ? mirror(r(35,120,22,26,10,fur)+r(32,133,25,13,6,trim),120) :
      p('M37 116L57 124L42 142Q33 151 25 141L19 133Q13 121 27 120L33 125Z',fur)+
      p('M24 140L17 131Q13 121 26 120L36 133Z',trim)+
      p('M55 123L73 117L83 132Q97 131 95 141Q94 147 81 147H69Z',fur)+
      p('M68 136L83 132Q97 131 95 141Q94 147 81 147H70Z',trim);
    const arms = happy ? mirror(p('M48 100L23 81L11 95Q25 118 43 119Z',coat)+e(15,85,11,12,fur,ink),120) :
      p('M65 93L99 94V112L64 116Z',coat)+e(103,103,11,10,fur,ink);
    const jacket = at(happy?0:-7,0,
      p('M40 87Q60 78 80 87L87 125Q61 136 33 125Z',coat)+
      p('M34 118Q60 125 86 118L87 126Q61 136 33 126Z',gold,ink,3)+
      p('M41 91L60 103L79 91','none',cream,5)+
      mirror(e(52,108,3,3,gold)+e(52,116,3,3,gold),120));
    const near = happy?'':p('M40 88L70 115','none',ink,10)+
      p('M40 88L70 115','none',cream,5)+
      p('M36 93Q23 111 49 117L64 118L66 101L48 98',coat)+
      p('M51 101L49 114','none',gold,5)+e(64,108,11,10,fur,ink);
    return svg(120,150,e(59,144,45,5,'#d8aa70')+feet+arms+jacket+near+head,3.9);
  }
  const cast = {};
  for (const id of Object.keys(suits)) {
    cast['parade/'+id]=player(id,false);
    cast['parade/'+id+'_a']=player(id,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'parade/bg':bg, 'parade/dai':dai, 'parade/bg_goal':goal,
    'parade/taiko':taiko, 'parade/cymbal':cymbal, 'parade/mokkin':mokkin,
    'parade/te_taiko':drum, 'parade/te_cymbal':discs, 'parade/te_mokkin':bells,
    ...cast
  });
})();
