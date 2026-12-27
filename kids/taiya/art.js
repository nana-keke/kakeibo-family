(() => {
  const ink = '#293953', white = '#fffdf1', rubber = '#43536b'
  const svg = (w,h,body,line=5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,fill='none',width) => `<path d="${d}" fill="${fill}"${width?' stroke-width="'+width+'"':''}/>`
  const oval = (x,y,r,h,color,line=0) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${color}" stroke-width="${line}"/>`
  const box = (x,y,w,h,r,color,line=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke-width="${line}"/>`
  const group = (transform,body) => `<g transform="${transform}">${body}</g>`
  const repeat = (count,draw) => Array.from({length:count},(_,i)=>draw(i)).join('')
  const shelf = '#91b6b6'
  const shop = box(0,0,375,520,0,'#fff2d5')+
    box(0,0,375,35,0,'#f7d9ac')+path('M187.5 0V22','none',4)+box(171,0,33,7,3,ink)+
    oval(187.5,46,23,15,'#fff9ca',4)+
    path('M121 46Q132 20 176 20H199Q243 20 254 46Z','#86c8cd',4)+
    box(115,43,145,7,3,shelf,3)+
    box(28,82,176,111,13,'#f6d49e',4)+
    repeat(6,i=>repeat(3,j=>oval(44+i*29,101+j*34,2,2,'#d9ae7c')))+
    group('translate(76 114) rotate(18)',path('M-6 11 Q-23 0 -9 -14 V0 H9 V-14 Q23 0 6 11 V52 Q0 64 -6 52Z','#d2e4eb',4)+oval(0,50,3,3,shelf))+
    path('M119 110 V170','none',10)+box(96,103,46,22,5,'#86c8cd',4)+
    box(159,100,6,43,2,shelf)+box(152,132,20,43,8,'#ef8669',4)+
    repeat(3,i=>box(239,81+i*34,88,33,14,rubber,4)+repeat(5,j=>path(`M${253+j*14} ${90+i*34}l-4 7 4 7`,'none',3)))+
    box(219,182,135,13,5,shelf,4)+box(0,470,375,50,0,'#bce4dc')+
    box(0,520,375,150,0,'#ffdfa9')+path('M0 520H375M0 579H375M0 654H375M70 520L0 646M308 520L375 646M189 520V667','#ffdfa9',2)
      .replace('d="','stroke="#efc58f" d="')
  const road = box(0,0,375,667,0,'#a2e4f8')+oval(257,116,44,44,'#ffe07a')+
    repeat(2,i=>group(`translate(${44+i*216} ${146-i*70})`,box(0,0,103,22,11,white)+oval(45,0,24,22,white)+oval(71,3,16,15,white)))+
    path('M-10 303L95 156Q107 138 121 156L207 279L272 193Q284 177 299 194L390 300V350H-10Z','#79bcbc',0.01)+
    path('M68 194L95 156Q107 138 121 156L149 196L121 186L106 199L93 185Z',white,0.01)+
    path('M-5 271Q70 223 188 277Q287 229 380 257V670H-5Z','#a9dc87',0.01)+
    box(0,348,375,207,0,'#9baec2')+box(0,354,375,6,0,white)+
    repeat(5,i=>box(i*90-20,439,56,9,4,white))+oval(187,409,141,12,'#8198ad')
  function tire(flat) {
    return path(flat?'M3 63C3 28 30 7 65 7S127 28 127 63Q127 89 111 102Q130 103 127 114Q126 122 109 122H21Q4 122 3 114Q0 103 19 102Q3 89 3 63Z':'M3 65a62 62 0 1 0 124 0a62 62 0 1 0 -124 0',rubber,5)+
      repeat(16,i=>group(`rotate(${i*22.5} 65 65)`,path(flat?'M60 17L69 16':'M60 12L69 10','#708099',3).replace('d="','stroke="#71839b" d="')))+
      oval(65,65,42,42,'#b4c7da',5)+oval(65,65,35,35,'#edf5fa')+
      oval(65,65,9,9,'#99aec7',3)+[[65,42],[45,77],[85,77]].map(([x,y])=>oval(x,y,7,7,ink)).join('')
  }
  const art = {
    'taiya/bg':svg(375,667,shop),
    'taiya/bg_goal':svg(375,667,road),
    'taiya/furui':svg(130,130,tire(true)),
    'taiya/atarashii':svg(130,130,tire(false)),
    'taiya/natto':svg(30,30,path('M8 2H22L29 15L22 28H8L1 15Z','#ffb327',2)+path('M4 14L10 4H21L25 12L19 8H11Z','#fff399',0.01)+oval(15,15,6,6,'#ffe67b',2))
  }
  function driver(id,wave) {
    const pig=id==='ao', giraffe=id==='ki'
    const skin=pig?'#ffa9a9':giraffe?'#ffca56':'#c88550'
    const ear=pig?path('M-49 -14Q-66 -80 -17 -40Z',skin):oval(-38,-34,17,16,skin,5)+oval(-38,-34,9,8,'#f5ae88')
    return box(-38,31,76,52,26,'#49bcb3',5)+ear+group('scale(-1 1)',ear)+
      (giraffe?[-18,18].map(x=>box(x-4,-60,8,26,4,skin,4)+oval(x,-58,7,7,'#ac6639',4)).join(''):'')+
      oval(0,3,52,46,skin,5)+
      (giraffe?oval(2,-31,11,7,'#cb7933'):'')+
      [-1,1].map(s=>oval(20*s,0,6,7,ink)+oval(20*s-1,-2,2,2,'white')+oval(35*s,16,9,6,'#ff827c')).join('')+
      oval(0,20,21,15,pig?'#ff7d90':'#ffe6b5')+
      (pig?oval(-7,19,3,5,ink)+oval(7,19,3,5,ink):oval(0,14,7,5,ink)+path('M-9 23Q0 33 9 23','none',3))+
      (wave?path('M29 63Q53 29 61 8Q74 -8 83 9Q88 26 55 73Z',skin):oval(-42,64,15,13,skin,4))
  }
  for(const [id,color,shade] of [['aka','#ff6055','#d94047'],['ao','#51aff5','#267ccc'],['ki','#ffd44f','#efa22c']]) {
    const truck=id==='ao', bus=id==='ki'
    const outline=bus?'M28 263V88Q28 20 93 20H520V300H28Z':
      truck?'M28 285V199Q28 164 80 161L115 55Q124 23 164 23H324V288Z':
      'M24 279V218Q24 161 119 156L171 68Q196 25 274 25H355Q433 25 466 155L520 194V285Z'
    const glass=bus?'M50 157V87Q50 44 92 44H121V157Z':truck?'M105 157L137 66Q143 45 166 45H175V157Z':'M145 156L193 78Q207 52 244 49L217 156Z'
    const left=bus?137:truck?189:232
    const width=truck?120:143
    const wheelWell = path('M73 290V255A77 77 0 0 1 227 255V290','#394253',6)
    function car(wave) {
      return (truck?box(330,71,193,213,12,'#8ddacf',6)+box(328,73,196,22,7,'#58b8ac',5):'')+
        path(outline,color,6)+path(glass,'#c4f0fd',5)+
        box(left,43,width,119,15,'#d4f6ff',5)+
        group(`translate(${left+width/2-5} 103) scale(0.73)`,driver(id,wave))+
        box(left-1,162,width+2,29,0,color)+path(`M${left} 162h${width}`,'none',5)+
        (bus?repeat(2,i=>box(296+105*i,43,90,119,12,'#c4f0fd',5)):'')+
        box(31,238,truck?289:480,49,4,shade)+box(28,213,truck?292:486,13,5,'#fff0ca')+
        box(26,179,44,45,17,'#ffe478',5)+oval(41,192,7,6,white)+
        box(13,255,65,37,14,'#d3e2ed',6)+
        box(left+width-44,177,31,9,4,ink)+
        wheelWell+
        
        path('M96 174H129',white,6).replace('d="','stroke="white" d="')
    }
    art['taiya/'+id]=svg(375,340,oval(213,318,196,14,'#e7b97e')+car(false),6)
    const wheel=x=>group(`translate(${x-65} 190)`,tire(false)+[[65,42],[45,77],[85,77]].map(([a,b])=>oval(a,b,7,7,'#ffc442',2)).join(''))
    art['taiya/'+id+'_a']=svg(300,190,group('translate(2 6) scale(.56)',car(true)+box(482,252,40,38,10,'#d3e2ed',6)+group('translate(265 0)',wheelWell)+wheel(150)+wheel(415)),6)
  }
  window.ART = Object.assign(window.ART || {},art)
})()

