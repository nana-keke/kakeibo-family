(() => {
  const ink = '#293953', white = '#fffdf4';
  const svg = (w,h,b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
  const path = (d,f='none',s=ink,w=3.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const flat = (d,f) => path(d,f,'none');
  const oval = (x,y,a,b,f,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}"/>`;
  const dot = (x,y,r,c) => oval(x,y,r,r,c);
  const box = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const sparkle = (x,y,k) => at(x,y,flat('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12',white),k);
  const row = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const art = {};
  function town(sunny) {
    const sky = sunny?'#84dcff':'#adc8df', cloud = sunny?'#fffef5':'#dceaf5';
    const puff = flat('M0 0C-28-2-19-30 2-27C4-57 49-63 57-33C74-45 91-32 90-18C115-16 111 2 94 2Z',cloud);
    const rainbow = ['#ff7c83','#ffaf58','#ffe764','#80db8d','#59bdf3','#b29cec'].map((c,i)=>
      path(`M${5+14*i} 285a${182-14*i} ${182-14*i} 0 0 1 ${364-28*i} 0`,'none',c,15)).join('');
    const sun = at(244,68,row(10,i=>`<g transform="rotate(${36*i})">${path('M0-38V-46','none','#fff5a1',6)}</g>`)+dot(0,0,30,'#ffdd59')+dot(-9,-11,7,'#fff39f'));
    const houses = row(7,i=>{
      const h = [128,89,112,76,99,132,96][i];
      return at(i*61-24,365-h,box(0,0,60,h,5,['#a9c1d4','#f0d6bf','#becbdc','#b2d9d4'][i%4])+
        (i%2?flat('M-5 3L30-24L65 3Z','#8a9fb8'):box(-2,-5,64,9,3,'#839fb9'))+
        row(6,j=>box(10+j%2*25,14+Math.floor(j/2)*26,14,17,3,(j+i)%4?'#8daabe':'#fff0ba')));
    });
    const tree = box(-5,-58,10,66,4,'#789094')+oval(0,-65,32,46,'#69aaa4')+oval(-7,-74,24,33,'#8bcbaf');
    const lamp = box(-4,-210,8,210,4,'#607e99')+box(-9,-26,18,28,6,'#607e99')+
      path('M0-196V-214Q0-236 21-236H36V-226','none','#607e99',7)+
      oval(36,-217,14,15,'#fff4b9')+flat('M16-217Q19-234 36-234Q53-234 56-217Z','#577893');
    const sign = box(-4,-139,8,140,4,'#58738d')+box(-13,-9,26,12,5,'#58738d')+
      oval(0,-146,27,27,'#fff9db','#d8756c')+at(0,-146,
        box(-15,-12,30,22,6,'#51778e')+pair(box(-11,-8,10,9,2,white)+dot(-9,6,2,'#ffe068')+box(-11,9,5,5,2,'#51778e'),0))+
      box(-15,-112,30,36,4,'#f9f6dc','#7893a6')+path('M-8-103H8M-8-95H5M-8-87H8','none','#a1bac6',3);
    const pool = flat('M-62 0Q-68-8-31-9C-14-20 35-15 38-8C81-9 83 7 45 7Q16 17-17 9Q-59 11-62 0','#91c5dc')+
      path('M-48-2h19m10-6H4M17 5h22','none','#e4f9ff',3);
    const base = sunny?360:470;
    return svg(375,667,box(0,0,375,667,0,sky)+oval(182,352,397,203,sunny?'#c9f4fd':'#c6daea')+
      (sunny?sun+rainbow+at(8,270,puff)+at(295,275,puff)+sparkle(102,88,.8)+sparkle(188,206,1):
        at(-45,100,puff,1.6)+at(105,71,puff,1.1)+at(247,129,puff,1.65)+at(57,181,puff,.62))+
      at(0,base-470,houses+at(113,389,tree,.8)+at(256,389,tree)+at(365,389,tree,1.2)+
        box(0,379,375,91,0,'#91aabe')+box(0,379,375,10,0,'#d0dde3')+
        row(6,i=>box(i*75-22,420,40,5,2,'#d6e1e6'))+at(23,393,lamp,sunny?.75:1)+at(316,393,sign)+
        box(0,460,375,325,0,sunny?'#f8e4c4':'#d1dce4')+box(0,460,375,9,0,'#ecf2f5')+
        path('M0 500H375M0 560H375M0 649H375M100 469L87 500M265 469L280 500M166 500L161 560M25 560L-18 649M302 560L350 649M205 649L212 780','none',sunny?'#e6d3b6':'#bdced9',2)+
        at(32,577,pool,.95)+at(316,610,pool,1.18)+at(85,655,pool,.65)+at(291,743,pool)+
        (sunny?sparkle(65,572,.7)+sparkle(301,603,1):'')+
        (sunny?[87,187,287]:[86,187,288]).map(x=>oval(x,533,35,6,sunny?'#d9bd9d':'#9fb7c8')).join('')));
  }
  art['kasa/bg'] = town(false);
  art['kasa/bg_goal'] = town(true);
  const colors = {
    aka:['#ff6062','#d83e58','#ff9280'], ki:['#ffda43','#efa328','#fff183'],
    ao:['#48baff','#4279d9','#83e4ff'], midori:['#61d780','#22a885','#a6ed7a'],
    momo:['#ff89be','#e45499','#ffb1ce']
  };
  function motif(id) {
    switch(id) {
      case 'aka': return dot(0,0,5,white);
      case 'ki': return flat('M0-7L2-2L7-2L3 1L4 6L0 3L-5 6L-3 1L-7-2L-2-2Z','#ff8645');
      case 'ao': return at(-5,-1,flat('M0 5Q-7 3-3-2Q-2-3 0-3Q3-11 9-4Q16-4 15 2Q15 5 10 5Z',white));
      case 'midori': return dot(0,0,6,white)+dot(0,0,3.2,ink)+dot(-1,-1,1,'white');
      case 'momo': return row(5,i=>`<g transform="rotate(${72*i})">${oval(0,-4,2.7,3.5,white)}</g>`)+dot(0,0,3,'#ffd343');
    }
  }
  for (const [id,[c,d,l]] of Object.entries(colors)) {
    const frame = path('M58 11V151','none',ink,6)+path('M58 11V151','none','#cfecf6',2.2)+
      path('M58 143V153C58 166 77 166 77 153','none',ink,10)+
      path('M58 143V153C58 166 77 166 77 153','none',c,4.5);
    const m = motif(id);
    const folded = path('M58 19Q64 21 65 42L73 111Q74 119 67 114Q62 124 56 116Q50 121 50 112L52 39Q52 23 58 19Z',c)+
      flat('M59 24Q64 30 64 51L71 113L65 109Z',d)+
      path('M56 36L55 60M57 88L56 114','none',l,3)+
      at(59,51,m,.68)+at(62,98,m,.76)+box(48,69,23,13,4,l,ink)+dot(63,75,3,white);
    const canopy = path('M4 68C5 37 26 16 58 16C90 16 111 37 112 68Q99 57 86 68Q72 57 58 68Q44 57 30 68Q17 57 4 68Z',c)+
      flat('M6 64Q10 24 51 18Q31 28 29 65Q18 57 6 64',l)+
      flat('M65 18Q105 23 110 64Q99 57 87 65Q85 30 65 18',d)+
      path('M30 66Q32 29 55 17M86 66Q84 29 61 17','none',d,2.6)+
      path('M19 40Q24 32 32 29','none',white,4)+
      (id==='midori'?at(44,39,m,1.35)+at(72,39,m,1.35)+path('M51 50Q58 57 65 50')+
        oval(37,51,5,3,'#ff9990')+oval(79,51,5,3,'#ff9990'):
        at(18,52,m,.74)+at(43,47,m,.94)+at(58,32,m,.85)+at(72,49,m)+at(98,52,m,.72));
    art['kasa/k_'+id+'_0'] = svg(116,170,frame+folded);
    art['kasa/k_'+id] = svg(116,170,frame+canopy);
  }
  const animals = {
    kaeru:['#81db73','#ffcf42','#ec6657'],
    usagi:['#fffaf2','#ff849a','#e64d6f'],
    neko:['#ffb653','#5fc9e4','#447ddb'],
    buta:['#ffa9aa','#96da71','#369881'],
    hiyoko:['#ffe466','#ff9562','#ed6557'],
    kuma:['#bf845e','#7bbaff','#efad36']
  };
  function head(id,c,wet,joy) {
    const ear = '#ffafa9';
    let back='', marks='', shape='M4 59C4 39 19 26 43 26S82 39 82 59C82 79 65 87 43 87S4 79 4 59Z';
    switch(id) {
      case 'kaeru':
        shape='M4 63Q4 51 10 46C5 20 32 16 40 33Q43 32 46 33C57 14 81 23 76 46Q82 52 82 63C82 94 4 94 4 63Z';
        marks=oval(39,72,31,12,'#c6f59c')+pair(dot(21,36,4,'#bdf68c'),86);
        break;
      case 'usagi':
        back=pair(path('M20 41C3 4 29-7 35 38Z',c)+oval(24,23,4,10,ear),86);
        break;
      case 'neko':
        shape='M6 56L8 21Q9 15 15 19L32 30Q43 27 54 30L72 19Q78 16 78 23L80 55C90 95-4 95 6 56Z';
        marks=pair(flat('M13 39L14 25L25 33Z','#ff8883')+path('M32 32L34 39','none','#d57838',4),86)+
          path('M43 31V41','none','#d57838',4)+oval(joy?43:35,71,21,12,'#fff1cb');
        break;
      case 'buta':
        back=pair(path('M9 45Q-4 25 10 22Q23 18 30 32Z','#f38292'),86);
        break;
      case 'hiyoko':
        back=path('M31 33Q18 12 39 23Q50 5 49 26Q67 19 54 34Z',c);
        break;
      case 'kuma':
        back=pair(oval(16,33,13,13,c,ink)+dot(16,33,7,'#855443'),86);
        marks=oval(joy?43:35,71,17,12,'#ffe0ac');
    }
    const eye = joy?path('M-6 1Q0-9 6 1','none',ink,4.5):
      oval(0,0,4.4,5.9,ink)+dot(-1.3,-2,1.6,'white');
    const nose = id==='buta'?oval(0,1,10,6,'#f77d90',ink)+pair(oval(-4,1,1.5,2.4,ink),0):
      id==='hiyoko'?path(wet?'M-9 4Q0-5 9 4Q0 10-9 4Z':'M-9 1Q0-5 9 1Q0 17-9 1Z','#ff963f',ink,2.7):
      id==='kaeru'?'':oval(0,-1,4.5,3,id==='usagi'?'#e77f85':ink);
    const mouth = id==='hiyoko'?'':id==='buta'?(wet?path('M-4 11Q0 8 4 11','none',ink,2.5):path('M-5 9Q0 14 5 9','none',ink,2.6)):
      wet?path('M-6 7Q0 2 6 7','none',ink,3):
      joy?path('M-9 3Q0 6 9 3Q1 22-9 3Z','#f97877',ink,2.8):
      path('M-8 3Q0 13 8 3','none',ink,3.2);
    const face = pair(at(-13,0,eye)+oval(-20,9,6,3.8,'#ff8585')+
      (wet?path('M-18-9L-12-12','none',ink,2.6):''),0)+at(0,8,nose+mouth);
    const bead = path('M0 0Q-9 12 0 12Q9 12 0 0Z','#a0e6ff','#538fb9',1.8)+dot(-1,8,1.5,'white');
    return at(joy?13:1,joy?-6:0,back+path(shape,c)+marks+at(joy?43:34,58,face)+
      (wet?at(9,38,bead,.84)+at(75,53,bead):''),joy?1.09:1);
  }
  for (const [id,[c,coat,boot]] of Object.entries(animals)) {
    const boots = pair(path('M37 110H56V136H28Q23 122 37 122Z',boot)+
      box(34,110,24,8,3,white,ink)+path('M32 130L36 127','none',white,3)+path('M29 135H54','none',ink,3));
    const body = path('M37 77Q60 68 83 77L92 111Q61 121 28 111Z',coat)+
      path('M38 82Q47 104 60 88Q74 103 82 82Z',white)+dot(60,104,3,ink);
    const arms = path('M34 80Q16 87 17 101Q26 112 38 100L46 89M84 80Q96 83 96 96Q90 107 73 98L75 85',coat)+
      oval(26,104,9,8,c,ink)+oval(66,86,11,10,c,ink);
    const up = pair(path('M39 85Q21 85 14 71L24 61L46 73Z',coat)+oval(13,63,9,10,c,ink));
    for (const suffix of ['_n','','_a']) {
      const joy=suffix==='_a';
      art['kasa/'+id+suffix] = svg(120,140,boots+body+(joy?up:'')+head(id,c,suffix==='_n',joy)+(joy?'':arms));
    }
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
