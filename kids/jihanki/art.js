(() => {
  const ink = '#293953', white = '#fffef3'
  const svg = (w,h,b,t=3.6) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${t}" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`
  const p = (c,d,s='none',t=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`
  const line = (c,t,d) => p('none',d,c,t)
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const r = (x,y,w,h,a,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = b => b + `<g transform="translate(120 0) scale(-1 1)">${b}</g>`
  const spark = (x,y,k,c=white) => at(x,y,p(c,'M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10'),k)
  const daisy = (x,y,k,c=white) => at(x,y,[0,60,120,180,240,300].map(a =>
    `<g transform="rotate(${a})">${e(0,-7,4.4,6,c)}</g>`).join('')+e(0,0,5,5,'#ffbd37'),k)
  const cloud = p(white,'M0 0C-14-3-9-19 7-18C12-46 50-48 56-22Q76-29 81-12C101-12 101 0 88 0Z')
  const leaves = p('#389a78','M-103 0Q-112-41-76-48C-81-90-25-108 4-84C39-112 85-78 80-46C132-33 105 35 68 30Q45 70 4 44Q-32 68-57 33Q-95 39-103 0')+
    p('#71ca69','M-102-6Q-111-39-76-48C-81-90-25-108 4-84C39-112 85-78 80-46Q107-38 106-15Q91 5 68-5Q48 30 10 10Q-21 39-46 8Q-83 22-102-6')+
    p('#a8e673','M-76-48C-81-90-25-108 4-84Q30-101 56-83Q19-84 2-57Q-31-68-42-40Q-62-48-76-34Z')+
    line('#c6f28d',7,'M-56-18l-6-5M-46-21l3-8M32-34l8-6M49-31l5-3')
  function park(goal) {
    const y = goal?271:405
    return r(0,0,375,667,0,'#85def8')+at(61,58,cloud,.8)+at(260,152,cloud,1.15)+
      at(0,y,p('#9bdc99','M0-45Q71-112 181-49Q279-120 375-68V12H0Z')+
      [0,76,154,228,302,375].map((x,i)=>at(x,-12,leaves,i%2?.47:.58)).join('')+
      r(0,0,375,420,0,'#b9e581')+p('#ffe4aa','M0 113Q168 53 375 96V410H0Z')+
      line('#fff1c4',7,'M10 146l47-9M288 125l70 8M32 235h55M326 206h38')+
      [18,65,125,258,313,362].map((x,i)=>at(x,22+i%3*15,line('#69b873',4,'M-6 0l-4-6M0-2l3-8')+daisy(12,-4,.55,i%2?white:'#ff91a0'))).join(''))+
      at(348,y+18,p('#b87956','M-25 0Q-2-46-19-164L-60-218L-51-230L-8-190L9-268L25-261L15-157Q10-47 33 0Z','#805657',4)+line('#e7a96e',6,'M-10-17Q1-50-5-108')+at(0,-246,leaves,1.22))+
      (goal?at(12,75,leaves,1.46)+at(185,-28,leaves,1.55)+at(351,58,leaves,1.5):at(383,9,leaves,.96))
  }
  const bench = e(185,400,207,51,'#d4bd8c')+
    [67,283].map(x=>r(x,216,22,183,6,'#438b88',ink)).join('')+
    [225,267,309].map(y=>r(36,y,303,37,9,'#e9944f',ink)+line('#ffca76',6,`M44 ${y+7}h286`)+
      [78,294].map(x=>e(x,y+18,4,4,'#a35a42')).join('')).join('')+
    r(24,350,327,25,8,'#ffbf67',ink)+[87,187,287].map(x=>e(x,422,43,8,'#af9579')).join('')
  const summer = park(true)+bench+
    [[69,179],[185,142],[298,186],[124,201],[252,210]].map(([x,y],i)=>spark(x,y,i%2?1:1.5,'#fff9ad')).join('')+
    at(0,649,leaves,.85)+at(381,657,leaves,.91)+daisy(26,606,.9)+daisy(351,619,1,'#ffabb2')
  const machine = e(165,540,151,21,'#dcbb89')+e(288,651,45,9,'#d7b485')+
    [65,203].map(x=>r(x,512,42,32,6,'#51647b',ink)).join('')+
    r(48,70,214,462,20,'#cd4556',ink)+r(51,73,201,447,17,'#ff6763')+
    line('#ffaca0',5,'M58 125V94Q58 79 74 79H225')+
    r(62,92,186,238,12,'#9ee5f1',ink)+r(66,99,178,225,8,'#e6fcff')+
    p('#fff','M70 150l40-51h28l-68 87ZM158 323l85-108v27l-64 81Z')+
    [168,278].map(y=>r(64,y,182,48,5,'#559ab6')+r(64,y,182,7,3,'#a7d8e1')+line(ink,2.6,`M64 ${y}h182`)).join('')+
    p('#fff5d8','M51 348Q105 339 149 375T252 391V417Q199 432 147 396T51 375Z')+
    daisy(85,383,1.6)+daisy(209,367,1)+
    r(68,442,144,77,14,'#fff1ce',ink)+r(75,449,130,62,10,'#202e48',ink)+
    p('#425779','M77 493Q136 476 203 493V501Q203 509 195 509H85Q77 509 77 501Z')+
    [470,481,492].map(y=>r(224,y,20,5,2.5,'#af394d')).join('')+
    r(257,250,33,99,6,'#bd4457',ink)+r(263,240,74,120,18,'#f6a531',ink)+
    r(266,243,67,108,15,'#ffe455')+r(273,251,54,98,26,'#fffbba')+
    r(279,257,42,86,21,'#fffdf0','#ea9634')+r(292,266,16,68,8,'#19233a',ink)+
    line('#51617a',3,'M296 275v48')+spark(275,257,1.1)+spark(323,341,.82)

  const coin = svg(54,54,e(27,27,25,25,'#e78e25',ink)+e(27,25,23,22,'#ffdf49')+
    e(27,26,18,18,'#ffbc2a','#eb9024')+line('#fff9ad',3,'M8 23Q10 11 22 7M29 6l3 .5')+
    p('#fff495','M27 11L32 21L43 23L35 31L37 42L27 37L17 42L19 31L11 23L22 21Z','#bd7020',2.2),3)
  const button = on => svg(42,42,e(21,21,19.5,19.5,on?'#ff932b':'#344968',ink)+
    e(21,19,16.6,15.7,on?'#ffea35':'#8babc1',on?'#fffcc1':'#cde7ef')+
    line(on?'#fff':'#dceff6',3.4,'M10 17Q12 10 19 9')+(on?spark(24,22,.93):''),2.6)
  const leaf = p('#529e46','M21 26Q23 16 34 18Q32 27 21 26Z','#306348',1.5)
  const fruit = {
    ringo:['#ff6664','#d43951',p('#f64b46','M22 26C6 18 5 39 16 45Q20 47 22 45Q29 49 34 38C39 26 30 22 22 26Z','#9d3542',1.8)+line('#784636',2.4,'M22 28Q23 22 19 19')+leaf+line(white,2.3,'M14 33l1-3')],
    orange:['#ffb62d','#f57c2c',e(22,34,12,12,'#ff951b','#c56320')+leaf+line('#fff6ad',2.5,'M14 33q0-4 4-5')+e(27,39,1,1,'#d96923')+e(30,36,1,1,'#d96923')],
    budou:['#ac84e6','#764cb2',leaf+[[16,29],[27,29],[22,42],[17,36],[27,36],[22,30]].map(([x,y])=>e(x,y,5.3,5.3,'#8b51c7','#583782')+e(x-1.4,y-2,1.4,1.2,'#efdfff')).join('')],
    gyunyu:['#67bbf4','#3477c9',e(12,26,5,4,ink)+e(32,26,5,4,ink)+r(11,23,22,21,8,white,ink)+p(ink,'M22 23Q21 32 33 31Q34 22 22 23')+e(17,32,1.7,2,ink)+e(27,32,1.7,2,ink)+e(22,39,10,6,'#ffa9a3',ink)+e(18,39,1.3,1.6,ink)+e(26,39,1.3,1.6,ink)],
    ocha:['#99ce4e','#438c50',p('#429956','M22 44Q19 22 35 21Q37 39 22 44ZM21 44Q7 40 10 27Q22 27 21 44Z','#31664d',1.6)+line('#daef8a',1.8,'M22 43L31 27M21 43L14 33')],
    melon:['#54dba9','#24a688',line('#466e3d',2.6,'M17 19l10 1M22 20v5')+e(22,35,11,11,'#8ecd59','#427d52')+line('#edffa4',1.6,'M13 30l13 14M18 26l13 14M13 40l13-14M18 44l13-14')],
    ichigo:['#ff91ba','#ed4f86',p('#ff4864','M22 46C17 46 4 27 16 25Q22 23 28 25C40 27 27 46 22 46Z','#b53052',1.8)+p('#398950','M22 19L25 23L32 21L29 26L32 29L24 28L22 31L19 28L12 29L15 25L12 21L19 23Z')+[[16,32],[22,35],[28,32],[20,39],[25,38]].map(([x,y])=>e(x,y,1,1.4,'#fff5ae')).join('')],
    mizu:['#79e3fa','#32a4dc',p('#4ccafb','M22 19C19 25 11 31 12 37C13 49 31 49 32 37Q33 31 22 19Z','#2477b9',2)+line(white,3,'M17 36q0-2 2-4')]
  }
  function can([base,dark,badge]) {
    return svg(44,62,p(base,'M7 6H37L41 12V51L37 57H7L3 51V12Z',ink,2.6)+
      p(dark,'M4.4 44Q21 55 36 42V10L39.6 13V51L36 56H8L4.4 51Z')+
      line('#fff5d9',2.4,'M9 14v8M9 46v3')+e(22,33,16,17,white)+badge+
      [2,55].map(y=>r(6,y,32,5,2.5,'#dcecf0',ink)+line('#fff',1.3,`M10 ${y+1.8}h15`)).join(''),1.9)
  }

  const coats = {kuma:'#cd8854',usagi:'#fff6eb',neko:'#ffbf62',buta:'#ffa9b9',penguin:'#48709d',zou:'#90cbed'}
  function animal(id,happy) {
    const fur = coats[id], pink = '#ff8992', cream = '#fff1cb'
    const ears = {
      kuma:e(26,30,16,16,fur,ink)+e(26,30,9,9,'#965a40'),
      usagi:p(fur,'M31 37C9-4 40-12 45 20L47 33Z',ink,4)+line('#ffb3ae',7,'M32 11L38 29'),
      neko:p(fur,'M16 50L19 16Q20 10 26 14L50 32Z',ink,4)+p('#ff9286','M23 39L25 21L40 33Z'),
      buta:p(fur,'M20 51Q-2 18 19 19Q38 18 42 34Z',ink,4)+p('#e76d89','M19 41L14 26Q25 25 33 32Z'),
      penguin:'',
      zou:e(25,55,22,28,fur,ink)+e(24,55,14,19,'#ffb1ae')
    }
    const body = pair(e(40,126,17,12,fur,ink))+
      r(26,67,68,62,29,fur,ink)+e(60,106,24,21,id==='penguin'?white:cream)+
      (id==='penguin'?pair(e(40,129,16,9,'#ffa830',ink)):'')
    const head = pair(ears[id])+p(fur,'M15 57C15 34 35 23 60 23S105 34 105 57C110 82 85 88 60 88S10 82 15 57Z',ink,4)
    const mask = {
      kuma:e(60,67,18,15,cream),
      usagi:'',
      neko:pair(line('#b66b39',3.4,'M14 62L6 60M15 70L6 73'))+p('#d98535','M46 26Q52 43 54 25L58 25Q62 48 65 25L69 26Q71 43 76 27Q64 23 46 26'),
      buta:'',
      penguin:p(white,'M60 44C41 20 16 47 22 67C28 90 92 90 98 67C104 47 79 20 60 44'),
      zou:line('#5c97bd',3,'M54 36Q60 34 66 36M56 42H64')
    }
    const eyes = pair(e(32,65,8,5.4,id==='buta'?'#f3768b':pink)+
      (happy?line(ink,4.4,'M32 55Q38 44 45 54'):e(39,53,5,6.5,ink)+e(37.5,51,1.8,2,white)))
    const nose = id==='buta'?e(60,61,13,8,'#f77c97',ink)+pair(e(55,61,1.9,3,ink)):
      id==='penguin'?p('#ffb82f','M49 61Q60 51 71 61L60 69Z',ink,2.8):
      id==='zou'?p(fur,'M53 56Q56 75 44 68Q36 65 38 73C42 86 70 82 67 56',ink,3.6)+line('#4989b1',2.5,'M56 60h7M56 65h6'):
      p(ink,'M54 59Q54 55 60 55T66 59L60 64Z')
    const mouth = id==='zou'?(happy?line(ink,3,'M68 71q5 0 7-5'):e(72,71,3.4,4,ink)):
      at(60,id==='buta'||id==='penguin'?71:65,happy?
        p('#a53849','M-9 0Q0 3 9 0C7 14-7 14-9 0Z',ink,2.6)+p('#ff8b94','M-5 6Q0 3 5 6Q0 13-5 6') :
        e(0,5,4,5,'#b54c57',ink))
    const arms = pair(happy?
      p(fur,'M27 90C8 106 26 122 43 116C57 111 49 94 34 99',ink,3.8):
      p(fur,'M28 89C12 94 10 119 24 118Q32 118 34 103',ink,3.8))
    const sweat = p('#5ddafe','M101 15C98 22 87 31 93 39C100 48 114 41 110 31Q108 24 101 15Z',ink,3)+line(white,3,'M97 35l1-4')
    return svg(120,140,body+head+mask+eyes+mouth+nose+arms+(happy?'':sweat),3.8)
  }

  const art = {
    'jihanki/bg':svg(375,667,park(false)+machine),
    'jihanki/bg_goal':svg(375,667,summer),
    'jihanki/coin':coin, 'jihanki/botan':button(false), 'jihanki/botan_on':button(true)
  }
  for (const [name,colors] of Object.entries(fruit)) art['jihanki/d_'+name] = can(colors)
  for (const id of Object.keys(coats)) {
    art['jihanki/'+id] = animal(id,false)
    art['jihanki/'+id+'_a'] = animal(id,true)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()

