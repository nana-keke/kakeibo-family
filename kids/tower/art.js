;(() => {
  const ink = '#293953', white = '#fffdf5', pink = '#ff8995'
  const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,c='none',s=ink,n=3.4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${n}"/>`
  const paint = (d,c) => path(d,c,'none')
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = (b,w=120) => b + `<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const star = (x,y,k,c) => at(x,y,k,paint('M0-11L3-4L11-3L5 2L7 10L0 6L-7 10L-5 2L-11-3L-3-4Z',c))
  const spark = (x,y,k) => at(x,y,k,paint('M0-14Q2-2 11 0Q2 2 0 14Q-2 2-11 0Q-2-2 0-14','#fffed7'))
  const colors = {
    kuma:['#edab64','#d78849'], usagi:['#fffaf4','#ffd3cf'],
    buta:['#ffb4c0','#f58e9f'], neko:['#ffbb54','#ef9340'],
    panda:['#fffefa','#d8e4ed'], kaeru:['#91df72','#56c686'],
    hiyoko:['#ffdf51','#ffb735'], zou:['#95cff5','#68ace3']
  }
  function animal(id,happy) {
    const [fur,shade] = colors[id], panda = id==='panda', frog = id==='kaeru'
    const ears = {
      kuma: oval(24,18,15,15,fur,ink)+oval(24,18,8,8,'#b86b46'),
      panda: oval(23,17,15,14,ink,ink),
      usagi: path('M25 26C8 15 12 1 22 2C31 2 37 12 38 21Z',fur)+path('M22 9L29 18','none','#ff9da8',6),
      buta: path('M13 30Q1 1 13 4Q30 5 36 20Z',shade)+paint('M12 11L25 17L15 23Z','#db657f'),
      neko: path('M10 35L15 7Q16 1 22 5L42 19Z',fur)+paint('M19 11L32 20L17 26Z',pink),
      kaeru: oval(34,22,19,19,fur,ink),
      zou: path('M23 64C3 61-3 26 7 15Q16 5 33 23Z',fur)+oval(15,35,8,16,'#c0a6dd')
    }
    let back = id==='hiyoko' ? path('M49 19Q33 0 52 5L61 12Q74-5 76 8L69 20',fur) : pair(ears[id])
    const shape = 'M40 15H80Q114 15 114 51Q114 85 82 85H38Q6 85 6 51Q6 15 40 15Z'
    let body = path(shape,shade)+paint('M40 17H80Q112 17 112 51Q110 77 80 77H40Q10 77 8 51Q8 17 40 17Z',fur)
    if (frog) body += pair(oval(34,23,17,18,fur))+oval(60,66,34,13,'#e7f9ab')
    if (id==='neko') body += paint('M52 17Q53 35 58 17H64Q68 37 71 17M8 46L21 50L8 54M112 46L99 50L112 54','#d97b36')+oval(60,59,21,15,white)
    if (id==='kuma') body += oval(60,56,20,16,'#ffedc4')
    if (panda) body += pair(oval(36,44,14,15,'#354059'))
    const paw = panda ? ink : id==='hiyoko' ? '#ff9e37' : fur
    body += pair(path('M18 59C21 51 36 57 36 64C36 73 20 73 18 65',panda?ink:fur,ink,2.7)
      +path('M26 78Q27 70 37 72Q46 74 46 84H30Q25 84 26 78Z',paw,ink,2.7))
    const x = frog?34:36, y = frog?24:43
    const eyes = pair(happy ? path(`M${x-7} ${y+2}q7-12 14 0`,'none',panda?white:ink,4.5)
      : (panda?oval(x,y,7.5,9,white):'')+oval(x,y,5.5,7,ink)+oval(x-1.6,y-2.6,1.9,2,'white'))
    const cheeks = pair(oval(frog?26:29,frog?43:55,7,3.6,id==='buta'?'#f96883':pink))
    const smile = happy ? path('M49 48H71Q70 65 60 65Q50 65 49 48Z','#953f50',ink,3)+paint('M53 58Q60 53 67 58Q60 69 53 58','#ff8995')
      : path('M51 50Q60 61 69 50')
    const noses = {
      kuma: oval(60,49,6,4,ink), neko:paint('M54 47Q60 44 66 47Q60 56 54 47',ink),
      panda: oval(60,49,5,3.5,ink)
    }
    let face = noses[id] ? noses[id]+at(0,7,1,smile) : smile
    if (id==='buta') face = oval(60,51,15,10,'#ff839a',ink)+pair(oval(55,51,2.4,3.6,ink))+path(happy?'M52 65Q60 75 68 65':'M55 65Q60 69 65 65')
    if (id==='hiyoko') face = path(happy?'M46 52Q60 38 74 52Q60 77 46 52Z':'M46 52Q60 38 74 52Q60 65 46 52Z','#ff9e33',ink,3)+path('M47 52Q60 55 73 52','none',ink,2.4)
    if (id==='zou') face = path('M52 49C52 66 53 74 67 74Q82 74 80 61Q74 57 69 60Q67 66 67 49',fur)+path('M53 54H60M54 60H59','none','#4786bc',2.5)
    if (id==='usagi') face = oval(60,46,4,3,'#db6075')+at(0,3,1,smile)
    return svg(120,87,back+body+cheeks+eyes+face)
  }
  const kumo = svg(136,44,
    path('M19 37C-4 38-4 10 18 12Q26-2 43 5Q53 3 68 4H98Q114-2 120 12C140 11 139 39 116 37Q105 46 88 39Q68 45 48 39Q31 46 19 37Z','#beedfb',ink,3)
    +paint('M5 24Q5 12 19 14Q27 1 43 7L99 6Q113 1 119 14Q131 13 132 24Q129 33 114 30Q104 39 87 32Q68 39 48 32Q32 39 20 30Q8 33 5 24',white)
    +pair(oval(54,20,2.6,3.6,ink)+oval(47,26,5,2.5,pink),136)+path('M63 24Q68 31 73 24','none',ink,2.6))
  const dai = svg(150,42,
    path('M12 6H138L148 35Q148 40 75 40Q2 40 2 35Z','#f6595e')
    +pair(paint('M14 9L30 34L46 10L59 35L75 10Z','#fff2c5'),150)
    +path('M5 30Q75 36 145 30L148 36Q75 44 2 36Z','#ffcb42',ink,3)
    +oval(75,6,64,4,'#ffdb63',ink)+star(75,23,.72,'#ffec82'))
  const flags = (x,y,k) => at(x,y,k,
    path('M-8 0Q52 45 112 0','none','#506088',2)
    +['#ff696d','#ffd350','#30bdbb','#ff8660','#ffe279'].map((c,i) =>
      `<g transform="translate(${i*22} ${5+8*i*(4-i)/2}) rotate(${(2-i)*16})">${path('M0 0H16L8 20Z',c,'#526284',1.6)}</g>`).join(''))
  const tent = (x,y,k,c) => at(x,y,k,
    path('M0-67V-104L25-97L0-90',c,'#526785',2.4)
    +path('M-41 0V-40H41V0Z','#fff1d7','#526785',2.4)
    +paint('M-39-37H-25V0H-39ZM25-37H39V0H25Z',c)
    +paint('M-16 0Q-3-10 0-36Q4-10 16 0Z','#59638b')
    +path('M0-80Q15-54 49-42Q47-28 30-34Q20-24 10-33Q0-25-10-33Q-20-24-30-34Q-47-28-49-42Q-15-54 0-80Z',c,'#526785',2.5)
    +pair(paint('M0-78Q-8-50-11-34Q-20-27-29-35Q-7-59 0-78','#fff6d8'),0)
    +oval(0,-80,4,4,'#ffcf46'))
  const puff = paint('M0 0Q-15-14 6-18C9-46 45-46 49-24Q70-31 76-12Q96-8 86 0Z','#f4feff')
  const flowers = (x,y,k,c) => at(x,y,k,
    path('M0 0V11M0 10L-6 6','none','#50a567',2.5)
    +pair(oval(-4,0,4,4,c),0)+pair(oval(0,-4,4,4,c),0)+oval(0,4,4,4,c)+oval(0,0,3,3,'#ffbe36'))
  const bg = svg(375,667,
    paint('M0 0H375V667H0Z','#94defa')
    +paint('M0 304Q180 232 375 283V600H0Z','#aaebff')
    +paint('M0 407Q210 337 375 396V600H0Z','#c7f5ff')
    +at(-27,202,1.1,puff)+at(300,146,1.2,puff)+at(315,301,.75,puff)+at(8,346,.69,puff)
    +pair(flags(-8,10,1.15),375)
    +paint('M0 452Q65 445 149 503Q290 434 375 451V600H0Z','#7bce9e')
    +tent(39,511,.93,'#ff7977')+tent(336,506,.85,'#f48662')
    +paint('M0 500Q76 488 161 529Q255 490 375 496V667H0Z','#bce775')
    +paint('M0 543Q194 501 375 540V667H0Z','#d4f392')
    +paint('M0 580Q150 609 375 573V667H0Z','#a6e17c')
    +oval(187,577,89,10,'#88ca71')
    +pair(flowers(49,530,.85,white)+flowers(66,542,.6,'#ff8798')+flowers(22,579,1,white)
      +path('M77 571l-4-5m5 5l5-7M26 548l-5-5m6 5l3-7M13 643l-5-7m6 7l6-8','none','#6cbe68',3),375)
    +[76,150,224,298].map(x=>oval(x,649,33,5,'#81cb70')).join(''))
  const curtain = path('M-5-6H143Q142 120 58 248Q47 271 87 444Q45 470-5 451Z','#ef5261','#7e395c',4)
    +paint('M-2 0H34Q39 166 21 246Q26 349 40 456L-2 453ZM90 0Q83 161 42 246Q47 360 69 451L85 443Q47 275 59 244Q137 113 141 0Z','#be3657')
    +path('M57 68Q59 160 37 211M22 297L28 395','none','#ff8880',7)
    +path('M-5 234Q29 249 58 232L62 251Q24 269-5 254Z','#ffce46','#844664',3)
    +path('M55 248Q88 252 77 285','none','#ffda56',5)
    +path('M67 301L73 281H81L89 301Q78 308 67 301Z','#ffcd46','#844664',2)
  const goal = svg(375,667,
    paint('M0 0H375V667H0Z','#52509d')
    +pair(paint('M48 0H87L297 433H101Z','#7573bf'),375)
    +paint('M187 54L311 435H63Z','#9991d7')
    +oval(187,420,183,43,'#b1a1e2')
    +paint('M0 428Q187 393 375 428V667H0Z','#f59365')
    +oval(187,429,134,19,'#ffdb90')+oval(187,423,58,6,'#dd8f60')
    +path('M0 450Q187 484 375 450V667H0Z','#bd3757','#81375a')
    +path('M0 456Q187 490 375 456','none','#ffd464',8)
    +pair(curtain,375)+pair(flags(57,36,1.25),375)
    +path('M-5-5H380V25Q304 91 237 36Q187 78 138 36Q60 91-5 25Z','#ed5160','#853654',4)
    +path('M-4 17Q60 79 138 28Q187 69 237 28Q304 79 379 17','none','#ffd65a',5)
    +star(187.5,49,1.6,'#ffdf59')
    +pair(star(102,177,1.1,'#ffe353')+spark(112,267,.8)+spark(85,137,.6)+star(91,361,.86,'#ffda53')
      +spark(114,392,.55)+oval(88,221,4,4,'#8bf3e2')+oval(110,327,4,4,'#ff9298')
      +path('M109 123l6-8M94 308l-5-8M112 211l5-7','none','#ffcf68',5),375))
  const art = {'tower/bg':bg,'tower/bg_goal':goal,'tower/kumo':kumo,'tower/dai':dai}
  for (const id of Object.keys(colors)) {
    art['tower/'+id] = animal(id,false)
    art['tower/'+id+'_a'] = animal(id,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
