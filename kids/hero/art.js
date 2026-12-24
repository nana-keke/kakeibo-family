(() => {
  const ink = '#293953';
  const svg = (w,h,line,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const path = (c,d,s='inherit') => `<path fill="${c}" stroke="${s}" d="${d}"/>`;
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const box = (x,y,w,h,r,c,s='inherit') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const pair = (w,b) => b+at(w,0,`<g transform="scale(-1 1)">${b}</g>`);
  const shadow = (x,y,r,h) => `<g opacity=".24">${oval(x,y,r,h,'#30624e')}</g>`;
  const cloud = path('#fffef3','M0 0Q-14-2-8-12Q-5-17 4-16C8-44 44-44 47-22Q68-28 72-10Q94-6 80 0Z');
  const flower = (x,y,k,c) => at(x,y,path(c,'M-5-5C-6-15 6-15 5-5C15-9 15 4 7 4C12 13 1 15 0 8C-5 16-13 10-7 4C-17 3-13-9-5-5Z')+oval(0,0,4,4,'#ffb835'),k);
  const town = [[-8,209,42],[31,183,32],[66,205,44],[106,176,29],[132,208,36],[222,183,36],[254,215,40],[341,160,40]].map(([x,y,w],i)=>
    at(x,y,box(0,0,w,125,4,i%2?'#98cde1':'#aae0e8')+box(6,-6,w-15,8,2,'#98cde1')+
      [10,26,42,58].map(t=>pair(w,box(6,t,6,9,1,'#e1f8ed'))).join(''))).join('');
  const bush = `
    <path fill="#3da67a" stroke="#347765" d="M-8 375V316Q9 297 25 315Q49 298 55 325Q80 322 80 345Q99 344 102 367Z"/>
    <g stroke="none">
      <path fill="#70cc71" d="M-6 317Q9 300 25 317Q49 301 54 328Q74 323 78 344Q56 355 46 339Q20 356-6 339Z"/>
      ${flower(18,328,.72,'#fff8dc')}${flower(42,344,.56,'#ff97ab')}
    </g>`;
  const bg = svg(375,667,3,`
    <g stroke="none">
      ${box(0,0,375,667,0,'#88dbff')}
      ${path('#b0ebff','M0 99Q183 48 375 92V330H0Z')}
      ${path('#d6f6f9','M0 171Q220 123 375 158V330H0Z')}
      <g opacity=".33">${oval(99,55,41,41,'#fff5b0')}</g>
      ${oval(99,55,27,27,'#ffdc60')}${oval(97,53,25,25,'#fff398')}
      ${at(251,71,cloud,.85)}${at(-10,120,cloud,.79)}${at(209,111,cloud,.42)}
      ${path('#9ed7ce','M0 224Q80 144 186 241Q316 154 375 196V330H0Z')}
      ${town}
      ${path('#6fbea0','M0 258Q87 206 207 267Q306 207 375 238V354H0Z')}
      ${path('#90d572','M0 302Q187 238 375 286V667H0Z')}
    </g>
    <g stroke="#50647b">
      <path fill="#9697ac" d="M99 305L123 243L140 220L151 157Q153 147 165 147H205Q218 147 220 161L228 201L246 221L265 304Z"/>
      ${path('#c4bfd0','M103 302L125 244L142 221L153 158L205 159L194 196L178 209L163 264Z','none')}
      ${path('#777e99','M211 235L225 201L244 222L260 293H231Z','none')}
      ${path('none','M144 219L157 213L165 184M202 235L208 204L218 190')}
      ${path('#61b975','M147 156Q148 145 160 145H209Q220 145 223 156C226 171 211 175 204 166Q191 185 178 167Q166 177 160 166Q143 170 147 156Z')}
      ${oval(185,153,35,7,'#a9df7b')}
    </g>
    <g stroke="#385373">
      ${box(251,200,105,157,5,'#899dd3')}
      ${box(251,200,86,157,4,'#ffe0a6')}
      ${box(253,207,82,10,0,'#ffbc83','none')}
      ${[225,259,293].map(y=>[261,288,315,341].map(x=>box(x,y,x===341?10:15,22,3,'#71caed')+path('#cbf8ff',`M${x+2} ${y+2}h${x===341?6:11}v5l-${x===341?6:11} 7Z`,'none')).join('')).join('')}
      ${box(243,194,120,16,5,'#6697cf')}
      ${box(243,194,101,16,5,'#9be6f4')}
      ${path('none','M250 199H335','#edfaff')}
    </g>
    ${shadow(72,359,59,10)}
    <g stroke="#524659">
      ${path('#bb754e','M42 359Q59 340 56 309L23 279L36 267L64 287L79 258L95 277L79 311Q77 344 94 359Q72 368 42 359Z')}
      ${path('none','M65 313Q66 335 60 347','#ea9c63')}
    </g>
    <g stroke="#30636a">
      ${path('#339775','M-14 273Q-10 241 20 242Q25 212 52 226Q70 212 96 227Q128 218 132 248C163 271 131 306 102 293Q72 315 46 297Q2 316-14 273Z')}
      ${path('#65c871','M-11 269Q-7 243 22 244Q26 215 53 228Q71 214 96 229Q128 220 130 250Q134 280 104 269Q77 297 54 272Q31 289 16 269Q2 281-11 269Z','none')}
      ${oval(80,235,41,9,'#94de77')}
      ${path('none','M6 259Q10 251 20 252M33 241Q36 233 44 233','#b8ed88')}
    </g>
    ${pair(375,bush)}
    <g stroke="none">
      ${path('#abe57e','M0 383Q168 337 375 379V667H0Z')}
      ${path('#87d573','M0 459Q103 429 229 455T375 451V667H0Z')}
      ${path('#ffe4ac','M144 380H231Q220 428 284 485Q326 526 375 541V667H0V541Q52 524 91 485Q155 428 144 380Z')}
      ${path('#ffedc5','M0 605Q199 553 375 602V667H0Z')}
      ${pair(375,`
        ${path('#59b46c','M0 476Q23 458 34 476Q54 466 62 487L0 519Z')}
        ${flower(17,488,.92,'#fff8e6')}${flower(42,483,.68,'#ff97ab')}${flower(28,450,.57,'#fffce3')}
        <g stroke="#5bb569" stroke-width="4">${path('none','M65 450l-4-6m11 4 2-6M105 468l-3-5m11 3 2-5')}</g>
        <g stroke="#f1c580" stroke-width="5">${path('none','M48 559h12m6 7h6M98 625h13M31 646h8')}</g>
      `)}
    </g>`);
  const ie = svg(160,150,3.6,`
    ${shadow(80,140,78,9)}
    ${box(112,14,22,47,3,'#e78759')}${box(108,10,30,12,3,'#ffb67d')}
    ${path('#fff1bc','M15 68L80 16L145 68V137Q145 142 139 142H21Q15 142 15 137Z')}
    ${path('#ffd18c','M17 70L80 23L143 70V84L80 40L17 84Z','none')}
    ${path('#ed4854','M5 63L71 9Q80 2 89 9L155 63Q162 71 151 77Q147 80 140 75L80 28L20 75Q12 81 6 75Q0 70 5 63Z')}
    ${path('none','M18 61L70 19','#ff9480')}
    ${oval(80,59,13,13,'#82def2',ink)}
    ${path('none','M68 59H92M80 47V71')}
    ${pair(160,box(25,86,26,32,5,'#88e0f3')+path('none','M38 87V117M26 101H50')+box(22,115,32,7,3,'#ffa365'))}
    ${path('#b96e47','M60 142V102A20 20 0 0 1 100 102V142Z')}
    ${oval(89,116,4,4,'#ffd451',ink)}`);

  const eye = (x,y) => oval(x,y,5.4,7.1,ink)+oval(x-1.5,y-2.7,2,2,'white')+oval(x+2,y+2.6,1,1,'white');
  const animal = (kind,happy) => {
    const chick = kind==='hiyoko', dog = kind==='inu', cat = kind==='neko';
    const fur = {neko:'#ffb45b',inu:'#ffdfae',usagi:'#fff9f4',hiyoko:'#ffdf4d'}[kind];
    const ear = cat ? pair(100,path(fur,'M12 48L14 16Q15 9 21 13L42 29Z')+
      path('#ff918d','M19 36L20 21L31 29Z','none')) :
      dog ? pair(100,path('#b97048','M32 29Q24 13 13 28C-2 49 3 73 21 65Z')) :
      chick ? path(fur,'M41 31C26 14 43 10 49 22C52 7 71 11 59 30Z') :
      pair(100,path(fur,'M25 38C9-4 41-12 43 34Z')+oval(32,22,4.6,12,'#ffa9b6'));
    const face = dog ? 'M12 55Q12 23 50 23Q88 23 88 55Q93 82 50 82Q7 82 12 55Z' :
      'M8 55Q10 24 50 24Q90 24 92 55Q96 82 50 82Q4 82 8 55Z';
    return svg(100,110,4,`
      ${shadow(50,104,35,5)}
      ${cat?path(fur,'M69 88C86 90 78 72 90 74C104 78 90 106 66 99Z'):''}
      ${oval(50,81,29,25,fur,ink)}
      ${oval(50,89,17,15,chick?'#fff6b2':'#fffdf1')}
      ${pair(100,oval(33,101,11,6.5,chick?'#ff9a36':fur,ink)+
        path(fur,'M23 70Q10 84 21 91Q32 97 37 78Z'))}
      ${ear}
      ${path(fur,face)}
      ${cat?pair(100,path('#df773c','M33 29Q37 44 42 27Z','none')+path('none','M16 60L4 58M17 67L6 70'))+path('#df773c','M45 26Q50 48 55 26Z','none'):''}
      ${dog?oval(32,50,15,18,'#ce8453'):''}
      ${!chick?oval(50,65,18,12,'#fffdf3'):''}
      ${pair(100,oval(24,63,happy?8:6,3.7,'#ff9188')+(happy?
        path('none','M26 54Q32 43 38 54'):eye(32,53)+path('none','M26 40Q32 40 36 35')))}
      ${chick?path('#ff9534',happy?'M39 63Q50 55 61 63Q50 80 39 63Z':'M39 64Q50 54 61 64Q50 71 39 64Z'):
        oval(50,60,4.6,3.3,cat||dog?ink:'#ee8393')+
        path('none',happy?'M40 65Q44 73 50 66Q56 73 60 65':'M44 70Q50 64 56 70')}
    `);
  };
  const suits = {
    aka: { c:'#fa4658', cape:'#bd2856', skin:'#ffdab8', hair:'#93483d', mask:'#ff6876',
      badge:'M80 106L84 114L93 115L86 122L88 131L80 127L72 131L74 122L67 115L76 114Z' },
    ao: { c:'#3088f5', cape:'#4250b8', skin:'#df9665', hair:'#473543', mask:'#76e4ff',
      badge:'M81 106H91L82 116H92L74 132L78 121H69Z' },
    midori: { c:'#10bb91', cape:'#137b81', skin:'#f6bd88', hair:'#553741', mask:'#46dcb6',
      badge:'M80 130C53 114 73 101 80 113C87 101 107 114 80 130Z' }
  };
  function head(id,p,joy) {
    const bangs = {
      aka:'M28 60Q21 47 27 35L17 32L42 19L37 9L66 15L80 4L90 16L115 7L112 21L141 24L130 36Q137 47 131 60L111 42L106 51L87 35L73 50L68 39L48 51L47 41Z',
      ao:'M28 64Q15 39 33 26L21 21Q44 11 60 15L56 5Q83 4 96 14L105 6Q139 20 132 63L116 54L107 36L86 49L89 38L57 51L61 40Z',
      midori:'M28 61Q21 54 26 42C17 34 26 22 38 23C38 13 50 9 60 14C65 4 82 3 90 12C103 5 117 13 118 23C131 20 140 33 133 43Q138 52 132 61L118 46Q107 52 100 40C97 51 77 52 73 40Q61 53 48 43Q38 46 28 61Z'
    };
    return `

      ${pair(160,oval(29,71,10,12,p.skin,ink))}
      ${path(p.skin,'M28 63Q28 18 80 18Q132 18 132 63C137 121 23 121 28 63Z')}
      ${path(p.hair,bangs[id])}
      ${path('none',id==='midori'?'M43 27Q46 20 54 22M65 19L68 17':'M43 32Q48 26 57 25M66 23H69',id==='aka'?'#df855b':'#916162')}
      ${id==='ao'?box(28,53,104,31,15,p.mask)+pair(160,box(37,56,39,25,12,'#d8faff')+path('none','M44 66L50 61','white')):
        id==='aka'?path(p.mask,'M29 53Q52 51 80 58Q108 51 131 53L124 74Q112 92 80 77Q48 92 36 74Z'):
        path(p.mask,'M27 60L47 51L80 56L113 51L133 60L118 81L96 82L80 76L64 82L42 81Z')}
      ${pair(160,(joy?path('none','M49 70Q56 58 63 70'):eye(56,68))+oval(45,85,8,4,'#ff887d'))}
      ${joy && id==='midori'?path('none','M66 86Q80 104 94 86'):joy?path('#fc7379','M66 87Q80 82 94 87Q80 110 66 87Z'):path('none','M71 88Q80 97 89 88')}
    `;
  }
  function hero(id,pose) {
    const p = suits[id], joy = pose==='yatta';
    const emblem = path('#ffde45',p.badge);
    if (pose==='tobu') {
      return svg(160,180,4.5,`
        ${path(p.cape,'M91 87C60 87 51 52 6 54Q19 71 7 92Q34 87 51 104L79 115Z')}
        ${path('none','M21 64Q43 66 55 78',p.c)}
        ${path(p.c,'M68 98L26 103Q11 110 27 122L71 121Z')}
        ${path('#ffcf3f','M32 102L31 121L14 123C3 124 1 100 12 97Q18 95 21 103Z')}
        ${path(p.c,'M76 106L34 127Q25 144 45 144L88 126Z')}
        ${path('#ffcf3f','M39 124L49 143L32 151Q20 151 16 134Q16 122 28 129Z')}
        ${path(p.c,'M61 96Q86 86 106 99L103 119Q92 136 58 128Z')}
        ${path('#ffcd42','M54 99L64 96L70 130L59 132Z')}
        ${path(p.c,'M95 101H136V121H92Z')}
        ${box(124,99,12,24,4,'#fff2c7')}
        ${path('#ffca40','M133 101C136 87 149 89 149 97C160 98 159 120 148 122L133 120Z')}
        ${at(32,23,head(id,p,false),.80)}
        ${path(p.c,'M88 106L64 116Q57 130 72 134L100 120')}
        ${path('#ffca40','M72 112L80 132Q56 144 54 128Q51 117 62 117Q62 110 72 112Z')}
      `);
    }
    const arm = joy ?
      path(p.c,'M61 105Q39 103 27 78L11 86Q18 119 55 128Z')+
      path('#ffcd42','M9 94L32 85L27 74Q32 60 21 63C10 45-5 70 9 82Z') :
      path(p.c,'M57 102Q35 106 28 131L47 138L63 117Z')+
      path('#ffcd42','M29 124L49 133L44 144C45 157 26 158 22 146Q18 138 26 133Z');
    return svg(160,180,4.5,`
      ${shadow(80,173,59,6)}
      ${path(p.cape,'M51 97Q45 136 26 158Q80 171 134 158Q115 136 109 97Z')}
      ${pair(160,path(p.c,'M57 132H80L77 165H53Z')+
        path('#ffce40','M51 153H78V171Q78 177 70 177H45Q35 174 42 164L51 160Z')+arm)}
      ${path(p.c,'M54 102Q80 92 106 102L103 141Q80 151 57 141Z')}
      ${box(54,134,52,10,4,'#fff2cd')}
      ${box(72,132,16,14,4,'#ffcb39')}
      <g stroke-width="3">${emblem}</g>
      ${head(id,p,joy)}
    `);
  }
  const art = { 'hero/bg': bg, 'hero/ie': ie };
  for (const id of Object.keys(suits)) {
    for (const pose of ['', 'tobu', 'yatta']) {
      art['hero/'+id+(pose?'_'+pose:'')] = hero(id,pose);
    }
  }
  for (const id of ['neko','inu','usagi','hiyoko']) {
    art['hero/'+id] = animal(id,false);
    art['hero/'+id+'_a'] = animal(id,true);
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
