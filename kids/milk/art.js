(() => {
  const ink = '#293953', white = '#fffdf4', spot = '#48536b'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===30?' preserveAspectRatio="none"':w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = (w,b) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const eye = (x,y,r) => oval(x,y,r,r,ink)+oval(x-r*.3,y-r*.35,r*.31,r*.31,'white')
  const cloud = path('M0 0Q-6 -16 15 -17C19 -44 56 -43 60 -18Q88 -18 80 0Z','#fffef5','none')
  function farm(goal) {
    const barn = path('M4 44L57 8L110 44V112H4Z','#ef8970','#bf6860')+
      path('M12 52V109M25 52V109M89 52V109M102 52V109','none','#dd7666')+
      path('M-4 45L15 18L57 0L99 18L118 45L107 49L90 27L57 13L24 27L7 49Z','#63829a','#526e89')+
      path('M33 111V60H81V111Z M33 60L81 111M81 60L33 111','#cf6457','#fff1cf')+
      path('M47 32H67V49H47Z','#89b9c6','#fff1cf')
    const fence = path('M-5 282H380M-5 307H380','none','#fff1cd')+
      Array.from({length:9},(_,i)=>at(i*47,260,1,path('M-6 72V6L0 0L6 6V72Z','#ffefc8','none'))).join('')
    const flower = pair(0,path('M0 0Q-13 -2 -12 -11Q-2 -11 0 0','#94c76a','none'))+
      oval(0,-16,6,8,white)+oval(-6,-11,6,5,white)+oval(6,-11,6,5,white)+oval(0,-11,4,4,'#ffbd46')
    return svg(375,667,oval(187,260,560,600,'#a7e3f8')+oval(270,82,39,39,'#fff6bb')+
      at(47,105,1.18,cloud)+at(233,131,.74,cloud)+
      path('M0 230Q85 148 205 239Q305 157 375 201V370H0Z','#acd991','none')+
      at(goal?39:49,goal?122:149,goal?1.34:1,barn)+
      path('M0 248Q160 219 375 258V667H0Z','#c3e791','none')+
      `<g stroke-width="10">${fence}</g>`+
      path('M0 334Q161 318 375 334V667H0Z','#d8efa0','none')+
      path('M0 483Q10 431 49 452Q84 421 110 464Q216 436 295 463Q346 429 375 460V667H0Z','#ceea91','none')+
      [[30,399,1],[348,372,.8],[27,596,.8],[338,647,1.2],[104,478,.55],[276,501,.65],[62,305,.65]].map(a=>at(...a,flower)).join('')+
      [[15,524],[308,466],[245,640],[120,608],[352,556],[54,460],[177,390]].map(([x,y])=>at(x,y,1,path('M0 0l-6 -7M5 0l4 -10','none','#b0d877'))).join(''),3)
  }
  function cow(happy) {
    const hoof = path('M-15 0Q0 -6 15 0V10C15 27 -15 27 -15 10Z',spot)
    const farLeg = path('M-16 0L-15 84H15L16 0Z',white)+at(0,84,1,hoof)
    const ear = path('M51 65C15 42 -10 67 13 88Q32 104 54 82Z',spot)+oval(29,77,14,7,'#ffa6ac')+
      path('M55 42Q41 33 51 9Q55 2 61 12Q67 27 80 28Z','#ffdf96')
    return svg(300,300,
      oval(152,284,136,9,'#779957', 'none').replace('<ellipse','<ellipse opacity=".2"')+
      path('M246 97Q297 95 287 168')+path('M287 154Q265 177 290 194Q304 174 287 154Z',spot)+
      at(99,169,1,farLeg)+at(242,169,1,farLeg)+
      path('M40 139C40 76 111 53 181 55C252 55 287 86 287 143Q287 166 282 185L280 273H250L248 198Q174 224 80 199L78 273H48L46 177Q40 162 40 139Z',white)+
      path('M180 58C155 93 188 134 222 118C254 103 239 146 284 151Q290 58 180 58',spot,'none')+
      oval(261,171,13,10,spot)+
      at(63,273,1,hoof)+at(265,273,1,hoof)+
      path('M117 205C121 226 142 231 179 231S235 226 239 200','#ff98ab')+
      path('M122 206Q179 213 235 201L233 207Q178 217 124 211Z','#ff98ab','none')+
      at(4,0,1,pair(178,ear)+
        path('M11 109C11 48 44 27 89 27S167 48 167 109C167 155 132 172 89 172S11 155 11 109Z',white)+
        path('M18 81Q29 30 86 30C67 43 92 66 65 91Q30 119 18 81','#606b81','none')+
        path('M74 34Q67 14 91 19Q108 8 119 28Q105 25 102 39',white)+
        pair(178,(happy?path('M42 88Q54 68 67 88'):oval(55,83,14,14,white)+eye(55,83,11))+
          oval(35,106,15,8,'#ff999c'))+
        oval(89,134,62,36,'#ffc2b7',ink)+pair(178,oval(65,123,6,7,'#965868'))+
        (happy?path('M67 140Q89 146 111 140C108 169 70 169 67 140Z','#db6068'):path('M72 142Q89 159 106 142'))),5)
  }
  const bucket = svg(150,130,
    path('M8 58Q-5 126 72 121Q149 120 142 58','none','#809bad')+
    path('M12 20H138L126 113Q123 126 75 126Q27 126 24 113Z M22 24L32 112H118L128 24Z','#b4d2e2','none')+
    path('M22 24H128L118 112H32Z','#87ddf5','none').replace('<path','<path opacity=".21"')+
    path('M12 20L24 113C26 130 124 130 126 113L138 20')+
    path('M29 40L35 94','none','white')+
    path('M9 15Q75 -5 141 15V27Q75 18 9 27Z','#d6eff8')+
    path('M20 16Q75 5 130 16Q75 13 20 16','#7694ac','none')+
    pair(150,oval(12,54,7,7,'#cee6ee',ink)))
  function kitten(kind,done) {
    const dark = kind==='kuro', tabby = kind==='tora'
    const fur = dark?'#505970':tabby?'#ffbb58':white
    const marks = tabby?path('M32 14L37 27Q39 30 40 13L47 13Q49 39 53 13L60 14L58 28L67 16Q50 8 32 14','#bf662e','none'):
      dark?'':path('M10 43L14 9Q16 3 31 18Q55 16 37 36Q29 47 10 43','#f39b43','none')+
        path('M57 13L70 18Q86 4 86 12L90 44Q61 46 57 13',spot,'none')
    const face = path('M9 40L13 10Q14 1 30 17Q50 9 70 17Q86 1 87 10L91 40C101 80 -1 80 9 40Z',fur)+marks+
      pair(100,path('M17 26L19 15L28 22Z','#ff969a','none')+
        (done?path('M24 40Q31 28 38 40','none',dark?white:ink):oval(31,37,9,10,white)+eye(31,36,7))+
        oval(21,49,8,4,'#ff9298'))+
      oval(50,51,17,10,done?'white':dark?'#eee9dd':'#fff3db')+
      (done?pair(100,oval(37,48,7,5,'white')+oval(31,55,2,2,'white')):'')+
      path('M46 45H54L50 49Z',ink)+path('M40 51Q45 58 50 50Q55 58 60 51')
    const body = path('M69 89C96 95 101 62 89 65Q83 66 84 73Q83 81 68 77Z',fur)+
      path('M26 89Q20 47 50 47Q80 47 74 89Z',fur)+oval(50,78,16,16,dark?'#78839a':'#fff1d4')+
      pair(100,oval(36,89,12,7,fur,ink))
    const bowl = path('M18 72Q19 102 50 102T82 72Z','#6cd5dc')+oval(50,72,32,8,'white',ink)+
      pair(100,oval(37,87,3,3,'#fffceb')+oval(20,80,9,10,fur,ink))+oval(50,90,4,4,'#fffceb')
    return done?svg(100,116,at(0,16,1,body)+face+bowl):
      svg(90,100,at(0,0,.9,body+pair(100,oval(35,73,8,11,fur,ink))+face).replace('scale(0.9)','scale(0.9 1)'))
  }
  const art = {
    'milk/bg':farm(false),'milk/bg_goal':farm(true),
    'milk/ushi':cow(false),'milk/ushi_a':cow(true),
    'milk/chichi':svg(30,70,path('M2 0L3 54C3 72 27 72 27 54L28 0','#ff98ab')+path('M8 17L9 37','none','#ffe2e7')),
    'milk/baketsu':bucket
  }
  for (const kind of ['mike','kuro','tora']) {
    art['milk/'+kind]=kitten(kind,false)
    art['milk/'+kind+'_a']=kitten(kind,true)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()


