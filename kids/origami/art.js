(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g></svg>`
  const path = (d,color='none') => `<path d="${d}" fill="${color}"/>`
  const oval = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="none"/>`
  const at = (x,y,body,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle})">${body}</g>`
  const pair = (w,body) => body+`<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const rect = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
  const eye = (x,y,r) => oval(x,y,r,r*1.1,ink)+oval(x-r*.27,y-r*.35,r*.32,r*.32,'white')
  const face = (cat,flower=false) => svg(120,100,
    pair(120,eye(36,39,9)+oval(25,58,13,7,'#ff8190')+
      (cat?path('M22 48L5 43M22 56L6 59'):''))+
    (flower?path('M46 55Q60 78 74 55','#a13d56') :
      path('M60 57V62Q51 77 41 63M60 62Q69 77 79 63')+
      path('M51 50Q60 46 69 50Q69 55 60 59Q51 55 51 50Z',cat?'#ff8995':ink)),5)
  const pencil = c => path('M-6 0L0 -17L6 0V67H-6Z','#ffe7be')+
    path('M-6 0H6V67H-6Z M-2 -11L0 -17L2 -11Z',c)+path('M-2 5V60')
  const desk = rect(-5,-5,385,677,0,'#ffe5b9')+
    `<g stroke="#eebc87" stroke-width="1.6">${[93,216,338,461,581].map(y=>at(0,y,
      path('M0 0H375M10 12Q60 8 104 13T202 12M263 -11Q305 -15 368 -10')+
      oval(240,12,10,2,'#f6ce9b'))).join('')}</g>`+
    at(187,188,rect(-144,0,288,12,6,'#efbd86')+rect(-144,-4,288,11,5,'#fff6d9'))+
    at(67,526,path('M-4 17Q-21 -15 -10 -47L4 7L12 -47Q22 -21 4 17Z','#d7edf3')+
      pair(0,path('M0 7L-8 18M-7 16C-28 2 -30 39 -14 38Q-3 38 -7 16ZM-13 22Q-21 16 -20 28Q-17 38 -13 22Z','#ff8388'))+
      oval(0,6,3,3,ink),-24)+
    at(306,521,rect(-14,-21,28,53,6,'white')+rect(-14,-8,28,27,2,'#69d7c0')+
      rect(-15,-34,30,17,4,'#70b9f2')+oval(0,5,7,7,'#fff595'),22)+
    at(68,633,pencil('#ff7985'),-13)+at(88,631,pencil('#6abce9'),-8)+
    at(298,630,at(0,5,rect(-29,-29,58,58,2,'#80dac5'),-12)+
      rect(-29,-29,58,58,2,'#ffcf55')+at(0,-5,rect(-29,-29,58,58,2,'#fc949f')+
      path('M8 -29V-10H29Z','#fff2e0'),9),12)
  const flag = c => path('M-20 0H20L0 40Z',c)+path('M-20 0L0 40V0Z','#ffffff55')
  const wall = rect(-5,-5,385,677,0,'#fff4d6')+
    path('M0 0Q187 137 375 0')+
    ['#68cebe','#ffa0ab','#ffd458','#8cbef4','#fa9391'].map((c,i)=>
      at(67+i*60,68-6*(i-2)**2,flag(c),22-i*11)).join('')+
    pair(375,at(71,183,path('M0 0L-29 -10L-23 15L0 9L23 15L29 -10Z','#ff969f')+
      path('M-29 -10L0 9L29 -10L0 0Z','#ed7088')+oval(0,4,4,7,'#ffd65a'),-18)+
      at(95,132,flag('#77cfbe'),18))+
    rect(-5,446,385,230,0,'#ffdfae')+rect(-5,435,385,15,2,'#f5bf89')
  const child = curly => {
    const skin = curly?'#ba7049':'#ffdab2'
    const hair = curly?'#613d39':'#30334a'
    const shirt = curly?'#5bd1bf':'#ff858c'
    const curls = Array.from({length:9},(_,i)=>{
      const a = Math.PI*i/8
      return oval(75+47*Math.cos(a),60-39*Math.sin(a),18,18,hair)
    }).join('')
    return svg(150,170,
      (curly?'':path('M18 95Q9 5 75 6Q141 5 132 95Q75 113 18 95Z',hair))+
      pair(150,path('M46 119L14 83C-2 83 1 64 8 63Q11 62 15 68Q17 55 23 62L25 75L58 99Z',skin)+
        path('M51 136L46 155Q34 166 50 166H67L72 136Z','#477aaf'))+
      path('M38 148L42 121L31 111L46 91Q75 107 104 91L119 111L108 121L112 148Z',shirt)+
      path('M61 100Q75 127 89 100','#fff9de')+
      pair(150,oval(22,76,10,12,skin))+
      path('M21 61Q21 13 75 13Q129 13 129 61C135 123 15 123 21 61Z',skin)+
      (curly?`<g stroke="none">${curls}</g>`+path('M11 60Q2 42 15 32Q13 16 32 15Q42 -1 60 7Q75 -2 90 7Q111 0 118 15Q137 15 135 32Q148 42 139 60'): 
        path('M19 67C8 -13 142 -13 131 67L116 48L91 49L85 35L82 49H39L32 43Z',hair))+
      pair(150,eye(53,67,6.5)+oval(40,82,10,5,'#ff9091')+
        path('M36 32Q40 25 49 23'))+
      path('M62 80Q75 83 88 80C85 102 65 102 62 80Z','#9c4051')+
      oval(75,91,6,3,'#ff9699'),3.3)
  }
  window.ART = Object.assign(window.ART || {}, {
    'origami/bg':svg(375,667,desk,2.3),
    'origami/bg_goal':svg(375,667,wall,2.3),
    'origami/kao_inu':face(false),
    'origami/kao_neko':face(true),
    'origami/kao_tulip':face(false,true),
    'origami/kuki':svg(120,130,path('M54 0H66V123H54Z','#66bf75')+
      path('M60 124Q5 117 4 41Q54 58 60 124Z','#85d968')+
      path('M60 124Q59 54 116 23Q116 110 60 124Z','#4ec491')+
      path('M29 79L60 124L92 67'),5),
    'origami/ko0':child(false),
    'origami/ko1':child(true)
  })
})()

