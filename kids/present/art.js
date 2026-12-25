(() => {
  const ink = '#293953', cream = '#fff4d9', red = '#ff5b6b', gold = '#ffca42'
  const svg = (body,w=100,h=100,line=3.5) =>
    `<svg viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const paint = (d,c) => path(d,c,'none')
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const dot = (x,y,r,c,s) => oval(x,y,r,r,c,s)
  const rect = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1,a=0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${b}</g>`
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const star = c => paint('M0-11L3-4L11-3L5 3L7 10L0 6L-7 10L-5 3L-11-3L-3-4Z',c)
  const balloon = (x,y,c,a) => at(x,y,
    path('M0 31C-17 63 15 72 0 107S5 151 8 174','none','#c39482')+
    paint('M0 26L-6 38H6Z',c)+path('M0 30C-26 24-36-30 0-30S26 24 0 30Z',c,'#936e78')+
    oval(-10,-13,4,8,'#fff8e7'),1,a)
  const flags = ['#ff8471',gold,'#56cdbd','#fb91b7','#8f94e9'].map((c,i) =>
    at(22+i*41,14+0.58*(22+i*41)-0.00155*(22+i*41)**2,
      path('M-17 0H17L0 31Z',c,'#966879')+dot(0,10,4,cream),1,26-i*6.5))
  const room = rect(0,0,375,667,0,'#fff0d2')+
    Array.from({length:12},(_,i)=>rect(i*34,0,13,330,0,'#ffe7c8')).join('')+
    rect(0,315,375,352,0,'#f8ce9f')+rect(0,315,375,15,0,cream,'#dba374')+
    path('M0 374H375M0 452H375M0 550H375M0 664H375M95 330L80 374M295 374L321 452M135 452L121 550M218 550L227 664','none','#efbb8d')+
    rect(132,102,111,114,25,'#f6c594')+rect(132,96,111,114,25,'#fffdf2','#ce946e')+
    rect(140,104,95,98,18,'#a6e4fa')+dot(210,128,13,'#ffdb66')+
    paint('M140 155V141Q146 133 152 138C154 119 176 121 177 140Q188 139 190 155ZM188 184Q188 169 201 172Q211 151 226 167L235 165V184Z','#fff')+
    rect(184,102,7,102,0,'#fffdf2')+rect(138,150,99,7,0,'#fffdf2')+
    rect(126,205,123,11,5,'#fffaf0','#ce946e')+
    pair(balloon(24,124,'#ff948b',-13)+balloon(64,101,'#79d9ce',12),375)+
    path('M0 14Q187 123 375 14','none','#966879')+pair(flags.slice(0,4).join(''),375)+flags[4]
  const table = rect(0,0,375,432,0,'#fff4d8')+rect(0,0,375,12,0,'#f5c889')+
    path('M0 2H375','none','#925f52')+path('M0 12H375','none','#dda66f')+path('M0 6H375','none','#fff0bd')
  const box = rect(2,2,146,146,9,'#ffe8ae',ink)
  const inside = rect(10,10,130,130,4,'#c98b61','#895d50')+
    paint('M10 10L31 31V119L10 140ZM140 10L119 31V119L140 140Z','#e7ab72')+
    paint('M10 140L31 119H119L140 140Z','#f5c289')+
    path('M11 11L139 139M139 11L11 139','none','#ae714e')+
    rect(29,29,92,92,5,'#ffdfa9','#b57e55')
  const lid = rect(9,9,132,132,6,'#ffce86')+path('M14 124V15H131','none','#fff2c3')+path('M16 136H136V17','none','#e5a162')
  const flower = Array.from({length:5},(_,i)=>at(0,0,oval(0,-6,4.6,6,'#fff9ed'),1,72*i)).join('')+dot(0,0,4,gold)
  const paper = (base,motif,accent) => svg(rect(0,0,300,300,0,base)+
    Array.from({length:36},(_,i)=>at(12+i%6*50,12+Math.floor(i/6)*50,motif+
      at(25,25,motif,.78,30)+dot(25,0,3,accent)+dot(0,25,2,accent))).join(''),300,300)
  const bow = pair(path('M60 45Q54 69 29 86L28 69L10 70Q36 55 43 39Z','#e63d59')+
    path('M56 39C36 4 12 0 7 19C-6 63 23 60 56 50Z',red)+
    path('M14 25Q17 10 32 21','none','#ffb2ad')+
    paint('M51 45Q19 31 16 45Q15 56 51 48Z','#cf3555'))+
    rect(47,32,26,26,9,red,ink)+rect(52,36,15,5,2,'#ffa9a9')

  const car = path('M5 63Q4 46 18 43L28 26Q32 19 42 19H58Q68 19 73 29L81 44Q96 46 96 64Q96 75 84 75H16Q4 75 5 63Z',red)+
    pair(path('M45 27H39Q35 27 26 44H45Z','#bdf3ff')+dot(26,73,13,'#485576',ink)+dot(26,73,6,'#e0eff7')+dot(14,56,5,gold),100)+at(50,59,star(cream),.8)
  const plush = pair(dot(24,21,13,'#c68250',ink)+dot(24,21,7,'#ffbb92')+
    oval(24,62,13,12,'#d9965d',ink),100)+oval(50,69,25,24,'#d9965d',ink)+oval(50,72,15,16,cream)+
    pair(oval(29,83,13,12,'#da9356',ink)+dot(29,84,7,cream),100)+
    oval(50,35,32,25,'#eda966',ink)+oval(50,43,14,11,cream)+pair(dot(36,33,3.5,ink),100)+
    oval(50,40,5,3.5,ink)+path('M45 46Q50 51 55 46')+
    pair(path('M50 63Q29 49 35 71Z','#4bcabe'),100)+dot(50,63,5,'#71eddb',ink)
  const plane = at(50,50,at(-50,-50,pair(path('M53 32L91 53Q97 57 93 67L53 59ZM51 73L69 83V91L50 88Z',gold)+
    paint('M84 51L89 54V65L84 64Z',red),100)+
    path('M50 4C32 6 35 48 44 86Q50 97 56 86C65 48 68 6 50 4Z','#f9fdff')+
    path('M40 27Q50 17 60 27L59 35Q50 29 41 35Z','#59c9f0')+oval(50,77,3,12,red)),1,34)
  const robot = path('M50 10V25')+dot(50,10,6,red,ink)+
    pair(rect(9,28,14,19,6,gold,ink)+rect(21,77,23,17,5,'#568ae4',ink)+
      rect(5,57,19,23,9,'#64d5cf',ink),100)+rect(23,49,54,33,9,'#58c7d6',ink)+
    rect(16,18,68,37,11,'#81e5e5',ink)+rect(24,25,52,23,9,ink)+
    pair(dot(36,36,5,'#fff'),100)+path('M46 39Q50 43 54 39','none','#fff')+dot(37,68,6,red,ink)+rect(49,65,18,6,3,gold)
  const ball = dot(50,50,45,'#fff6d9',ink)+
    paint('M30 30Q46 4 69 11Q89 21 93 40Q71 23 30 30Z',red)+
    paint('M30 30Q19 70 58 94Q28 98 12 73Q5 47 30 30Z','#55cbbd')+
    paint('M30 30Q74 38 90 71Q83 85 66 92Q60 55 30 30Z',gold)+
    dot(50,50,45,'none',ink)+dot(30,30,10,'#5999ef',ink)+oval(26,26,4,3,'#fff')

  const faces = {
    usagi:['#fffaf3','#f787a1',oval(34,31,12,28,'#fffaf3',ink)+oval(34,29,6,20,'#ffb9b5')],
    kuma:['#c98b56','#59cec4',dot(28,38,16,'#c98b56',ink)+dot(28,38,9,'#874f41')],
    risu:['#ee924c','#8c91e9',path('M25 47C16 42 17 29 24 26L22 21L28 24L30 19L33 25C43 28 43 41 36 45Z','#ee924c')+oval(30,36,6,7,'#ffce9d')],
    penguin:['#41618a','#ffa13e',''],
    zou:['#91c9e8','#f37992',oval(23,65,21,27,'#91c9e8',ink)+oval(21,65,13,19,'#f2b6c3')]
  }
  const hat = path('M44 36L60 7L76 36Q60 43 44 36Z',gold)+
    paint('M52 25L56 18L67 24L72 33Z',red)+dot(60,8,6,'#70dfcd',ink)
  function animal(id,happy) {
    const [fur,shirt,ear] = faces[id]
    const bird = id==='penguin', elephant = id==='zou', squirrel = id==='risu'
    const feet = bird ? gold : fur
    const tail = squirrel ? path('M73 132C104 132 117 105 117 69C117 42 101 33 101 20C101 14 111 14 111 21C106 18 103 28 111 28C121 28 119 4 99 4C86 4 78 15 78 29C74 54 106 83 73 106Z','#d97839')+
      paint('M85 120C112 104 118 64 99 39C88 23 90 12 102 10C85 9 78 28 90 49C104 72 104 100 85 120Z','#ffbf78') : ''
    const body = oval(60,141,45,8,'#d8a179')+tail+
      oval(60,115,31,27,fur,ink)+pair(oval(42,138,16,10,feet,ink))+
      path('M37 83Q25 96 29 124Q60 133 91 124Q95 96 83 83Z',shirt)+at(60,113,star(cream),.85)
    const arms = pair(path(happy ?
      'M34 115Q21 116 6 90C-2 74 14 69 21 81L39 96Z' :
      'M30 95C11 110 37 124 54 117C65 113 60 98 49 100L40 101',fur))
    const mask = bird ? paint('M60 51C39 28 17 63 32 80C45 95 75 95 88 80C103 63 81 28 60 51Z','#fff') :
      squirrel ? paint('M18 73C18 59 39 61 47 72Q60 65 73 72C81 61 102 59 102 73C102 101 18 101 18 73Z',cream) :
      id==='kuma' ? oval(60,77,18,14,cream) : ''
    const eyes = pair((happy ? path('M36 65Q42 54 48 65') :
      oval(42,62,4.6,6,ink)+dot(41,60,1.65,'#fff'))+oval(32,73,7,4,'#ff9b96'))
    const mouth = bird ? path(happy?'M47 73Q60 60 73 73Q60 96 47 73Z':'M47 73Q60 61 73 73Q60 83 47 73Z',gold)+path('M49 73Q60 76 71 73') :
      elephant ? path(happy?'M51 71Q49 97 74 88Q84 84 78 73L69 76Q71 83 66 81L65 71':'M52 71L53 86Q54 96 68 90L67 82L66 71',fur)+path(happy?'M56 80L61 79':'M57 78H62','none','#548baa') :
      oval(60,70,5,3.5,ink)+(happy ? path('M50 76Q60 79 70 76C69 93 51 93 50 76Z','#f7777b') : path('M50 76Q54 82 60 75Q66 82 70 76'))
    const teeth = squirrel ? at(60,happy?77:76,
      rect(-9,0,18,13,3,'#fff',ink)+path('M0 1V12'),.55) : ''
    const outline = squirrel ?
      'M22 57C25 40 40 32 60 32S95 40 98 57C112 69 107 97 60 97S8 69 22 57Z' :
      'M19 67C19 44 36 32 60 32S101 44 101 67C101 103 19 103 19 67Z'
    const head = pair(ear)+path(outline,fur)+mask+eyes+mouth+teeth+hat
    return svg(body+(happy?arms:'')+head+(happy?'':arms),120,150,3.2)
  }
  const animals = {}
  for (const id of Object.keys(faces)) {
    animals['present/'+id] = animal(id,false)
    animals['present/'+id+'_a'] = animal(id,true)
  }
  window.ART = Object.assign(window.ART || {}, {
    'present/bg':svg(room,375,667,2.4),
    'present/bg_goal':svg(room+oval(187,391,180,68,'#ffae96')+oval(187,391,171,60,'#ffcfaf')+
      pair(at(58,272,star(gold),.9,15)+at(148,238,star('#fd9389'),.6)+dot(117,286,5,'#5fcabb'),375),375,667,2.4),
    'present/tsukue':svg(table,375,432,3),
    'present/hako':svg(box+inside,150,150,3),
    'present/futa':svg(box+lid,150,150,3),
    'present/kami_hoshi':paper('#3963bc',star('#ffe47f'),'#99d5ff'),
    'present/kami_hana':paper('#ec75a5',flower,'#ffced7'),
    'present/kami_mizu':paper('#93d454',dot(0,0,10,'#f9ffcd'),'#53b789'),
    'present/musubi':svg(bow,120,90,3.5),
    'present/kuruma':svg(car),'present/nuigurumi':svg(plush),
    'present/hikouki':svg(plane),'present/robot':svg(robot),'present/ball':svg(ball),
    ...animals
  })
})()
