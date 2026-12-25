(() => {
  const ink='#293953', white='#fffdf6', pink='#ff928c', gold='#ffca39';
  const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="'+(h===2000?'none':'xMidYMax slice')+'"':''}><g stroke="${ink}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none">${body}</g></svg>`;
  const p=(d,c='none',s=ink,w=3.6)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at=(x,y,b,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const both=b=>b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const gleam=(x,y,k=1)=>at(x,y,p('M0-13Q2-2 10 0Q2 2 0 13Q-2 2-10 0Q-2-2 0-13Z','#fff9bb','none'),k);
  const eye=(x,y,up=false)=>e(x,y,4.7,6.3,ink)+e(x+(up?1.5:-1),y-2.6,1.8,2,white);
  const smile=p('M50 0Q60 6 70 0C68 17 52 17 50 0Z','#993f50',ink,3)+p('M54 7Q60 3 66 7Q60 15 54 7','#ff8382','none');
  const cloud=(x,y,k)=>at(x,y,p('M-77 0C-94-3-87-29-62-27C-62-48-39-57-23-47C-6-84 43-69 42-37C60-44 73-32 73-19C99-21 100 1 80 2Q3 7-77 0Z','#e0f5ff','none')+p('M-84-11Q-82-29-62-27C-62-48-39-57-23-47C-6-84 43-69 42-37C60-44 73-32 73-19Q85-20 91-11Q75-5 59-10Q25 1-1-12Q-41 1-54-12Q-72-6-84-11',white,'none'),k);
  const rainbow=y=>['#ff9293','#ffbd73','#fff18c','#8ee2ac','#7acdf7','#b9a6f1'].map((c,i)=>p(`M${-32+i*14} ${y}a${219-i*14} ${219-i*14} 0 0 1 ${438-i*28} 0`,'none',c,14.6)).join('');
  const sun=at(187,190,Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30})">${p('M-8-85L0-104L8-85Z','#ffce46','#ffac37',4)}</g>`).join('')+
    e(0,0,75,75,'#ffb539','#f28d33')+e(0,-5,71,68,'#ffdf51')+
    p('M-51-33Q-40-52-17-57','none','#fff4a7',8)+at(-60,-7,both(eye(36,0)+e(21,14,11,7,'#ff9971'))+at(0,12,smile)));
  const pine=(x,y,k)=>at(x,y,p('M-6 0L-4-45H4L7 0Z','#ab7860','#517473')+
    [0,1,2].map(i=>at(0,-18-17*i,p('M-31 0Q-44-11-24-18Q-17-37 0-29Q20-34 24-16Q43-10 30 1Q14 7 0 2Q-20 8-31 0Z','#439e82','#387a76')+p('M-25-16Q-16-34 0-27Q17-32 22-15Q9-19 2-13Q-9-20-25-16','#82ca8c','none'),1-i*.22)).join(''),k);
  const meadow=p('M76 1796Q193 1747 263 1647Q270 1640 299 1645Q342 1713 420 1748V1810Z','#86bce3','#659dca',3)+
    p('M219 1701Q243 1676 264 1646Q273 1641 299 1645L339 1698L312 1687L315 1709L286 1684L270 1701L268 1681L247 1706L248 1690Z',white,'none')+
    p('M0 1756Q76 1728 178 1778Q268 1748 375 1757V1820H0Z','#86c7a3','none')+
    pine(37,1803,1.25)+pine(91,1799,.78)+pine(352,1804,1)+pine(306,1806,.64)+
    p('M0 1798Q90 1778 225 1797Q303 1806 375 1789V2000H0Z','#bce580','#7bb972',3)+
    p('M0 1889Q84 1920 224 1864Q301 1835 375 1845V2000H0Z','#99d87c','none')+
    p('M0 1981Q163 1940 375 1978V2000H0Z','#89ce74','none')+
    e(98,1972,51,9,'#6abb73')+
    [[25,1872],[67,1828],[236,1831],[283,1894],[190,1952],[335,1977],[28,1981],[354,1867],[236,1926]].map(([x,y],i)=>at(x,y,p('M-7-6L-2 0M5-1L9-9','none','#54ad70',4)+(i%2?e(-9,-12,5,5,'#ffea76')+e(-9,-12,2,2,'#ffad45'):'') )).join('');
  // Small overlapping bands keep the sky self-contained in repeated inline SVGs.
  const sky=Array.from({length:180},(_,i)=>{
    const c=[83,184,246].map((v,j)=>Math.round(v+([213,245,255][j]-v)*i/179));
    return p(`M0 ${i*10}h375v11H0Z`,`rgb(${c})`,'none');
  }).join('');
  const sora=sky+rainbow(285)+cloud(10,308,.94)+cloud(369,302,.85)+sun+
    gleam(76,352)+gleam(294,404,.8)+cloud(329,546,1.23)+cloud(30,651,.86)+
    cloud(59,829,.6)+cloud(380,949,.85)+cloud(8,1152,1.75)+cloud(320,1206,1.55)+cloud(91,1294,1.2)+cloud(370,1320,.63)+
    cloud(51,1474,.95)+cloud(329,1530,.76)+cloud(12,1642,.68)+meadow;
  const goal=p('M0 0H375V667H0Z','#8cdafa','none')+rainbow(295)+cloud(25,325,1.16)+cloud(357,318,1.05)+
    gleam(88,106)+gleam(289,132,.8)+gleam(81,221,.7)+gleam(303,242)+
    p('M0 421Q10 370 60 400Q90 384 119 404Q151 379 193 404Q238 383 265 404Q306 379 331 401Q365 378 375 413V667H0Z',white,'#66bce3',3)+
    e(187,424,52,7,'#c7eafa')+e(84,414,28,5,'#c7eafa')+e(290,414,28,5,'#c7eafa')+
    p('M0 486Q43 524 82 493Q175 554 269 497Q324 521 375 472V667H0Z','#d6f5ff','none')+cloud(27,638,1.3)+cloud(365,672,1.5);

  const kite=(color,trim,body)=>svg(120,190,
    both(p('M40 107C60 145 9 146 28 186L39 182C20 151 69 151 52 111Z',trim,ink,3)+
      p('M29 156l9 4M25 169l9 1','none',white,4))+
    p('M60 3L116 47L110 97L60 137L10 97L4 47Z',color)+
    both(p('M7 47L59 7L34 42Z',trim,'none')+p('M13 95L58 133L37 101Z',trim,'none'))+
    p('M7 48Q60 31 113 48M13 96Q60 111 107 96','none',white,3)+body+
    gleam(60,21,.65));
  const eyes=both(eye(42,65)+e(31,79,8,5,pink));
  const daruma=kite('#f34d49','#ffae30',
    e(60,70,48,39,'#cf393e',ink)+e(60,69,44,34,'#fff1cd')+
    both(p('M30 57Q37 46 48 53','none',ink,5)+p('M37 108l7 7','none',gold,4))+
    eyes+at(0,78,smile)+p('M60 113v10','none',gold,5));
  const neko=kite('#36bfae','#ffd044',
    p('M19 58L21 28Q22 23 27 26L45 40Q60 36 75 40L94 26Q99 24 99 31L101 58C120 119 0 119 19 58Z',white)+
    both(p('M26 47L27 33L38 43Z',pink,'none')+p('M12 70l11 2M13 83l10-3','none',ink,2.6))+
    p('M50 41Q51 55 56 47L60 40L65 51Q71 55 72 41','#ffb449','none')+
    eyes+p('M50 79Q54 85 60 78Q65 85 70 79M57 74h6l-3 4Z',ink,ink,2.4)+e(60,113,8,8,gold,ink));
  const hoshi=kite('#7865d9','#ff86ae',
    p('M55 31Q60 20 65 31L77 52L102 55Q111 57 104 65L85 82L90 105Q91 116 81 111L60 99L39 111Q29 116 30 105L35 82L16 65Q9 57 18 55L43 52Z','#ffdf43')+
    at(6,10,eyes+at(0,76,smile),.9)+gleam(23,41,.6)+gleam(97,99,.5));
  const same=kite('#29b9ec','#f97570',
    p('M30 55Q39 43 54 42L47 24Q66 26 76 45Q87 48 94 65L109 80Q105 86 94 83C87 116 33 116 26 83Q15 86 11 80Z','#6acfff')+
    p('M29 78Q60 60 91 78C83 115 37 115 29 78Z',white,'none')+both(eye(39,62)+e(32,73,6,4,pink))+
    p('M40 78Q60 84 80 78Q60 111 40 78Z','#e55566',ink,3)+
    p('M45 81l7 6 4-5h8l4 5 7-6Q60 85 45 81',white,'none')+
    both(e(32,113,4,4,white)));
  const robot=kite('#ff9747','#47d6ce',
    p('M60 32V45')+e(60,30,7,7,'#ff525e',ink)+both(p('M22 60H11V83H22Z','#f85959'))+
    '<rect x="19" y="43" width="82" height="58" rx="15" fill="#e0faff"/>'+
    '<rect x="28" y="53" width="64" height="27" rx="11" fill="#384666"/>'+
    both(e(44,66,5,8,'#98fff1')+e(34,87,5,3,pink))+p('M51 88Q60 96 69 88')+
    p('M47 111H73','none',ink,5)+e(60,111,4,4,white));
  const handle=svg(70,50,p('M10 10H60V40H10Z','#f5983d')+
    p('M17 9Q35 5 53 9V41Q35 45 17 41Z',white)+
    p('M22 12L48 18L22 24L48 30L22 36','none','#93c5dd',3)+
    bothHandle());
  function bothHandle(){
    const side=p('M4 9Q4 3 10 3Q16 3 16 9V41Q16 47 10 47Q4 47 4 41Z','#ff6255')+p('M9 10v9','none','#ffcc97',3);
    return side+'<g transform="translate(70 0) scale(-1 1)">'+side+'</g>';
  }
  const bird=happy=>svg(64,56,
    (happy?p('M25 39V53H32M40 39V53H47','none',ink,3):'')+
    p('M47 17L61 24L48 29Z','#ff942c',ink,3)+
    p('M17 26C19 3 46 2 51 18Q60 48 30 47Q16 47 11 37L3 29Q2 24 17 26Z','#ffcf39',ink,3)+
    e(37,36,13,8,'#fff4bd')+
    (happy?p('M34 21q4-7 9 0','none',ink,3):e(39,20,3,4,ink))+
    e(32,27,5,3,pink)+
    p(happy?'M26 30Q14 12 5 14Q2 18 7 23Q3 33 19 37Q27 38 26 30Z':'M29 29Q24 13 6 5Q1 6 6 17Q1 23 13 30Q18 38 29 29Z','#ff9c32',ink,3));

  const animals={};
  const animal=(id,fur,scarf,ears,mask,muzzle,front='')=>{
    for(const happy of [false,true]){
      const arms=happy?'M34 109C15 111-6 77 8 72Q16 67 25 83L38 89Z':
        'M36 98Q24 79 14 91C6 103 23 118 36 115Z';
      const body=both(p(arms,fur)+e(43,127,15,10,fur,ink))+
        p('M39 81C28 96 22 122 42 126Q60 131 78 126C98 122 92 96 81 81Z',fur)+
        e(60,109,19,15,'#fff4d6')+
        p('M72 92Q86 104 101 101L97 116Q78 117 65 100Z',scarf)+
        p('M92 105l-2 8','none',white,3)+
        p('M31 78Q22 89 34 95Q60 105 86 95Q98 89 89 78Z',scarf)+
        both(p('M43 88l-2 7','none',white,4));
      const head=ears+p('M17 60C17 37 34 24 60 24S103 37 103 60C108 101 12 101 17 60Z',fur)+mask+front;
      const face=both(e(32,66,8,5,pink))+
        (happy?both(p('M35 57Q41 46 48 57','none',ink,4.4)):eye(44,53,true)+eye(80,53,true))+
        at(happy?0:2,0,muzzle+at(0,68,smile));
      animals['takoage/'+id+(happy?'_a':'')]=svg(120,140,body+head+face);
    }
  };
  const nose=e(60,63,5,3.6,ink);
  const snout=e(60,69,17,13,'#fff3d8','none');
  animal('usagi',white,'#f34e69',
    both(p('M30 38C10-3 42-12 50 29Z',white)+p('M37 31Q28 10 34 10Q39 9 44 29',pink,'none')),'',e(60,62,3.6,2.7,'#ba5960'));
  animal('kuma','#c88a52','#24bfaa',
    both(e(28,32,16,16,'#c88a52',ink)+e(28,32,9,9,'#875441')),snout,nose);
  animal('inu','#ffdda0','#488be5','',
    p('M52 26Q49 46 39 58Q27 70 19 56Q23 31 52 26','#d88a4b','none')+snout,nose,
    both(p('M32 32C16 18 1 46 7 63Q12 72 21 63Q32 50 32 32Z','#aa613d')));
  animal('saru','#a86846','#ff7251',
    both(e(18,59,14,15,'#a86846',ink)+e(18,59,8,9,'#f7b590'))+
    p('M53 27Q47 11 64 16Q72 17 70 21Q62 18 65 27','#a86846'),
    p('M60 44C36 24 20 46 29 60C12 90 108 90 91 60C100 46 84 24 60 44Z','#ffdda9','none'),
    both(e(57,63,1.6,2.1,ink)));
  animal('penguin','#38567c','#ff9d27','',
    p('M60 45C42 22 20 46 24 66C25 93 95 93 96 66C100 46 78 22 60 45Z',white,'none'),
    p('M50 65Q60 55 70 65L60 71Z',gold,ink,2.6));

  window.ART = Object.assign(window.ART || {}, {
    'takoage/sora':svg(375,2000,sora),
    'takoage/bg_goal':svg(375,667,goal),
    'takoage/t_daruma':daruma, 'takoage/t_neko':neko,
    'takoage/t_hoshi':hoshi, 'takoage/t_same':same, 'takoage/t_robot':robot,
    'takoage/mochite':handle, 'takoage/tori':bird(false), 'takoage/tori_a':bird(true),
    ...animals
  });
})();
