(() => {
  const ink = '#293953', cream = '#fff8df', gold = '#ffca42';
  const svg = (body,w,h,line=3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`;
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const r = (x,y,w,h,b,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,k,b,a=0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${b}</g>`;
  const pair = (b,w=100) => b + `<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const star = (x,y,k,c=gold,s='none') => at(x,y,k,p('M-2-9Q0-13 2-9L4-5 10-4Q13-3 10 0L6 4 7 10Q7 12 4 11L0 9 -5 11Q-8 12-7 9L-6 4 -11-1Q-13-4-9-4L-4-5Z',c,s));
  const colors = ['#ff7767','#ffc539','#41c8b7','#70baf2','#ff8eab'];
  const flags = (y,drop,n,size) => {
    const height = x => y + drop*(1-((x-187.5)/200)**2);
    return p(`M-12.5 ${y}Q187.5 ${y+2*drop} 387.5 ${y}`,'none','#986045') +
      repeat(n,i=>{
        const x = 187.5+(i-(n-1)/2)*size;
        return at(x,height(x),size/40,p('M-17 0H17L3 28Q0 33-3 28Z',colors[i%5],'#85524a')+e(0,10,4,4,cream),Math.atan((187.5-x)*drop/20000)*57.3);
      });
  };
  const balloon = (x,y,c,a) => at(x,y,1,
    p('M0 33C-27 65 26 72 0 112','none','#ba8659')+
    p('M0 27L-6 38H6Z',c)+p('M0 32C-21 28-44-31 0-33C44-31 21 28 0 32Z',c)+
    e(-10,-15,5,8,'#fff9e2')+e(-14,-3,2,2,'#fff9e2'),a);
  const shadow = (x,y,w) => e(x,y,w,6,'#d89256');
  const room = goal => svg(
    r(-5,-5,385,330,0,'#fff1c8','none')+
    repeat(13,i=>r(i*32-12,0,13,300,0,'#ffe7b0','none'))+
    r(-6,269,390,36,0,'#ffbc75','none')+
    r(-6,265,390,9,3,'#ffda94','#d78b55')+
    r(-6,300,390,380,0,'#ffd395','none')+
    p('M0 300H375M0 338H375M0 387H375M0 450H375M0 535H375M0 644H375M88 300L77 338M211 338L217 387M33 387L8 450M307 387L326 450M110 450L95 535M260 535L281 644','none','#efb16e')+
    p('M12 315h27m7 0h6M152 360h24M302 466h35m7 0h8M26 496h34M7 585h31M338 603h25M31 657h42','none','#efb16e')+
    e(187,goal?399:609,goal?225:174,goal?106:91,'#e9a463')+
    e(187,goal?392:602,goal?225:174,goal?106:91,'#64cfbf')+
    e(187,goal?392:602,goal?211:161,goal?96:82,'#a2e6ce','#fff4c7')+
    (goal ?
      flags(-8,55,11,40)+flags(65,65,9,48)+
      pair(balloon(85,123,'#ff887f',-12)+balloon(41,177,'#58cbec',-20)+balloon(106,192,gold,14),375)+
      star(157,177,1.1)+star(221,210,.8)+star(256,156,.7,'#ff9771')+
      repeat(20,i=>at((i*97+52)%375,84+(i*53)%153,1,r(-3,-6,6,12,2,colors[i%5],'none'),i*47))+
      e(187,312,112,38,'#cd854e','#865441')+e(187,304,112,34,'#ffcf75','#865441')+
      e(187,302,102,27,'#ffe6a9')+
      [130,245].map(x=>e(x,324,29,4,'#e2a154')).join('')+
      [82,187,292].map(x=>e(x,422,33,6,'#61b6a8')).join('')
    :
      flags(4,54,11,38)+
      at(187,153,1,e(0,4,24,24,'#edb479')+e(0,0,24,24,'#fa9458',ink)+e(0,0,19,19,cream,ink)+
        p('M0-11V0L9 5')+e(0,0,3,3,ink)+repeat(4,i=>at(0,0,1,e(0,-15,1.6,1.6,'#d68c55'),i*90)))+
      shadow(280,293,63)+
      repeat(3,i=>at(280,242+i*17,.86,
        p(`M-${52+i*5} 0h${104+i*10}l5 10h-${114+i*10}Z`,'#ffe0a4','#ac6848')+
        r(-57-i*5,10,114+i*10,13,3,'#e99958','#ac6848')))+
      shadow(95,416,54)+shadow(280,416,39)+e(187,640,104,10,'#62b7a6')
    ),375,667,2.6);
  const art = { 'baa/bg':room(false), 'baa/bg_goal':room(true) };
  function place(name,h,back,front,frame,line=3) {
    for (const [layer,b] of Object.entries({ushiro:back,mae:front,waku:frame}))
      if (b) art[`baa/${name}_${layer}`] = svg(b,100,h,line);
  }
  place('mado',112,
    r(5,9,90,97,6,'#ca7950')+r(10,14,80,88,3,'#91dcfa')+
    p('M12 45Q15 36 23 37C25 22 44 22 46 37Q58 36 59 45Z',cream,'none')+
    e(73,32,11,11,'#fff290')+
    p('M12 85Q31 67 51 82Q71 65 88 77V101H12Z','#81ca7b','none')+
    p('M50 15V101M11 58H89','none',cream),
    p('M7 8H93L97 101Q87 106 77 101Q67 106 55 101Q43 106 31 101Q17 106 3 101Z','#ff8079')+
    repeat(4,i=>at(16+i*22,0,1,p('M0 12L-5 100Q0 103 5 100Z','#e45961','none')+
      (i<3?star(9,32+i%2*12,.54,cream):'')+star(7,72+i%2*10,.48,'#ffe188')))+
    p('M5 11H95V23Q84 32 73 23Q61 32 50 23Q39 32 27 23Q16 32 5 23Z','#ffaaa0'),
    r(2,5,96,6,3,'#985637')+pair(e(7,8,5,6,gold,ink))+
    r(2,101,96,9,4,'#ffbd68')+p('M10 104H78','none','#ffe1a3'));
  const arch = 'M8 124V46C8-8 92-8 92 46V124Z';
  place('door',130,
    p('M3 125V46C3-13 97-13 97 46V125Z','#bd7645')+p(arch,'#63527a')+
    p('M10 106H90V124H10Z','#eaac80','none'),
    p(arch,'#40beb6')+
    p('M27 15V122M50 7V122M73 15V122','none','#25918e')+
    p('M14 47Q15 24 33 17','none','#92f2db')+
    e(50,42,21,21,gold,ink)+e(50,42,15,15,'#97e4ff',ink)+
    p('M36 42H64M50 28V56')+
    r(9,56,13,6,2,'#53738c')+
    r(9,102,13,6,2,'#53738c')+e(76,81,9,9,'#ffa938',ink)+e(74,78,4,3,'#fff293'),
    r(2,121,96,7,3,'#ffca7f'));
  // 箱の口の奥半分と、手前に回る縁を分ける。
  place('hako',104,
    pair(r(12,90,14,12,3,'#b57142'))+
    e(50,65,46,8,'#824452',ink),
    p('M4 66V32Q4 4 31 4H69Q96 4 96 32V66Q50 77 4 66Z','#ff6859')+
    p('M7 40H93V63Q49 73 7 63Z','#de494b','none')+
    pair(p('M17 67V30Q17 12 30 4H40Q29 14 29 31V69Z',gold)+
      e(23,54,2.4,2.4,ink))+
    p('M36 14H61M67 14H70','none','#ffc4a1')+
    r(38,48,24,20,5,gold)+e(50,56,3,3,ink)+p('M50 58V62'),
    p('M4 65C4 76 96 76 96 65L93 91Q92 97 85 97H15Q8 97 7 91Z','#46b7dd')+
    p('M4 65C4 76 96 76 96 65V72C96 83 4 83 4 72Z',gold)+
    pair(p('M16 78L26 79V97H17Z','#ffab39')+e(21,88,2,2,ink))+
    star(50,85,.82,gold,ink));
  const sprig = pair(p('M49 85Q16 88 4 59Q27 52 49 85Z','#55bc67')+p('M18 67L45 82','none','#247c62'));
  place('ueki',114,
    p('M50 90V19M50 50L28 28M50 61L79 33','none','#33845f')+sprig+
    e(50,83,33,6,'#865043',ink),
    p('M50 86C21 86 2 74 3 45Q3 20 24 14Q41 9 50 4Q59 10 76 14C106 23 103 80 50 86Z','#78d655')+
    p('M50 6Q59 12 76 16C102 23 103 78 50 84Z','#48b96a','none')+
    p('M50 84V17M50 44Q37 36 28 24M50 65Q30 59 16 43M50 44Q64 35 71 25M50 65Q72 57 83 42','none','#237d5b')+
    p('M12 38Q14 27 23 24M11 46v3','none','#d6fa80'),
    p('M18 83Q50 94 82 83L76 105Q75 112 50 112Q25 112 24 105Z','#f68a50')+
    p('M17 83Q50 94 83 83V90Q50 101 17 90Z','#ffbb68')+
    repeat(5,i=>e(32+i*9,100+3*Math.sin(i*Math.PI/4),2.6,2.6,cream)));
  place('futon',62,
    pair(r(6,47,9,14,2,'#b66c41'))+
    r(4,2,92,46,9,'#ed9754')+r(8,6,84,36,7,'#ffca7c')+
    r(2,23,96,31,7,'#fff4d8')+
    p('M17 22Q14 6 20 7Q50 10 80 7Q86 6 83 22Q86 33 79 32H21Q15 33 17 22Z','#fffefa')+
    p('M21 14L24 17M79 14L76 17','none','#ffcc94'),
    p('M4 46Q2 24 13 19Q50-4 87 19Q98 24 96 46Z','#6284e5')+
    p('M4 39L8 27Q50 6 92 27L96 39Q50 21 4 39Z','#88bcff','none')+
    p('M10 21Q50-7 90 21L87 27Q50 6 13 27Z','#d8f6ff')+
    repeat(5,i=>star(13+i*18.5,39-12*Math.sin(i*Math.PI/4),.41,i%2?cream:gold))+
    pair(p('M8 43L12 34','none','#4855ac')),
    r(2,45,96,11,3,'#eb9055')+r(1,44,98,5,2,'#ffcc80')+
    pair(r(2,40,8,20,3,'#ffb45b')+e(6,41,4.5,4.5,gold,ink)),1.7);

  const animals = {
    inu:   ['#fff0c4','#be7142','#fffaf0'],
    neko:  ['#ffab48','#de6e36','#fff6db'],
    usagi: ['#fffaf0','#ff9ba8','#ffdfdf'],
    kuma:  ['#bb744e','#824632','#ffe1a4'],
    hiyoko:['#ffdf49','#ff972d','#fff6b7'],
    kaeru: ['#83d960','#48ad65','#edffb4'],
  };
  function animal(name,open) {
    const [fur,accent,bib] = animals[name];
    const chick = name==='hiyoko', frog = name==='kaeru';
    const both = body => pair(body,120);
    const ears = {
      inu: both(p('M45 32Q26 11 13 35C6 49 1 73 14 76Q29 81 35 59Z',accent)+
        p('M16 50Q18 39 23 36','none','#eea164')),
      neko: both(p('M20 50Q14 29 18 15Q32 13 48 31Z',fur)+
        p('M23 39L23 22Q31 24 38 32Z','#ff8e81','none')),
      usagi: both(p('M29 39C14-4 45-14 49 30L48 39Z',fur)+
        at(37,23,1,e(0,0,5,14,accent),-14)),
      kuma: both(e(27,32,17,17,fur,ink)+e(27,32,9,9,accent)),
      hiyoko: p('M47 28Q32 6 56 18C62 2 76 6 66 24Z',fur),
      kaeru: '',
    }[name];
    const marks = {
      inu: e(39,49,17,19,'#eda453')+both(e(47,71,14,10,bib)),
      neko: p('M53 26L55 36M67 26L65 36','none','#b9502f')+
        both(p('M18 54L25 56M18 64L24 63','none','#b9502f'))+
        e(60,74,27,13,bib),
      usagi: '',
      kuma: e(60,71,24,16,bib),
      hiyoko: '',
      kaeru: both(e(39,45,15,15,'#ffffef'))+e(60,76,32,12,bib),
    }[name];
    const face = frog ?
      p('M16 55Q16 48 20 44C17 20 44 15 55 32Q60 30 65 32C76 15 103 20 100 44Q104 48 104 55C117 103 3 103 16 55Z',fur) :
      p('M16 56C19 9 101 9 104 56C113 104 7 104 16 56Z',fur);
    const eyeY = frog?45:52;
    const eyes = both(at(39,eyeY,1,open ?
      e(0,0,5.7,7.6,ink)+e(-1.6,-2.7,2.1,2.1,'white') :
      p('M-6 1Q0 6 6 1')));
    const mouth = open ?
      p('M45 67Q60 70 75 67C74 89 46 89 45 67Z','#802f44')+
      p('M50 76Q60 70 70 76Q60 86 50 76Z','#ff8190','none') :
      p('M53 72Q60 77 67 72');
    const nose = chick ? p('M47 65Q60 52 73 65Q60 71 47 65Z',accent) :
      frog ? both(e(56,59,1.7,2,ink)) :
      p('M55 60Q60 57 65 60Q66 63 60 65Q54 63 55 60Z',name==='usagi'||name==='neko'?'#ff8893':ink,ink);
    const body = p('M39 76Q14 125 60 125Q106 125 81 76Z',fur)+
      e(60,103,18,16,bib)+both(e(39,118,14,9,chick?accent:fur,ink));
    const arms = open ? both(
      p('M35 99C24 106 1 86 4 73Q6 64 13 68Q22 62 25 76L38 84Q44 93 35 99Z',fur)+
      (chick?'':e(16,79,5,5,frog?bib:'#ffb198'))) :
      both(at(39,eyeY,1,
        p('M-16 41Q-27 33-17 14L-16 1Q-15-13-9-13Q-6-19 0-15Q8-18 12-10Q22 2 9 16L3 36Q-4 50-16 41Z',fur)+
        p('M-9-12L-8-6M0-14L1-8','none',frog?'#46944f':name==='kuma'?'#87472e':'#df9465')));
    return svg(body+ears+face+marks+eyes+both(e(29,66,8,4.7,'#ff9483'))+
      mouth+nose+arms,120,130,4.6);
  }
  for (const name of Object.keys(animals)) {
    art['baa/'+name] = animal(name,false);
    art['baa/'+name+'_a'] = animal(name,true);
  }
  window.ART = Object.assign(window.ART || {},art);
})();
