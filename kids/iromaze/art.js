(() => {
  const ink = '#293953', white = '#fff', coat = 'currentColor'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,w=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const rect = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = (b,w=150) => b+at(w,0,b,'-1 1')
  const fade = (a,b) => `<g opacity="${a}">${b}</g>`
  const star = (x,y,k,c) => at(x,y,p('M0-13Q2-2 10 0Q2 2 0 13Q-2 2-10 0Q-2-2 0-13',c,'none'),k)

  function animal(kind,happy) {
    const bunny = kind==='usagi', cat = kind==='neko'
    const tail = bunny ? e(112,129,14,14,white,ink) : cat ?
      p('M106 121Q127 125 127 108C126 94 144 95 144 109Q143 144 107 140Z',coat) :
      p('M104 117Q126 123 137 106Q142 100 143 110Q143 144 105 141Z',coat)
    const arms = pair(p(happy ?
      'M49 102C36 101 28 93 21 86C10 76 1 90 11 104Q23 121 43 121' :
      'M47 98C31 102 21 121 30 127Q38 133 49 119',coat))
    const body = p('M49 89Q34 106 39 133C28 147 37 154 51 154Q64 155 68 148Q75 150 82 148Q86 155 99 154C113 154 122 147 111 133Q116 106 101 89Z',coat)
      +e(75,126,24,18,white)+pair(p('M43 135Q50 131 56 135','none',ink,3))
    const head = bunny ?
      p('M39 48C24 20 31 4 44 4Q62 3 65 39Q75 37 85 39Q88 3 106 4C119 4 126 20 111 48C147 81 119 108 75 108S3 81 39 48Z',coat)
      +pair(p('M45 39C37 21 42 11 48 17Q54 23 55 37Z','#ffb4af','none')) :
      cat ? p('M23 62L25 24Q26 14 36 19L59 34Q75 30 91 34L114 19Q124 14 125 24L127 62C147 99 110 108 75 108S3 99 23 62Z',coat)
      +pair(p('M34 48L35 30L49 40Z','#ffb4af','none')+p('M24 76L11 73M25 84L13 88','none',ink,3))
      +fade(.19,p('M64 36L66 44M75 35V47M86 36L84 44','none',ink,5)) :
      p('M43 44Q31 16 55 28L61 31Q75 1 88 31Q119 14 108 45',coat)
      +p('M20 75C20 46 45 34 75 34S130 46 130 75Q130 108 75 108T20 75Z',coat)
      +pair(e(68,76,2,2.6,ink)+e(34,62,3,3,'#afdae4'))
    const eyes = pair(happy ? p('M45 69Q52 56 59 69','none',ink,5) :
      e(52,66,5.5,7,ink)+e(50.5,63.5,1.9,2,white))
    const mouth = happy ? p('M60 82Q75 85 90 82C88 105 62 105 60 82Z','#74384e',ink,3.5)
      +p('M66 93Q75 86 84 93Q75 102 66 93','#ff8686','none') :
      cat ? p('M65 82Q70 88 75 81Q80 88 85 82','none',ink,3) : e(75,87,5,5.5,'#884357',ink)
    return svg(150,160,tail+arms+body+head+pair(e(39,80,8,5,'#ff9f9f'))+eyes+mouth+
      (cat||bunny?p('M71 75Q75 73 79 75Q75 82 71 75',ink,ink,2):
      (happy?pair(p('M56 81L59 88L64 82Z',white,ink,2)):pair(p('M55 84L59 91L63 84Z',white,ink,2)))))
  }

  function jar(c) {
    return svg(80,100,
      p('M19 22H61V31C61 38 74 36 74 53V81Q74 94 60 94H20Q6 94 6 81V53C6 36 19 38 19 31Z',c)
      +fade(.13,p('M9 75Q12 85 23 85H57Q69 85 71 74V81Q71 92 59 92H21Q9 92 9 81',ink,'none'))
      +p('M15 56Q14 47 22 44','none',white,5)+e(15,64,2.4,2.4,white)
      +rect(12,6,56,22,7,'#fff2ce',ink)
      +[22,31,40,49,58].map(x=>p(`M${x} 13v8`,'none','#d29a60',3)).join('')
      +p('M21 31H59Q61 40 55 42C48 44 50 36 43 37Q37 37 37 43C37 52 26 51 26 43Q27 38 20 38Z',white,'none')
      +pair(e(28,62,3.6,5,ink)+e(22,71,5,3,'#ffb1a1'),80)
      +p('M34 70Q40 79 46 70','none',ink,3.5))
  }

  const rim = 'M10 26A80 18 0 0 0 170 26'
  const back = fade(.54,p('M10 26Q18 104 90 104T170 26Z','#bfeef3','none'))
    +fade(.8,e(90,26,80,18,'#edffff'))
    +p('M10 26A80 18 0 0 1 170 26','none',ink)
    +p('M18 26C24 10 156 10 162 26','none','#85c2d4',2.5)
  const front = fade(.18,p(rim+'C163 81 137 104 90 104S17 81 10 26Z','#a5efff','none'))
    +p(rim+'C163 81 137 104 90 104S17 81 10 26Z')
    +p('M16 36C36 54 144 54 164 36','none','#77a9bf',2.5)
    +p('M30 50Q34 64 46 73M54 79L59 82M150 51L145 61','none',white,5)
  const paint = p('M20 44C28 82 55 98 90 98S152 82 160 44Z',coat,'none')
    +e(90,44,70,14,coat)+fade(.27,e(90,44,70,14,white))
    +fade(.8,p('M46 39Q58 35 76 35','none',white,3)+e(85,35,3,1.6,white))

  const wood = '#c28760'
  const shelf = rect(-20,134,107,12,5,'#edb780',wood)
    +p('M42 146V163L63 146Z','#edb780',wood,3)
    +p('M45 111L39 84M54 111L60 76M61 113L72 92','none',wood,5)
    +p('M35 85Q30 79 36 70Q46 78 42 85Z','#ff928e','none')
    +p('M55 77Q54 69 64 60Q69 75 63 79Z','#7acfc4','none')
    +p('M35 103H74L69 133H40Z','#a0dbd4','#619fa6',3)
    +star(55,118,.7,'#ffffda')
  const bottles = rect(288,134,107,12,5,'#edb780',wood)
    +p('M333 146V163L312 146Z','#edb780',wood,3)
    +p('M305 95H321V107C338 116 330 134 322 134H304C293 134 288 116 305 107Z','#fffdf1','#ad9baa',3)
    +rect(303,90,20,8,3,'#d59c74')
    +p('M297 118Q304 114 313 118T329 118Q329 132 320 132H306Q297 132 297 118','#caaceb','none')
    +e(303,120,2,3,white)+rect(337,108,24,25,6,'#ffc784',wood)+rect(338,102,22,8,3,white,wood)
  const cloud = p('M0 0C-16-2-12-21 3-20C5-45 40-47 44-23C66-31 73-1 55 0Z',white,'none')
  const arch = 'M92 286V146A95 95 0 0 1 282 146V286Z'
  const windowPane = p(arch,'#bdeafa','#e4b384',14)+p(arch,'none','#fff9e6',8)
    +at(109,163,cloud,.83)+at(229,196,cloud,.7)
    +e(218,105,22,22,'#ffe592')
    +p('M187 54V280M96 148H278','none','#fff9e6',8)
    +rect(78,279,218,14,7,'#ffefd1',wood)
  const rainbow = ['#ff939c','#ffc076','#ffe474','#82dcb5','#77cbf4','#b89be7'].map((c,i)=>{
    const r=182-i*16
    return p(`M${187-r} 277a${r} ${r} 0 0 1 ${2*r} 0`,'none',c,17)
  }).join('')+at(2,304,cloud,1.9)+at(258,304,cloud,1.9)
  const table = rect(-5,400,385,275,0,'#ffdbab',wood)
    +[469,545,639].map(y=>p(`M-5 ${y}H380`,'none','#efb981',2)+p(`M-5 ${y+3}H380`,'none','#ffe9c6',2)).join('')
    +pair(p('M0 431Q37 427 62 432T97 433M27 440L56 439M-4 524Q40 518 74 523M99 529H136M-5 579L47 577M123 608Q142 605 165 608M22 655L96 657','none','#f4c391',3),375)
  function room(goal) {
    const wall=rect(0,0,375,410,0,goal?'#d2f3fb':'#fff1cf')
      +fade(.35,Array.from({length:10},(_,i)=>rect(10+40*i,0,13,400,0,white)).join(''))
    const stage=rect(58,342,258,47,13,'#87caca','#548da0')
      +e(187,383,129,16,'#87caca','#548da0')
      +rect(60,355,254,28,0,'#87caca')
      +e(187,343,129,24,'#d5f7ec','#548da0')
      +e(187,347,68,11,'#a0dbcf')
      +star(187,382,.8,white)+pair(e(156,381,3,3,white),374)
    return svg(375,667,wall+(goal?rainbow:windowPane+shelf+bottles)
      +star(63,222,.9,'#ffba4e')+star(308,244,.7,white)+star(277,47,.7,'#ffbd54')
      +star(105,66,.6,white)+star(320,197,1,'#ffcb58')+star(47,260,.55,white)
      +table+(goal?[84,187,291].map(x=>e(x,422,39,7,'#eeb783')).join(''):
      stage+e(187,498,73,12,'#edb783')),3)
  }

  window.ART = Object.assign(window.ART || {}, {
    'iromaze/bg': room(false),
    'iromaze/bg_goal': room(true),
    'iromaze/kaiju': animal('kaiju',false),
    'iromaze/kaiju_a': animal('kaiju',true),
    'iromaze/usagi': animal('usagi',false),
    'iromaze/usagi_a': animal('usagi',true),
    'iromaze/neko': animal('neko',false),
    'iromaze/neko_a': animal('neko',true),
    'iromaze/bowl_oku': svg(180,110,back),
    'iromaze/bowl': svg(180,110,front),
    'iromaze/iro': svg(180,110,paint),
    'iromaze/bin_aka': jar('#ff5a5f'),
    'iromaze/bin_ao': jar('#3f9cf5'),
    'iromaze/bin_ki': jar('#ffd23f'),
    'iromaze/shizuku': svg(30,40,p('M15 2C13 9 3 18 3 26A12 12 0 0 0 27 26C27 18 17 9 15 2Z',coat,ink,2.5)+e(10,24,2,4,white)),
    'iromaze/bera': svg(60,140,
      rect(21,4,18,96,9,'#ffc57c',ink)+e(30,16,4,4,'#9d6644')
      +rect(9,74,42,56,12,'#83dbd3',ink)
      +p('M17 105V88Q17 82 23 82','none',white,4))
  })
})()
