(() => {
  const ink = '#293953', milk = '#fff8df', gold = '#ffcf44', rose = '#ff6576', aqua = '#39c5be';
  const svg = (w,h,body,line=2) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,w) => `<path d="${d}" fill="${c}" stroke="${s}"${w?' stroke-width="'+w+'"':''}/>`;
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const r = (x,y,w,h,t,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${t}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1,a=0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${b}</g>`;
  const both = b => b + `<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const rep = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const glint = (x,y,k,c=milk) => at(x,y,p('M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10',c,'none'),k);
  const flower = p('M-5-8C-5-17 5-17 5-8C13-12 18-2 10 2C17 9 8 16 3 10Q0 18-5 11C-13 15-16 6-10 2C-18-2-13-12-5-8Z','#ff7397')+e(0,0,5.5,5.5,gold,ink);
  const cake = r(-13,-3,26,15,2,'#ffdc87',ink)+r(-12,4,24,3,0,rose)
    +p('M-14-3Q-14-7-9-7H9Q14-7 14-3V0Q11 6 7 1Q3-3 1 2Q-3 7-6 1Q-8-1-10 1Q-15 3-14-3Z','#fffdf5')
    +p('M-5-10Q-5-16 0-16Q5-16 5-10Q5-6 0-6Q-5-6-5-10Z',rose)+e(-1.5,-12,1,1,'white');
  const ball = e(0,0,14,14,gold,ink)+p('M-12-7Q0-11 4-4Q-4-4-5 13A14 14 0 0 1-12-7Z',rose)
    +p('M4-4Q10-5 13 4Q10 12 1 14Q8 5 4-4Z','#47b8ef')+e(4,-4,3,3,'white',ink)+e(-6,-7,2,1.5,'white');
  const star = p('M-3-13Q0-18 3-13L6-6L13-5Q18-4 14 0L9 5L10 12Q10 16 6 14L0 10L-7 14Q-11 16-10 11L-9 5L-15-1Q-18-5-12-5L-6-6Z',gold)+p('M-3-5L0-11','none','#fff6ab',2.5);
  const icons = [flower,cake,ball,star];
  const signs = {};
  icons.forEach((b,i)=>{
    signs['elevator/s_'+i]=svg(44,44,p('M17 37A18.5 18.5 0 1 1 27 37L22 43Z','white')+at(22,19.5,b,.94),1.9);
  });

  // 各店の飾りは天井から46px以内に収める。
  const shops = [
    rep(3,i=>at(17+i*30,0,p('M0 24V39M0 35Q-10 35-10 28Q-2 28 0 35M0 34Q3 26 10 27Q9 34 0 34','#65bd75','#39765e',1.5)
      +p('M-10 35H10L7 45H-7Z',['#63cad1','#ff975f','#63cad1'][i])+at(0,19,flower,i===1?1:.73))),
    rep(7,i=>r(i*13.5,0,13.5,12,5,i%2?milk:'#ff8195'))+
      r(9,42,77,4,2,milk,'#935469')+at(47,29,cake,1.04)+at(19,34,cake,.61)+at(75,34,cake,.61),
    r(8,41,78,5,2,'#f9af5c',ink)+at(30,25,ball,1.12)+r(54,25,16,16,2,rose,ink)+r(70,25,15,16,2,gold,ink)
      +p('M52 24L64 10L76 24Z',aqua)+e(62,33,3,3,milk),
    glint(11,12,.52)+glint(44,33,.46)+glint(83,12,.57)+at(27,21,star,1)
      +p('M64 27L54 45M64 27L74 45M64 27V44','none',milk,2.6)
      +at(63,23,r(-21,-8,31,16,3,'#73dce4',ink)+r(-22,-10,6,20,2,gold,ink)+r(10,-4,10,8,1,milk,ink),.94,24)
  ];
  const floor = i => at(0,462-i*120,
    r(36,0,94,110,0,['#fff9d7','#fff1e1','#f0fcff','#f5efff'][i])+
    r(244,0,95,110,0,['#cdf198','#ffced5','#a4e4ff','#41477f'][i])+
    at(244,0,shops[i])+[36,244].map(x=>at(x,0,
      r(0,94,x===36?94:95,16,0,'#ffdda2')+p('M0 94H94','none','#c18c69',1.5)
      +r(0,110,x===36?94:95,10,0,'#ec9d67',ink)+r(1,111,92,3,0,milk))).join(''));
  const cloud = p('M-46 0Q-49-15-28-15C-21-43 10-41 16-21Q33-25 35-11Q52-10 49 0Z','#fffdf0','none');
  const bg = svg(375,667,r(0,0,375,667,0,'#a6e6fa')+at(62,57,cloud)+at(323,45,cloud,.8)
    +r(0,580,375,87,0,'#ffe3b2')+rep(2,i=>at(i?358:17,570,e(0,0,39,14,'#66b99c')+e(0,-20,24,35,'#80cf89')+e(-6,-35,5,7,'#bce886')))
    +r(30,90,315,492,4,'#ffba68',ink)+rep(4,floor)
    +r(130,92,114,490,0,'#7490a7',ink)+r(133,94,108,486,0,'#40536e')
    +r(26,80,323,14,6,'#f58062',ink)+r(30,82,315,4,2,'#ffce86')
    +p('M92 80Q98 64 116 64H145Q160 44 187 44Q214 44 229 64H259Q276 64 282 80Z',milk)
    +at(187,62,star,1.09)+[122,142,232,252].map(x=>e(x,72,4,4,aqua)).join('')
    +p('M0 609H375M0 650H375M68 609L56 650M307 609L319 650','none','#f3c999',2));
  const hako = svg(104,108,r(1,1,102,106,6,gold,ink)+r(4,6,96,96,2,'#b0edee',ink)
    +r(10,11,84,76,4,'#e1fcf4')+p('M4 102L11 87H93L100 102Z','#66c5c9')
    +e(52,5,5,4,'#ffffef',ink)+r(10,103,84,2,1,milk));
  // 偶奇規則でガラス部分を抜く。左右の窓の内縁は細くする。
  const tobira = svg(48,96,`<path fill-rule="evenodd" fill="#ff8561" d="M1 1H47V95H1Z
    M7 25Q7 15 17 15H41Q45 15 45 20V69Q45 74 41 74H16Q7 74 7 65Z"/>`
    +r(4,4,40,4,2,'#ffbb84')+r(4,88,40,5,2,'#df5652')
    +p('M5 63V24Q5 13 17 13H40','none',milk,2)+r(12,80,25,3,1.5,'#ba4746')
    +p('M11 35L24 21M11 44L17 37','none','#ffffffaa',3),1.8);

  const flags = rep(11,i=>{
    const x=7+i*36, y=64+53*(1-((x-187)/188)**2);
    return at(x,y,p('M-14 0H14L0 29Z',[rose,gold,aqua,milk][i%4])+e(0,8,3,3,'white'),1,(187-x)*.16);
  });
  const balloon = (x,y,c) => at(x,y,p('M0 31Q-12 60 0 78T-3 130','none','#fff6db')
    +p('M0 24L-5 33H5Z',c)+e(0,0,23,29,c,ink)+e(-9,-12,5,8,'#ffffffaa'));
  const goal = svg(375,667,r(0,0,375,667,0,'#8788cf')+
    [silhouette(156,'#ba97cf'),silhouette(211,'#f9abc0'),silhouette(260,'#ffd69f')].join('')
    +e(187,264,50,50,'#fff5be')+at(87,267,cloud,.8)+at(310,245,cloud,.66)
    +rep(10,i=>at(40*i,285+i*37%60,r(-22,0,44,111,3,'#aa89b2')+rep(3,j=>r(-16+j*12,8,6,10,1,'#ffe7ae'))))
    +r(0,358,375,309,0,'#f9c38f')+r(0,352,375,11,4,milk,ink)
    +p('M0 392H375M0 465H375M0 551H375M0 657H375','none','#eda77f')
    +e(187,424,176,34,'#d77b78')+e(187,420,176,33,'#ff9790')+e(187,420,163,27,'#ffbd98')
    +[89,187,285].map(x=>e(x,422,35,6,'#ce7971')).join('')
    +balloon(38,200,rose)+balloon(336,187,aqua)
    +p('M-4 62Q187 172 379 62')+flags+at(187,185,star,1.7)
    +glint(132,191,1)+glint(245,176,1.2)+glint(97,231,.7)+glint(284,218,.7)
    +rep(25,i=>at(18+(i*67)%340,22+(i*43)%142,r(-3,-6,6,12,2,[gold,milk,aqua,rose][i%4]),.8,i*37)));
  function silhouette(y,c) {
    return at(0,y,p('M0 0Q100 24 187 4T375 0V300H0Z',c,'none'));
  }

  const animals = {};
  const peach = '#ff938d', cream = '#fff1cf';
  const cap = at(61,26,p('M-21 2Q-21-13-6-13L7-13Q20-12 20 2Z',gold)+r(-27,0,54,8,4,gold,ink)
    +r(-19,-5,38,5,1,'#ed6955'),.92,-8);
  const bow = at(86,34,p('M0 0Q-23-18-17 7Q-15 14 0 5Q22 14 16-5Q13-13 0 0Z',rose)+e(0,2,5,5,gold,ink),.84,18);
  function animal(id,fur,coat,ears,features,hat='',tail='',head='',snout='',feet=fur) {
    for (const joy of [false,true]) {
      const arms = joy?'M35 98C24 94 19 75 8 81C-6 90 12 116 33 116Z':
        'M32 94C18 96 8 115 20 120Q31 124 39 105Z';
      const eyes = joy?p('M33 66Q41 53 49 66','none',ink,5):
        e(41,63,5,6.5,ink)+e(39.5,60.5,1.8,1.8,'white');
      const smile = joy?p('M50 75Q60 77 70 75C70 93 50 93 50 75Z','#a33e51',ink,3)+e(60,83,5,2.7,'#ff938e'):
        p('M53 76Q60 84 67 76','none',ink,3.5);
      animals['elevator/'+id+(joy?'_a':'')] = svg(120,140,
        tail+both(e(43,129,14,9,feet,ink))+both(p(arms,fur))
        +p('M39 85Q26 98 27 121Q60 131 93 121Q94 99 81 85Z',coat)
        +p('M36 96L77 118','none',ink,7)+p('M36 96L77 118','none',cream,4)
        +r(64,106,26,19,6,gold,ink)+p('M66 112Q77 122 88 112','none',ink,2.5)+e(77,116,2.5,2.5,milk)
        +ears+(head||p('M14 63C14 36 33 24 60 24S106 36 106 63Q110 98 60 98T14 63Z',fur))
        +features+both(e(28,74,8,5,peach)+eyes)+(snout?snout(joy):smile)+hat,4);
    }
  }
  const roundEars = (fur,inner) => both(e(27,32,19,19,fur,ink)+e(27,32,11,11,inner));
  const muzzle = e(60,75,20,16,cream)+e(60,69,6,4,ink);
  animal('kuma','#c28750',aqua,roundEars('#c28750','#895539'),muzzle,cap);
  animal('usagi','#fffaf2',rose,both(p('M29 41C19-6 46-12 49 35Z','#fffaf2')
    +p('M35 33Q29 7 37 10Q42 12 43 32Z','#ffb4bf','none')),e(60,70,5,3,'#cf777b'),bow);
  animal('buta','#ffb0b8','#7596ef',both(p('M16 48Q7 13 20 16Q41 18 44 33Z','#ff919e')),
    '',cap,'','',joy=>(joy?p('M51 81Q60 101 69 81Z','#bc4254',ink,3):p('M55 85Q60 90 65 85','none',ink,3))
      +e(60,73,15,10,'#ff8199',ink)+both(e(54,73,2.4,4,ink)));
  animal('neko','#ffbd63','#ed6962','',both(p('M18 72L5 69M20 80L8 83','none',ink,3))
    +p('M50 27L54 42L60 27L66 42L70 27Z','#dc773e','none')+muzzle,bow,'',
    p('M16 55L17 19Q18 11 26 16L44 27Q60 23 76 27L94 16Q102 11 103 19L104 55Q116 98 60 98T16 55Z','#ffbd63')
    +both(p('M23 39V23L36 31Z','#ff8e87','none')));
  animal('penguin','#394e73','#54bbdc','',p('M60 52C28 15-6 94 60 94S92 15 60 52Z','#fffdf3','none'),
    cap,'','',joy=>p(joy?'M46 72Q60 61 74 72Q60 98 46 72Z':'M46 72Q60 61 74 72Q60 85 46 72Z',gold,ink,3),'#ffa645');
  animal('zou','#95c7ec','#f77956',both(e(24,59,22,30,'#95c7ec',ink)+e(22,59,14,21,'#e1acca')),
    '',cap,'',e(60,60,38,38,'#95c7ec',ink),joy=>
      (joy?p('M57 80Q69 98 78 77Z','#d65568',ink,3):p('M62 82Q69 89 74 81','none',ink,3))
      +p('M51 70Q53 90 44 85C31 77 27 95 41 99Q71 107 68 70','#95c7ec')
      +p('M57 77H61M56 84H60','none','#507798',2.5));
  animal('risu','#d88249','#78bf72',both(e(31,30,13,18,'#d88249',ink)+e(31,29,6,10,'#ffc494')),
    both(e(41,77,23,16,cream)+p('M46 28L52 48L56 27Z','#964829','none'))+e(60,69,6,4,ink),
    bow,p('M80 123C133 119 123 53 91 72Q75 84 95 99Q76 98 80 123Z','#c66a37')
    +p('M96 110Q113 99 104 87','none',cream,6));
  window.ART = Object.assign(window.ART || {}, {
    'elevator/bg':bg, 'elevator/bg_goal':goal, 'elevator/hako':hako,
    'elevator/tobira':tobira, ...signs, ...animals
  });
})();
