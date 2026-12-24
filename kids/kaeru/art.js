(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,w=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const flat = (d,c) => p(d,c,'none')
  const e = (x,y,a,b,c,s='none',w=4) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const at = (x,y,k,b,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`
  const pair = b => b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`
  const flower = (x,y,k,c='#fffdf3') => at(x,y,k,
    [0,72,144,216,288].map(r=>at(0,0,1,e(0,-6,4.6,6,c),r)).join('')+e(0,0,4,4,'#ffb334'))
  const sprout = flat('M0 0Q-14-4-14-14Q-3-12 0-4Q0-17 7-19Q10-11 4-5Q12-11 16-9Q12 0 0 0','#80bf67')
  const reeds = p('M0 0Q-1-32-9-57M12 0Q11-22 17-43','none','#688c56',3)
    +p('M-9-55L-13-73M17-41L20-54','none','#b87146',9)
    +flat('M-6 0Q-28-15-29-43Q-14-33-6-10Q-6-31 4-43L3-8Q13-27 33-32Q23-12 8 0','#549e61')
    +flat('M-7 0Q-17-15-36-19Q-23-2-7 0M-3 0Q-10-22-4-30L2 0Q15-16 24-14L10 0','#a5d554')
  const stone = (x,y,k) => at(x,y,k,e(0,1,21,5,'#78ad76')+
    p('M-19-3C-17-19 9-24 18-6Q21 2 0 2Q-20 2-19-3Z','#a1b7b4','#668e8b',2)+e(-5,-11,7,3,'#dde4cc'))
  const wave = (x,y,k) => at(x,y,k,p('M-23 0Q-9 3 6 0M14-1h5','none','#dcfff7',3))
  const sparkle = flat('M0-9Q1-1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9','#fffde1')
  const pond = flat('M0 0H375V667H0Z','#9ee5e9')
    +flat('M0 0H375V192Q297 211 229 190T0 208Z','#80d7dc')
    +flat('M0 395Q70 373 160 400T375 395V667H0Z','#adedeb')
    +flat('M0 529Q80 565 174 544T375 546V667H0Z','#8edfdc')
    +flat('M0 0H375V132C297 141 268 99 178 116S52 144 0 131Z','#60c6c5')
    +p('M-5 114C87 140 127 85 221 100S340 130 380 113V0H-5Z','#f1dc9e','#fff4cb',5)
    +flat('M0 106C88 130 133 70 240 93Q339 117 375 104V0H0Z','#cce885')
    +flat('M0 45Q31 8 69 40Q78 1 126 22Q169-13 209 25Q238 0 266 32Q320-4 375 24V0H0Z','#a6d86d')
    +at(54,114,.89,reeds,-9)+at(320,108,1,reeds,12)+stone(74,118,.82)+stone(304,110,.61)
    +flower(98,86,.85,'#ff98a0')+flower(119,76,.64)+flower(269,81,.87)+flower(286,90,.55,'#ff9c89')
    +at(164,70,.65,sprout)+at(213,57,.8,sprout)
    +[[32,163,1],[102,193,.6],[293,153,1],[365,229,1],[50,304,.75],[172,337,.85],[337,396,.8],[19,468,1],[188,506,.74],[298,563,1],[79,579,.6]].map(a=>wave(...a)).join('')
    +at(77,175,.8,sparkle)+at(210,314,.7,sparkle)+at(54,494,1,sparkle)+at(318,441,.8,sparkle)
    +p('M-5 586Q45 594 111 601T260 596Q328 581 380 590V670H-5Z','#ffe6a6','#e7fff1',6)
    +flat('M0 598Q78 605 148 616T280 607Q340 596 375 601V667H0Z','#d5ec8a')
    +at(10,628,1.1,reeds)+at(364,611,.98,reeds)+stone(19,632,1.1)+stone(355,620,.8)
    +flower(129,629,.96)+flower(141,642,.58,'#ff9a88')+at(248,641,.85,sprout)+flower(250,626,.8,'#ff92a7')
    +at(33,662,1.1,sprout)+flower(343,655,1.1)+at(204,669,.63,sprout)
  const goal = flat('M0 0H375V667H0Z','#b4eaf6')
    +e(188,76,36,36,'#fff7bf')+e(188,76,29,29,'#ffdb68')
    +[ [65,116,1],[294,77,.7] ].map(([x,y,k])=>at(x,y,k,flat('M-58 0Q-58-20-33-17C-26-52 18-45 20-21Q45-27 46-11Q69-11 65 0Z','#fffef2'))).join('')
    +flat('M0 131Q84 103 173 160Q288 91 375 126V215H0Z','#a5d989')
    +flat('M0 165Q117 141 197 166T375 157V275H0Z','#86dadc')
    +wave(79,188,.86)+wave(302,199,1)+wave(148,177,.6)
    +p('M-5 242Q99 209 195 232T380 230V671H-5Z','#d7ee8c','#fff3c1',7)
    +flat('M0 372Q82 328 187 339T375 361V667H0Z','#e5f4a6')
    +[0,1].map(i=>`<g transform="translate(${375*i} 0) scale(${1-2*i} 1)">`+
      at(39,258,1.25,reeds)+stone(58,262,1.1)+at(96,279,1,sprout)+flower(91,256,1.35,i?'#ff9386':'#ffa2bb')+
      flower(112,272,.82)+flower(57,310,1.1)+at(33,323,.85,sprout)+at(120,329,.7,sprout)+
      flower(28,435,1.4,'#ff9a91')+at(80,491,1.25,sprout)+flower(71,468,1.3)+flower(98,482,.77,'#ff9eab')+
      at(30,583,1.5,sprout)+flower(36,620,1.6)+flower(89,661,1.2,'#ffa299')+'</g>').join('')
    +at(110,179,1.3,sparkle)+at(264,149,1,sparkle)
  const shadow = (x,y,w) => e(x,y,w,w*.17,'#93c264')
  const goalShadows = shadow(187,324,58)+[80,187,295].map(x=>shadow(x,424,34)).join('')
  const lotus = at(0,0,1,
    p('M0 12Q-15 0 0-14Q15 0 0 12Z','#fff6f4','#bd617a',2.2)
    +p('M0 12Q-16 12-18-5Q-6-4 0 6Q6-4 18-5Q16 12 0 12Z','#ffb2c7','#bd617a',2.2)
    +e(0,9,5,3,'#ffe384'))
  const pad = p('M32 27C-19 20-1 1.5 50 1.5C110 1.5 119 29 50 29L49 17Z','#85d55f','#287d5e',2.5)
    +p('M13 13Q19 7 42 6M50 16L76 8M50 16L82 21M50 16L23 14M50 16L59 24','none','#b4eb77',2)
    +e(72,15,5,3,'#4abf92')+e(71,14,3,1.7,'#eefff5')+e(81,13,2,1.4,'#fff')
  const big = p('M155 60C86 64 2 53 2 32C2 14 62 3 125 3C196 3 248 16 248 32Q248 49 178 58L143 38Z','#8bd960','#2e8257',3)
    +p('M20 25Q48 9 126 8Q201 9 228 25M123 34L60 19M123 34L190 18M123 34L213 43M123 34L52 47M123 34L162 54','none','#baf183',3)
    +at(64,16,.89,lotus,-12)+at(186,16,.89,lotus,12)
    +e(73,45,5,3,'#e2ffeb')+e(81,42,2,1.5,'#fff')+e(170,49,4,2,'#efffff')
  const bow = p('M0 0Q-19-17-16 1T0 6Q18 19 16 1T0 0Z','#ff617b',ink,3)+e(0,3,5,5,'#ffbd94',ink,3)
  const kids = {
    midori:['#80dc65','#48b873',at(59,18,1,p('M0 0Q-17 1-19-12Q-6-15 0-4Q4-17 18-15Q18-2 0 0Z','#36bd86',ink,3))],
    kiiro:['#ffda56','#ffad49',at(59,17,1,p('M-14 0Q-14-16 1-14Q15-14 15 0Z','#59bbf1',ink,3)+p('M-16 0H20','none',ink,5))],
    momo:['#ffa8be','#f27d9a',at(87,15,.94,bow,19)],
    sora:['#7ddaf8','#48b6e0',at(36,17,1,p('M0-14L5-6L15-5L8 2L9 12L0 8L-10 12L-8 2L-15-5L-5-6Z','#ffdc58',ink,3),-14)],
    mikan:['#ffac51','#f58349',at(59,17,1,p('M-15 0Q-16-12-2-12L8-11Q19-9 14 0Z','#ff795e',ink,3)+p('M0-12l3-3','none',ink,3))]
  }
  function frog([c,d,trim],pose,mama=false) {
    const sit=pose==='', fly=pose==='_tobu', joy=pose==='_a'
    const legs = sit ? pair(
      p('M42 82C22 68 6 86 21 102C5 106 13 117 24 117H47L50 100Z',d)
      +e(25,89,5,4,c)) : pair(
      p(fly?'M44 80L25 104C14 100 12 109 19 112Q17 121 28 117L55 94Z':
        'M38 84L36 105Q17 105 22 114Q24 118 48 117L55 91Z',c))
    const belly = e(60,sit?87:80,29,sit?27:26,c,ink)+e(60,sit?93:87,21,sit?18:16,'#fff6c7')
    const arms = pair(p(mama&&!joy?
      'M42 76Q27 78 16 70C10 60 4 63 8 72C-1 73 2 80 9 80C5 88 13 91 18 85Q29 92 43 90Z':
      fly?'M43 66C25 60 18 42 14 24C22 16 16 11 12 16C10 6 3 9 5 18Q-1 21 5 28C6 52 15 76 36 84C49 89 55 70 43 66Z':
      'M39 75Q24 74 14 58Q19 47 11 50C6 41 1 48 5 55C-1 56 4 64 8 65Q15 84 37 91Z',c))
    const hands = pair(p('M35 81Q31 91 36 103C26 109 32 117 39 114Q45 121 49 114C57 118 60 109 51 104L49 88',c))
    const face = p('M16 47C10 24 30 6 49 20Q60 17 71 20C90 6 110 24 104 47C120 77 79 78 60 78S0 77 16 47Z',c)
      +flat('M17 57Q24 73 60 72Q96 73 103 57Q102 76 60 76Q18 76 17 57',d)
      +pair(e(35,36,15.6,16.5,'#fffef6',ink,3)
        +(joy?p('M26 39Q34 24 44 39','none',ink,4.5):e(37,37,8.5,11,ink)+e(34,33,3.4,3.6,'white'))
        +e(29,59,9,5,'#ff8985')+e(55,47,1.6,2,ink)
        +(mama?p('M22 26l-4-4M28 21l-2-5','none',ink,3):''))
      +(sit?p('M43 56Q60 72 77 56','none',ink,3.8):
        p('M43 55Q60 59 77 55C73 76 47 76 43 55Z','#863d50',ink,3)+flat('M50 64Q60 58 70 64Q60 74 50 64','#ff9096'))
      +trim
    const body = legs+(sit&&!mama?'':arms)+belly+(sit&&!mama?hands:'')+
      (sit?face:at(6,0,.9,face))+(mama?at(60,83,.73,bow):'')
    return mama?svg(160,160,at(0,0,4/3,body)):svg(120,120,body)
  }
  const mother=['#94df83','#65c98a',at(59,15,1,flower(0,0,1.1,'#fffdf5'))]
  const children={}
  for(const [id,colors] of Object.entries(kids))
    for(const pose of ['','_tobu','_a']) children['kaeru/'+id+pose]=frog(colors,pose)
  window.ART = Object.assign(window.ART || {}, {
    'kaeru/bg':svg(375,667,pond),
    'kaeru/bg_goal':svg(375,667,goal+goalShadows),
    'kaeru/ha':svg(100,32,pad),
    'kaeru/ha_oki':svg(250,64,big),
    'kaeru/kaasan':frog(mother,'',true),
    'kaeru/kaasan_a':frog(mother,'_a',true),
    ...children
  })
})()



