(() => {
  const ink = '#293953', milk = '#fff9e9';
  const path = (fill,d,stroke='none',w=4) =>
    `<path fill="${fill}" d="${d}" stroke="${stroke}" stroke-width="${w}"/>`;
  const oval = (x,y,a,b,c,s='none',w=4) =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const pair = (body,w=140) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`;
  const at = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const star = (x,y,s,c) => at(x,y,s,path(c,'M-3-8Q0-16 3-8L5-4L10-3Q15-2 10 3L7 6L8 11Q9 15 4 13L0 10L-5 13Q-10 15-8 9L-7 6L-11 2Q-15-3-9-3L-5-4Z'));
  const svg = (body,bg=false) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bg?'375 667':'140 140'}"${bg?' preserveAspectRatio="xMidYMax slice"':''} stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

  const colors = {
    kuma: ['#cf8851','#ff665c','#cc404d'],
    usagi: ['#fffaf2','#b08aef','#805ac7'],
    neko: ['#ffb54a','#25c5b0','#118e98'],
    kaeru: ['#8ad968','#ff9460','#eb5f50'],
    penguin: ['#48658e','#ffce48','#ec883b'],
    buta: ['#ffa6ae','#61caff','#427bd4']
  };
  function head(id,c,happy) {
    const frog = id==='kaeru', bird = id==='penguin';
    const ears = {
      kuma: oval(44,32,13,13,c,ink)+oval(44,32,7,7,'#945239'),
      usagi: path(c,'M49 36C40 18 42 4 50 3Q63 1 64 34Z',ink)+path('none','M52 12L56 29','#ff9fa8',6),
      neko: path(c,'M34 48Q33 16 39 16Q46 16 60 31Z',ink)+path('#f78180','M40 37L40 24L51 32Z'),
      buta: path('#f67f90','M53 30Q32 10 29 24Q26 34 36 45Z',ink),
      penguin:'',kaeru:''
    };
    const face = frog
      ? path(c,'M32 58Q32 48 39 43C34 18 62 15 67 32H73C78 15 106 18 101 43Q108 48 108 58C108 90 32 90 32 58Z',ink)
      : path(c,'M33 55C33 34 49 26 70 26S107 34 107 55C111 91 29 91 33 55Z',ink);
    const detail = {
      kuma: oval(70,63,17,13,'#ffe2af'),
      usagi: '',
      neko: pair(path('#e47c37','M53 31L58 29Q61 45 53 31Z')+path('none','M38 61l-10-2M39 66l-9 3',ink,2.7))+
        path('#e47c37','M65 28H75Q70 50 65 28Z'),
      kaeru: pair(oval(53,39,12,12,milk))+oval(70,67,26,10,'#dff39a'),
      penguin:path(milk,'M70 45C48 20 22 69 55 76Q70 81 85 76C118 69 92 20 70 45Z'),
      buta:oval(70,58,13,9,'#ff778b',ink,3)+pair(oval(65,58,2,3,ink))
    };
    const y = frog?39:51;
    const eyes = happy ? path('none',`M47 ${y+2}q6-10 12 0`,ink,4)
      : oval(53,y,4.4,5.7,ink)+oval(52,y-2,1.5,1.5,'white');
    const mouth = happy ? path('#a73852','M60 62Q70 65 80 62Q79 75 70 75Q61 75 60 62Z',ink,2.6)+oval(70,71,5,2,'#ff9594')
      : path('none','M62 64Q70 73 78 64',ink,3.3);
    return pair(ears[id])+face+detail[id]+pair(eyes+oval(45,61,6.7,4,'#ff8790'))+
      (bird ? path('#ffb634',happy?'M58 60Q70 48 82 60Q70 84 58 60Z':'M58 60Q70 49 82 60Q70 71 58 60Z',ink,3)
        : id==='buta' ? at(14,19,.8,mouth)
        : (frog?'':oval(70,57,5,3.5,id==='usagi'?'#ed7086':ink))+mouth);
  }

  // Draw the whole limb outline first so bent elbows and knees stay continuous.
  function dancer(id,p) {
    const [fur,shirt,hem] = colors[id], jump=p==='a';
    const foot=id==='penguin'?'#ffb438':fur;
    const limb = (d,c,w=14) => path('none',d,ink,w+8)+path('none',d,c,w);
    const leg = (d,x,y) => limb(d,foot,15)+oval(x,y,11,6,foot,ink,3.6)+oval(x+2,y-3,7,4,foot);
    const legs = {
      '0':leg('M58 108L55 130',54,132),
      '3':leg('M57 107L36 130',34,132),
      '4':leg('M64 107L68 130',66,132)+leg('M82 108L108 101L100 119',98,120),
      a:leg('M58 106L41 118L28 108',27,107)
    };
    const arms = {
      '0':'M52 86Q39 91 34 108',
      '1':'M52 84Q14 78 14 45L14 15',
      '2':'M53 86H12',
      '3':'M53 84L21 92L46 104',
      '4':'M52 86C6 77 8 23 34 13',
      a:'M52 84Q29 76 14 49'
    };
    const arm = limb(arms[p],fur);
    const body = path(shirt,'M51 75Q70 68 89 75L98 108Q70 122 42 108Z',ink)+
      path(hem,'M46 102Q70 110 94 102L96 107Q70 118 44 107Z')+
      star(70,92,.67,milk);
    return svg(at(0,0,1,
      (p==='4'?legs[p]:pair(legs[p]||legs[0]))+
      (p==='4'?arm+limb('M89 85L126 92',fur):pair(arm))+
      body+(p==='3'?pair(oval(46,103,8,7,fur,ink,3.5)):'')+head(id,fur,jump)));
  }

  function stage(goal) {
    const floor=goal?351:238;
    const lights=Array.from({length:13},(_,i)=>{
      const t=i-6;
      return oval(187.5+t*27,91-t*t*.98,6,6,'#ffcc57')+
        oval(187.5+t*27,90-t*t*.98,4,4,'#fffde1');
    }).join('');
    const curtain=path('#c84770','M0 0H137Q108 148 38 184Q63 240 54 362H0Z')+
      path('#ff707a','M0 0H118Q96 120 30 178Q48 250 29 360H0Z')+
      path('none','M69 36Q65 107 18 155M14 215Q25 257 14 321','#ff9c91',11)+
      path('#ffcf53','M0 165L42 175L39 191L0 184Z','#a94162',3);
    const confetti=Array.from({length:52},(_,i)=>{
      const x=12+(i*103)%352,y=84+(i*71)%224;
      return `<g transform="translate(${x} ${y}) rotate(${i*47})">${path(['#ff6687','#fff478','#6a65ca','#fff','#26b4a8'][i%5],'M-3-6H3V6H-3Z')}</g>`;
    }).join('');
    const shadow=(x,y,r)=>oval(x,y,r,7,'#e79e69')+oval(x,y,r*.68,4,'#d68a62');
    return svg(
      path('#ffd69b','M0 0H375V667H0Z')+
      path(goal?'#a598e9':'#68ced2',`M0 0H375V${floor}H0Z`)+
      oval(187,floor,275,floor-96,goal?'#d3bef8':'#a6e9df')+
      path('#fff0b9',`M0 ${floor}H375V${goal?471:360}H0Z`)+
      at(0,floor,1,path('none','M0 0H375M0 40H375M0 95H375M115 0L18 120M260 0L357 120M187 0V120','#ffdb91',3))+
      `<g opacity=".42">${pair(path('#ffffdf',`M65 48L99 47L307 ${floor+52}H49Z`),375)}</g>`+
      (goal?oval(187,415,178,35,'#fffbd5'):oval(187,282,107,29,'#fffbd5')+pair(oval(85,342,64,17,'#fffbd5'),375))+
      (goal?pair(curtain,375):'')+
      pair(path(goal?'#ef5873':'#408fae','M0 0H199Q181 69 105 62Q52 104 0 86Z','#37638c',4)+
        path(goal?'#ff8584':'#67b7cc','M0 0H165Q123 58 86 36Q51 71 0 61Z'),375)+
      path('none','M0 43Q187 138 375 43','#528199',3)+lights+
      oval(187.5,66,35,35,'#ffb74a','#425d83',4)+oval(187.5,66,29,29,'#fff4b7')+
      star(187.5,64,1.87,'#ffad29')+star(187.5,63,1.4,'#ffda45')+
      pair(star(90,152,.86,'#fffbe3')+star(126,123,.53,'#fffbe3')+oval(70,126,4,4,'#fffbe3'),375)+
      (goal?confetti+[87,187,287].map(x=>shadow(x,425,32)).join(''):
        shadow(187,288,45)+shadow(85,349,31)+shadow(290,349,31))+
      at(0,goal?460:361,1,path('#49b8ba','M0 0H375V320H0Z')+
        path('#368ca5','M0 0H375V24H0Z')+
        path('#ffae61','M0 0H375V10H0Z')+
        path('none','M0 0H375','#b36b64',3)+
        Array.from({length:15},(_,i)=>oval(12+25*i,17,3.5,3.5,'#fff7be')).join(''))+
      pair(star(31,642,.94,'#8cddcf')+star(68,655,.5,'#8cddcf')+star(20,510,.65,'#8cddcf'),375),true);
  }
  const art = {'mane/bg':stage(false),'mane/bg_goal':stage(true)};
  for (const id of Object.keys(colors)) {
    for (const p of '01234a') art[`mane/${id}_${p}`] = dancer(id,p);
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
