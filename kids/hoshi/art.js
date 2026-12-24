(() => {
  const ink = '#293953', milk = '#fff9df', gold = '#ffcf42';
  const svg = (w,h,body,line=3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,l=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`;
  const flat = (d,c) => p(d,c,'none');
  const e = (x,y,rx,ry,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const rows = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const glint = (x,y,k=1,c='#fff') => at(x,y,flat('M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8',c),k);
  const flower = (x,y,k,c) => at(x,y,rows(5,i=>`<g transform="rotate(${72*i})">${e(0,-6,4.6,6,c)}</g>`)+e(0,0,4,4,gold),k);
  const bow = (x,y,k,c) => at(x,y,pair(p('M0 0Q-18-17-16-2Q-19 14 0 4Z',c)+p('M-8 0L-3 2','none',ink,2),0)+e(0,1,5,5,gold,ink),k);

  // 遠景は薄い輪郭にして、落ちる星の輪郭と分ける。
  const tower = (x,y,k) => at(x,y,
    p('M-14 0V-61H14V0','#f6cae1','#675aa4',2)+flat('M5-60H13V0H5Z','#dba7d9')+
    p('M0-97V-111L15-106L0-102','#ffac97','#675aa4',2)+
    p('M-20-60Q-7-75 0-99Q7-75 20-60Z','#9270d0','#61569e',2)+
    e(0,-99,3,3,gold)+p('M-5-35V-46A5 5 0 0 1 5-46V-35Z','#fff6ad','#a479b5',2),k);
  const garden = svg(375,667,
    flat('M0 0H375V667H0Z','#484698')+
    flat('M0 126Q180 34 375 95V493H0Z','#5656b2')+
    flat('M0 264Q182 170 375 234V490H0Z','#6867c4')+
    flat('M0 324Q206 273 375 326V500H0Z','#9181d8')+
    flat('M0 374Q187 312 375 378V511H0Z','#c29cde')+
    rows(64,i=>e((i*137+17)%375,(i*i*17+i*19)%336,1+i%3*.32,1+i%3*.32,i%2?'#bdbdf8':'#fff7cf'))+
    flat('M0 398Q70 349 182 420Q307 365 375 390V510H0Z','#747bc0')+
    tower(286,424,1.04)+tower(249,429,.75)+tower(317,428,.81)+
    p('M257 424V386H309V424','#ffe1dd','#7662a7',2)+
    p('M251 387L265 367H301L315 387Z','#aa68b4','#7662a7',2)+
    p('M273 425V407A10 10 0 0 1 293 407V425Z','#fff4ae','#bc82b3',2)+
    flat('M0 456Q69 406 167 440Q296 372 375 435V526H0Z','#417b96')+
    flat('M0 431Q76 386 209 458Q310 410 375 451V510H0Z','#439894')+
    pair(rows(6,i=>e(i*29,468,27,42-i*4,i%2?'#287e80':'#338887')),375)+
    pair(rows(8,i=>flower(i*19,453+i%3*6,.32,i%2?'#fff6ae':'#ffafca')),375)+
    flat('M0 481Q182 451 375 481V667H0Z','#80d5a4')+
    flat('M0 513Q162 485 375 514V667H0Z','#65c8a0')+
    rows(18,i=>e(15+(i*79)%350,529+i*7,4+i%4,1.8,'#54b597'))+
    pair(flat('M0 667V559Q22 560 17 590Q43 573 26 613Q56 598 37 642Q66 627 59 667Z','#258d7d')+
      flower(9,589,.82,milk)+flower(24,621,1.12,'#ff9cbb')+flower(4,649,1.24,'#ffd579')+flower(45,655,.65,milk),375));

  const windowPane = p('M42 323V191A52 52 0 0 1 146 191V323Z','#a7b4f3','#f2ad86',13)+
    flat('M43 321V272Q92 229 145 272V321Z','#e5ccf4')+
    p('M94 142V323M44 209H145M44 266H145','none',milk,7)+
    glint(73,187,.9)+glint(120,240,.7)+p('M36 324H153','none',milk,13);
  const hall = svg(375,667,
    flat('M0 0H375V667H0Z','#ffe1bd')+
    pair(windowPane+flat('M0 0H58V103Q63 144 32 215Q57 272 52 355Q19 368 0 353Z','#d86891')+
      p('M31 116Q29 183 14 213L25 335','none','#f592a8',11)+
      p('M0 216L33 211','none',gold,10),375)+
    pair(flat('M0 0H190V33Q106 147 0 103Z','#f28ca1')+
      p('M0 102Q101 147 188 34','none','#ffcb5c',7),375)+
    at(187.5,147,p('M0-150V16','none','#c18452',5)+
      pair(p('M0 8Q-35 32-54-6M-30 15V33','none','#ce8746',5)+
        e(-54,-15,15,19,'#ffed9e')+e(-54,-15,9,13,milk)+
        flat('M-30 29Q-47 51-30 53Q-13 51-30 29','#69cdd5'),0)+
      e(0,4,11,11,gold)+flat('M0 15Q-23 47 0 51Q23 47 0 15','#f19fb9')+glint(-2,36,.7))+
    flat('M0 367H375V667H0Z','#ffc59f')+p('M0 369H375','none','#e49d81',6)+
    flat('M128 373H247L401 667H-26Z','#ee86a2')+
    pair(p('M135 374L-6 667','none','#ffda7b',6),375)+
    [72,187,303].map(x=>e(x,424,x===187?63:32,5,x===187?'#d36b8d':'#e9a585')).join(''));

  const girls = {
    sakura: {
      skin:'#ffdbbf', hair:'#763950', light:'#b8616c', dress:'#ff779e', shade:'#d94380', trim:'#ffccd4',
      back:pair(p('M33 47C13 54 19 73 24 76Q7 97 31 108Q50 111 48 83Z','#763950')),
      bangs:'M26 53C19 31 32 13 60 13C88 13 102 34 94 55Q81 52 75 35Q60 53 38 48L43 41Q34 51 26 53Z',
      cut:'M42 103Q21 106 13 135Q17 148 32 146Q44 155 60 148Q76 155 88 146Q103 148 107 135Q99 106 78 103Z'
    },
    sora: {
      skin:'#d89063', hair:'#383152', light:'#736695', dress:'#65cafa', shade:'#5573d6', trim:'#cefaff',
      back:p('M28 46Q14 77 23 87Q16 101 38 99H85Q107 100 97 81Q103 72 92 45Z','#383152'),
      bangs:'M26 57Q13 44 25 34Q23 21 39 20Q45 12 60 13Q75 12 81 20Q98 20 96 35Q107 46 94 57L87 44Q77 49 71 39Q59 50 50 39Q42 49 34 44Z',
      cut:'M42 103Q26 112 12 139Q60 160 108 139Q94 112 78 103Z'
    },
    mori: {
      skin:'#ffbc92', hair:'#b35429', light:'#f69848', dress:'#49d5ae', shade:'#15988f', trim:'#c4faac',
      back:pair(p('M32 43Q13 53 27 68Q15 83 29 89Q8 102 31 115Q51 107 43 91L49 52Z','#b35429')),
      bangs:'M26 56C14 33 35 13 60 13C86 13 104 35 94 55Q74 49 58 31Q51 50 26 56Z',
      cut:'M43 103Q24 104 12 137Q21 148 38 144Q60 159 82 144Q99 148 108 137Q96 104 77 103Z'
    }
  };
  function princess(id,done) {
    const {skin,hair,light,dress,shade,trim,back,bangs,cut} = girls[id];
    const face = pair(e(28,61,7,8,skin,ink))+
      p('M26 53C26 26 94 26 94 53Q99 87 60 87Q21 87 26 53Z',skin)+p(bangs,hair)+
      p('M38 31Q42 25 50 24M58 22H61','none',light,4)+
      pair(e(37,68,6,3.7,'#ff8782')+(done?
        p('M40 61Q45 52 50 61','none',ink,3.7):
        e(45,57,4.4,6.3,ink)+e(44,54.5,1.6,1.9,'white'))+
        e(26,69,3.5,3.5,gold,ink))+
      p('M53 67Q60 70 67 67Q66 77 60 77Q54 77 53 67Z','#ef606e',ink,2.4);
    const arms = done?
      p('M37 86Q30 100 15 111C4 108 1 125 14 125Q35 118 48 96Z',skin):
      p('M40 107Q6 93 15 35C5 25 12 12 23 13Q35 10 33 26Q33 30 26 34Q21 80 46 89Z',skin);
    const y = done?0:17;
    return svg(120,160,
      at(0,y,back)+pair(e(45,151,11,7,shade,ink)+arms)+
      pair(e(38,done?91:100,11,11,trim,ink))+
      p(done?'M36 82Q60 75 84 82L77 109H43Z':'M34 98Q60 88 86 98L79 114H41Z',dress)+
      at(done?0:2.4,done?0:8,p(cut,shade)+
        flat('M42 104Q26 114 16 135Q58 151 104 135Q94 114 78 104Z',dress)+
        (id==='sakura'?pair(p('M59 106Q47 135 16 134Q24 111 42 104Z',trim,shade,2)):
         id==='sora'?p('M20 132Q30 141 40 132Q50 143 60 133Q70 143 80 132Q90 141 100 132','none',trim,5):
         pair(flat('M60 105Q60 126 39 137Q30 122 44 105Z',trim)))+
        pair(glint(30,125,.65)+glint(46,134,.48))+glint(60,123,.87,milk)+
        p('M43 104Q60 109 77 104','none',gold,6)+bow(60,105,.72,trim),done?1:0.96)+
      (done?pair(e(14,120,7,7,skin,ink)):'')+at(0,y,face));
  }

  const rim = svg(100,50,e(50,12,46,9,'#9d5336',ink)+
    p('M4 12A46 9 0 0 1 96 12','none','#ffd580',3));
  const basket = svg(100,50,
    p('M4 12A46 9 0 0 0 96 12L84 42Q82 48 50 48Q18 48 16 42Z','#e99a4b')+
    p('M12 26Q50 36 88 26M16 36Q50 45 84 36','none','#ffdc8b',5)+
    pair(p('M19 22L26 43M32 25L36 45','none','#b46839',3),100)+
    p('M4 12A46 9 0 0 0 96 12L94 18A44 9 0 0 1 6 18Z','#ffcf72',ink,2)+
    pair(p('M49 32L37 44L46 42L50 46Z','#ed557c',ink,2),100)+bow(50,32,.89,'#ff7596'));
  const starD = 'M26 7Q30-1 34 7L40 18L53 20Q61 21 55 28L46 37L48 50Q49 58 41 54L30 48L18 54Q10 58 12 49L14 37L5 28Q-1 21 7 20L20 18Z';
  const star = (base,top) => svg(60,60,p(starD,base,ink,3.5)+
    at(3,1,flat(starD,top),.89)+p('M13 25L23 23L28 14','none',milk,4)+glint(36,35,.72));
  const heart = 'M30 55C23 50 4 37 4 22C4 6 21 1 30 14C39 1 56 6 56 22C56 37 37 50 30 55Z';
  const drop = 'M27 5Q30 1 33 5C39 14 52 26 52 36A22 21 0 0 1 8 36C8 26 21 14 27 5Z';
  const gems = {
    h_ki:star('#ff932b','#ffdf38'),h_momo:star('#ec487d','#ff9dc6'),h_ao:star('#2699ec','#73f3ff'),
    m_aka:svg(60,60,p(heart,'#d82a57',ink,3.5)+at(3,1,flat(heart,'#ff5366'),.9)+
      flat('M9 26L21 18L30 23L42 18L51 26L30 46Z','#ff8796')+glint(18,19,1.1)+e(42,15,4,2,milk)),
    m_midori:svg(60,60,e(30,30,26,26,'#13b793',ink)+
      flat('M30 6L48 12L54 30L40 39L20 39L6 30L12 12Z','#9bffba')+
      flat('M6 30L20 39L30 54L12 47Z M54 30L40 39L30 54L48 47Z','#56ecb0')+
      flat('M18 21L30 15L42 21L45 34L30 44L15 34Z','#2ee89b')+glint(19,19,1.28)+glint(41,36,.64)),
    m_murasaki:svg(60,60,p(drop,'#9955df',ink,3.5)+at(3,0,flat(drop,'#d497ff'),.88)+
      flat('M30 10L18 36L30 46L42 36Z','#f4cbff')+glint(21,29,1.22)+glint(37,42,.62)),
    m_tsuki:svg(60,60,p('M34 5C7 0-7 38 18 52Q40 64 55 39Q57 34 52 36C28 44 18 20 35 10Q39 6 34 5Z','#ffb12d',ink,3.5)+
      flat('M32 7C12 5 1 30 15 43Q32 59 51 39C29 47 13 21 32 7Z','#ffe661')+
      p('M12 27Q13 18 20 14','none',milk,4)+glint(41,23,.98,'#fff5a2')),
  };
  const tiara = svg(100,50,
    p('M15 46L6 16Q27 39 32 13Q45 35 50 10Q55 35 68 13Q73 39 94 16L85 46Q50 40 15 46Z',gold,ink,4)+
    pair(e(7,16,4.5,4.5,'#ff88a0',ink)+e(32,14,4,4,'#7ffaff',ink)+e(26,35,5,5,'#64e4f6',ink),100)+
    at(33,0,p(starD,'#fff078',ink,5),.57)+e(50,36,7,8,'#ff6389',ink)+glint(48,34,.48));

  function friend(kind,fur,coat) {
    const bunny = kind==='usagi', cat = kind==='neko', sheep = kind==='hitsuji';
    const ears = bunny?
      p('M29 53C13 1 44-17 48 44Z',fur)+flat('M34 42Q24 8 35 13Q42 17 42 42Z','#ffabb6'):
      cat?p('M18 65L20 24Q23 17 48 43Z',fur)+flat('M25 47L26 31L38 42Z','#ffaca2'):
      sheep?e(21,69,13,10,'#916558',ink):
      e(29,44,16,16,fur,ink)+e(29,44,9,9,'#f5ac81');
    const head = sheep?rows(12,i=>at(60+32*Math.cos(i*Math.PI/6),68+27*Math.sin(i*Math.PI/6),e(0,0,13,13,milk,ink)))+
      e(60,68,40,35,milk)+e(60,72,33,27,fur,ink)+
      pair(e(46,49,12,10,milk))+e(60,46,12,13,milk):
      p(cat?'M18 62L20 45L40 40Q60 34 80 40L100 45L102 62C114 116 6 116 18 62Z':
        'M17 69C17 24 103 24 103 69C103 115 17 115 17 69Z',fur);
    return svg(120,150,
      pair(e(43,139,14,9,fur,ink))+
      p('M38 98Q18 104 19 122Q29 137 41 114M79 104Q92 99 97 80C108 65 118 80 113 93Q108 114 82 122',fur)+
      p('M36 95Q60 84 84 95L90 131Q60 144 30 131Z',coat)+
      flat('M42 99L60 127L78 99Z',milk)+e(60,130,3,3,gold)+
      pair(ears)+head+
      (cat?pair(p('M23 76L11 73M23 82L12 84','none',ink,2.5))+flat('M49 39Q51 59 57 38L63 38Q69 59 71 39Z','#d57a3c'):'')+
      pair(e(43,69,4.3,5.8,ink)+e(42,67,1.5,1.7,'white')+e(34,80,6,3.5,'#ff9090'))+
      e(60,82,15,11,milk)+e(60,77,5,3.6,ink)+p('M60 78V82Q56 89 51 83M60 82Q64 89 69 83','none',ink,2.6)+
      bow(60,105,1.03,cat||sheep?'#ff7084':'#55dbcd'),3.6);
  }

  const art = {bg:garden,bg_goal:hall,kago_oku:rim,kago:basket,tiara,...gems,
    usagi:friend('usagi','#fff6ee','#ec729e'),neko:friend('neko','#ffbf6d','#5baedf'),
    kuma:friend('kuma','#bd784d','#9a83dc'),hitsuji:friend('hitsuji','#edbb94','#51bfa7')};
  for (const id of Object.keys(girls)) {
    art[id] = princess(id,false);
    art[id+'_a'] = princess(id,true);
  }
  window.ART = Object.assign(window.ART || {},
    Object.fromEntries(Object.entries(art).map(([id,body])=>['hoshi/'+id,body])));
})();
