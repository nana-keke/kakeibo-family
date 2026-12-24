(() => {
  const ink = '#293953';
  const svg = (body, w=100, h=100, line=4.6) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const path = (d,c='none',s=ink,w) =>
    `<path d="${d}" fill="${c}" stroke="${s}"${w?' stroke-width="'+w+'"':''}/>`;
  const fill = (d,c) => path(d,c,'none');
  const oval = (x,y,a,b,c,s='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const pair = (b,w=120) => b + `<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const cloud = fill('M0 0C-14 0-13-16 4-16C9-41 43-42 48-20Q69-26 73-11C91-10 92 0 78 0Z','#fffef2');
  const flower = (x,y,k,c) => at(x,y,
    fill('M-4-5C-5-13 5-13 4-5C13-8 14 3 7 3C11 11 1 13 0 7C-3 14-11 10-7 3C-15 3-12-8-4-5Z',c)
    +oval(0,0,3.5,3.5,'#ffb938'),k);
  const hedge = fill('M0 467V402Q20 376 34 404Q56 392 60 422Q80 413 95 440Z','#4da678')
    +flower(30,421,1,'#fff8d9')+flower(56,433,.7,'#ffa1a2');
  const foreground = fill('M0 667V566Q15 536 35 572Q57 555 64 590Q83 574 90 616Q110 611 121 667Z','#84cc71')
    +fill('M0 667V595Q22 560 40 613Q59 590 72 627Q93 618 102 667Z','#52af78')
    +flower(42,629,1.1,'#fff8dc')+flower(68,648,.78,'#ffac9a');
  const fence = path('M-8 270L94 285V297L-8 282ZM-8 298L94 311V323L-8 310Z','#f8bf76','#926951')
    +path('M13 331V257L22 248L31 258V330ZM65 335V267L74 258L83 268V335Z','#ffda91','#926951')
    +path('M19 264V315M71 274V319','none','#fff1bd',3);
  const bg = svg(
    fill('M0 0H375V667H0Z','#88dcff')
    +fill('M0 108Q200 43 375 91V280H0Z','#b9ecff')
    +oval(107,57,46,46,'#fff9ad55')+oval(107,57,31,31,'#ffdb62')
    +oval(104,54,28,28,'#fff397')
    +at(226,85,cloud,.91)+at(-12,137,cloud,.96)+at(340,155,cloud,.72)
    +fill('M0 208Q64 155 161 209Q307 127 375 183V329H0Z','#85cbb4')
    +fill('M0 214Q69 201 188 250Q289 199 375 213V343H0Z','#66b994')
    +fill('M0 248Q199 284 375 236V370H0Z','#cae987')
    +pair(fence,375)
    +fill('M0 321Q173 291 375 320V667H0Z','#9ddd76')
    +fill('M0 353Q170 381 375 342V667H0Z','#76c975')
    +path('M39 354l-4-6m11 6 3-8M330 373l4-8m3 10 6-5M115 432l-4-6m10 6 3-7','none','#509f60',3)
    +pair(hedge,375)
    +fill('M0 473Q103 422 188 430Q300 424 375 470V667H0Z','#ffe5a7')
    +fill('M0 575Q170 615 375 566V667H0Z','#f9d28f')
    +path('M54 497h12m6 6h6m225-24h13m-24 7h5M37 546h8m281-7h11','none','#efbe78',5)
    +pair(foreground,375),375,667,2.5);

  // 三つの樹冠は、枝の付け根と実をつける場所を共有する。
  const crowns = [
    'M25 99C11 66 39 35 73 39C85-1 146-11 170 23C204 5 245 32 241 73C271 84 277 126 253 146C257 181 214 198 184 178Q144 209 105 183C68 204 28 184 27 158C-4 150-5 112 25 99Z',
    'M22 93Q9 48 66 43C66 14 106-6 135 10C166-5 193 10 201 28Q249 27 245 80C279 105 267 143 248 148Q236 197 181 178Q153 210 101 181C67 204 24 179 28 157C-8 146-1 102 22 93Z',
    'M28 86Q21 43 70 40C78 7 120-8 151 15C182-5 219 15 221 39Q258 49 245 88C277 103 273 148 245 156C237 187 202 195 178 180Q133 210 98 181Q50 203 27 162C-7 148-3 101 28 86Z',
  ];
  const tree = (i,light,mid,dark,glint) => svg(
    oval(135,282,65,8,'#519c5a')
    +path('M96 282C118 259 117 221 112 209L71 164L90 150L127 185H144L184 146L199 163L157 213C152 245 163 268 177 282Q162 285 147 278L136 288L124 278Q111 284 96 282Z','#bd7546')
    +fill('M115 211L156 201Q150 248 170 279L153 274Q137 251 142 218L116 221Z','#99553e')
    +path('M125 224Q126 244 119 260M124 267l-2 3','none','#eea65a',6)
    +path('M136 230Q131 253 136 268M148 259l4 9','none','#804735',3)
    +path(crowns[i],dark)
    +fill('M26 101Q21 57 73 48Q105 4 162 29Q224 17 237 82Q266 103 251 134Q230 159 199 149Q178 185 136 163Q98 187 70 161Q24 169 13 132Q10 111 26 101Z',mid)
    +fill('M29 94Q25 45 77 44C88 12 128 4 157 26Q197 12 216 45Q236 73 213 91Q198 103 179 91Q156 118 122 94Q99 121 74 103Q44 123 29 94Z',light)
    +path('M89 39Q99 23 115 22M126 21h3M36 75Q40 60 56 58','none',glint,6)
    +path('M18 123Q28 142 48 134M103 143Q118 161 137 148M166 72Q173 82 184 76M181 161Q200 164 206 151M238 102q8 6 14 0','none',dark,3.4)
    +[[75,56],[92,115],[150,60],[176,117],[231,88],[42,148],[155,170]].map(([x,y])=>at(x,y,
      fill('M0 0Q-13-1-12-12Q-1-12 0 0M3-1Q4-14 15-14Q15-3 3-1',glint),.78)).join(''),
    270,290,3.8);

  const leaf = path('M49 27Q52 2 83 7Q75 27 49 27Z','#62d87c');
  const stem = path('M49 30Q48 14 38 7','none',ink,6);
  const shine = path('M20 51Q21 40 31 36','none','#fff4cf',6)+oval(20,61,3,3,'#fff4cf');
  const ringo = svg(
    path('M50 25C13 9-6 52 19 83Q32 99 50 91Q71 100 84 79C104 46 83 11 50 25Z','#f94b46')
    +fill('M12 62Q39 97 76 73Q86 65 88 50C92 73 73 100 50 88Q22 98 12 62Z','#df3541')
    +leaf+stem+path('M39 28Q50 33 60 28','none',ink,3.6)+shine);
  const mikan = svg(
    oval(50,57,45,37,'#ffab24',ink)
    +fill('M8 61Q23 81 55 79Q82 78 92 54C95 97 17 107 8 61Z','#ff8423')
    +path('M51 24Q38 0 12 11Q21 31 51 24Z','#61ce68')
    +path('M50 26l6-13M39 25q12 7 22-1','none',ink,5)+shine
    +oval(71,64,3,3,'#ed6e1b')+oval(62,71,2.5,2.5,'#ed6e1b')+oval(77,73,2,2,'#ed6e1b'));
  const momo = svg(
    path('M48 32Q35 1 6 9Q12 36 48 32Z','#79dc77')+leaf
    +path('M49 15C40 25 6 29 6 57C6 82 29 99 50 91C74 99 94 79 94 57C94 29 66 26 49 15Z','#ff9ca7')
    +fill('M10 58Q14 74 35 77Q64 80 63 52Q70 71 86 57L91 50Q95 83 65 90Q56 92 50 88Q13 98 10 58Z','#fa7087')
    +path('M50 18Q73 43 57 65','none','#cb4968',4)+shine);

  // 奥の縁 → 果物 → 手前の縁。口の内側は深い茶色。
  const back = svg(oval(100,119,88,10,'#dba369')
    +oval(100,43,96,31,'#ffc363',ink)
    +oval(100,44,86,22,'#984f38',ink)
    +path('M17 35Q32 24 60 22','none','#fff0a4',4),200,130,3.6);
  const front = svg(
    path('M11 58L23 101Q27 124 100 124T177 101L189 58Q100 98 11 58Z','#ed9945')
    +fill('M21 87Q85 110 174 87L184 61L173 104Q163 121 100 122Q34 121 25 101Z','#cc7139')
    +path('M19 78Q100 110 181 78M24 97Q100 129 176 97','none','#944e32',3)
    +pair(path('M30 66L42 109M56 71L63 115M85 75L87 118','none','#914831',11)
      +path('M30 66L42 109M56 71L63 115M85 75L87 118','none','#ffcf70',6),200)
    +path('M4 43Q9 46 14 44A86 22 0 0 0 186 44Q191 46 196 43L195 56C187 89 13 89 5 56Z','#ffbf54')
    +path('M15 56Q29 66 58 69M70 71l6 1','none','#fff0a0',4)
    +pair(path('M28 57l-5 9M55 64l-5 11M85 68l-5 11','none','#bc6334',3),200),
    200,130,3.6);

  const cream = '#fff3d4';
  const eye = oval(38,59,5.8,7.6,ink)+oval(36.5,56.5,2.1,2.1,'white')+oval(40,62,1,1,'white');
  const smallBasket = path('M24 112L31 132Q34 141 60 141T89 132L96 112Z','#f3a64d')
    +path('M44 120l3 14M60 120v16M76 120l-3 14','none','#b96736',3)
    +oval(60,112,37,10,'#ffce6c',ink)+oval(60,112,29,4.6,'#975036');
  const animal = (kind,c,inner,ears,features,tail='',pointed=false) => {
    const head = ears
      +path(pointed
        ? 'M14 57Q16 25 60 25T106 57L116 60Q109 92 60 92T4 60Z'
        : 'M12 60C12 34 34 24 60 24S108 34 108 60Q116 94 60 94T12 60Z',c)
      +features;
    const body = oval(60,143,49,6,'#529b58')
      +tail+pair(oval(41,136,15,11,c,ink))
      +path('M33 87Q12 135 60 135T87 87Z',c)
      +oval(60,113,19,18,inner);
    function draw(done) {
      const eyes = done ? path('M30 60q8-13 16 0','none',ink,4.5) : eye;
      const face = pair(eyes+oval(29,72,done?10:8,4.8,'#ff9387'))
        +path('M55 68Q60 65 65 68Q60 76 55 68Z',ink,ink,2)
        +(done ? path('M49 76Q54 84 60 77Q66 84 71 76','none',ink,3.5)
          : path('M49 76Q60 72 71 76Q69 85 60 85Q51 85 49 76Z','#f77876',ink,3.5));
      const arms = done ? smallBasket+pair(oval(26,110,10,12,c,ink))
        : pair(path('M27 98C29 87 44 89 47 99C53 116 32 120 25 109Q23 104 27 98Z',c));
      return svg(body+head+face+arms,120,150,4.3);
    }
    return {['kudamono/'+kind]:draw(false),['kudamono/'+kind+'_a']:draw(true)};
  };
  const roundEars = (c,inside) => pair(oval(24,30,18,18,c,ink)+oval(24,30,10,10,inside));
  const muzzle = oval(60,76,22,14,cream);
  const cheeks = fill('M13 62Q35 56 60 71Q85 56 107 62Q112 92 60 92Q8 92 13 62Z',cream);
  const orange = '#f8a046', brown = '#ad704d', chestnut = '#dc8148';
  window.ART = Object.assign(window.ART || {}, {
    'kudamono/bg': bg,
    'kudamono/ki_ringo': tree(0,'#80d864','#53c36b','#319568','#c3f586'),
    'kudamono/ki_mikan': tree(1,'#64d491','#43bb83','#258675','#aff38a'),
    'kudamono/ki_momo': tree(2,'#a8de59','#7bcb5c','#42a363','#e0f787'),
    'kudamono/ringo': ringo,
    'kudamono/mikan': mikan,
    'kudamono/momo': momo,
    'kudamono/kago_ushiro': back,
    'kudamono/kago_mae': front,
    ...animal('risu',chestnut,cream,roundEars(chestnut,'#ffb588'),
      cheeks+path('M45 29l3 12M60 27v17M75 29l-3 12','none','#974b31',6),
      path('M77 131C123 144 126 78 98 78C72 78 76 107 94 103Q96 117 77 114Z',chestnut)
      +path('M92 123Q113 120 108 98','none','#ffbf69',6)),
    ...animal('tanuki','#c99060',cream,roundEars('#714841','#e7a574'),
      cheeks+pair(path('M19 58C26 38 49 43 52 57C55 76 14 79 19 58Z','#694442','none')
        +oval(38,59,7.8,9.6,'#fff8e5'))+muzzle,
      path('M78 134Q120 136 113 100Q102 80 89 100Z','#744740')
      +path('M96 108l13 6','none','#d69966',9)),
    ...animal('usagi','#fffdf6','#ffdfda',
      pair(path('M29 37C4-3 44-13 48 29Z','#fffdf6')
        +path('M34 28L29 13','none','#ffabb4',9)),
      pair(path('M30 45q4-4 9-3','none','#df9a87',3))),
    ...animal('kitsune',orange,cream,
      pair(path('M13 52Q7 24 10 7Q31 10 45 31Z',orange)
        +fill('M19 37L17 17L34 29Z','#ffbf9e')),
      fill('M8 62Q34 56 60 71Q86 56 112 62Q100 90 60 90Q20 90 8 62Z',cream)
      +pair(path('M32 44l7-2','none','#aa5936',4)),
      path('M74 131Q79 109 113 87Q125 137 74 131Z',orange)
      +fill('M95 104L111 91Q115 105 110 114L105 106L99 111Z',cream),true),
    ...animal('kuma',brown,cream,roundEars(brown,'#f6be84'),muzzle
      +pair(path('M31 44q4-3 9-2','none','#774331',3))),
  });
})();
