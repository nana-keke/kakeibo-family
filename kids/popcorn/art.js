(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3.2) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,color='none') => `<path d="${d}" fill="${color}"/>`
  const oval = (x,y,a,b,color) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}"/>`
  const at = (x,y,body,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
  const both = body => body + `<g transform="translate(100 0) scale(-1 1)">${body}</g>`
  const paint = body => `<g stroke="none">${body}</g>`
  const art = {}
  const puff = path('M9 29C1 29 0 18 6 15C3 7 12 2 17 6C24 0 33 8 29 16C36 22 29 31 23 29Q16 36 9 29Z','#fffef1')
    + paint(path('M5 22Q10 29 15 24Q22 30 30 21Q29 29 22 28Q16 34 10 28Q6 28 5 22','#ffe4a0'))
    + '<g stroke="#efb655" stroke-width="2.4">'+path('M13 19Q17 18 17 14Q17 18 21 18')+'</g>'
  art.pon = svg(34,34,puff,2.4)
  art.tsubu = svg(20,20,path('M3 14Q0 4 8 2Q16 1 18 9Q19 14 12 18Q6 20 3 14Z','#ffb528')+paint(oval(7,7,3,2,'#fff395')),2)
  function animal(kind,full,joy) {
    const bear = kind==='kuma', bunny = kind==='usagi'
    const fur = bear?'#e9a260':bunny?'#fffaf0':'#ffca76'
    const cream = '#fff2d5'
    const ear = bear ? oval(23,30,14,14,fur)+paint(oval(23,30,8,8,'#f58173'))
      : bunny ? path('M26 35C9 -1 36 -12 41 27Z',fur)+paint(oval(31,19,4,11,'#ffacb8'))
      : path('M13 44Q11 8 20 13L40 27Z',fur)+paint(path('M18 33L19 19L31 28Z','#ff9081'))
    const feet = full ? paint(oval(50,124,44,5,'#df996a66'))+both(oval(31,117,15,9,fur)) : ''
    const body = full ? oval(50,89,34,30,fur) : path('M15 104Q13 63 50 63Q87 63 85 104',fur)
    const face = oval(50,48,42,28,fur)
      +paint(bear?oval(50,58,16,11,cream):bunny?'':path('M36 23L40 34Q44 35 44 21L52 21Q52 39 56 34L60 23Z','#e99347'))
      +paint(both(oval(24,56,8,5,'#ff9090')))
      +both(joy?path('M25 49Q31 37 37 49'):paint(oval(32,46,5,6,ink)+oval(30.5,44,1.8,1.8,'white')))
      +paint(oval(50,53,4,2.8,bunny?'#ea7584':ink))
      + (joy ? path('M42 58Q50 61 58 58C57 71 43 71 42 58Z','#fa7774') : path('M44 58Q50 64 56 58'))
      + (bear||bunny?'':both(path('M17 58L6 60M18 63L10 68')))
    const mound = joy ? [[31,71],[42,68],[54,68],[63,72],[38,73],[50,73]].map(([x,y])=>at(x,y,puff,.55)).join('') : ''
    const cup = path('M24 81H76L70 104H30Z','#fff9e8')
      +paint(path('M26 82H36L39 103H31ZM45 82H55L54 103H46ZM64 82H74L69 103H61Z','#f45248'))
      +oval(50,81,27,5,'#ffd7ac')+mound
      +path('M23 81Q50 88 77 81L76 87Q50 94 24 87Z','#fff8e3')
      +both(oval(22,92,10,9,fur))
    return svg(100,full?130:104,feet+body+both(ear)+face+cup)
  }
  for (const kind of ['kuma','usagi','neko']) {
    art[kind] = animal(kind,false,false)
    art[kind+'_m'] = animal(kind,false,true)
    art[kind+'_a'] = animal(kind,true,true)
  }
  art.nabe = svg(230,180,
    path('M30 56Q115 35 200 56L196 137C193 184 37 184 34 137Z','#a0e8f550')
    +path('M35 133C42 173 188 173 195 133L194 145C184 185 46 185 36 145Z','#8cd3e3')
    +[0,1].map(i=>`<g transform="translate(${230*i} 0) scale(${1-2*i} 1)">`+
      path('M31 79H15C-2 79 -1 103 14 105L33 108L33 95L17 93Q12 90 17 89H31Z','#fc6752')
      +path('M9 87Q10 83 18 84','none').replace('<path','<path stroke="#ffd9ac"')
      +paint(path('M38 70L46 72L47 126Q40 129 40 119Z','white'))+'</g>').join(''),4)
  art.futa = svg(230,180,path('M28 56C39 4 191 4 202 56Q115 76 28 56Z','#bbecf778')
    +path('M104 21L102 15C84 -1 146 -1 128 15L126 21Z','#ff6852')
    +path('M25 53Q115 68 205 53Q212 56 205 62Q115 78 25 62Q18 56 25 53Z','#95dcea')
    +paint(path('M48 45Q57 29 92 26Q68 34 63 44Z','white')+oval(110,10,6,2,'#ffe3bf')),4)
  function shop(goal) {
    const wall = '#ffdfae'
    const lights = Array.from({length:11},(_,i)=>{
      const x=17+i*34, y=91+35*Math.sin(Math.PI*i/10)
      return oval(x,y,13,13,'#fff59b55')+oval(x,y,6,7,'#fffbc2')
    }).join('')
    return svg(375,667,paint(
      path('M0 0H375V667H0Z',wall)
      +path('M48 292V115Q48 56 110 56H265Q327 56 327 115V292Z','#ffb77e')
      +path('M59 290V119Q59 69 113 69H262Q316 69 316 119V290Z','#af8caa')
      +path('M59 171Q142 125 215 166T316 144V289H59Z','#e99a93')
      +Array.from({length:9},(_,i)=>at(i*44-10,0,path('M0 0H44V58C44 86 0 86 0 58Z',i%2?'#fff0cc':'#fa7967'))).join('')
      +(goal?path('M0 255H375V667H0Z','#ffe6bb')+oval(187,398,168,31,'#ffd398'):
        path('M0 299H375V667H0Z','#ffedcb')+path('M0 329H375V347H0Z','#f8bd83')
        +path('M0 347H375V492H0Z','#ffdaaa')+path('M0 492H375V667H0Z','#ffedce')
        +oval(187,556,117,20,'#eab894')+oval(187,552,112,19,'#77939b')+oval(187,551,99,14,'#bfd4cf'))
      +path('M0 614H375V667H0Z','#ffba86')
      +(goal?lights+both(path('M74 179L79 192L88 196L79 201L74 214L69 201L60 196L69 192Z','#fffef1')):'')),0)
  }
  art.bg = shop(false)
  art.bg_goal = shop(true)
  window.ART = Object.assign(window.ART || {}, Object.fromEntries(
    Object.entries(art).map(([key,value])=>['popcorn/'+key,value])
  ))
})()


