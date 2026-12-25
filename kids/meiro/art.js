(() => {
  const ink = '#293953', shell = '#495074', cream = '#fff0cd';
  const svg = (s, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s===375?667:s}"${s===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${s===375?'none':ink}" stroke-width="${s===120?4:3.2}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const path = (c,d,line) => `<path fill="${c}" d="${d}"${line?` stroke="${line}"`:''}/>`;
  const dot = (x,y,r,c,h=r,line='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${line}"/>`;
  const at = (x,y,b,s=1,a=0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${b}</g>`;
  const both = b => b + `<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const flat = (c,d) => path(c,d,'none');
  const bow = path('#ff5063','M0 0Q-25-23-20 6Q-19 18 0 5Q23 20 20-5Q19-16 0 0Z') + dot(0,2,6,'#ffac77',6,ink);
  const hats = {
    aka: at(60,21,bow,1.12,-6),
    ao: path('#459ef4','M27 35C27 0 80-6 89 31Z') +
      path('none','M49 27Q49 15 61 9','#a0e6ff') +
      path('#69ccff','M24 31Q61 20 95 30Q109 39 93 42Q55 34 28 40Q20 40 24 31Z'),
    ki: path('#ffc330','M25 35C24-3 96-3 95 35Z') +
      path('#ffe56b','M53 26V10Q53 4 60 4T67 10V26') +
      path('#ffe064','M20 32Q60 22 100 32L99 41Q60 34 21 41Z'),
    kazoku: at(84,29,bow,.68,19),
    chibi: path('#9ad945','M60 25Q33 24 38 9Q52 4 60 25Q65 2 83 8Q86 23 60 25Z')
  };
  function ant(kind, happy) {
    const baby = kind==='chibi', mom = kind==='kazoku';
    const arm = happy ? 'M42 91Q24 92 13 72' : 'M43 86Q31 85 22 96';
    const hand = happy ? [12,71] : [21,96];
    const face = both(dot(36,62,8,'#ff9989',5) + (happy ?
      path('none','M37 56Q43 44 49 56') :
      dot(43,54,5,ink,7)+dot(42,51,1.8,'white'))) +
      (happy ? path('#eb5965','M49 61Q60 64 71 61Q70 74 60 74T49 61Z') :
        path('none','M52 63Q60 73 68 63'));
    const body = both(path('none','M51 97L44 109') +
      path(shell,'M54 108Q45 99 34 107Q26 116 43 114H51Q56 114 54 108Z')) +
      both(`<g stroke-width="9">${path('none',arm)}</g>` + dot(...hand,7,shell,7,ink)) +
      dot(60,88,22,shell,18,ink) +
      path('#ffbd52','M40 86Q60 94 80 86L81 94Q60 103 39 94Z') +
      (mom ? path('#fffefa','M46 76H74Q71 90 84 100Q60 115 36 100Q49 90 46 76Z') +
        flat('#ff7384','M60 99Q46 89 55 87Q58 86 60 90Q66 83 69 90Q70 94 60 99Z') : '');
    const head = both(path('none','M36 32Q33 16 20 12')+dot(19,12,6,shell,6,ink)) +
      path(shell,'M17 53C17 5 103 5 103 53C103 93 17 93 17 53Z') +
      path(cream,'M24 57C24 36 44 34 60 42C76 34 96 36 96 57C96 86 24 86 24 57Z') +
      face + hats[kind];
    return svg(120,baby ? at(6,11.6,body+head,.9) : body+head);
  }

  const berry = dot(0,0,8.8,'#9862cc',9,ink)+dot(-3,-3,2.6,'#ecd2ff');
  const snacks = {
    ichigo: path('#ff4857','M30 55C17 54-8 16 21 13H39C68 16 43 54 30 55Z') +
      path('#83cc49','M29 12Q18 3 10 11L21 15L14 22Q24 23 30 17Q36 24 46 22L39 15L50 11Q41 5 34 11L35 5L29 4Z') +
      [[17,28],[30,26],[43,28],[24,36],[36,36],[30,45]].map(([x,y])=>dot(x,y,1.8,'#fff197',2.6)).join(''),
    cookie: path('#de9343','M55 31C58 46 43 57 29 56C12 56 1 43 5 26C7 11 20 1 35 5Q33 14 43 14Q42 24 54 23Z') +
      flat('#ffcf77','M8 30Q10 6 32 8Q32 16 40 17Q40 25 52 26C51 53 10 58 8 30Z') +
      [[18,21],[31,16],[37,32],[19,37],[31,46],[46,28]].map(([x,y],i)=>dot(x,y,i%2?3:4.5,'#84432e')).join(''),
    ame: at(30,30,path('#55d8dd','M-11 0L-25-13L-28-4L-24 1L-28 9L-24 13Z M11 0L25-13L28-4L24 1L28 9L24 13Z') +
      dot(0,0,17,'#fff8da',17,ink)+flat('#ff6188','M0 0Q-2-12-13-7Q-9-15-2-15Q6-10 0 0Q11-9 8-13Q15-9 15 1Q7 6 0 0Q13 8 9 12Q0 18-8 13Q2 11 0 0Q-6 11-14 6Q-16 1-15-3Q-10 3 0 0')+dot(-7,-8,3,'white'),1,-30),
    cheese: path('#ffb62b','M5 29L35 8Q52 11 55 23V46L36 49Q29 38 25 51L5 53Z') +
      path('#ffe972','M5 29L35 8Q52 11 55 23Z')+dot(19,39,5,'#e58725')+dot(43,34,4,'#e58725')+dot(35,19,6,'#ffb32d',3),
    budou: path('none','M29 23Q28 11 37 4')+path('#84cf48','M30 17Q10 21 9 5Q25 2 30 17Z')+
      [[30,47],[21,36],[39,36],[15,23],[45,23],[30,24]].map(([x,y])=>at(x,y,berry)).join(''),
    donut: `<path fill="#e79946" fill-rule="evenodd" d="M56 30a26 26 0 1 1-52 0a26 26 0 1 1 52 0M38 30a8 8 0 1 0-16 0a8 8 0 1 0 16 0"/>`+
      `<path fill="#ff89ab" stroke="none" fill-rule="evenodd" d="M7 28C7 0 52-2 53 29Q52 41 45 36Q42 48 34 42Q26 53 21 41Q10 45 12 35Q6 36 7 28M40 30a10 10 0 1 0-20 0a10 10 0 1 0 20 0"/>`+
      path('none','M14 23l4 2M29 12l4 2M41 35l4-3','#fffbd4')+path('none','M21 15l-2 3M42 19l3 3M19 34l3 3','#58bccc')
  };

  const soil = flat('#c88457','M0 0H375V667H0Z') +
    flat('#d99460','M0 0H375V292Q301 325 197 292T0 301Z') +
    flat('#b77350','M0 492Q97 458 184 490T375 475V667H0Z') +
    [[30,173],[135,161],[254,178],[358,231],[112,257],[228,268],[26,321],
     [140,365],[254,346],[352,390],[33,461],[151,465],[271,474],[234,521],
     [19,549],[95,596],[287,573],[337,633],[41,653]].map(([x,y],i)=>
      at(x,y,flat('#a96243','M-10 1Q-5-10 4-7Q17 1 9 5Q-14 9-10 1')+
        flat('#e8aa77','M-9 0Q-4-10 4-7Q14-1 8 1Q0 5-9 0')+
        dot(16,8,3,'#a96243',2)+dot(-14,-12,3,'#edb37b',2),.65+i%3*.22,i%2?18:-20)).join('');
  const bloom = (x,y,c,s) => at(x,y,
    path('none','M0 0Q-5 23 3 54','#549343')+
    flat('#61b54a','M0 34Q-21 34-23 16Q-7 14 0 34M0 27Q19 27 22 10Q5 11 0 27')+
    [0,72,144,216,288].map(a=>at(0,0,dot(0,-10,8,c,10),1,a)).join('')+
    dot(0,0,8,'#ffb424')+dot(-2,-3,3,'#ffe775'),s);
  const meadow = flat('#a6e6fa','M0 0H375V130H0Z') +
    flat('#f6ffff','M-5 57Q24 25 47 44C55 11 106 14 110 45Q136 39 142 57Z M235 44Q240 24 259 29C271 0 314 10 317 31Q346 23 353 44Z')+
    flat('#b9e573','M0 85Q52 57 144 96T300 83Q337 66 375 72V130H0Z')+
    flat('#8ad154','M0 105Q65 87 167 110Q267 83 375 101V130H0Z')+
    bloom(107,78,'#fffdf2',1.05)+bloom(269,72,'#ff8394',1.18)+bloom(310,101,'#fff7d5',.62)+
    path('none','M104 128Q110 152 132 162L137 184M119 154L116 172M273 130Q249 153 246 176M258 147L240 151M27 129L17 161L24 177M348 129L361 158','#ac643e')+
    flat('#629f44','M0 118H375V130H0Z')+
    Array.from({length:16},(_,i)=>at(i*25,125,flat(i%2?'#77c74a':'#9bda50','M-14 0L-20-15L-6-9Q-6-26 0-24L5-10L16-17L13 0Z'),1,i%2?4:-4)).join('');

  const sparkle = (x,y,s) => at(x,y,flat('#fff9c4','M0-14Q2-2 11 0Q2 2 0 14Q-2 2-11 0Q-2-2 0-14'),s);
  const feast = soil +
    path('#ffe3ad','M-16 370Q-3 108 126 96Q200 64 266 106Q391 136 393 374V680H-16Z','#8a503a')+
    flat('#f3c583','M0 362Q184 322 375 362V667H0Z')+
    flat('#eaa96c','M0 475Q192 421 375 475V667H0Z')+
    path('none','M49 92Q185 219 326 92','#844d39')+
    [[87,122,31],[135,145,15],[187,155,0],[239,145,-15],[287,122,-31]].map(([x,y,a],i)=>
      at(x,y,flat(['#ff7773','#81cb65','#ffbf29','#56bddb','#ff7773'][i],'M-16 0H16L0 29Z'),1,a)).join('')+
    dot(187,335,141,'#d39257',22)+
    path('#9ccbd1','M52 307Q60 349 187 347Q314 349 322 307Z','#86533f')+
    dot(187,307,135,'#fffcde',20,'#86533f')+
    [[188,228,'ichigo',1.54,8],[132,261,'cookie',1.52,-18],[240,255,'budou',1.52,14],
     [87,287,'ame',1.23,8],[281,285,'cheese',1.26,5],[207,282,'donut',1.42,-6],
     [150,290,'ichigo',1.27,-18]].map(([x,y,key,s,a])=>
       at(x,y,`<g stroke="${ink}">${at(-30,-30,snacks[key])}</g>`,s,a)).join('')+
    sparkle(86,211,1)+sparkle(272,192,.8)+sparkle(306,233,.55)+sparkle(118,188,.5)+
    [[84,36],[187,48],[290,33]].map(([x,r])=>dot(x,420,r,'#c78750',8)).join('')+
    sparkle(81,478,.8)+sparkle(301,516,1)+sparkle(60,526,.45)+sparkle(285,458,.5);

  const parts = {};
  for (const kind of Object.keys(hats)) {
    const name = 'meiro/' + (['kazoku','chibi'].includes(kind)?kind:'ari_'+kind);
    parts[name] = ant(kind,false);
    parts[name+'_a'] = ant(kind,true);
  }
  for (const [name,b] of Object.entries(snacks)) parts['meiro/o_'+name] = svg(60,b);
  window.ART = Object.assign(window.ART || {}, {
    'meiro/bg': svg(375,soil+meadow),
    'meiro/bg_goal': svg(375,feast),
    ...parts
  });
})();
