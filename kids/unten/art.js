(() => {
  const ink = '#293953', cream = '#fff9df'
  const svg = (w,h,b,l=3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`
  const at = (x,y,b,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const path = (d,c='none',k=ink,l=3) => `<path d="${d}" fill="${c}" stroke="${k}" stroke-width="${l}"/>`
  const flat = (d,c) => path(d,c,'none')
  const box = (x,y,w,h,r,c,k='none',l=3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${k}" stroke-width="${l}"/>`
  const oval = (x,y,a,b,c,k='none',l=3) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${k}" stroke-width="${l}"/>`
  const dot = (x,y,r,c,k,l) => oval(x,y,r,r,c,k,l)
  const many = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')
  const flower = (x,y,s,c) => at(x,y,many(5,i=>dot(5*Math.sin(i*1.257),-5*Math.cos(i*1.257),4,c))+dot(0,0,3.4,'#ffbf32'),s)
  const cloud = (x,y,s) => at(x,y,flat('M0 0C-17 0-16-21 2-20C4-47 40-51 48-27C61-35 76-26 75-14C94-15 93 0 80 0Z','#fffff7'),s)
  const sky = box(0,0,375,667,0,'#a2e4fb')+
    dot(133,78,35,'#c7eff6')+dot(133,78,27,'#ffe276')+
    cloud(48,121,1.07)+cloud(246,147,.68)+cloud(310,111,1.18)+cloud(-35,174,.76)+
    path('M192 103q7-3 12 5q4-9 12-9M225 84q5-2 9 4q3-7 9-7','none','#549ab9',2.6)+
    flat('M0 228Q42 161 97 211C151 258 165 135 222 174S293 232 325 197Q350 172 375 190V310H0Z','#79c7da')+
    flat('M172 189Q204 148 234 183L246 193Q233 202 220 192Q210 208 196 193Q183 201 172 189','#e7fcff')
  const tree = (x,y,s,c='#50bc86') => at(x,y,
    box(-3,-27,6,27,2,'#976b53')+flat('M0-12C-26-12-17-35-13-39C-11-62 10-65 13-40C24-26 16-11 0-12',c)+
    path('M-9-34q1-10 7-14','none','#afe480',4)+path('M0-9v-15m0 7 6-5','none','#78634d',2.4),s)
  const oka = svg(375,120,flat('M0 55C65 55 70 13 126 13S212 88 261 60S331 55 375 55V120H0Z','#79ce91')+
    flat('M0 84C66 84 105 102 182 67S271 33 317 66Q341 84 375 84V120H0Z','#a7db77')+
    tree(69,81,.75)+tree(86,84,.51)+tree(265,74,.85)+tree(336,97,.65))
  const home = (x,y,s,c) => at(x,y,box(-23,-37,46,37,3,'#fff2cd','#997966',2)+
    box(10,-54,8,20,1,'#f5c793','#997966',2)+path('M-29-34L-4-58Q0-62 4-58L29-34Z',c,'#88635c',2)+
    box(-15,-26,13,13,2,'#88d5de','#bc9270',2)+box(6,-24,12,24,4,'#c78a5d')+dot(0,-44,4,cream),s)
  const machi = svg(375,120,home(54,113,.78,'#ff9075')+tree(24,118,.76)+tree(87,119,1.07)+
    home(247,109,1.03,'#60b4d3')+home(289,115,.7,'#ffa751')+tree(215,117,.84)+tree(318,119,.6))
  const grass = box(0,300,375,367,0,'#bfe77b')+
    many(16,i=>at(8+i*24,312+(i*37)%73,path('M-4-4L0 0L4-6','none','#86c662',2.6)))+
    many(9,i=>flower(12+i*44,326+(i*17)%57,.52,i%2?'#fffef7':'#ffe86e'))
  const track = box(0,392,375,33,0,'#ae9e93')+
    many(10,i=>box(i*40-6,399,24,22,3,'#876255','#634f50',2))+
    box(-2,402,379,8,1,'#76869a',ink,2)+box(0,403,375,3,0,'#cfdfeb')
  const clock = dot(0,0,22,cream,ink,3)+many(12,i=>dot(17*Math.sin(i*Math.PI/6),17*Math.cos(i*Math.PI/6),i%3?1:1.8,ink))+
    path('M-8-5L0 0L6-11')+dot(0,0,3,'#ff6857')
  const eki = svg(300,190,
    pair(box(28,27,14,123,2,'#ffda90',ink)+path('M39 68L72 34H39Z','#efaf62')+
      box(24,125,22,23,3,'#7cb8b8',ink),300)+
    box(9,24,282,14,4,'#bc6653',ink)+path('M3 29L21 5H279L297 29Z','#ff785a')+
    many(13,i=>path(`M${29+i*20} 10l${(i-6)*.9} 13`,'none','#ffaf76',3))+
    box(3,148,294,40,3,'#b0adb0',ink)+path('M7 173H293M44 161V173M122 161V173M200 161V173M256 173V186M78 173V186','none','#888997',2)+
    box(2,148,296,13,3,'#ffe39b',ink)+many(18,i=>box(9+i*16,152,9,4,1,'#efa948')))
  const bed = (x,y,s) => at(x,y,
    flat('M-48 0Q-57-26-32-25Q-21-50-5-32Q17-63 30-29Q56-31 48 0Z','#4eb985')+
    many(8,i=>flower(-41+i*11,-10-(i*13)%22,.83,['#ff7d85','#fffef0','#ffe978'][i%3])),s)
  const goal = sky+grass+box(0,330,375,337,0,'#ffe6b3')+
    many(6,i=>path(`M0 ${355+i*58}h375m${-345+(i%2)*56} 0v50m112-50v50m112-50v50`,'none','#f7d69d',2))+
    box(48,163,279,136,6,'#fff0c3','#91634d')+
    pair(box(69,183,45,87,21,'#92d9e3','#876659')+path('M91 185v74M70 213h42','none',cream,5),375)+
    box(133,148,109,133,54,'#679eaf','#91634d')+
    path('M27 176L61 132H131L187 96L244 132H314L348 176H240L187 144L135 176Z','#fa735d','#864c46')+
    path('M51 161L68 141H133L187 106L240 141H307','none','#ffab73',5)+at(187,144,clock,1.25)+
    pair(path('M0 147Q74 219 163 164','none','#745549',2)+many(7,i=>{
      const x=9+22*i,y=147+.94*x-.0051*x*x
      return at(x,y,flat('M-9 0L0 19L9 0Z',['#ffca44','#f55b6f','#11b9ae'][i%3]))
    }),375)+
    bed(27,330,1.18)+bed(348,330,1.18)+oval(187,331,132,8,'#daa977')+
    [83,187,292].map(x=>oval(x,424,34,6,'#e8bb83')).join('')+
    pair(bed(11,528,1.24)+bed(7,667,1.65)+bed(78,667,.94),375)
  const train = (paint,shade,glint) => {
    // Leave the full 46 by 44 opening inside each rim.
    const holes = [52,116,180].map(x=>`M${x-14.5} 20.5h29q10 0 10 10v27q0 10-10 10h-29q-10 0-10-10v-27q0-10 10-10Z`).join('')
    const shell = 'M17 10H207Q223 10 230 26L246 66Q249 75 247 89Q246 98 236 98H14Q4 98 4 88V24Q4 10 17 10Z'
    const wheel = x=>dot(x,102,14.5,'#46546b',ink)+dot(x,102,8,'#98b0c5',ink,2)+dot(x,102,3,cream)
    return svg(250,118,
      box(22,90,202,15,6,'#59647b',ink)+[40,77,169,206].map(wheel).join('')+
      box(28,3,47,12,5,'#c7d8de',ink)+box(142,3,46,12,5,'#c7d8de',ink)+
      `<path d="${shell}${holes}" fill-rule="evenodd" fill="${paint}"/>`+
      path('M14 16H207Q218 16 223 23','none',glint,4)+
      flat('M6 73H246V84H6Z',cream)+flat('M6 88H247Q245 97 236 97H15Q6 97 6 88',shade)+
      path('M211 26Q211 21 217 23Q222 24 225 32L237 62Q238 66 233 66H216Q211 66 211 61Z','#72cce5')+
      flat('M214 30L222 45L214 53ZM214 59L226 48L229 55L220 63H214Z','#cdf6ff')+
      path(shell+holes)+box(9,53,10,15,4,'#ffdb6e',ink,2.4)+
      box(229,72,17,12,6,'#ffdf56',ink,2.5)+dot(239,77,3,cream)+
      path('M16 90H37M199 90H220','none',shade,3)+
      dot(116,79,9,cream,ink,2)+flat('M116 71L118 76L124 77L120 81L121 86L116 83L111 86L112 81L108 77L114 76Z','#ffb321'))
  }
  const gauge = (x,angle) => at(x,98,dot(0,3,33,'#4d8898')+dot(0,0,32,'#b7dce3','#34546b')+
    dot(0,0,26,'#fff9df','#547381',2)+path('M-19 0A19 19 0 0 1 9-17','none','#58c7aa',5)+
    path('M14-13Q19-8 19 0','none','#ff9776',5)+
    `<g transform="rotate(${angle})">${path('M0 4V-17','none','#405570',3.5)}</g>`+
    dot(0,0,5,'#405570')+box(-9,11,18,4,2,'#a4c2c8'))
  const dai = svg(375,242,box(-3,2,381,255,18,'#6fb9cd',ink,4)+
    box(0,7,375,9,4,'#b4e6ed')+box(0,222,375,20,0,'#549bb5')+
    pair(dot(28,32,6,'#aedbe5','#457a95',2)+path('M26 34l4-4','none','#457a95',2)+
      many(3,i=>box(57,160+11*i,40,5,2.5,'#5194ad')),375)+gauge(78,-39)+gauge(297,43)+
    box(131,21,112,189,33,'#4987a1')+box(131,18,112,188,33,'#c2e3e8','#355673')+
    box(137,24,100,176,28,'#ebf6ec')+
    pair(many(7,i=>box(147,49+20*i,i%3?9:15,4,2,'#7eacb9')),374)+
    box(173,35,28,152,14,'#83afbd')+box(177,37,20,148,10,'#344861',ink)+box(182,41,5,139,2.5,'#23344c'))
  const grip = svg(104,56,box(2,2,100,52,25,'#cc3646',ink,4)+
    box(4,4,96,42,21,'#ff544e')+path('M13 22Q16 11 30 11H64','none','#ffaaa0',6)+
    path('M21 15L29 13H41','none','#fff6df',3)+dot(76,11,3,'#ffaaa0'))
  const animals = {
    kuma:['#c78a53','#ffd251','#ed6a50'],
    usagi:['#fff9ee','#fa7586','#46bdbb'],
    zou:['#91c7ec','#36b7ab','#ffad38'],
    neko:['#ffb755','#61bde5','#f16955'],
    saru:['#aa704a','#f7794f','#ffd451'],
    buta:['#ffafba','#a48aec','#ffcd46']
  }
  const animal = (id,happy) => {
    const [fur,shirt,bag] = animals[id]
    const is = name=>name===id
    const ears = {
      kuma:dot(34,23,13,fur,ink,3.6)+dot(34,23,7,'#855034'),
      usagi:path('M37 33C26 8 41-4 50 26L51 34Z',fur,ink,3.6)+path('M41 15L45 26','none','#ffabb4',5),
      zou:oval(28,44,16,23,fur,ink,3.6)+oval(26,45,9,15,'#c8e5ff'),
      neko:path('M27 42L29 14Q30 8 35 12L53 25Z',fur,ink,3.6)+flat('M34 18L34 33L45 26Z','#ff8c79'),
      saru:dot(25,46,13,fur,ink,3.6)+dot(25,46,7,'#ffc897'),
      buta:path('M30 36Q11 13 27 13Q43 12 47 24Z','#ed889c',ink,3.6)
    }
    const head = is('usagi')?'M26 50Q26 25 60 25T94 50Q94 72 60 72T26 50Z':
      'M25 46C25 25 40 16 60 16S95 25 95 46Q95 72 60 72T25 46Z'
    const face = is('saru')?flat('M60 35C46 20 29 36 36 49Q24 67 60 70Q96 67 84 49C91 36 74 20 60 35','#ffe0b1'):
      is('neko')?pair(path('M30 51l-12-3m12 8-11 3','none',ink,2.6))+path('M54 21l1 6m10-6-1 6','none','#cd722c',4):
      is('kuma')?oval(60,56,17,12,'#ffe4b5'):''
    const eyes = pair((happy?path('M39 45Q45 34 51 45','none',ink,4):
      oval(45,43,4.3,5.6,ink)+dot(44,41,1.5,'white'))+
      oval(37,53,6,3.7,is('buta')?'#fa7189':'#ff9283'))
    const smile = happy?path('M52 55Q60 57 68 55Q67 65 60 65T52 55Z','#ed6666',ink,2.6):
      path('M54 56Q60 63 66 56','none',ink,2.8)
    const muzzle = is('zou')?path('M53 51C53 79 80 78 80 61Q79 56 73 59Q65 65 66 51',fur,ink,3)+
      path('M55 56h5m-3 5h4','none','#527ca0',2):
      is('buta')?path('M55 62Q60 67 65 62','none',ink,2.5)+oval(60,53,11,7,'#ff8295',ink,2.5)+pair(oval(56,53,1.6,3,ink)):
      oval(60,50,is('kuma')?6:4,3.3,ink)+smile
    const arms = happy?'M39 80Q27 79 19 63C13 52 1 60 7 72Q18 95 37 98':
      'M38 78Q25 81 23 100C22 111 36 112 37 100L42 91'
    return svg(120,140,
      pair(path('M38 108L37 122C24 130 33 139 45 138Q57 138 56 130L57 110Z',fur,ink,3.6))+
      pair(path(arms,fur,ink,3.6))+
      path('M43 68Q31 80 31 111Q32 121 60 121T89 111Q89 80 77 68Z',shirt,ink,3.6)+
      path('M35 107Q60 114 85 107','none',cream,5)+
      path('M44 68Q55 93 83 99','none',ink,7)+path('M44 68Q55 93 83 99','none','#ab6146',3.6)+
      box(64,94,30,24,7,bag,ink)+path('M65 101Q79 110 93 101','none',ink,2.4)+dot(79,106,3,cream,ink,1.6)+
      pair(ears[id])+path(head,fur,ink,3.6)+face+eyes+muzzle,3.6)
  }
  window.ART = Object.assign(window.ART || {}, {
    'unten/bg':svg(375,667,sky+grass+track),
    'unten/bg_goal':svg(375,667,goal),
    'unten/oka':oka, 'unten/machi':machi, 'unten/eki':eki,
    'unten/aka':train('#f45049','#bf3745','#ff9b7f'),
    'unten/ao':train('#268cec','#2352af','#70d8ff'),
    'unten/midori':train('#19b784','#107b72','#80edbc'),
    'unten/dai':dai, 'unten/nigiri':grip,
    ...Object.fromEntries(Object.keys(animals).flatMap(id=>[
      ['unten/'+id,animal(id,false)],['unten/'+id+'_a',animal(id,true)]
    ]))
  })
})()