;(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,w=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const flat = (d,c) => p(d,c,'none')
  const e = (x,y,a,b,c,s='none',w=4) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const at = (x,y,k,b,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`
  const pair = b => b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`
  const bow = p('M0 0Q-19-17-16 1T0 6Q18 19 16 1T0 0Z','#ff617b',ink,3)+e(0,3,5,5,'#ffbd94',ink,3)
  const kids = {
    midori:['#80dc65','#48b873',at(59,18,1,p('M0 0Q-17 1-19-12Q-6-15 0-4Q4-17 18-15Q18-2 0 0Z','#36bd86',ink,3))],
    kiiro:['#ffda56','#ffad49',at(59,17,1,p('M-14 0Q-14-16 1-14Q15-14 15 0Z','#59bbf1',ink,3)+p('M-16 0H20','none',ink,5))],
    momo:['#ffa8be','#f27d9a',at(87,15,.94,bow,19)],
    sora:['#7ddaf8','#48b6e0',at(36,17,1,p('M0-14L5-6L15-5L8 2L9 12L0 8L-10 12L-8 2L-15-5L-5-6Z','#ffdc58',ink,3),-14)],
    mikan:['#ffac51','#f58349',at(59,17,1,p('M-15 0Q-16-12-2-12L8-11Q19-9 14 0Z','#ff795e',ink,3)+p('M0-12l3-3','none',ink,3))]
  }
  function startled([c,d,trim]) {
    const legs = pair(
      p('M42 82C22 68 6 86 21 102C5 106 13 117 24 117H47L50 100Z',d)
      +e(25,89,5,4,c))
    const belly = e(60,87,29,27,c,ink)+e(60,93,21,18,'#fff6c7')
    const arms = p('M39 74Q17 63 14 31C22 24 18 17 12 22C11 12 4 13 5 23C0 24 2 31 5 34Q5 69 33 87Z',c)
      +p('M81 75Q101 67 106 43C99 36 103 29 109 34C110 24 117 26 115 36C121 38 117 45 115 46Q111 73 87 87Z',c)
    const face = p('M16 47C10 24 30 6 49 20Q60 17 71 20C90 6 110 24 104 47C120 77 79 78 60 78S0 77 16 47Z',c)
      +flat('M17 57Q24 73 60 72Q96 73 103 57Q102 76 60 76Q18 76 17 57',d)
      +pair(e(35,37,15.5,15.5,'#fffef6',ink,3)
        +e(37,38,4.7,5.4,ink)+e(35.5,36,1.7,1.8,'white')
        +p('M26 29Q34 28 40 22','none',ink,3.5)
        +e(29,59,9,5,'#ff8985')+e(55,47,1.6,2,ink))
      +p('M44 65C44 60 49 52 56 56Q60 59 64 56C71 52 76 60 76 65Q75 71 68 69Q60 67 52 69Q45 71 44 65Z','#863d50',ink,3.4)
      +flat('M49 66Q54 60 60 63Q66 60 71 66Q60 64 49 66Z','#ff9096')
      +trim
      +p('M60 24C58 28 54 32 55 36C56 42 65 41 65 35Q65 31 60 24Z','#77e1ff',ink,2.4)
      +e(58.5,34.5,1.4,2,'white')
    return svg(120,120,legs+arms+belly+face)
  }
  const poses = {}
  for(const [id,colors] of Object.entries(kids)) poses['kaeru/'+id+'_b']=startled(colors)
  window.ART = Object.assign(window.ART || {}, poses)
})()
