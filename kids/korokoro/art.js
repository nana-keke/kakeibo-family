(() => {
  const ink = '#293953';
  const svg = (w,h,body,line=3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const at = (x,y,s,a,b) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${b}</g>`;
  const oval = (x,y,w,h,c,l='none') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${l}"/>`;
  const p = (d,c='none',l='none',w=2) => `<path d="${d}" fill="${c}" stroke="${l}" stroke-width="${w}"/>`;
  const both = b => b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const leaf = (x,y,s,a,c='#ff9341',edge='#995836') => at(x,y,s,a,
    p('M-10 11Q-21-3-6-14Q2-19 16-17Q16-6 12 3Q6 17-10 11Z',c,edge,2.5)+
    '<path opacity=".21" fill="#fff" stroke="none" d="M-10 10Q0-1 15-16Q16 16-10 10"/>'+
    p('M-17 17Q-4 5 8-9M-5 5L-5-4M0 0L7 0','none',edge,2.1));
  const nut = `<g stroke-width="2.8">
    <path fill="#e47b26" d="M5 17Q3 33 16 39Q20 45 24 39Q37 33 35 17Z"/>
    ${p('M7 20Q8 35 18 37Q29 35 29 21Z','#ffb537')}
    ${p('M11 26q0 3 3 5','none','#fff6b8',3)}
    <path fill="#a76235" d="M17 12Q15 1 21 2Q25 2 22 10"/>
    <path fill="#894127" d="M2 18C3 3 36 2 38 18Q39 23 32 22Q20 20 8 22Q1 23 2 18Z"/>
    ${p('M5 17Q9 4 29 10Q34 12 35 17Q21 15 5 19Z','#b86639')}
    ${p('M10 15l2-2m5 3 3-3m6 2 1-1','none','#ffce83',2.6)}
  </g>`;
  const acorn = (x,y,s,a) => at(x,y,s,a,at(-20,-22,1,0,nut));
  const berries = (x,y) => at(x,y,1,0,
    p('M-8 0Q-5-14 12-20Q4-11 8 0','none','#655043',3)+
    oval(-7,0,7,7,'#d64841','#7c3933')+oval(6,4,8,8,'#ff6450','#7c3933')+
    oval(-9,-2,2,2,'#ffc595')+oval(4,1,2,2,'#ffe4b0'));
  const bg = svg(375,667,`
    <path fill="#628965" stroke="none" d="M0 0H375V667H0Z"/>
    ${oval(187,349,278,345,'#865038','#513f3a')}
    ${oval(187,338,256,316,'#e6aa65','#af693b')}
    ${[0,1,2,3,4].map(i=>oval(187,338,241-i*19,301-i*21,'none','#d99a55')).join('')}
    ${p('M62 63L92 88L78 85L94 109M335 595L304 578L312 591L286 574','#a96a3e')}
    ${leaf(22,98,1.7,82,'#fbcd41')+leaf(76,89,1.2,-22,'#ef7045')+berries(103,101)}
    ${leaf(281,85,1.45,80,'#a5c452')+acorn(315,95,.94,24)+leaf(360,105,1.6,-26)}
    ${leaf(10,294,1.5,50,'#cc633c')+leaf(365,419,1.4,-17,'#ffcb40')}
    ${leaf(38,605,1.8,48,'#b7c755')+leaf(91,637,1.6,4,'#ff7943')+acorn(135,620,1,-32)}
    ${leaf(253,629,1.6,86,'#ffca39')+berries(291,633)+leaf(344,606,1.9,10,'#ef7045')}
  `);
  const board = svg(291,470,`
    <rect x="1" y="7" width="289" height="470" rx="23" fill="#763c20" opacity=".33" stroke="none"/>
    <rect x="1.5" y="1.5" width="288" height="467" rx="21" fill="#98532c"/>
    <rect x="3" y="3" width="285" height="460" rx="19" fill="#d98b44" stroke="none"/>
    ${p('M8 399V23Q8 8 23 8H269Q282 8 283 21','none','#ffc574',5)}
    <rect x="16" y="16" width="259" height="438" rx="8" fill="#e5b16a" stroke-width="2.5"/>
    <rect x="17.5" y="22" width="256" height="430.5" rx="6" fill="#ffe4aa" stroke="none"/>
    <g fill="none" stroke="#efc580" stroke-width="2" opacity=".62">
      ${[32,134,236,338].map(y=>at(0,y,1,0,`<path d="M21 9C100 12 104 1 198 7T268 8M84 14Q119 9 157 12M24 46Q56 43 68 38C98 26 104 51 162 45L269 41M24 52C69 51 75 42 103 49S216 53 244 51M148 79Q182 74 209 80T268 81M28 87Q90 81 132 84"/><ellipse cx="85" cy="41" rx="10" ry="2.8"/>`)).join('')}
    </g>
    ${[13,278].map(x=>[13,457].map(y=>oval(x,y,3.7,3.7,'#995529')+oval(x,y-1,2.8,2.4,'#ffce86')).join('')).join('')}
  `);
  const hole = oval(40,40,35,35,'#b06530',ink)+oval(40,40,29,29,'#432f38',ink)+
    p('M15 50Q41 70 65 50C55 74 25 74 15 50','#694039')+
    [[13,23,-30],[31,10,24],[58,14,80],[69,43,140],[54,66,204],[30,68,237],[11,51,295]]
      .map(([x,y,a],i)=>leaf(x,y,.59,a,['#ffae32','#a7c652','#ff7540'][i%3],ink)).join('');
  const art = {
    'korokoro/bg':bg, 'korokoro/ita':board,
    'korokoro/ha':svg(40,40,leaf(20,20,1,0,'#ff9942',ink)),
    'korokoro/donguri':svg(40,44,nut),
    'korokoro/ana':svg(80,80,hole),
    'korokoro/ana_0':svg(80,80,`<g opacity=".28">${hole}</g>`)
  };
  // 巣の入口と、手前の落ち葉のじゅうたん
  const glint = (x,y,s) => at(x,y,s,0,p('M0-14Q2-2 11 0Q2 2 0 14Q-2 2-11 0Q-2-2 0-14','#fff7ac'));
  art['korokoro/bg_goal'] = svg(375,667,`
    <path fill="#ffe592" stroke="none" d="M0 0H375V667H0Z"/>
    ${[0,68,174,273,360].map((x,i)=>oval(x,112,84,113,i%2?'#ec8645':'#ffb339')).join('')}
    ${p('M78-8Q110 168 5 313L-24 346Q32 368 116 341L310 345Q350 356 410 333C304 264 289 102 316-8','#bb7040','#804637',4)}
    ${p('M108 12Q133 175 56 298M129 37Q142 122 117 182M282 22Q253 154 314 281M248 19Q241 95 251 130','none','#da9357',8)}
    ${p('M62 351C61 58 311 58 313 351Z','#e8a458','#864631',5)}
    ${p('M78 353C78 86 296 86 296 353Z','#744039','#613837',5)}
    ${p('M92 349C101 137 273 137 282 349Z','#512f36')}
    ${[4,48,94,148,210,258,321,373].map((x,i)=>oval(x,335,56,39,i%2?'#e49342':'#ffbd48')).join('')}
    ${p('M-5 369Q186 330 381 369V680H-5Z','#ffda85')}
    ${oval(188,415,161,34,'#f5bf67')}
    ${oval(78,421,39,7,'#cc8548')+oval(187,420,51,9,'#cc8548')+oval(296,421,39,7,'#cc8548')}
    ${leaf(106,148,1.45,12,'#b4c956')+leaf(158,121,1.4,59,'#ffbe33')+berries(185,134)+leaf(219,116,1.55,82,'#ed6739')+leaf(267,149,1.35,113,'#ffcb43')}
    ${glint(68,244,1)+glint(115,272,.65)+glint(258,243,1)+glint(307,270,.7)+glint(188,220,.9)}
    ${leaf(32,465,1.5,53,'#b6c750')+leaf(111,494,1.1,2)}
    ${oval(75,517,49,9,'#e9a853')+acorn(76,462,.95,12)+acorn(57,482,.96,-26)+acorn(92,486,1,33)+acorn(51,506,.92,-63)+acorn(84,507,1,74)}
    ${leaf(341,458,1.75,-17,'#f5863b')+leaf(275,509,1.3,70,'#aec350')+acorn(298,477,1.06,-27)+acorn(324,502,.95,50)}
    ${leaf(11,566,1.6,8)+leaf(360,613,1.8,74,'#aac04e')+berries(27,625)}
  `);
  // 針の輪郭と顔は同じ座標系で描き、ポーズごとにまとめて縮小する。
  function hedgehog(id,coat,tip,light,cream) {
    const spines = p('M60 9Q78-3 78 15Q98 8 95 28Q114 28 108 46Q125 55 112 68Q124 86 105 90Q108 109 89 105Q81 122 67 111Q54 125 43 110Q24 119 23 100Q4 101 11 83Q-4 74 8 60Q-3 42 15 39Q11 20 30 24Q33 5 48 15Q53 1 60 9Z',coat,ink,4)+
      p('M12 60Q22 93 60 94T108 49L108 68Q120 82 101 86Q106 104 87 101Q80 117 66 106Q54 119 44 105Q25 114 27 96Q10 98 16 81Q1 74 12 60',tip)+
      p('M23 37l4-5 4 4M42 25l4-4 3 4M64 20l4-4 3 5M80 30l5-4 2 5M16 53l4-4 3 5M98 44l3-3 2 5','none',light,4);
    const face = sleep => both(oval(28,47,11,12,cream,ink)+oval(28,47,6,6,'#f6967b'))+
      p('M60 50C44 27 17 48 16 70C14 91 37 98 60 98S106 91 104 70C103 48 76 27 60 50Z',cream,ink,3.6)+
      both(oval(31,78,8,5,'#ff9281')+(sleep?
        p('M30 66q6 8 13 0','none',ink,5):
        oval(38,65,5,7,ink)+oval(36.6,62.5,1.8,2,'#fff')))+
      (sleep?p('M53 82Q60 89 67 82','none',ink,3.8):
        p('M50 79Q60 82 70 79C69 95 51 95 50 79Z','#ff7165',ink,3))+
      oval(60,72,8,6,ink)+oval(58,70,2.5,1.6,'#fff');
    const key = 'korokoro/'+id;
    art[key] = svg(60,60,at(0,0,.5,0,spines+at(29,17,.68,12,face(true))),4);
    art[key+'_n'] = svg(80,80,at(7,5,.55,0,spines+face(false)+
      both(oval(33,101,11,8,cream,ink))),4);
    art[key+'_a'] = svg(120,140,
      both(oval(37,127,16,9,tip,ink))+
      p('M18 78Q7 88 15 97Q7 113 24 113Q29 132 60 128Q91 132 96 113Q113 113 105 97Q113 88 102 78Z',coat,ink,4)+
      oval(60,98,35,31,cream,ink)+at(0,-1,1,0,spines)+
      oval(60,101,33,25,cream)+at(0,-1,1,0,face(false))+
      acorn(60,111,1.02,-10)+
      both(at(32,108,1,25,oval(0,0,13,9,cream,ink))),4);
  }
  hedgehog('cha','#a56142','#743f33','#f1ab67','#fff0c9');
  hedgehog('shiro','#fffdf2','#b7b6c4','#d5c5b8','#ffe3b9');
  hedgehog('momo','#ff939e','#ce526b','#ffded1','#fff0d8');
  window.ART = Object.assign(window.ART || {},art);
})();
