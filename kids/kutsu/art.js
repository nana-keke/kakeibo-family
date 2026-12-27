(() => {
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${w===375?'none':'#293953'}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const oval = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`
  const path = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const pair = (s,w=150) => s+`<g transform="translate(${w} 0) scale(-1 1)">${s}</g>`
  const soft = s => `<g stroke="none">${s}</g>`
  const box = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
  const star = (x,y,r,c) => `<g transform="translate(${x} ${y}) scale(${r/10})" stroke="none">${path('M0 -10 L3 -4 10 -3 5 2 6 9 0 6 -6 9 -5 2 -10 -3 -3 -4Z',c)}</g>`
  const art = {}
  const colors = ['#ff6266','#479ff4','#ffbf34','#47ce99']
  function shoes(c) {
    return pair(path('M4 39 Q5 32 9 24 L11 14 Q13 5 28 5 Q46 5 48 16 L52 40 Q54 55 29 55 Q1 55 4 39Z','#fffdf2')+
      path('M4 38 L10 16 Q14 8 29 9 Q47 9 48 19 L52 39 Q51 49 28 49 Q4 49 4 38Z',c)+
      oval(29,14,18,10,'#fff9de')+soft(oval(29,15,13,6,'#825564'))+
      path('M5 35 Q27 27 51 35 L52 40 Q50 49 28 49 Q4 49 4 38Z',c)+
      star(28,28,10,c===colors[2]?'#ff704b':'#ffef91')+
      soft(oval(15,39,5,2,'#fff8dc')),110)
  }
  colors.forEach((c,i)=> art['kutsu/k'+i]=svg(110,60,shoes(c),3.4))

  function animal(id,w,h,c,pink,up) {
    const elephant=id==='zou', hippo=id==='kaba', dog=id==='inu', pig=id==='buta', mouse=id==='nezumi', chick=id==='hiyoko'
    const ears = elephant ? pair(oval(30,66,27,42,c)+soft(oval(29,67,18,29,pink))) :
      dog ? pair(path('M52 30 Q24 3 13 48 Q-2 97 27 92 Q50 83 52 30Z','#a55b41')) :
      pig ? pair(path('M23 58 Q12 8 23 7 Q43 8 57 36Z',c)+soft(path('M27 38 L24 18 44 32Z',pink))) :
      chick ? path('M65 32 Q44 2 73 19 Q92 -6 87 28',c) :
      pair(oval(mouse?32:40,mouse?36:28,mouse?28:15,mouse?30:16,c)+soft(oval(mouse?32:40,mouse?36:28,mouse?19:8,mouse?21:9,pink)))
    const arm = up ? 'M42 135 Q9 121 5 95 C2 73 22 76 28 91 L53 110Z' : 'M42 106 Q13 122 21 145 Q31 159 44 138 L54 116Z'
    const body = pair(path(arm,c)) + box(32,89,86,up?77:82,39,c)+soft(oval(75,139,28,24,'#fff2d6'))
    const head = oval(75,hippo?67:70,elephant?48:hippo?54:57,hippo?52:54,c)
    const eyes = pair(soft(oval(52,64,6,7,'#293953')+oval(50,62,2,2,'white')+oval(40,81,10,6,'#ff9192')))
    const smile = path('M64 93 Q75 106 86 93')
    const nose = elephant ? path('M64 80 Q65 122 88 117 C111 112 106 91 94 96 Q85 105 86 80',c)+path('M70 91 L77 90 M73 100 L79 98') :
      hippo ? oval(75,93,53,31,pink)+pair(soft(oval(53,84,5,6,'#784f67')))+path('M61 103 Q75 115 89 103') :
      pig ? oval(75,83,19,13,pink)+pair(soft(oval(68,83,3,5,'#994c67')))+path('M65 103 Q75 114 85 103') :
      chick ? path('M54 83 Q75 62 96 83 Q75 113 54 83Z','#ff9440')+path('M58 84 Q75 89 92 84') :
      soft(oval(75,89,26,21,'#fff6dd'))+oval(75,79,8,5,'#293953')+smile
    const feet = pair(box(25,up?145:142,46,42,21,chick?'#ffab4a':c)+
      (up?'':soft(oval(48,169,14,10,pink)+[37,48,59].map(x=>oval(x,154,4,5,pink)).join(''))))
    const face = ears+head+(dog?soft(oval(50,59,19,24,'#dd8545')):'')+eyes+nose
    return svg(w,h,`<g transform="scale(${w/150} ${(h-4)/186})">${body+face+feet}</g>`,w===76?5:4)
  }
  for(const args of [['zou',150,190,'#91cced','#ffbac1'],['kaba',150,190,'#bcace9','#e9bcdc'],['inu',110,150,'#ffce83','#e89272'],['buta',110,150,'#ffbabc','#f57f94'],['nezumi',76,100,'#b6bdcf','#ffb5ba'],['hiyoko',76,100,'#ffe364','#ff7952']]){
    for(const up of [false,true]) art['kutsu/'+args[0]+(up?'_a':'')]=animal(...args,up)
  }
  const row = y => Array.from({length:7},(_,i)=>`<g transform="translate(${16+i*51} ${y})">
    ${path('M1 24 Q0 13 14 13 L18 3 Q33 9 37 3 L39 24Z',['#ffa99b','#90cfd6','#f6cd72','#b7c995'][(i+y)%4])}
    ${box(0,22,40,6,3,'#fffdf2')+path('M15 9 L22 12 M13 14 L19 17')}</g>`).join('')+box(-5,y+29,385,10,4,'#ecb980')
  const shadow = (x,y,r)=>oval(x,y,r,9,'#efbd83')
  art['kutsu/bg']=svg(375,667,soft(box(0,0,375,667,0,'#fff2cd')+
    box(0,330,375,337,0,'#ffdfa8')+path('M0 460 H375 V463 H0Z M0 599 H375 V602 H0Z','#f7cf94')+
    box(0,318,375,17,0,'#eaa46b'))+
    `<g stroke="#d6a575" stroke-width="2" opacity=".68">${row(48)+row(114)+row(180)+row(246)}</g>`+
    soft(shadow(188,400,185)+[98,218,304].map((x,i)=>shadow(x,426,[59,43,29][i])).join(''))+
    `<g stroke="#995735">${pair(box(37,334,24,64,7,'#cf8050'),375)+box(9,311,357,43,9,'#e99957')+box(6,300,363,33,13,'#ffca78')}</g>`,3)
  art['kutsu/bg_goal']=svg(375,667,soft(box(0,0,375,667,0,'#aeecfb')+
    pair(oval(26,129,57,21,'white')+oval(39,113,26,25,'white'),375)+
    box(0,304,375,363,0,'#bde389')+path('M0 368 Q186 332 375 368 V667 H0Z','#ffe1a9')+
    [104,218,302].map((x,i)=>shadow(x,423,[55,40,27][i])).join(''))+
    `<g stroke="#bc7952">${box(55,112,265,220,8,'#fff1be')+box(80,192,112,111,9,'#bde9ef')+path('M136 193 V302 M81 248 H191')+box(216,190,79,142,6,'#83cfc9')+oval(231,264,5,5,'#ffdf65')+
    Array.from({length:7},(_,i)=>path(`M${40+i*42} 166 l${(3-i)*6} -62 h36 l${(i-3)*6+6} 62 q-21 32 -42 0Z`,i%2?'#fff9e6':'#ff9179')).join('')}</g>`+
    `<g stroke="#bc7952">${box(179,84,17,20,3,'#cf8050')}<circle cx="187.5" cy="54" r="40" fill="#fff9e6"/></g>`+
    `<g stroke="#293953" transform="translate(160 39) scale(.5)">${shoes(colors[0])}</g>`+
    [[66,226],[313,264],[173,194],[252,148],[56,165],[318,201]].map(([x,y],i)=>star(x,y,11,i%2?'#ffba35':'#ff7383')).join(''),3)
  window.ART = Object.assign(window.ART || {},art)
})()
