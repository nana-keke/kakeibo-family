(() => {
  const ink = '#293953', white = '#fffdf4', cheek = '#ff9292';
  const svg = (w,h,body,line=3) => `<svg viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,w=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const flat = (d,c) => p(d,c,'none');
  const e = (x,y,a,b,c,s='none',w=3) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const mirror = (b,w=375) => `<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const both = (b,w) => b+mirror(b,w);
  const group = (a,f) => a.map(v=>f(...v)).join('');
  const star = (x,y,k,c='#fffbd3') => at(x,y,k,flat('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12Z',c));
  const bubble = (x,y,r) => at(x,y,r/10,e(0,0,9,9,'none','#94eced',1.4)+p('M-6-2Q-5-5-2-6','none','#e4ffff',2));
  const weed = (x,y,k,c) => at(x,y,k,flat('M-5 0C-29-22-28-54-18-40Q-9-28-7-19C-17-59 8-92 4-54Q0-37 2-23C22-67 34-49 18-32Q9-20 7 0Z',c));
  const coral = (x,y,k,c) => at(x,y,k,p('M0 0Q-6-26 0-62M-2-21Q-27-22-23-48M-2-36Q19-34 21-54M-23-33L-34-42M15-40L13-51','none',c,9));
  const water = Array.from({length:120},(_,i)=>{
    const t=Math.sqrt(i/119), color=[134-111*t,243-90*t,232-47*t].map(Math.round);
    return `<rect y="${i*5}" width="375" height="6" fill="rgb(${color})" stroke="none"/>`;
  }).join('')+`
    <g opacity=".13">${flat('M75 0H132L0 455V228ZM152 0H173L47 477ZM247 0H299L343 448ZM318 0H337L375 139V240Z','#ffffdf')}</g>
    ${flat('M0 0H375V46Q328 32 288 48T194 46T99 49T0 42Z','#a2f6e9')}
    ${flat('M0 0H375V22Q336 12 308 23T221 20T122 24T0 19Z','#d6fff0')}
    ${p('M50 35q17 6 40 1M136 22q21-9 44-4M211 41q20 7 38 3M289 31l12-3','none','#edfff9',5)}
    ${group([[31,183,7],[44,159,4],[322,119,6],[334,99,3],[53,411,6],[39,386,3],[346,334,8],[329,313,4],[212,260,3],[163,109,3],[239,503,6]],bubble)}
    <g opacity=".55">${group([[79,247],[140,421],[298,291],[195,174],[280,478],[53,117],[227,387],[44,295],[326,418],[91,501]],(x,y)=>e(x,y,2,2,'#c9ffef'))}</g>`;
  // The moving reef ends on the same horizontal tangent at both edges.
  const reef = svg(375,200,
    weed(81,154,.95,'#198fa4')+weed(292,168,1.42,'#198fa4')+weed(185,184,.67,'#198fa4')+
    flat('M0 150C27 150 27 104 55 105Q80 105 87 156Q119 126 139 170Q180 151 209 166C214 95 263 92 275 152Q307 132 315 159Q330 116 351 140Q363 150 375 150V181H0Z','#198aa5')+
    flat('M0 174Q29 174 45 162T92 170Q117 158 143 183Q226 146 253 175Q278 145 322 171Q348 174 375 174V188C327 188 317 181 267 191S170 201 119 190S45 188 0 188Z','#177f9c'));
  const sand = flat('M0 570Q54 556 132 570T283 570Q337 555 375 566V667H0Z','#ffe7a7')+
    flat('M0 596Q56 574 152 598T375 587V667H0Z','#ffcf88')+
    flat('M0 641Q96 621 178 645T375 636V667H0Z','#ffdb98')+
    group([[47,609,4],[58,604,2],[146,657,4],[222,653,3],[317,644,5],[307,649,2],[111,590,3],[276,598,5]],(x,y,r)=>e(x,y,r,r*.55,'#e9a668'))+
    weed(21,595,1.45,'#167f85')+coral(17,596,.88,'#ff816e')+weed(45,605,.62,'#33b791')+
    weed(366,592,1.65,'#13838a')+coral(351,593,.96,'#ff9678')+weed(333,602,.55,'#53c89c')+
    both(e(15,606,23,11,'#638ca5')+e(10,602,16,6,'#92bbc2')+e(40,613,10,6,'#7494a9'));
  const tower = (x,y,k) => at(x,y,k,
    p('M-28 0V-145H28V0','#ffdeb2','#587b98')+
    flat('M13-144H26V0H13Z','#efb6aa')+
    p('M-37-144Q-28-167 0-203Q26-173 37-144Q29-134 18-141Q8-132 0-140Q-10-132-19-141Q-30-134-37-144Z','#f7869f','#645e8b')+
    p('M-23-151L-6-182','none','#ffc5bd',6)+e(0,-204,9,9,'#fff9ca','#a47b87')+
    p('M-10-88V-107A10 10 0 0 1 10-107V-88Z','#5ea9bd','#fff5cd',5)+
    p('M-29-72H29','none','#fff5cd',7));
  const castle = flat('M0 397Q93 354 189 381T375 389V667H0Z','#50c6bc')+
    tower(187,317,1.26)+both(tower(72,376,1.05))+
    p('M95 385V266Q117 269 115 245L140 246H235L260 245Q258 269 280 266V385Z','#ffdaa8','#6785a0')+
    p('M139 382V313A48 48 0 0 1 235 313V382Z','#579db3','#fff0bf',10)+
    both(tower(112,390,.62))+
    flat('M0 413Q114 391 216 406T375 394V667H0Z','#ffdfa2')+
    flat('M0 466Q70 430 185 452T375 432V667H0Z','#ffc989')+
    e(187,419,55,8,'#e6ac78')+
    both(weed(22,437,1.45,'#1f998e')+coral(44,455,.88,'#ff796c')+weed(65,462,.7,'#55b888')+
      e(24,466,33,14,'#958db0')+e(20,461,24,8,'#bab7cd')+coral(15,598,1.2,'#f78883')+weed(33,616,1.6,'#22a693')+
      e(36,620,33,14,'#729eac')+e(29,615,24,8,'#9ec5bf'))+
    group([[115,134,.8],[258,107,1],[53,128,.55],[324,152,.7],[100,292,.76],[273,313,.72],[110,422,.6],[260,413,.95],[89,507,.8],[290,550,.6]],star)+
    group([[133,106],[236,142],[64,297],[308,285],[93,454],[288,478]],(x,y)=>e(x,y,13,13,'#ffffff44')+e(x,y,7,7,'#ffe6fa',white,2)+e(x-2,y-2,3,3,white));
  const hull = 'M23 43Q31 21 61 20H78C105 20 118 37 118 54C118 76 98 86 70 86Q33 86 23 65H14V43Z';
  const kan = svg(120,92,
    p('M53 23V8Q53 4 58 4H74V13H63V23Z','#49bec3')+
    p('M70 3H78V15H70Z','#ff715e')+
    p('M29 46Q16 18 35 24L53 33M28 61Q14 90 37 80L55 71','#ff794d')+
    p('M10 47H25V61H10Z','#619ab0')+
    `<path fill-rule="evenodd" fill="#ffdc39" d="${hull} M47 50a19 19 0 1 0 38 0a19 19 0 1 0-38 0Z"/>`+
    flat('M16 57H25Q38 79 78 76Q105 75 116 55Q114 84 70 84Q34 84 24 63H16Z','#ff9e29')+
    p('M37 32Q44 26 55 26M94 28l4 2','none','#fff7a6',5)+
    e(66,50,23,23,'none',ink,8)+e(66,50,23,23,'none','#57ced4',4.5)+
    group([[44,50],[88,50],[66,28],[66,72]],(x,y)=>e(x,y,1.6,1.6,ink))+
    p('M28 48H34M28 55H34','none','#b35c36',3)+
    e(105,51,6.5,7,'#fff9ba',ink,2.5)+e(103,49,2.5,3,'white'));
  const puro = svg(20,36,bothBlade()+e(10,18,5,5,'#ffc442',ink,2.5));
  function bothBlade(){
    const b=p('M9 18C3 14 0 3 8 2Q17 1 12 18Z','#ff755c',ink,2.6);
    return b+`<g transform="rotate(180 10 18)">${b}</g>`;
  }
  const pearl = svg(44,44,e(22,22,22,22,'#fffbc94d')+e(22,22,18,18,'#bba2e8','#fffbd1',3)+
    e(21,20,16,15,'#ffd5ed')+e(20,18,14,13,'#fff7f6')+e(19,17,11,10,'#d5f6ff')+
    e(16,15,7,6,'white')+e(28,30,4,2,'#fff9fa')+star(34,10,.87,'white')+star(8,32,.55));
  const eye = (x,y,r=3) => e(x,y,r,r*1.22,ink)+e(x-r*.27,y-r*.43,r*.34,r*.34,'white');
  const smile = (x,y,k=1) => at(x,y,k,eye(0,0)+e(6,7,5,3,cheek)+p('M-11 5Q-8 12-3 6','none',ink,2.6));
  const friend = b => svg(84,70,b);
  const turtle = friend(
    p('M48 47Q60 70 69 59L65 46L80 41L67 34','#69d49a')+
    p('M24 41C24 3 69-2 74 39L71 46Q49 56 24 41Z','#31ad80')+
    p('M32 24L45 26L54 15M45 26L49 39M54 15L65 20','none','#96df76',3.5)+
    p('M25 39Q48 45 73 37Q81 44 69 49Q42 57 25 46Z','#ffeb94')+
    p('M34 39C43 53 28 65 24 60Q19 56 27 43','#62d199')+
    e(20,31,17.5,16,'#81dfa3',ink)+smile(18,30)+e(26,21,3,2,'#caffbb'));
  const octopus = friend(
    p('M19 40C3 27 16 4 38 4C63 3 76 24 65 41Q77 51 80 43C85 58 69 65 60 53Q61 68 50 66Q43 66 41 55Q36 69 26 65Q20 62 24 53Q9 63 4 50Q2 43 9 45Q16 49 19 40Z','#ff806f')+
    p('M23 17Q28 11 37 11','none','#ffc3a5',5)+eye(24,30)+eye(47,30)+
    e(18,37,4,2.7,'#ff5270')+e(54,37,5,3,'#ff5270')+
    e(34,39,8,6,'#ffbf96',ink,2)+p('M31 38Q34 42 37 38','none',ink,2)+
    e(31,59,3,2,'#ffcbac')+e(51,59,3,2,'#ffcbac'));
  const dolphin = friend(
    p('M14 31Q20 17 36 18Q42 6 55 7L51 20Q69 24 72 44Q77 38 82 40Q81 49 74 53Q69 64 58 62Q60 54 65 50Q56 44 48 45C29 59 11 51 4 41Q-1 34 14 31Z','#65bafb')+
    flat('M6 41Q15 43 25 38Q45 28 64 47Q56 42 48 43Q21 59 6 41Z','#e1faff')+
    p('M39 38Q40 54 54 55Q55 46 49 41','#469ee4')+smile(23,31,.94)+
    p('M28 24l6-2','none','#b1eeff',3.5));
  const fugu = friend(
    p('M57 32L76 19Q84 25 80 34Q84 45 76 50L57 41Z','#ff9653')+
    p('M13 24L10 15L22 17Q27 13 33 13L38 4L44 14Q51 14 55 19L65 17L62 26Q71 39 61 48L62 57L51 55Q45 60 38 59L32 66L28 58Q21 57 17 52L7 53L10 44Q0 34 13 24Z','#ffce4a')+
    flat('M10 41Q26 35 44 44L59 48Q37 68 16 48Z','#fff7ce')+
    p('M45 35Q60 26 57 39Q53 47 45 40','#ff9549',ink,2.4)+
    e(39,21,3.6,3,'#e5843e')+e(50,26,2.5,2.5,'#e5843e')+smile(22,32,1.1));
  // Faces share a 40-unit frame. The raised goggles sit above the eyebrows.
  const coats = {penguin:'#5289c1',neko:'#ffb754',kuma:'#bd8056',usagi:'#fff9ee',kaeru:'#83d86f'};
  function head(id,happy){
    const c=coats[id], pair=b=>both(b,40), line=1.55;
    let ears='', bib='', mouth='';
    if(id==='neko'){
      ears=pair(p('M3 19L4 4Q5 1 8 3L17 10Z',c,ink,line)+flat('M6 13L6 6L13 11Z','#ff8e82'));
      bib=pair(flat('M3 19L9 21L3 22ZM4 25L9 25L5 28Z','#df713b'))+
        flat('M16 7L18 13Q20 16 21 7L24 8L23 13L27 8Z','#df713b')+e(20,29,9,6,white);
    } else if(id==='kuma'){
      ears=pair(e(8,9,6.4,6.4,c,ink,line)+e(8,9,3.6,3.6,'#f4bd89'));
      bib=e(20,28,8.5,6.6,'#ffe2b6');
    } else if(id==='usagi'){
      ears=pair(p('M8 14C-1-4 14-5 16 12Z',c,ink,line)+e(10,7,2,4,'#ffacb1'));
    } else if(id==='penguin'){
      bib=flat('M20 17C9 6 1 27 10 32Q20 39 30 32C39 27 31 6 20 17Z',white);
      mouth=p('M14 26Q20 21 26 26Q20 33 14 26Z','#ffbc34',ink,1.25);
    } else {
      ears=pair(e(10,12,7.5,7.5,c,ink,line));
      bib=e(20,30,12,5.5,'#e2f8a4')+pair(e(11,14,5.8,6,white));
    }
    const frog=id==='kaeru', ex=frog?11:13, ey=frog?14:21.5;
    if(!mouth) mouth=happy?p('M14 26Q20 28 26 26C25 35 15 35 14 26Z','#813e4d',ink,1.3)+
      flat('M16.5 30Q20 28 23.5 30Q20 34 16.5 30Z','#ff8b91'):
      p('M15 27Q20 33 25 27','none',ink,1.6);
    if(['kuma','neko','usagi'].includes(id)) mouth+=e(20,24.6,2,1.35,id==='usagi'?'#e67480':ink);
    const face=e(20,22,17.8,14.9,c,ink,line)+
      (id==='neko'?pair(flat('M4 16L5 13L14 9L15 14Z',c)): '')+
      (frog?pair(e(10,13,6.6,7.5,c)):'')+bib+
      pair(e(8.8,frog?23:26,3.15,1.95,cheek))+
      pair(happy?at(ex,ey,1,p('M-2.5 1Q0-4 2.5 1','none',ink,1.8)):eye(ex,ey,1.95))+mouth;
    return ears+face;
  }
  const goggles = p('M22 45Q60 30 98 45','none',ink,9)+p('M22 45Q60 30 98 45','none','#ff6c50',5)+
    both(p('M58 37Q60 51 44 52Q29 52 29 38Q29 28 43 28Q55 28 58 37Z','#ff7650',ink,3)+
      e(43,40,10,8,'#89e4ef',ink,2)+p('M38 41L43 36M45 43L48 40','none','white',2.6),120);
  function cheer(id){
    const c=coats[id], foot=id==='penguin'?'#ffb32c':c;
    return svg(120,140,
      both(e(40,128,16,9.5,foot,ink,3.6),120)+
      p('M34 87Q21 83 18 75C12 61-2 70 5 87Q10 103 30 109Q26 131 60 131Q94 131 90 109Q110 103 115 87C122 70 108 61 102 75Q99 83 86 87Z',c,ink,3.6)+
      e(60,111,21,16,white)+
      p('M33 91Q60 101 87 91L85 101Q60 111 35 101Z','#fb6e55',ink,3)+
      e(60,102,6,6,'#ffdb4c',ink,2.5)+
      at(14,13,2.3,head(id,true))+
      at(0,id==='kaeru'?-20:-6,1,goggles));
  }
  const animals={};
  for(const id of Object.keys(coats)){
    animals['sensui/kao_'+id]=svg(40,40,head(id,false));
    animals['sensui/'+id+'_a']=cheer(id);
  }
  window.ART = Object.assign(window.ART || {}, {
    'sensui/bg':svg(375,667,water+sand),
    'sensui/bg_goal':svg(375,667,water+castle),
    'sensui/iwa':reef, 'sensui/kan':kan, 'sensui/puro':puro,
    'sensui/shinju':pearl,
    'sensui/shinju_0':svg(44,44,e(22,22,18,18,'#ae806c88','#fff7dc',3)),
    'sensui/f_kame':turtle, 'sensui/f_tako':octopus,
    'sensui/f_iruka':dolphin, 'sensui/f_fugu':fugu,
    ...animals
  });
})();
