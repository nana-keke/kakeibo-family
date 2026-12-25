(() => {
  const ink = '#293953', cream = '#fff9e9';
  const svg = (w,h,body,line=3.6) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p = (fill,d,stroke=ink,width=3.6) => `<path fill="${fill}" d="${d}" stroke="${stroke}" stroke-width="${width}"/>`;
  const flat = (c,d) => p(c,d,'none');
  const line = (d,c=ink,w=3) => p('none',d,c,w);
  const oval = (x,y,rx,ry,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}"/>`;
  const group = (t,b) => `<g transform="${t}">${b}</g>`;
  const room = dusk => {
    const edge = dusk?'#996575':'#ad805f', wood = dusk?'#dc9473':'#efb579';
    const rect = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
    const curtain = rect(51,4,39,163,15,dusk?'#c68da4':'#7acfc1') +
      flat(dusk?'#e6a9ae':'#a0e4ce','M65 5H99Q100 72 73 96Q91 133 88 169H65Q69 131 61 96Z') +
      rect(55,91,24,10,5,'#ffe293');
    return svg(375,667,
      rect(0,0,375,215,0,dusk?'#f1bfaa':'#fff0cf') +
      rect(0,196,375,16,0,wood) +
      rect(0,210,375,457,0,dusk?'#edb28a':'#ffdb9f') +
      line('M0 211H375M0 256H375M0 319H375M0 404H375M0 520H375M0 655H375M105 211L-60 667M269 211L435 667M187 211V667',dusk?'#e4a17e':'#f5c98e',2) +
      rect(65,12,245,162,6,'#fffaf0',wood) +
      rect(76,23,223,138,1,dusk?'#ffad90':'#a4e5fa') +
      oval(228,61,23,23,dusk?'#fff2ac':'#ffe36c') +
      flat(dusk?'#ffd5ad':'#fffefa','M87 79Q88 65 105 67C108 41 145 41 148 64Q170 60 171 79ZM246 90Q246 80 258 81Q270 54 291 78L295 90Z') +
      flat(dusk?'#d98b92':'#a0d794','M76 124Q93 96 116 126Q148 112 173 148Q228 121 246 132Q272 101 299 112V161H76Z') +
      rect(183,20,9,144,1,'#fffaf0') + rect(61,161,253,13,5,'#fffaf0',wood) +
      curtain + group('translate(375 0) scale(-1 1)',curtain) +
      flat(dusk?'#ffc88e':'#ffedb6','M127 212H255L156 354H-20Z') +
      oval(39,270,91,16,'#91564430') +
      rect(6,245,15,31,5,edge)+rect(89,245,15,31,5,edge) +
      rect(-41,145,132,102,23,dusk?'#c97781':'#ee997b',edge) +
      group('rotate(13 50 197)',rect(25,172,49,49,10,'#fff1ba',edge)+oval(49,196,6,6,wood)) +
      rect(-36,218,143,43,12,dusk?'#df8589':'#ffac86',edge) +
      rect(-34,210,122,24,10,dusk?'#ffa092':'#ffca9c',edge) +
      rect(78,193,37,68,15,dusk?'#ed9089':'#ffb18a',edge) +
      oval(320,264,64,12,'#91564430') +
      rect(269,243,110,22,10,wood,edge) +
      rect(310,130,22,115,5,'#ffdfa4',edge) +
      line('M314 148l14 -5M314 158l14 -5M314 168l14 -5M314 178l14 -5',wood,3) +
      rect(284,182,78,65,13,dusk?'#a796aa':'#83caba',edge) +
      flat('#836069','M303 246V222a20 20 0 0 1 40 0V246Z') +
      rect(277,175,91,13,6,'#ffdea3',edge) +
      rect(296,112,71,24,11,dusk?'#a796aa':'#83caba',edge) +
      line('M347 136V154',edge,2)+oval(347,160,7,7,'#ff9479',edge) +
      oval(187,493,261,207,dusk?'#bd8995':'#8acfc2') +
      oval(187,490,254,201,dusk?'#f3b8aa':'#ccf1d9') +
      oval(187,490,236,185,dusk?'#f6c6b1':'#def6df') +
      (dusk ? oval(180,417,121,15,'#ab68674a') +
        p('#cb6480','M62 382C62 330 298 330 298 382V394C298 442 62 442 62 394Z','#874e68',3) +
        oval(180,383,118,40,'#ff97a1','#874e68') +
        oval(180,388,101,29,'#e87a89') +
        line('M78 398l9 -3M276 399l8 3M112 414l5 -5M251 412l-6 -5','#ffcfba',4) : ''),2.6);
  };

  const feather = svg(60,60,
    p('#40d5c5','M31 38C18 37 1 28 3 12Q4 5 12 8Q30 14 31 38Z',ink,2.6) +
    p('#ff7091','M30 39C18 24 21 4 32 2C44 3 44 23 30 39Z',ink,2.6) +
    p('#b694ff','M30 39Q39 14 55 14C62 26 47 39 30 39Z',ink,2.6) +
    line('M12 17L25 32M32 12L30 30M49 23L37 34','#fff4d7',2.5) +
    p('#ffac38','M21 37Q29 33 39 37L37 44H23Z',ink,2.5) +
    oval(30,48,10,10,'#ffdb44',ink) + oval(27,45,3,2,'#fffac3') +
    oval(31,51,2.5,2.5,ink)+line('M31 51L32 57',ink,2),2.6);
  const heart = full => svg(30,30,
    p(full?'#ff5577':'#fffaf0','M15 27C12 25 2 18 2 10C2 3 10 0 15 7C20 0 28 3 28 10C28 18 18 25 15 27Z',full?ink:'#9d7880',2.4)+
    (full?line('M6 11Q6 7 10 7','#ffdbdc',2.6):''));
  const art = {'nekojara/bg':room(false),'nekojara/bg_goal':room(true),
    'nekojara/hane':feather,'nekojara/heart':heart(true),'nekojara/heart_0':heart(false)};

  function cat(id,fur,patch,tip) {
    const dark = id==='kuro', tabby = id==='tora';
    const sock = dark?'#818ca4':cream;
    const tail = d => line(d,ink,20)+line(d,tip,13);
    const paw = (x,y) => oval(x,y,11,8,sock,ink) +
      line(`M${x-3} ${y+6}v-3m6 3v-3`,ink,1.8);
    const arm = d => line(d,ink,22)+line(d,fur,15);
    const eye = x => oval(x,1,10,11,dark?'#ffdf91':'#fff',ink) +
      oval(x+2,-1,7.7,9,ink)+oval(x+5,-5,3,3,'white')+oval(x,3,1.4,1.4,'white');
    function head(x,y,angle,mood='',scale=1) {
      const sleep = mood==='z', glad = mood==='a';
      const face = 'M-37 -10Q-40 -26 -35 -41Q-31 -46 -12 -29Q0 -32 12 -29Q32 -47 35 -41Q40 -28 37 -10C54 23 25 32 0 32C-27 32 -54 22 -37 -10Z';
      return group(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`,
        flat(fur,face) +
        (id==='mike' ? flat(patch,'M-37 -10Q-40 -26 -35 -41Q-31 -46 -12 -29L-5 -30Q-8 -10 -37 -6Z')+
          flat(tip,'M9 -29L12 -29Q32 -47 35 -41Q40 -28 37 -10L37 -4Q15 -11 9 -29Z') :
          flat(patch,'M-16 -28Q-9 -4 -8 -30L-4 -30Q1 1 5 -30L9 -29Q13 -6 17 -29Q0 -33 -16 -28ZM-40 1L-26 6L-40 9ZM40 1L29 6L40 9Z')) +
        line(face,ink,3.8) +
        flat('#ffaaa6','M-32 -19L-31 -35L-20 -26ZM21 -26L31 -35L32 -19Z') +
        oval(-22,12,8,4.6,'#ff9898')+oval(30,12,7,4.5,'#ff9898') +
        oval(6,16,16,11,sock) +
        (sleep?line('M-18 3Q-12 10 -5 3M15 3Q21 10 27 3',ink,3.5):
          glad?line('M-20 4Q-12 -8 -4 4M14 4Q21 -8 29 4',ink,4):eye(-12)+eye(22)) +
        (glad?p('#ff7884','M-2 15Q6 10 14 15C14 29 -2 29 -2 15Z',ink,2.6):
          line('M6 12Q3 20 -2 15M6 12Q9 20 14 15',ink,2.4)) +
        flat(ink,'M1 10Q6 7 11 10Q6 18 1 10Z') +
        line('M-33 11l-12 -3M-32 16l-11 4M35 11l10 -3M34 16l9 4',ink,2.4));
    }
    const key = 'nekojara/'+id;
    const pose = (b,jump=false) => svg(140,130,oval(70,121,jump?38:57,7,'#59435a26')+b);
    const feet = paw(51,116)+paw(96,116);
    const sit = p(fur,'M57 53Q32 78 33 106Q34 123 55 121H101Q118 111 96 57Z')+
      oval(73,90,20,26,sock)+flat(patch,'M40 78Q63 78 51 96L35 99Q36 87 40 78Z')+
      line('M37 101Q57 89 60 112',ink,2.8);
    art[key] = pose(tail('M46 111Q4 117 15 78')+sit+
      arm('M88 82L94 114')+paw(94,116)+arm('M63 83L65 114')+paw(65,116)+
      head(78,53,-10));
    art[key+'_h'] = pose(tail('M43 74C17 72 5 27 23 17')+
      p(fur,'M26 106Q13 47 48 47C71 47 75 86 108 94L116 118H38Z')+
      flat(patch,'M27 65Q36 41 56 51Q59 76 27 65Z')+
      line('M29 90Q56 80 50 111')+paw(42,116)+
      arm('M94 103L119 115')+paw(123,116)+arm('M67 105L84 116')+paw(87,116)+
      head(91,76,-6));
    art[key+'_j'] = pose(tail('M45 95Q14 98 11 66')+
      arm('M72 87L81 111')+paw(82,116)+
      arm('M78 67L120 18')+paw(122,16)+
      p(fur,'M30 108Q18 80 57 48L93 66Q86 99 50 114Z')+
      flat(patch,'M30 87Q32 77 40 69Q61 76 47 90Z')+
      arm('M46 96L31 115')+paw(29,116)+
      head(58,52,-12,'',.94)+arm('M77 81Q97 79 118 53')+paw(122,50),true);
    art[key+'_a'] = pose(tail('M48 108Q15 116 12 86')+sit+feet+
      arm('M83 80L110 33')+paw(112,29)+
      head(46,51,-10,'a',.88)+arm('M57 85Q81 87 101 66')+paw(104,64));
    art[key+'_z'] = svg(200,110,
      p(fur,'M10 68C6 18 67 -6 119 20C165 33 178 91 119 98Q20 115 10 68Z')+
      flat(patch,'M16 46Q31 12 76 14Q81 47 52 52Q35 56 16 46Z')+
      (tabby?line('M38 25l9 12M56 19l7 14M23 38l10 8','#ffbe65',5):'')+
      paw(164,93)+head(144,59,9,'z',1.04)+paw(130,96)+
      p(tip,'M14 51C-5 82 25 104 80 104C113 104 127 99 125 87C123 69 93 84 66 78Q34 74 40 54')+
      line('M82 82Q77 92 81 101M63 80Q56 89 59 100',patch,5));
  }
  cat('mike',cream,'#ffad46','#536079');
  cat('tora','#ffb952','#da702e','#ffad44');
  cat('kuro','#515e7e','#394662','#647090');
  window.ART = Object.assign(window.ART || {},art);
})();

