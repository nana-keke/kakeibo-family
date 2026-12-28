(() => {
  const ink = '#293953';
  const svg = (w,h,body,line=4) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const path = (fill,d,stroke='none',width=3) =>
    `<path fill="${fill}" d="${d}" stroke="${stroke}" stroke-width="${width}"/>`;
  const line = (d,c=ink,w=3) => path('none',d,c,w);
  const oval = (x,y,rx,ry,c,s='none',w=4) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const at = (x,y,b,s=1,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
  const pair = b => b + `<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const cloud = path('#fffced','M0 0C-13-1-8-12 4-12C8-34 38-38 44-17Q62-22 66-8C83-7 84 0 73 0Z');
  const leaf = (x,y,r,c,s=1) => at(x,y,
    path(c,'M-10 2Q-6-9 11-4Q6 7-10 2')+line('M-13 3L2-1','#ad6240',1.6),s,r);
  const tree = (x,y,s,c,d) => at(x,y,
    oval(0,0,34,5,'#97b857')+
    path('#bc7846','M-9 0Q-4-25-7-52H7Q4-22 10 0Z','#71494a',3)+
    path(d,'M-32-77C-32-120 29-121 32-81C56-64 42-27 14-32Q0-23-15-33C-47-27-56-65-32-77Z','#75494b',3)+
    path(c,'M-30-76C-31-118 29-118 30-79Q49-61 33-51Q18-44 9-54Q-11-40-23-53C-43-47-49-65-30-76')+
    line('M-21-81Q-18-94-6-96M2-97h3','#ffe99a',5),s);
  const fence = Array.from({length:10},(_,i)=>at(i*44-10,0,
    path('#ffda8c','M-6 0V-39L0-46L6-39V0Z','#ad7052',2)+line('M-2-35V-9','#fff1bc',3))).join('');
  const horizon = (finish) =>
    path('#a1dff3','M0 0H375V667H0Z')+
    path('#ffe0ae','M0 105Q175 41 375 92V245H0Z')+
    oval(134,65,42,42,'#fff2ac')+oval(134,65,30,30,'#ffcb53')+oval(131,62,27,27,'#fff48f')+
    at(-20,89,cloud,.89)+at(216,69,cloud,.83)+at(322,111,cloud,.7)+
    path('#9dc89b','M0 153Q68 73 176 141Q292 68 375 129V266H0Z')+
    path('#78b488','M0 141Q73 116 171 163Q295 115 375 154V250H0Z')+
    path('#c4de77','M0 175Q182 139 375 169V667H0Z')+
    tree(54,181,.71,'#ffca48','#ee9035')+tree(324,178,.72,'#ffb343','#e77839')+
    tree(9,199,1.02,'#ff9350','#d76040')+tree(372,198,1.05,'#ffcd4e','#ed913a')+
    at(0,finish?225:208,path('#efb770','M0-31H375V-21H0ZM0-13H375V-4H0Z','#ad7052',2)+fence)+
    path('#accc5e',finish?'M0 215Q184 230 375 214V667H0Z':'M0 199Q169 211 375 198V667H0Z');
  const flecks = (y,c) => [[12,0],[55,24],[119,9],[224,18],[319,1],[361,31]].map(([x,v])=>
    line(`M${x} ${y+v}h10m5-5h4`,c,4)).join('');
  const ridge = y => at(0,y,
    path('#b16341','M0-39Q175-75 375-39V54Q190 78 0 54Z')+
    path('#da8851','M0-42Q177-73 375-42V34Q173 56 0 34Z')+
    path('#eda968','M0-42Q177-73 375-42V-10Q212-33 0-8Z')+
    flecks(8,'#bf7044')+line('M14-33l13-2M133-44l21-1M252-44l10 1M350-34l14 2','#ffcb86',5));
  const grass = (x,y) => at(x,y,line('M-8-1l-4-5M0-3l1-8M8-2l5-5','#749f50',3));
  const corners = [0,1].map(i=>`<g transform="translate(${375*i} 0) scale(${1-2*i} 1)">`+
    path('#90bf5d','M0 667V585Q20 557 31 606Q54 585 62 626Q84 601 98 667Z')+
    path('#519e69','M0 667V611Q16 591 29 636Q49 609 65 667Z')+
    leaf(34,637,-26,'#ffbd49',1.3)+leaf(61,650,37,'#ff8d44')+'</g>').join('');
  const field = horizon(false)+grass(25,232)+grass(134,224)+grass(347,240)+
    path('#f6c583','M0 248Q189 235 375 248V667H0Z')+
    ridge(367)+flecks(427,'#e5a55d')+ridge(560)+
    path('#ffda95','M0 592Q184 636 375 592V667H0Z')+
    leaf(80,452,24,'#ef8343',1.2)+leaf(301,473,-28,'#ff9e38')+
    leaf(316,452,19,'#bdcf52',.8)+corners;
  const clearing = horizon(true)+grass(45,248)+grass(311,243)+grass(134,235)+
    path('#ffdc99','M0 315Q189 174 375 315V667H0Z')+
    path('#ffe9b6','M0 466Q106 421 211 463T375 456V667H0Z')+
    flecks(433,'#efb86e')+flecks(542,'#f4ca86')+
    leaf(45,423,22,'#f48c42')+leaf(320,452,-22,'#ffac34',1.3)+
    leaf(337,435,41,'#dc7049',.8)+corners;

  // 葉脈はつるから葉先へ。左右の葉を少し垂らす。
  const blade = (x,y,r,s,c,d) => at(x,y,
    path(c,'M0 0C-14 11-31-3-23-21Q-18-33 0-46C6-37 22-32 25-17C29 0 13 10 0 0Z',ink,3.8)+
    path(d,'M0-2Q-15 6-21-8Q-24-22-3-39Q-9-20 0-2')+
    line('M0 1V-31M0-11L-12-19M0-15L12-24','#307955',3)+
    line('M10-30l6 6','#def78e',3.7),s,r);
  const vines = 'M55 88Q56 59 35 47M55 88Q51 60 77 44M55 87Q61 58 53 34';
  const leaves = line(vines,ink,10)+line(vines,'#89c83d',5)+
    blade(44,47,-114,.91,'#64cd66','#3daf65')+
    blade(66,47,111,.9,'#80d953','#47b75a')+
    blade(55,46,-9,.93,'#ace449','#74cb46');
  const soil = oval(60,32,55,7,'#aa5b39')+
    path('#c97a44','M4 32Q6 20 18 21Q21 8 36 11Q47-2 63 6Q78 2 86 14Q100 11 104 23Q114 22 117 32Q62 43 4 32Z','#82462f',3)+
    line('M28 17l6-1M43 13q5-5 13-4M76 12l4 3','#f6b86e',4)+
    line('M16 28h6M65 27h9M92 23h3','#9f5436',4);
  const hole = oval(60,23,55,15,'#eeaa67')+oval(60,20,48,13,'#663838','#934b32',4)+
    path('#492e38','M15 21C16 6 97 3 105 20Q61 9 15 21')+
    line('M25 33l9 2M79 35l12-3','#ffc67c',3);

  const eyes = (y,smile,dx=0) => pair(at(39+dx,y,
    (smile ? line('M-7 1Q0-10 7 1',ink,5) :
      oval(0,0,5.7,7.5,ink)+oval(-1.6,-2.7,2.1,2.1,'white'))+
    oval(-7,12,8.5,4.8,'#ff9386')));
  const mouth = path('#ff8178','M50 0Q60 2 70 0C69 13 51 13 50 0Z',ink,3);
  const skin = '#d34469';
  const tip = line('M60 1Q58 8 63 16',ink,7)+line('M60 1Q58 8 63 16','#a55253',3);
  const marks = line('M-4 0l4 2M8-9l3 2','#993452',3.5);
  const fat = tip+
    path(skin,'M60 9C83 17 109 20 111 57C114 97 76 106 63 115Q55 120 59 127C42 118 6 103 8 66Q10 27 42 19Q54 16 60 9Z',ink,4)+
    path('#ad335b','M17 87C40 108 104 87 105 43Q123 86 65 111L55 119Q24 101 17 87')+
    line('M24 58Q26 40 44 33M23 70v2','#ff9793',7)+at(76,48,marks)+at(42,89,marks);
  const long = tip+
    path(skin,'M61 8C107 29 88 69 66 96Q52 112 31 118L24 127Q25 113 32 101C49 67 23 40 51 18Z',ink,4)+
    path('#ab325a','M32 115Q77 68 75 22Q108 60 43 111Z')+
    line('M51 43l6-12M49 55v4','#ff9996',6)+at(62,76,marks);
  const little = path(skin,'M0-21C11-19 25-15 25 0C25 15 9 18 0 22C-11 16-25 15-25 0Q-25-18 0-21Z',ink,3.7)+
    path('#b63059','M-19 9Q5 17 22-5Q27 10 0 20Z')+
    line('M-15-4q1-6 8-7','#ff9994',4)+line('M9 3l3-2','#963152',3);
  const chain = line('M60 0Q54 23 45 32L76 66L48 103L54 128',ink,7)+
    line('M60 0Q54 23 45 32L76 66L48 103L54 128','#bd6057',3)+
    at(47,28,little,1.07,-18)+at(74,65,little,1.06,23)+at(46,103,little,.98,-17);
  const baby = line('M60 1Q49 15 60 31M60 91q10 9 2 14',ink,5)+
    path(skin,'M60 25C70 35 94 32 97 60Q101 89 60 97Q18 91 23 60Q24 36 60 25Z',ink,4)+
    line('M36 48l7-6','#ff9996',5)+eyes(60,false,5)+at(0,70,mouth);
  const mole = tip+pair(oval(35,116,15,10,'#b78066',ink))+
    path('#916459','M60 11C95 11 109 46 105 80Q102 123 60 121Q13 118 15 75C11 39 31 11 60 11Z',ink,4)+
    oval(60,69,36,24,'#ffe8c2')+eyes(46,true)+oval(60,56,13,9,'#fb8f86',ink)+
    oval(56,53,4,2,'#ffdfce')+at(0,68,mouth)+at(60,99,little,1.22,-19)+
    pair(oval(26,90,14,12,'#ffbe9d',ink)+line('M23 83l3 6M30 82l3 5','#b7735a',2.5));

  // 前縁の上辺と、奥側の口の下半分を同じ曲線にする。
  const lip = 'M5 40H14A86 24 0 0 0 186 40H195';
  const back = oval(100,119,84,10,'#b37647')+
    oval(100,40,95,31,'#ffc65f',ink)+oval(100,40,86,24,'#86462f',ink);
  const front = path('#dc8641','M11 55L25 104C34 134 166 134 175 104L189 55Q100 96 11 55Z',ink,4)+
    line('M20 78C47 102 153 102 180 78M25 97C56 119 144 119 175 97','#a95232',5)+
    [0,1].map(i=>`<g transform="translate(${200*i} 0) scale(${1-2*i} 1)">`+
      line('M27 63L40 111M55 69L63 117M85 74L87 120','#984c32',12)+
      line('M27 63L40 111M55 69L63 117M85 74L87 120','#ffca68',7)+'</g>').join('')+
    path('#ffbf52',lip+'V51C194 94 6 94 5 51Z',ink,4)+
    line('M31 64l-4 8M61 70l-3 10M100 72v11M139 70l3 10M169 64l4 8','#b36332',3)+
    line('M39 68l11 3M69 74l5 1','#fff0a4',4);
  const log = path('#a65b39','M-46-10H43Q57 0 43 10H-46Z',ink,3.5)+
    line('M-26-4H2M10 3H29','#db8a47',3)+oval(-43,0,10,10,'#ffc97c',ink,3)+oval(-43,0,4,4,'#b46a3e');
  const fire = oval(60,98,57,10,'#c78b53')+
    at(60,84,log,1,14)+at(60,84,log,1,166)+
    path('#ff7236','M59 89C19 90 11 61 23 34Q25 48 36 49C30 26 57 21 51 3Q80 16 75 43Q90 36 88 22C117 60 99 89 59 89Z',ink,4)+
    path('#ffcb34','M57 87Q26 84 35 57L46 65Q43 49 61 29Q60 49 73 58L83 48Q97 85 57 87')+
    path('#fff596','M59 87Q40 83 59 58Q61 66 69 72Q75 85 59 87')+
    oval(30,19,3,5,'#ff9739')+oval(102,17,3,4,'#ffac37');

  const roast = at(60,118,
    path('#be3857','M-21-9Q-24 11 0 22Q25 13 21-9Z',ink,4)+
    oval(0,-9,21,12,'#ffba23',ink,3.5)+
    path('#fff283','M-17-10Q-14-16-7-15Q0-21 6-16Q15-18 17-10Q10-5 4-7Q-4-2-17-10')+
    line('M-12 3l4 5','#ff9081',3),1,-10)+
    line('M41 101c-10-5 2-9-7-13M76 98c10-5-1-9 9-13','#ba754e',5)+
    line('M41 101c-10-5 2-9-7-13M76 98c10-5-1-9 9-13','#fffdf2',3.5);
  const animals = {
    inoshishi:['#b97447','#ffda9c','#854831'],
    risu:['#ed8840','#fff0d4','#a84a2e'],
    kuma:['#ba774b','#ffe2ab','#905238'],
    usagi:['#fffdf5','#fffdf5','#ffaba4'],
    tanuki:['#c78c59','#ffebc3','#62413b'],
  };
  function child(id,happy) {
    const [fur,cream,dark] = animals[id];
    const rabbit = id==='usagi', boar = id==='inoshishi', squirrel = id==='risu', raccoon = id==='tanuki';
    const tail = squirrel ?
      path(fur,'M77 131Q111 137 117 109C122 72 87 71 86 92Q84 109 99 104Q89 119 76 112Z',ink,4)+
      line('M110 99Q111 113 99 119','#ffce76',5) :
      raccoon ? path(dark,'M80 132C121 142 128 97 100 98Q79 101 80 132Z',ink,4)+
      path(fur,'M93 104Q102 100 108 103L114 115Q114 121 109 124Z') :
      rabbit ? oval(94,119,14,13,fur,ink) : '';
    const ear = rabbit ?
      path(fur,'M22 46C-2-7 37-14 43 35Z',ink,4)+
      path(dark,'M27 38C12 3 30 5 35 35Z') :
      boar ? path(fur,'M20 53Q3 35 12 22Q33 21 41 38Z',ink,4)+
      path('#ffaca0','M20 41L16 29Q25 30 32 37Z') :
      oval(24,35,18,17,fur,ink)+oval(24,35,10,10,raccoon?dark:'#ffb084');
    const body = pair(oval(40,138,14,10,fur,ink))+
      path(fur,'M60 78C22 78 13 137 60 137C107 137 98 78 60 78Z',ink,4)+
      oval(60,115,21,18,cream);
    const face = path(fur,'M60 28C91 28 109 42 110 69C116 95 88 102 60 102C32 102 4 95 10 69Q12 28 60 28Z',ink,4.5)+
      (squirrel || boar ? line('M43 33l4 10M60 31v15M77 33l-4 10',dark,5) : '')+
      (raccoon ? pair(oval(37,63,21,18,dark)+oval(39,62,11,11,cream)) : '')+
      (boar ? pair(path('#fff8d7','M35 87Q23 90 23 75L35 81Z',ink,3)) :
        oval(60,81,26,17,cream))+
      (rabbit ? pair(line('M32 49q5-4 10-2','#e89b81',3)) : '')+
      eyes(62,happy)+
      (boar ? oval(60,77,21,14,'#ffb08f',ink,3.5)+pair(oval(53,77,3,5,'#883f42')) :
        path(ink,'M53 72Q60 69 67 72Q67 78 60 79Q53 78 53 72Z')+
        (happy ? line('M50 81q5 6 10 0q5 6 10 0',ink,3) : at(0,83,mouth,.99)))+
      (boar ? line('M54 94q6 4 12 0') : '');
    const hands = happy ?
      pair(oval(32,115,13,14,fur,ink))+roast+pair(oval(37,120,11,10,cream,ink)) :
      pair(at(34,108,oval(0,0,12,14,fur,ink),1,-32));
    return svg(120,150,oval(60,143,48,6,'#00000026')+tail+pair(ear)+body+face+hands);
  }
  window.ART = Object.assign(window.ART || {}, {
    'imo/bg': svg(375,667,field),
    'imo/bg_yaki': svg(375,667,clearing),
    'imo/ha': svg(110,90,leaves),
    'imo/tsuchi': svg(120,40,soil),
    'imo/ana': svg(120,40,hole),
    'imo/futo': svg(120,130,fat),
    'imo/naga': svg(120,130,long),
    'imo/tsunagari': svg(120,130,chain),
    'imo/chibi': svg(120,130,baby),
    'imo/mogura': svg(120,130,mole),
    'imo/kago_ushiro': svg(200,130,back),
    'imo/kago_mae': svg(200,130,front),
    'imo/takibi': svg(120,110,fire),
  });
  for (const id of Object.keys(animals)) {
    window.ART['imo/'+id] = child(id,false);
    window.ART['imo/'+id+'_a'] = child(id,true);
  }
})();


window.ART = Object.assign(window.ART || {}, {
  'imo/mimizu': `<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#293953" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path fill="#ff9eb2" d="M17 82C17 63 29 57 19 43C10 39 4 33 4 23C4 11 13 3 26 3C40 3 49 12 49 24Q49 34 42 40C56 58 43 68 43 82"/>
      <path fill="none" stroke="#c85878" stroke-width="2.5" d="M22 48Q32 50 43 43M24 59Q35 62 47 56M20 70Q31 74 43 69"/>
      <path fill="none" stroke="#ffdae0" d="M12 16Q14 11 20 10"/>
      <g stroke="none">
        <ellipse cx="17" cy="22" rx="2.8" ry="3.7" fill="#293953"/>
        <ellipse cx="36" cy="22" rx="2.8" ry="3.7" fill="#293953"/>
        <circle cx="16.2" cy="20.7" r="1.1" fill="white"/>
        <circle cx="35.2" cy="20.7" r="1.1" fill="white"/>
        <ellipse cx="13.5" cy="28" rx="4.2" ry="2.4" fill="#ff9386"/>
        <ellipse cx="39.5" cy="28" rx="4.2" ry="2.4" fill="#ff9386"/>
      </g>
      <path fill="none" stroke-width="2.5" d="M21 29Q26.5 36 32 29"/>
    </g>
  </svg>`,
  'imo/mimizu_tsuchi': `<svg viewBox="0 0 70 24" xmlns="http://www.w3.org/2000/svg">
    <g stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="35" cy="19" rx="32" ry="4" fill="#aa5b39"/>
      <path fill="#c97a44" stroke="#82462f" stroke-width="2" d="M2 19Q4 12 11 13Q13 5 21 7Q27 0 37 4Q46 1 51 8Q59 7 61 14Q66 13 68 19Q36 25 2 19Z"/>
      <path fill="none" stroke="#f6b86e" stroke-width="2.5" d="M16 10l4-.5M25 8q3-3 8-2.5M45 7l2 2"/>
      <path fill="none" stroke="#9f5436" stroke-width="2.5" d="M9 17h4M38 16h5M54 14h2"/>
    </g>
  </svg>`,
});

// おいもほりの表情差分
(() => {
  const ink = '#293953';
  const svg = (w,h,body,line=3.5) =>
    `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const pair = (width,part) => part + `<g transform="translate(${width} 0) scale(-1 1)">${part}</g>`;
  const drop = `<path fill="#80dfff" d="M10 2C9 6 2 12 2 16A8 8 0 0 0 18 16C18 11 12 6 10 2Z"/>
    <path fill="none" stroke="white" stroke-width="2.6" d="M6 16Q6 14 8 12"/>`;
  const sweat = (x,y,s) => `<g transform="translate(${x} ${y}) rotate(17) scale(${s})" stroke-width="3.5">${drop}</g>`;
  const wideEyes = (x,y,s) => pair(x*2,`<g transform="translate(${x} ${y}) scale(${s})">
    <path fill="none" stroke-width="3.4" d="M-26-11Q-21-11-16-16"/>
    <ellipse cx="-20" rx="8" ry="9" fill="white" stroke-width="3"/>
    <circle cx="-18" cy="1" r="3.6" fill="${ink}" stroke="none"/>
    <circle cx="-19" cy="0" r="1.1" fill="white" stroke="none"/>
  </g>`);
  const wobble = (x,y,s) => `<path transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-width="3.6" d="M-10 2Q-7-4-2 0T5 0Q8-3 10 1"/>`;

  const worm = window.ART['imo/mimizu']
    .replace('60 80','60 116')
    .replace('M12 16Q14 11 20 10','M17 81C17 94 23 105 34 112C43 116 49 109 43 103C40 98 43 90 43 81')
    .replace('fill="none" stroke="#ffdae0"','fill="#ff9eb2" stroke="#293953"')
    .replace('<g stroke="none">',`<path fill="none" stroke="#c85878" stroke-width="2.5" d="M18 88Q30 92 42 87M25 102Q33 103 40 98"/>
      <path fill="none" stroke="#ffdae0" d="M15 10Q18 8 21 8"/>
      <g stroke="none">`)
    .replace(/<ellipse cx="17"[\s\S]*?(?=<ellipse cx="13\.5")/,'')
    .replace(/<path fill="none" stroke-width="2.5" d="M21 29[^>]+>/,wideEyes(26.5,21.5,.5)+wobble(26.5,31,.59)+sweat(44,8,.49));
  const mole = window.ART['imo/mogura']
    .replace(/<path fill="none" d="M-7 1Q0-10 7 1"[^>]+>/g,'')
    .replace('<ellipse cx="60" cy="56"',wideEyes(60,43,1)+sweat(93,23,.85)+'<ellipse cx="60" cy="56"')
    .replace(/<path fill="#ff8178" d="M50 0[^>]+>/,wobble(60,1,.8));

  const standing = alarm => {
    const eyes = alarm ? wideEyes(40,30,.72)+sweat(64,13,.62) :
      pair(80,`<ellipse cx="26" cy="30" rx="4.4" ry="5.6" fill="${ink}" stroke="none"/>
        <circle cx="25" cy="28" r="1.7" fill="white" stroke="none"/>`);
    const mouth = alarm ? wobble(40,50,.78) :
      '<path fill="#ff8178" stroke-width="2.6" d="M32 48Q40 50 48 48C47 58 33 58 32 48Z"/>';
    const paw = alarm ? 'translate(12 45) rotate(-24)' : 'translate(22 64)';
    return svg(80,110,pair(80,'<ellipse cx="21" cy="98" rx="12" ry="8" fill="#b78066"/>')+
      `<path fill="#916459" d="M40 7C65 7 74 29 73 54C72 79 72 101 40 101C8 101 8 79 7 54C6 29 15 7 40 7Z"/>
       <path fill="none" stroke-width="2" d="M38 8Q36 6 38 4M42 8Q40 6 42 4"/>
       <ellipse cx="40" cy="48" rx="27" ry="17" fill="#ffe8c2" stroke="none"/>`+
      pair(80,'<ellipse cx="19" cy="40" rx="6.4" ry="3.6" fill="#ff9386" stroke="none"/>')+
      eyes+`<ellipse cx="40" cy="40" rx="10" ry="7" fill="#fb8f86"/>
       <ellipse cx="37" cy="38" rx="3" ry="1.6" fill="#ffdfce" stroke="none"/>`+mouth+
      pair(80,`<g transform="${paw}"><ellipse rx="10" ry="9" fill="#ffbe9d"/>
        <path fill="none" stroke="#b7735a" stroke-width="2" d="M-4-5l2 4M1-6l2 4"/></g>`));
  };
  window.ART = Object.assign(window.ART || {}, {
    'imo/mimizu_a': worm,
    'imo/mogura_c': standing(false),
    'imo/mogura_c_a': standing(true),
    'imo/mogura_a': mole,
    'imo/ase': svg(20,26,drop,3),
  });
})();
