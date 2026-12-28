(() => {
  const ink = '#293953', green = 'var(--iro,#8ccf6a)', pale = 'var(--usui,#cdeeb5)'
  const svg = (body,w=60,h=60,line=3) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const dot = (x,y,r,c,b=r,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const pair = (body,w) => body+`<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const leaf = (x,y,a,c,size=1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${size})">${path('M0 0Q-27 -37 0 -81Q29 -33 0 0',c,'none')}${path('M0 0V-59','none','#ffffff55')}</g>`
  const flower = (x,y,c) => [0,72,144,216,288].map(a=>`<g transform="translate(${x} ${y}) rotate(${a})">${dot(0,-9,6,c,9)}</g>`).join('')+dot(x,y,6,'#ffcc57')
  const jungle = goal => svg(
    dot(187,335,600,'#fff8cc')+dot(186,199,173,'#fffce1',210)+
    pair(path('M-20 0Q84 143 10 342T60 700H-30Z','#d3efbf','none')+
      path('M55 -10Q134 80 31 126T-5 290','none','#bfdfab')+
      leaf(6,117,65,'#ade1aa',1.45)+leaf(6,117,104,'#bee9ac',1.1)+
      leaf(-9,324,32,'#c3eab2',1.7)+leaf(-9,324,74,'#abdca6',1.25)+
      leaf(20,55,95,'#cbecad',1.6)+leaf(20,55,131,'#b4e5be',1.5),375)+
    path('M-10 399Q72 343 198 373T390 351V680H-10Z','#d4efad','none')+
    path('M-10 416Q165 366 390 414V680H-10Z','#f6edb6','none')+
    pair(leaf(0,598,24,'#94d6a2',2)+leaf(0,598,57,'#b1df85',1.45)+
      leaf(1,690,29,'#74c59d',1.8)+leaf(1,690,59,'#a5db83',2),375)+
    (goal ? [[72,25],[187,68],[303,25]].map(([x,r])=>dot(x,424,r,'#dfce91',6)).join('')+
      pair(flower(55,310,'#ffab93')+flower(89,281,'#fff')+flower(37,527,'#ffaab9')+flower(98,207,'#ffce68')+leaf(47,352,48,'#98d688',.6),375)
    : path('M-15 502Q39 460 207 466C237 466 239 488 209 498Q69 511 -15 599Z','#ba7752','#86583f')+
      path('M-12 507Q48 466 208 469Q235 471 219 480Q53 483 -12 535Z','#efb877','none')+
      path('M15 544Q55 508 119 506M154 489L190 485','none','#dc9963')+
      dot(126,475,69,'#ac7048',5)+leaf(3,497,20,'#7ec683',.74)+leaf(3,497,65,'#a4d979',.65)),375,667)
  const eye = (x,y,r) => dot(x,y,r,'white',r,ink)+dot(x+2,y+1,r*.57,ink)+dot(x,y-2,r*.2,'white')
  const smile = (x,y,r) => path(`M${x-r} ${y}q${r} ${r} ${2*r} 0`)
  const tail = c => path('M80 104C52 143 0 119 6 84C11 54 53 54 55 82C57 104 27 105 27 88Q27 78 37 82C29 69 11 91 30 103Q47 113 65 86Z',c)
  const foot = (x,c) => path(`M${x} 107q-11 22 4 19h15q8 -5 -3 -10l2 -9`,c)
  const child = open => svg(tail(green)+foot(73,green)+foot(119,green)+
    path('M48 96Q51 41 96 32C113 -13 164 3 165 42Q172 85 141 104Q101 132 48 96Z',green)+
    path('M69 99Q82 79 116 85Q137 91 154 77Q130 127 69 99',pale,'none')+
    [72,86,100].map((x,i)=>path(`M${x} ${52-i*6}l5 14q6 8 9 0l-4 -20`,pale,'none')).join('')+
    eye(131,34,24)+dot(158,39,2,ink)+dot(110,66,10,'#ff9693',6)+
    (open?path('M125 53Q141 42 162 45Q158 73 125 53Z','#ab435d'):path('M124 51Q135 63 150 52'))+
    path('M95 87Q89 102 102 106L111 109Q116 117 105 117Q84 117 82 101',green),170,130,3.6)
  const happy = svg(tail('#8cd8cb')+pair(foot(59,'#83bdec'),170)+
    pair(path('M61 77L33 49Q22 34 18 45Q6 44 13 56Q10 62 26 63L48 98Z','#99d879'),170)+
    dot(85,78,45,'#ab89de',41,ink)+
    ['#69b4f1','#65d6bf','#a5dc6b','#ffdc58'].map((c,i)=>dot(85,72-i*6,43-i*2,c,38-i*3)).join('')+
    path('M35 54C35 -10 135 -10 135 54C135 103 35 103 35 54Z','#ff9586')+
    path('M38 54Q85 37 132 54C132 98 38 98 38 54','#ffcb70','none')+
    pair(eye(63,41,18)+dot(52,65,9,'#fc8386',5),170)+path('M72 60Q85 64 98 60Q85 88 72 60Z','#e95c74'),170,130,3.6)
  const friend = frog => {
    const c=frog?'#80d699':'#ffbf65'
    return svg((frog?'':path('M57 82Q81 86 84 66Q96 97 53 92Z',c))+
      pair(path('M30 65L14 48Q1 48 4 40L4 34Q9 30 12 36Q19 32 17 43L35 53Z',c)+dot(28,90,12,c,6,ink),90)+
      dot(45,70,24,c,23,ink)+dot(45,76,16,'#fff1c7',15)+
      (frog?pair(dot(26,23,16,c,16,ink),90):path('M18 31L23 8L35 17L45 4L55 17L67 8L72 31Z','#ff9464'))+
      dot(45,40,35,c,24,ink)+pair(eye(27,frog?25:34,10)+dot(22,46,6,'#ff9189',4),90)+smile(45,46,10),90,100,3.6)
  }
  const stem=path('M30 20Q30 10 27 4','none','#78533a')
  const sprout=stem+path('M30 14Q32 1 48 5Q43 17 30 14Z','#7bc657')
  const shine=dot(17,26,3,'#ffffffaa',5)
  const berry=(x,y)=>dot(x,y,10,'#aa78df',10,ink)+dot(x-3,y-3,2.6,'#e7cfff')
  window.ART = Object.assign(window.ART || {}, {
    'kame/bg':jungle(false),'kame/bg_goal':jungle(true),
    'kame/kame':child(false),'kame/kame_o':child(true),'kame/kame_a':happy,
    'kame/kaeru':friend(true),'kame/tokage':friend(false),
    'kame/ringo':svg(path('M30 17C2 4 0 44 17 55Q23 59 30 55C58 66 66 4 30 17Z','#fa5954')+sprout+shine),
    'kame/banana':svg(path('M25 5H34Q31 39 56 41L54 48Q10 68 10 22L23 15Z','#ffda49')+path('M24 18Q20 44 46 48','none','#edaa32')+path('M25 9H33')),
    'kame/budou':svg(sprout+berry(30,47)+berry(20,34)+berry(40,34)+berry(12,20)+berry(48,20)+berry(30,21)),
    'kame/mikan':svg(dot(30,35,26,'#ff9a32',22,ink)+sprout+shine+dot(42,42,2,'#ed7329')+dot(36,47,2,'#ed7329')),
    'kame/blueberry':svg(stem+dot(30,34,23,'#6097ee',23,ink)+path('M23 21L31 24L38 19L37 28L43 34L33 34L27 41L25 32L17 28L24 27Z','#4064b1','none')+dot(17,20,3,'#c3ebff')),
    'kame/momo':svg(path('M30 16C-1 5 -10 44 30 57C70 44 61 5 30 16Z','#ff99b4')+path('M30 16Q42 24 35 37','none','#e66489')+sprout+shine)
  })
})()
