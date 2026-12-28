(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const pair = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const six = draw => Array.from({length:6},(_,i)=>`<g transform="rotate(${60*i} 50 50)">${draw(i)}</g>`).join('')
  const plum = (x,y,r,c) => `<g transform="translate(${x} ${y}) scale(${r})">` +
    Array.from({length:5},(_,i)=>`<g transform="rotate(${72*i})">${oval(0,-5,4,5,c)}</g>`).join('') + oval(0,0,3,3,'#ffcd58')+'</g>'
  const art = {}
  const pine = (x,y) => `<g transform="translate(${x} ${y})">` +
    path('M-4 0L-2 -60H3L5 0Z','#cea474','none') +
    [-58,-38,-18].map((v,i)=>`<g transform="translate(0 ${v}) scale(${.7+i*.18})">`+
      path('M-33 0Q-33 -16 -14 -14C-10 -34 12 -34 15 -14Q34 -15 33 0Q0 7 -33 0','#92c8a5','none')+'</g>').join('')+'</g>'
  const sky = path('M0 0H375V667H0Z','#fff2d2','none')
  const room = Array.from({length:7},(_,i)=>path(`M${25+i*54} 0V297`,'none','#efdbb9')).join('') +
    [45,99,153,207,261].map(y=>path(`M0 ${y}H375`,'none','#efdbb9')).join('') +
    path('M0 0H375V296H0Z','#fffbee','none').replace('/>','/>')
  const kadomatsu = x => `<g transform="translate(${x} 299)">`+pine(0,-28)+
    path('M-18 -36H18L14 0H-14Z','#eac28c','none')+plum(0,-33,1.2,'#f69993')+'</g>'
  art.bg = svg(375,667,sky+room.slice(room.lastIndexOf('<path'))+room.slice(0,room.lastIndexOf('<path'))+
    path('M180 0H195V295H180ZM0 289H375V312H0Z','#deb88e','none')+
    path('M0 310H375V667H0Z','#e4edbb','none')+
    path('M0 389H375M0 605H375M116 310L78 389M259 310L297 389M187 605V667','none','#b7d4a4')+
    kadomatsu(43)+kadomatsu(332)+[100,275].map(x=>oval(x,302,44,7,'#d4b591')).join(''),4)
  art.bg_goal = svg(375,667,path('M0 0H375V667H0Z','#c9eff8','none')+
    oval(187,128,57,57,'#ffba94')+
    path('M0 208Q60 207 93 175L162 98Q187 70 212 98L284 176Q324 206 375 210V320H0Z','#93c5e1','none')+
    path('M126 138L162 98Q187 70 212 98L250 140L216 130L206 147L182 129L162 143L154 131Z','#fffefa','none')+
    path('M0 193Q45 164 97 210T215 217Q306 152 375 194V368H0Z','#afdac0','none')+
    path('M0 242H375V316H0Z','#efd1a4','none')+
    Array.from({length:13},(_,i)=>path(`M${i*31} 245v68`,'none','#e2b88c')).join('')+
    pine(43,273)+pine(338,265)+path('M0 309Q177 279 375 309V667H0Z','#ffedc9','none')+
    [[44,120],[65,148],[320,110],[290,143],[52,463],[322,476]].map(([x,y],i)=>plum(x,y,i%2?.85:1.35,i%2?'#fff':'#ffa2ac')).join('')+
    [83,187,291].map(x=>oval(x,423,44,7,'#efd6ab')).join(''))
  art.dai = svg(330,170,path('M3 73V94A162 72 0 0 0 327 94V73Z','#db8950')+
    path('M19 116Q47 142 109 148M232 146Q271 139 290 126','none','#f8b976')+
    oval(165,73,162,70,'#ffcc85',ink)+oval(165,73,153,62,'#ffe3a9')+
    path('M41 100Q73 124 125 125M223 21Q266 26 280 41','none','#f8cd8c'))
  const cream='#fff7df'
  function child(id,fur,cloth,belt,ears,marks,happy) {
    const sleeves = happy ? 'M41 95L20 74Q5 76 6 91L24 117L43 111Z' : 'M38 91Q16 95 18 115L35 120L47 103Z'
    const paws = happy ? oval(13,77,10,11,fur,ink) : oval(40,101,10,10,fur,ink)
    const mouth = happy ? path('M46 65Q60 68 74 65C74 89 46 89 46 65Z','#ed6264') : path('M51 68Q60 79 69 68')
    return svg(120,140,pair(oval(43,128,13,8,fur,ink)+path(sleeves,cloth))+
      path('M38 80Q24 95 26 124Q60 133 94 124Q96 95 82 80Z',cloth)+
      path('M36 88L59 112L84 87L74 83L59 98L46 83Z',cream)+
      path('M27 110Q60 116 93 110V122Q60 128 27 122Z',belt)+plum(60,118,.72,'#fffaf1')+
      ears+oval(60,55,50,39,fur,ink)+marks+
      pair(oval(39,54,6.8,8,ink)+oval(37,51,2.2,2.2,'white')+oval(26,68,9,5,'#ff9690'))+
      mouth+pair(paws))
  }
  const stripe = d=>path(d,ink,'none')
  const animals = [
    ['inu','#fff1ce','#439bdc','#ffca43',pair(path('M39 22C20 3 1 27 4 51Q9 69 23 54L33 34','#a96a49')),oval(60,61,6,4,ink)],
    ['usagi','#fffdf8','#fa7088','#88e3cd',pair(oval(39,26,13,23,'#fffdf8',ink)+oval(39,20,6,11,'#ffb5ba')),oval(60,61,4,3,'#ce7476')],
    ['saru','#b9724d','#ee5947','#ffdc58',pair(oval(16,55,13,14,'#b9724d',ink)+oval(15,55,7,8,'#ffa982')),path('M60 40C26 14 4 64 31 79Q60 96 89 79C116 64 94 14 60 40','#ffdfb4','none')],
    ['tora','#ffbc40','#24b798','#ff8266',pair(oval(26,28,15,15,'#ffbc40',ink)+oval(26,28,8,8,'#ff9877')),pair(stripe('M34 24L45 20L46 37ZM12 47L27 51L11 56Z'))+stripe('M54 18H66L60 39Z')+oval(60,61,5,3,ink)]
  ]
  for(const animal of animals) {
    art[animal[0]]=child(...animal,false)
    art[animal[0]+'_a']=child(...animal,true)
  }
  for(const [key,color,light,accent] of [
    ['r','#f04453','#ff9090','#ffc936'],
    ['b','#307bea','#73deff','#ad89ff'],
    ['g','#0bb584','#7bf2a8','#ffdb42']
  ]) {
    art['koma_'+key]=svg(110,110,
      path('M49 78H61V100Q55 112 49 100Z','#fbb964')+
      path('M5 40Q7 65 44 88Q55 95 66 88Q103 65 105 40Z',color)+
      path('M17 62Q55 82 93 62L86 71Q55 88 24 71Z','#ffe277','none')+
      oval(55,40,50,22,color,ink)+path('M48 33V12Q55 3 62 12V33Q55 39 48 33Z','#ffc677')+
      oval(55,12,7,4,'#ffe69d',ink),3.6)
    art['men_'+key]=svg(100,100,oval(50,50,50,50,color)+
      six(i=>`<g stroke="none">${path('M50 50C45 39 15 10 50 3C85 10 55 39 50 50',i%2?accent:light,'none')}${oval(50,19,6,10,'#fff7d1')}</g>`)+
      oval(50,50,16,16,'#fff5cb')+oval(50,50,10,10,'#ffae32'))
  }
  window.ART = Object.assign(window.ART || {},Object.fromEntries(
    Object.entries(art).map(([key,value])=>['koma/'+key,value])))
})()

