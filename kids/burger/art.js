(() => {
  const ink = '#293953', cream = '#fff7dc', gold = '#ffba47'
  const svg = (w,h,body,line=3.5) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const r = (x,y,w,h,radius,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,body,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
  const pair = (body,w=120) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const spark = (x,y,k) => at(x,y,p('M0-14Q2-2 11 0Q2 2 0 14Q-2 2-11 0Q-2-2 0-14Z','#ffdc52','#fff'),k)

  // 上の具からのぞく下側にも、焼き目やひだを残す。
  const bottom = p('M7 18Q7 9 20 9H140Q153 9 153 18Q153 40 130 40H30Q7 40 7 18Z','#e88839') +
    p('M10 18Q10 11 21 11H140Q151 11 150 19Q148 32 128 32H32Q13 32 10 18Z','#ffca66','none') +
    p('M21 23L42 23','none',cream)
  const meat = p('M5 26Q3 13 20 11Q80 6 140 11Q156 12 155 26Q155 39 141 38Q133 42 122 39H38Q27 42 19 38Q5 39 5 26Z','#91432b') +
    p('M9 24Q9 14 24 14H136Q149 14 151 24Q147 31 132 30H25Q12 32 9 24Z','#c56b3d','none') +
    [19,48,77,106,135].map(x=>at(x,24,p('M0 5L7 0','none','#783726')+e(16,9,3,2,'#f69955'))).join('')
  const cheese = p('M4 23L19 10H140L156 22Q158 27 152 28L121 30L107 38Q102 41 98 36L90 30H67L48 40Q44 42 39 39L26 30L8 29Q2 29 4 23Z','#ffb51e') +
    p('M7 23L21 12H139L152 22L116 24L103 33L94 24H64L45 34L30 24Z','#ffe855','none') +
    p('M24 19H48','none','#fff8ae')
  const tomato = r(6,10,148,30,14,'#e63f38',ink) + e(80,19,69,10,'#ff7660') +
    pair(p('M19 26Q23 30 34 30','none','#ffcab0')+e(49,31,4,2,'#ffab5a'),160) +
    p('M58 17Q80 24 102 17','none','#ffb380')
  const lettuce = p('M9 21Q4 9 22 11Q31 2 46 10Q57 13 69 8Q78 3 90 10Q100 14 119 8Q130 5 137 12Q156 8 152 22C166 37 143 42 134 34C121 25 119 44 104 39S86 28 77 36S57 41 50 34S29 45 19 36Q-3 38 9 21Z','#75ce4d') +
    p('M14 23Q21 16 33 23T58 22T85 22T111 22T143 21','none','#c5f675') +
    p('M27 31L23 26M64 33L66 27M108 32L112 27M137 29L141 26','none','#419f52')
  const egg = p('M5 27Q7 13 33 16Q49 6 73 12Q93 6 115 14Q153 12 155 27Q155 40 125 37Q114 42 91 38H58Q41 42 30 37Q4 40 5 27Z','#fffdf2') +
    p('M50 27C51-4 109-4 110 27Q80 37 50 27Z','#ffbc20','#e68822') + e(69,14,8,3,'#fff5a0')
  const top = p('M5 56C6 21 35 4 80 4S154 21 155 56Q156 70 141 70H19Q4 70 5 56Z','#ed9038') +
    p('M8 51C14 19 41 6 80 6S145 19 152 51Q150 61 133 61H27Q10 61 8 51Z',gold,'none') +
    pair(p('M32 30L38 26M53 17L59 19M68 28L72 24','none','#fff5bd')+
      e(56,46,4.5,5.7,ink)+e(55,44,1.5,1.6,'white')+e(40,53,8,4,'#ff8771'),160) +
    p('M70 50Q80 63 90 50')
  const sandwich = at(0,75,bottom)+at(0,56,meat)+at(0,44,cheese)+at(0,34,lettuce)+top

  const animals = {}
  for (const [id,fur,bib] of [
    ['kuma','#d88a53','#53bfc2'],['usagi','#fff4ed','#ef6680'],
    ['raion','#ffcc54','#4ab9a7'],['penguin','#5378a4','#ff9354'],['kaeru','#8bd966','#609fe5']
  ]) {
    const lion=id==='raion', frog=id==='kaeru', bird=id==='penguin', bun=id==='usagi'
    const head = {
      kuma:pair(e(25,36,16,16,fur,ink)+e(25,36,9,9,'#ffbc89'))+e(60,62,47,39,fur,ink)+e(60,73,21,15,cream),
      usagi:pair(p('M30 52C9-5 45-16 51 43Z',fur)+p('M37 41Q24 6 36 15Q42 20 44 42Z','#ffafba','none'))+e(60,68,45,34,fur,ink),
      raion:p('M40 21C47 5 73 5 80 21C98 13 111 29 106 43C122 50 121 70 108 78C114 95 96 105 83 100Q60 121 37 100C20 106 7 93 12 78C-2 70-1 50 14 43C8 27 24 13 40 21Z','#ed7940')+
        pair(e(31,39,10,10,fur,ink)+e(31,39,5,5,'#ed9450'))+e(60,64,39,34,fur,ink)+e(60,74,18,13,cream),
      penguin:e(60,59,46,43,fur,ink)+p('M60 47C34 24 11 63 28 86Q60 113 92 86C109 63 86 24 60 47Z','white','none'),
      kaeru:p('M19 52C9 18 47 10 55 35H65C73 10 111 18 101 52C129 77 94 102 60 102S-9 77 19 52Z',fur)+pair(e(37,43,15,16,'#fffef6'))
    }[id]
    const body = pair(e(40,127,15,9,bird?'#ffae38':fur,ink))+
      r(25,80,70,48,21,bib,ink)+p('M45 95Q60 121 75 95',cream)+e(60,117,4,4,cream)
    for (const happy of [false,true]) {
      const eyes = pair(at(frog?37:41,frog?44:bun?64:60,happy?p('M-7 2Q0-10 7 2'):
        e(0,0,5,6.6,ink)+e(-1.4,-2,1.8,2,'white')))
      const face = eyes + pair(e(lion?33:30,frog?68:73,7,4,'#ff9586')) +
        (bird?p(happy?'M47 71Q60 59 73 71Q60 94 47 71Z':'M47 71Q60 60 73 71Q60 82 47 71Z','#ffb533'):
        (frog?'':p('M55 69Q60 66 65 69Q60 77 55 69Z',ink))+
        (happy?p(frog?'M42 71Q60 76 78 71Q60 104 42 71Z':'M49 76H71Q60 97 49 76Z','#fa6974'):
        p(frog?'M43 72Q60 87 77 72':'M50 76Q55 82 60 75Q65 82 70 76')))
      const arms = happy?at(26,85,sandwich,.425)+pair(e(26,111,11,12,fur,ink)):
        pair(e(31,112,12,11,fur,ink))
      animals['burger/'+id+(happy?'_a':'')] = svg(120,140,body+head+face+arms,3.2)
    }
  }

  const roof = Array.from({length:9},(_,i)=>at(187.5+(i-4)*47,0,
    p('M-23.5-4H23.5V60Q23.5 81 0 81T-23.5 60Z',i%2?cream:'#ff7063','#a14e45')+
    p('M-21 55H21V60Q21 78 0 78T-21 60Z',i%2?'#ffe4b4':'#e45550','none'))).join('')
  const sky = r(0,0,375,667,0,'#bceef6')+
    p('M0 156Q12 130 34 140C38 109 79 110 86 136Q110 129 121 156ZM257 192Q264 172 288 175Q306 133 336 169Q363 158 375 192Z','#f4fdff','none')+
    p('M0 238Q39 207 70 240Q97 206 132 238Q171 185 219 243Q257 211 295 233Q331 196 375 222V360H0Z','#98dca0','none')+
    pair(r(9,54,21,273,5,'#e99856','#b86a48')+r(13,77,6,232,3,'#ffc274'),375)
  const counter = r(-5,313,385,360,0,'#ffda9f')+
    r(-5,310,385,22,6,'#ffb76b','#bf7542')+r(-5,313,385,6,2,'#fff2bc')+
    p('M0 384H375M0 467H375M0 571H375','none','#f7c486')+
    p('M0 388H375M0 471H375M0 575H375','none','#ffe8b8')+
    e(96,319,52,5,'#d68748')+e(187,493,104,21,'#eba96c')+
    r(-20,534,415,123,15,'#87d9cd','#50aca9')+
    [544,647].map(y=>`<path d="M0 ${y}h375" stroke="#eaffda" stroke-dasharray="8 9"/>`).join('')+
    [73,149,225,301].map(x=>e(x,604,35,32,'#59bbb4')).join('')
  const shop = r(0,0,375,667,0,'#ffdf92')+
    r(19,70,337,234,9,'#fffcdf','#c7824b')+
    r(29,79,317,209,8,'#99dfe7','#51a9b4')+
    pair(p('M31 196L112 83H140L31 237ZM31 253L149 83H159L31 268Z','#c0f1f1','none'),375)+
    r(-5,283,385,22,6,'#ea8a51','#b56445')+
    r(-5,350,385,325,0,'#ffe6bc','#e4af71')+
    p('M0 384H375M0 467H375M0 583H375M90 350L-14 583M285 350L389 583','none','#f7ce99')+
    e(187.5,171,96,80,cream,'#d87b48')+e(187.5,171,86,70,'#ffdf89')+
    at(115.5,116,sandwich,.9)+
    pair(spark(63,157,1.2)+spark(87,214,.75)+spark(56,258,.94),375)+
    [84,187,291].map(x=>e(x,421,x===187?48:41,8,'#eaba83')).join('')
  const bubble = p('M27 159C-2 143-2 105 16 88C0 54 26 26 54 28C69-3 118-5 135 25C168 21 193 54 177 85C194 101 189 136 174 148C189 177 166 209 137 204C118 233 73 235 53 206Q33 209 21 190L3 195Q20 179 27 159Z','white')
  const plate = e(100,27,97,19,'#6bbfcf',ink)+e(100,22,97,19,'#fffefa',ink)+
    e(100,23,82,12,'#c4e9ee')+e(100,25,78,10,'#f1fcfc')
  const small = e(40,41,37,37,'#ffb454',ink)+e(40,38,36,35,cream,ink)+
    e(40,38,29,28,'#ffd894')+e(40,40,28,26,'#fffdf6')
  window.ART = Object.assign(window.ART || {},animals,{
    'burger/bg':svg(375,667,sky+roof+counter,3),
    'burger/bg_goal':svg(375,667,shop+roof,3),
    'burger/fuki':svg(190,230,bubble,4),
    'burger/sara':svg(200,50,plate),
    'burger/kozara':svg(80,80,small,3),
    'burger/pan_ue':svg(160,74,top),
    'burger/pan_shita':svg(160,44,bottom),
    'burger/g_niku':svg(160,44,meat),
    'burger/g_cheese':svg(160,44,cheese),
    'burger/g_tomato':svg(160,44,tomato),
    'burger/g_lettuce':svg(160,44,lettuce),
    'burger/g_tamago':svg(160,44,egg)
  })
})()
