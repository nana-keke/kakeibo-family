(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,color) => `<path d="${d}" fill="${color}"/>`
  const oval = (x,y,rx,ry,color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`
  const soft = body => `<g stroke="none">${body}</g>`
  const at = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
  const star = path('M0 -12 Q3 -13 5 -6 Q17 -6 9 2 Q13 15 0 8 Q-13 15 -9 2 Q-17 -6 -5 -6 Q-3 -13 0 -12Z','#ffce54')
  const kids = {
    shiro:['#fffef9','#d4e6fa',path('M50 24 Q29 25 29 5 Q55 2 50 24Z','#96db71')+path('M41 15 Q50 21 53 28','none')],
    momo:['#ffbfd6','#ed87b4',path('M50 15 Q26 -2 31 25 Q34 31 50 22 Q71 36 69 10 Q67 3 50 15Z','#ff597e')+oval(50,18,6,6,'#ffda70')],
    sora:['#a5ebff','#67bde8',path('M32 20 Q35 0 54 6 Q65 8 66 21Z','#637bdd')+path('M29 20 Q46 14 72 21 Q77 30 53 26 L30 26Z','#ffbc65')],
    kiiro:['#ffeb87','#ffbb59',at(65,18,1.1,star)],
    midori:['#aff2c0','#64d5ac',Array.from({length:5},(_,i)=>`<g transform="rotate(${72*i} 34 20)">${oval(34,12,6,7,'#fff5fc')}</g>`).join('')+oval(34,20,5,5,'#ffa84d')]
  }
  function ghost([color,shade,hat],happy,waving=false) {
    const arms = happy ? 'C-2 72 0 43 15 56' : 'C-2 86 -2 61 15 65'
    const right = waving ? 'C91 56 94 42 101 43 C114 44 108 70 85 80' :
      happy ? 'C100 43 102 72 85 80' : 'C102 61 102 86 85 80'
    const body = path(`M15 80 ${arms} C15 4 85 4 85 56 ${right} Q86 91 93 98 C97 110 78 114 68 104 Q50 117 32 104 C22 114 3 110 7 98 Q14 91 15 80Z`,color)
    const hem = soft(path('M9 100 Q20 105 31 95 Q50 107 68 95 Q81 103 91 97 Q94 112 68 102 Q50 115 32 102 Q14 113 9 100',shade)+oval(29,36,5,3,'#ffffff'))
    const face = soft(oval(25,66,8,5,'#ff899c')+oval(75,66,8,5,'#ff899c')+
      [35,65].map(x=>oval(x,55,6,6,ink)+oval(x-1.5,53,2,2,'white')).join(''))
    const mouth = happy ? path('M38 66 Q50 69 62 66 C61 87 39 87 38 66Z','#ed6179') : path('M43 66 Q50 75 57 66','none')
    return body+hem+hat+face+mouth
  }
  function windowFrame(on) {
    return path('M3 71 V33 A30 30 0 0 1 63 33 V71Z','#ffc68b')+
      path('M9 69 V33 A24 24 0 0 1 57 33 V69Z',on?'#ffe885':'#39376d')+
      soft(path('M11 45 V33 A22 22 0 0 1 55 33 V45 Q33 31 11 45',on?'#ffca58':'#292955'))+
      '<rect x="2" y="68" width="62" height="8" rx="4" fill="#fff2ca"/>'
  }
  const lit = windowFrame(true)
  function garden(goal) {
    const stars = [[23,125],[92,33],[129,65],[285,74],[344,111],[354,211],[22,262],[310,76]]
      .map(([x,y],i)=>at(x,y,i%2?.38:.64,star)).join('')
    const sky = soft(path('M0 0H375V667H0Z','#6562bb')+oval(190,353,338,277,'#8581d6')+
      at(202,-24,1,oval(57,64,39,39,'#8276cb')+path('M64 35 A29 29 0 1 0 85 77 Q46 82 64 35','#ffec94'))+stars)
    const field = soft(path('M0 356 Q170 306 375 348 V667H0Z','#41858b')+
      path('M0 405 Q187 360 375 405 V667H0Z','#66bca1')+
      path('M0 524 Q117 473 375 512 V667H0Z','#78ceaa')+
      oval(187,399,160,17,'#428d84')+oval(187,518,32,6,'#479989'))
    const house = path('M45 395 V103 Q45 95 56 95 H318 Q330 95 330 106 V395Z','#f6bc9b')+
      soft(path('M49 129 H326 V151 Q242 145 187 113 Q123 151 49 151Z','#db8d89')+
        path('M48 314 H327 V396 H48Z','#efaa90'))+
      path('M40 119 C60 68 134 94 174 37 Q187 21 200 37 C240 94 314 68 335 119 Q340 137 318 134 Q240 130 187 96 Q131 131 55 134 Q34 137 40 119Z','#99579c')+
      path('M49 113 C83 81 138 104 187 49 C236 104 291 81 326 113 Q236 111 187 78 Q138 111 49 113Z','#cc79ab')+
      at(187,66,1,star)+
      path('M44 389 H331 V400 H44Z','#d58579')+
      path('M154 400 V368 A33 33 0 0 1 220 368 V400Z','#ffe0aa')+
      path('M161 400 V369 A26 26 0 0 1 213 369 V400Z','#99609c')+oval(202,378,4,4,'#ffd56a')
    const dots = [[56,447],[114,483],[305,454],[263,538],[69,557],[315,617],[52,632],[326,502],[137,433]]
      .map(([x,y])=>at(x,y,1,path('M-7 0 L-10 -5 M0 -2 V-9 M7 0 L10 -5','none')+soft(oval(15,2,3,2,'#fff49b')))).join('')
    const windows = goal ? [[100,185],[187,145],[274,185],[110,290],[264,290]].map(([x,y])=>at(x-33,y-39,1,lit)).join('') : ''
    return svg(375,667,sky+field+house+windows+`<g stroke="#43978a">${dots}</g>`,3.5)
  }
  const art = {
    'biyon/bg':garden(false),
    'biyon/bg_goal':garden(true),
    'biyon/mado':svg(66,78,windowFrame(false)),
    'biyon/mado_a':svg(66,78,lit),
    'biyon/kui':svg(34,70,path('M5 11 H29 V63 Q29 68 23 68 H11 Q5 68 5 63Z','#cc8052')+
      path('M12 26 V52 M22 39 V59','none')+path('M2 9 Q2 2 17 2 Q32 2 32 9 V16 Q17 24 2 16Z','#ffbf76')+oval(17,9,15,6,'#ffdb98'))
  }
  for (const [name,kid] of Object.entries(kids)) {
    const key = 'biyon/'+name
    art[key] = svg(100,116,ghost(kid,false),3.6)
    art[key+'_a'] = svg(100,116,ghost(kid,true),3.6)
    art[key+'_m'] = svg(66,78,at(12,16,.39,ghost(kid,false,true)),2)
  }
  window.ART = Object.assign(window.ART || {},art)
})()

