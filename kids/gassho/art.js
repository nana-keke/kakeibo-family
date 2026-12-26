(() => {
  const ink = '#293953'
  const svg = (body,w,h,line=3.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,fill,stroke=ink) => `<path d="${d}" fill="${fill}" stroke="${stroke}"/>`
  const oval = (x,y,rx,ry,fill,stroke='none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}"/>`
  const pair = (body,w=100) => body+`<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const at = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
  const glint = path('M0 -9 Q1 -1 7 0 Q1 1 0 9 Q-1 1 -7 0 Q-1 -1 0 -9','#fff4b1','none')
  function stage(goal) {
    let sky = ''
    for(let y=0;y<550;y+=2) {
      const t=y/550
      sky+=`<rect y="${y}" width="375" height="3" fill="rgb(${Math.round(57+101*t)},${Math.round(67+80*t)},${Math.round(153+77*t)})" stroke="none"/>`
    }
    sky+=oval(187,100,92,92,'#fff7c51a')+oval(187,100,80,80,'#fff8b72b')+
      oval(187,100,68,68,'#ffdf89','#674d79')+oval(184,96,64,63,'#fff4ba')+
      path('M140 84 Q146 62 168 55','none','#fffef0')+oval(221,122,10,8,'#ffe59a')+oval(209,137,5,4,'#ffe59a')
    for(const [x,y,s] of [[88,90,1],[107,147,.6],[275,55,.8],[286,123,1.1],[150,21,.55],[231,25,.5],[134,173,.55],[261,169,.65]])
      sky+=at(x,y,s,glint)
    const wing=path('M-5 0 H118 Q102 92 26 161 Q47 231 27 551 H-5Z','#713b95')+
      path('M-3 0 H85 Q80 75 20 148 Q36 70 -3 77','#a357ae','none')+
      path('M-4 170 Q24 190 12 540 H-4','#9950ac','none')+
      path('M-4 142 Q12 154 30 142 L32 157 Q17 169 -4 158Z','#ffc568')+
      path('M55 -5 Q61 125 17 185 T14 361','none','#315776')+
      Array.from({length:10},(_,i)=>at(i<5? 53-i*6:10,22+i*33,.85,
        `<g transform="rotate(${i%2?36:-48})">${path('M0 0 Q-18 -7 -8 -25 Q12 -20 0 0Z',i%2?'#65cebb':'#92e0be')}</g>`)).join('')
    sky+=pair(wing,375)
    sky+=path('M-4 545 H379 V672 H-4Z','#ce805f')+path('M0 550 H375 V558 H0Z','#ffca84','none')
    for(const y of [578,623,662]) sky+=path(`M0 ${y} H375`,'none','#985568')+path(`M0 ${y+4} H375`,'none','#efaa73')
    for(let i=-2;i<=2;i++) sky+=path(`M${187+i*74} 547 l${i*8} 30 M${150+i*85} 580 l${i*12-5} 42 M${187+i*96} 625 l${i*14} 36`,'none','#985568')
    if(goal) {
      sky+=pair(path('M52 0 L-30 545 H229 L86 0Z','#fff8bc30','none'),375)
      for(let i=0;i<54;i++) {
        const x=12+i*137%352,y=55+i*83%485
        if(y>285 && y<430 && x>36 && x<339) continue
        sky+=`<g transform="translate(${x} ${y}) rotate(${i*47})">${path('M0 6 Q-10 -2 -3 -6 Q6 -9 0 6',['#ff99b7','#ffe583','#8affe4','#fff6db'][i%4],'none')}</g>`
      }
    }
    return svg(sky,375,667,2.5)
  }
  const bow = path('M0 0 Q-20 -18 -15 5 Q-14 13 0 4 Q18 15 16 -3 Q15 -13 0 0Z','#ff5578')+
    oval(0,1,5,5,'#ffbf57',ink)
  function ghost(i,mood) {
    const color=['#ffbad7','#fffefa','#9de5ff'][i]
    const shade=['#f38ab9','#d7dafa','#6abde9'][i]
    const top=[28,14,18][i], side=[19,14,10][i]
    const body=`M${side} 68 Q${side-2} ${top} 50 ${top} Q${102-side} ${top} ${100-side} 68 Q${100-side} 85 ${104-side} 97 C${109-side} 112 72 115 66 104 Q50 118 34 104 C28 115 ${side-9} 112 ${side-4} 97 Q${side} 85 ${side} 68Z`
    let art=path(body,shade)+path(`M${side+2} 70 Q${side} ${top+2} 50 ${top+2} Q${99-side} ${top+2} ${98-side} 68 L${100-side} 95 Q76 105 66 94 Q50 107 34 94 Q22 105 ${side} 95Z`,color,'none')
    art+=pair(path(`M${side+2} 69 C-1 54 0 81 13 84 Q19 86 ${side+6} 80`,color))
    art+=path(`M${side+9} ${top+23} q3 -9 12 -12`,'none','#ffffff')
    if(i===0) art+=`<g transform="translate(32 29) rotate(-24)">${bow}</g>`
    if(i===1) art+=at(50,87,.94,bow)
    if(i===2) art+=`<g transform="translate(66 19) rotate(13)">${path('M-12 0 L-15 -15 H14 L11 0Z','#474571')}${path('M-12 -7 H12 V0 H-12Z','#ffc153','none')}${oval(0,1,19,4,'#555483',ink)}</g>`
    const faceY=[57,47,48][i]
    const eyes=mood==='_a'?path('M28 1 Q34 -10 40 1','none'):oval(34,0,4.9,5.6,ink)+oval(32.7,-2,1.6,1.6,'white')
    const cheeks=i===2?path('M49 16 Q44 6 36 10 C29 2 17 10 22 17 Q16 24 33 24 Q45 24 49 16','#edfcff','none'):''
    const mouth=mood==='_u'?oval(50,15,7,9,'#963c61',ink)+oval(50,19,4,2.7,'#ff8997'):
      mood==='_a'?path('M39 9 Q50 12 61 9 C60 31 40 31 39 9Z','#a83f62')+path('M43 19 Q50 14 57 19 Q50 28 43 19','#ff8997','none'):
      path('M43 10 Q50 19 57 10','none')
    return svg(art+at(0,faceY,1,pair(cheeks+oval(28,10,6,3.8,'#ff8599')+eyes)+mouth),100,116)
  }
  function star(lit) {
    return svg(path('M17 5 Q20 -1 23 5 L27 13 L36 14 Q41 15 37 20 L30 26 L32 35 Q33 40 27 37 L20 33 L12 37 Q7 40 8 34 L10 26 L3 20 Q-1 15 5 14 L13 13Z',lit?'#ffdf42':'#bfc5f4',lit?'#ab6129':'#edeaff')+
      (lit?path('M16 16 L20 9','none','#fffbd2'):''),40,40,2.5)
  }
  const art={'gassho/bg':stage(false),'gassho/bg_goal':stage(true),
    'gassho/hoshi':star(false),'gassho/hoshi_a':star(true),
    'gassho/onpu':svg(path('M13 22 V4 Q14 1 17 3 C20 9 31 9 26 19 Q22 15 18 15 V27 C17 36 1 36 2 28 Q3 21 13 22Z','#ffe56e'),30,36,2.5)}
  for(const [i,name] of ['chibi','naka','deka'].entries())
    for(const mood of ['','_u','_a']) art['gassho/'+name+mood]=ghost(i,mood)
  window.ART = Object.assign(window.ART || {},art)
})()
