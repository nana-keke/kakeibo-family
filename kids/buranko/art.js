(() => {
  const ink = '#293953', milk = '#fff9e6', pink = '#ff958a';
  const svg = (w,h,b,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`;
  const at = (x,y,b,s=1,t=s) => `<g transform="translate(${x} ${y}) scale(${s} ${t})">${b}</g>`;
  const pair = (b,axis=0) => b + at(2*axis,0,b,-1,1);
  const p = (c,d,edge=ink) => `<path fill="${c}" stroke="${edge}" d="${d}"/>`;
  const flat = (c,d) => p(c,d,'none');
  const o = (x,y,a,b,c,edge='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${edge}"/>`;
  const flower = (x,y,s,c) => at(x,y,
    Array.from({length:5},(_,i)=>`<g transform="rotate(${72*i})">${o(0,-6,4.8,6,c)}</g>`).join('')+o(0,0,4,4,'#ffb537'),s);
  const cloud = flat('#fffef4','M-56 0C-71-2-62-24-41-21C-36-51 2-50 9-29Q35-39 39-17C65-19 72 0 53 0Z');
  const bush = flat('#50ad82','M-10 0V-58Q10-80 25-52Q49-58 48-32Q72-30 77 0Z')
    +flat('#79ce83','M-8-36V-58Q10-80 25-52Q49-58 48-32Q35-27 27-36Q14-21-8-36Z')
    +flower(13,-49,.95,'#ffabb4')+flower(39,-27,.8,milk)+flower(58,-14,.65,'#ffe991');
  const tree = flat('#b57953','M-10 0L-6-65H6L10 0Z')
    +flat('#f699a9','M-53-65Q-84-96-53-120Q-57-153-23-155Q1-187 31-154Q64-155 60-116Q88-83 53-62Q28-36 0-52Q-35-35-53-65Z')
    +flat('#ffc2ca','M-60-80Q-77-102-53-120Q-57-153-23-155Q1-187 31-154Q64-155 60-116Q68-89 41-92Q20-65-3-83Q-25-58-60-80Z')
    +flower(-24,-122,1.25,milk)+flower(20,-136,1,'#fff5ec')+flower(39,-96,1.25,'#ff8197')+flower(-4,-84,.8,'#fff1ee');
  const distant = at(188,182,`<g stroke-width="5" stroke="#57889a" fill="none"><path d="M-37 112L0 0L37 112"/><path stroke="#bd865b" stroke-width="3" d="M0 0V78"/><path stroke="#e78a49" stroke-width="8" d="M-12 78H12"/></g>`+o(0,0,6,6,'#ffb845')+o(0,114,47,4,'#87c975'));
  function park(goal) {
    const lawn = goal ? 282 : 395;
    return svg(375,667,flat('#bceefd','M0 0H375V667H0Z')
      +o(136,62,32,32,'#fff4b3')+o(136,62,25,25,'#ffda62')
      +at(62,99,cloud,.81)+at(278,81,cloud,1.04)
      +at(0,lawn,flat('#a0dfac','M0-48Q67-91 170-32Q293-107 375-48V10H0Z')
        +flat('#85d3a0','M0-15Q99-73 218-21Q310-51 375-27V10H0Z')
        +flat('#c8eb8b','M0 0Q187-9 375 0V400H0Z')
        +flat('#b4e47e','M0 1Q187-8 375 1V13Q180 2 0 17Z'))
      +(goal ? at(55,283,tree,.96)+at(329,284,tree,1.07)+distant
        +Array.from({length:15},(_,i)=>flower(5+i*26,287+(i*13)%21,.6+i%3*.18,[milk,'#ff879a','#ffda47','#fff'][i%4])).join('')
        : o(92,424,27,5,'#9ed36e')+o(282,424,27,5,'#9ed36e')+o(187,419,42,5,'#b3df7b'))
      +at(0,lawn+9,bush,goal?1.32:1)+at(375,lawn+5,bush,goal?-1.25:-.9,goal?1.25:.9)
      +[ [23,416],[349,453],[18,556],[332,638],[69,655],[285,476],[103,461],[200,629] ].map(([x,y])=>at(x,y,flat('#a1d66f','M-10 0Q-17-17-3-5Q0-24 3-5Q17-16 10 0Z'),.75)).join('')
      +(goal ? [[18,380],[352,411],[56,490],[320,520],[21,586],[357,618]].map(([x,y])=>flower(x,y,1.2,'#ff94a6')+flower(x+16,y-15,.7,milk)).join('') : ''));
  }
  const frame = svg(220,310, pair(
    p('#46bcb7','M103 8L8 299Q7 306 22 305L116 13Z')
    +flat('#9aebd6','M103 17L13 295L17 295L106 17Z')
    +p('#ffb638','M11 288L25 292L23 305Q16 310 5 305Z'),110)
    +o(110,10,8.5,8.5,'#ff7557',ink)+o(110,10,4,4,'#ffdc75'),3);
  const colors = {
    risu:['#ed9147','#ae542f','#28b7ae'],
    inu:['#ffd27a','#b96a3e','#ee575f'],
    hitsuji:['#fffdf1','#f4be98','#5ab3e4'],
    penguin:['#42638c','#ffa82f','#ff725d'],
    koala:['#a1b8ce','#7893b3','#f7ae33']
  };
  const eye = (x,y,happy) => at(x,y,happy ? p('none','M-6 1Q0-9 6 1') :
    o(0,0,4.8,6.6,ink)+o(-1.4,-2.6,1.8,2,'white'));
  const smile = big => big ? p('#833f50','M-11 0Q0 3 11 0C10 21-10 21-11 0Z')+flat('#ff8790','M-7 8Q0 3 7 8Q0 18-7 8Z')
    : p('none','M-7 0Q0 9 7 0');
  function head(id,side,big) {
    const [fur,accent] = colors[id], beak = id==='penguin', sheep = id==='hitsuji';
    const x = side?19:0;
    let ears='', cap='', face=o(0,0,44,38,fur,ink);
    if(id==='risu') {
      ears=pair(o(-27,-33,11,12,fur,ink)+o(-27,-33,6,7,'#ffb69a'));
      face=p(fur,'M0-38C-24-38-36-24-38-9C-50 4-46 24-28 32Q0 44 28 32C46 24 50 4 38-9C36-24 24-38 0-38Z')
        +flat(milk,'M-42 4Q-33-9-14 3Q0 12 14 3Q33-9 42 4C46 24 24 36 0 36C-24 36-46 24-42 4Z');
    } else if(id==='inu') {
      const ear=p(accent,'M-25-30C-35-44-57-19-54 3Q-52 19-39 12Q-25-1-25-30Z'); cap=side?ear:pair(ear);
      face+=at(x,0,flat(milk,'M-20 21Q-23 7-9 5Q-6-22 0-22Q6-22 9 5Q23 7 20 21Q0 41-20 21Z'),side?.82:1);
    } else if(sheep) {
      ears=pair(p(accent,'M-32-20Q-62-17-53 3Q-43 12-31-6Z'));
      face=p(fur,'M-41-6Q-51-23-33-29Q-31-45-13-40Q0-54 14-40Q31-45 34-28Q51-21 42-5Q53 10 38 19Q36 36 19 34Q0 49-16 35Q-34 40-38 21Q-54 12-41-6Z')
        +o(side?8:0,5,side?32:35,27,accent);
      cap=flat(fur,'M-24-20Q-19-6-7-14Q3-2 14-14Q26-7 28-23Z');
    } else if(beak) {
      face+=flat(milk,'M-40 9C-40-22-15-33 0-12C15-33 40-22 40 9C33 44-33 44-40 9Z');
    } else {
      ears=pair(o(-37,-21,20,21,fur,ink)+o(-38,-20,13,14,'#ffc0b4'));
      face+=o(x,14,20,17,'#e1ebea');
    }
    const nose = beak ? p(accent,'M-11 1Q0-11 11 1Q0 10-11 1Z')
      : id==='koala' ? o(0,-1,8,10,ink)+o(-2,-5,3,2,'#60758c')
      : flat(ink,'M-6-2Q0-5 6-2Q7 2 0 5Q-7 2-6-2Z');
    return ears+face+cap+eye(side?3:-18,-2,big)+eye(side?32:18,-2,big)
      +o(side?-5:-29,10,7,4,pink)+(side?'':o(29,10,7,4,pink))
      +at(x,id==='koala'?5:6,nose+at(0,id==='koala'?11:7,smile(big),sheep?.84:1));
  }
  function tail(rise=0) {
    return p('#de763c',`M49 ${101+rise}C14 ${99+rise} 3 69 3 32C3 13 14 3 28 3C56 3 59 42 35 46Q28 48 22 43C25 61 35 70 50 ${74+rise}Z`)
      +`<path fill="none" stroke="#ffdc91" stroke-width="6" d="M40 ${87+rise}C19 ${77+rise} 11 55 11 30C11 8 40 5 41 24C42 38 22 39 22 27Q22 21 28 21"/>`;
  }
  function animal(id,side,big) {
    const [fur,accent,scarf] = colors[id], foot = ['penguin','hitsuji'].includes(id)?accent:fur;
    if(side) return svg(120,130,
      (id==='risu'?tail():id==='inu'?p(fur,'M44 96Q17 98 18 73Q20 64 27 72Q30 82 47 78Z'):'')
      +p('#db8746','M33 100H87V108H33Z')+flat('#ffd283','M35 102H85V105H35Z')
      +p(foot,'M64 83Q77 79 87 86Q90 71 101 76Q110 81 102 99Q98 105 82 101L67 98Z')
      +o(59,79,25,21,fur,ink)+o(69,82,13,14,milk)
      +p(foot,'M68 88Q76 94 83 93Q88 81 96 89Q102 96 93 107Q83 116 65 103')
      +p(scarf,'M43 66L33 59L28 72L45 75Q67 84 80 69L75 61Z')
      +at(76,40,head(id,true,big),.73)
      +o(66,65,8,8,fur,ink)
      +p(fur,'M44 78Q46 64 54 60C67 55 69 70 59 76Q55 82 50 82'),3.5);
    const arm = big ? 'M-21 105C-34 105-44 75-54 85Q-64 96-35 119L-23 121Z'
      : 'M-24 96Q-48 100-44 119Q-39 130-27 118L-20 107Z';
    return svg(120,150,at(60,0,
      o(0,144,44,5,'#9dce70')+(id==='risu'?at(-60,0,tail(25),.78,1):'')
      +pair(p(fur,arm))+pair(o(-18,137,15,10,foot,ink))
      +o(0,110,32,29,fur,ink)+o(0,115,19,19,milk)
      +p(scarf,'M-28 86Q-35 99 0 110Q34 99 28 86Z')
      +o(0,101,3,3,milk)+at(0,54,head(id,false,big))
      +(big?'':pair(o(-23,110,10,10,fur,ink)))));
  }
  const art = {
    'buranko/bg':park(false), 'buranko/bg_goal':park(true), 'buranko/waku':frame,
    'buranko/hana':svg(30,30,p('#ff9bb6','M6 5Q12 0 17 7Q28 5 27 14Q25 24 6 28Q1 13 6 5Z','#df668c')+flat('#ffdae0','M8 9Q12 5 14 12L7 21Z'),2)
  };
  for(const id of Object.keys(colors)) {
    for(const suffix of ['','_a','_s','_sa']) art['buranko/'+id+suffix]=animal(id,suffix.includes('s'),suffix.endsWith('a'));
  }
  window.ART = Object.assign(window.ART || {}, art);
})();

