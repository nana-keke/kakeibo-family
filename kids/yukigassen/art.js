(() => {
  const ink = '#293953', white = '#fff', ice = '#c5e8fa', pink = '#ff9996'
  const svg = (w,h,body,line=3.6) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,c='none',s=ink,w) => `<path d="${d}" fill="${c}" stroke="${s}"${w?' stroke-width="'+w+'"':''}/>`
  const dot = (x,y,r,c,h=r,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const group = (t,b) => `<g transform="${t}">${b}</g>`
  const at = (x,y,b,k=1) => group(`translate(${x} ${y}) scale(${k})`,b)
  const pair = (b,x=60) => b+group(`translate(${2*x} 0) scale(-1 1)`,b)
  const eye = (x,y) => dot(x,y,4.3,ink,5.6)+dot(x-1,y-2,1.45,white)
  const laugh = (x,y,k=1) => at(x,y,path('M-10 0 Q0 3 10 0 C9 17 -8 17 -10 0Z','#863c52',ink,2.6)+path('M-6 7 Q0 3 6 7 Q0 15 -6 7','#ff8886','none'),k)
  const glint = (x,y,k,c=white) => at(x,y,path('M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9',c,'none'),k)
  const flake = c => Array.from({length:6},(_,i)=>group('rotate('+60*i+' 13 13)',path('M13 13V2 M9.8 4.5L13 7.5 16.2 4.5','none',c,2.4))).join('')
  const fir = (x,y,k,c) => at(x,y,
    dot(0,0,32,'#bbdfee',5)+path('M-5 0V-28H5V0Z','#a88c80','none')+
    [0,21,42].map((v,i)=>at(0,-v,
      path('M0 -55 Q12 -28 30 -19 Q38 -5 0 -8 Q-37 -5 -30 -19 Q-13 -29 0 -55',c,'none')+
      path('M-31 -17 Q-13 -35 -6 -56 Q0 -67 6 -56 Q14 -34 31 -17 Q31 -10 16 -15 Q4 -9 -6 -15 Q-20 -9 -31 -17',white,'none'),1-i*.18)).join(''),k)
  function field(goal) {
    return svg(375,667,
      path('M0 0H375V667H0Z','#a1def7','none')+
      dot(186,89,39,'#fff3bc')+dot(186,89,31,'#ffda7b')+
      path('M0 134Q53 93 115 135T243 123T375 125V667H0Z','#d3f2ff','none')+
      path('M0 178Q60 121 179 166T375 145V667H0Z','#f7fdff','none')+
      [[13,193,1.14],[62,186,.67],[118,177,.43],[260,177,.55],[318,190,.89],[364,194,1.27]].map(([x,y,k])=>fir(x,y,k,'#69b7bd')).join('')+
      path('M0 180Q94 205 209 183T375 186V667H0Z','#d5effc','none')+
      fir(28,224,1.3,'#40999f')+fir(337,224,1.07,'#40999f')+
      path('M0 204 Q65 199 171 222 T375 199 V667H0Z','#f4fcff','none')+
      path('M0 362Q55 393 171 384Q62 397 0 383 M375 464Q314 490 216 494Q318 501 375 486 M0 517Q67 512 165 546Q66 526 0 535 M0 636Q130 690 375 623V667H0Z','#deeffb','none')+
      Array.from({length:33},(_,i)=>dot((91*i+43)%375,(i*53+17)%169,1.6+i%3,white)).join('')+
      [[98,76],[241,43],[280,110],[141,120],[66,34]].map(([x,y])=>glint(x,y,1.1)).join('')+
      [[182,270],[63,371],[276,430],[310,520],[51,498],[196,612],[142,188]].map(([x,y])=>glint(x,y,1,'#a2d9f2')+dot(x+9,y+6,2,'#a2d9f2')).join('')+
      (goal ? dot(187,421,139,'#c6e6f7',10)+
        [[75,263],[113,212],[249,211],[301,270],[184,182],[51,304],[324,315]].map(([x,y],i)=>glint(x,y,1.6,i%2?'#ff997f':'#ffc248')+dot(x+12,y-13,3,'#59c9c6')).join('')
        :dot(88,651,49,'#c0e2f5',8)+dot(287,651,49,'#c0e2f5',8)))
  }
  const wall = svg(150,72,
    dot(75,64,74,'#c0e2f5',8)+
    path('M5 21Q2 9 22 9Q34 1 52 6Q70 0 88 6Q105 2 120 8Q144 6 145 21L147 55Q147 65 130 66Q78 72 20 66Q2 65 3 54Z',ice,'#5698c1',3)+
    path('M6 24H144V48Q138 60 119 58Q64 65 6 56Z','#e4f6ff','none')+
    path('M5 21Q2 9 22 9Q34 1 52 6Q70 0 88 6Q105 2 120 8Q144 6 145 21Q145 29 126 27Q116 38 102 29Q74 34 57 29Q44 43 31 28Q6 30 5 21Z',white,'#5698c1',3)+
    path('M16 18Q28 13 39 16 M88 16Q96 13 107 16 M19 48h10 M111 51h12','none','#b5e1f7',4)+glint(75,45,1.1))
  const ball = dot(18,18,16,ice,16,'#528eb8')+dot(16,15,13,white)+dot(23,25,2.2,'#e0f6ff')
  function target(color,hit=false) {
    return svg(80,100,
      dot(40,76,32,ice,20,ink)+dot(38,73,28,white,17)+
      path('M16 58Q40 67 64 58Q73 70 61 72Q37 77 16 70Q10 65 16 58Z',color)+dot(40,83,4,ink)+
      dot(40,44,31,ice,23,ink)+dot(39,42,29,white,20)+
      dot(20,51,6,pink,4)+dot(60,51,6,pink,4)+
      (hit ? pair(path('M21 45Q26 37 31 45'),40)+laugh(40,51,.94)
        :eye(27,44)+path('M49 45L56 41M49 45L57 46 M33 53Q40 60 49 51'))+
      path('M37 46L47 48L37 51Q33 48 37 46Z','#ff942e','#cc6427',1.4)+
      group('rotate(-8 40 28)',
        path('M14 27Q16 8 39 8Q61 8 66 27Z',color)+
        path('M25 21Q32 14 39 15','none',white,3)+
        path('M12 24Q40 20 68 24Q75 29 68 35Q41 31 12 35Q5 30 12 24Z',color)+
        path('M21 27V31 M30 26V30 M39 26V30 M48 26V30 M57 27V31','none',white,2))+
      (hit?dot(40,12,13,ice,10,ink)+dot(38,10,10,white,7):dot(39,8,6,'#fff2ad',6,ink)),3)
  }
  const red = '#fb6061', gold = '#ffcc49', teal = '#21b5ad'
  const daruma = svg(150,200,
    pair(path('M43 139L12 109 M18 115L20 101 M18 115L4 116','none','#885440',6),75)+
    dot(75,144,60,ice,50,ink)+dot(71,139,54,white,45)+
    [137,162].map(y=>dot(75,y,7,ink)+dot(73,y-2,2,white)).join('')+
    path('M101 112Q95 134 115 155L133 141Q114 129 117 107Z',red)+
    path('M109 142L124 131','none',gold,6)+
    path('M37 95Q75 105 112 94Q127 104 116 117Q78 128 34 117Q24 106 37 95Z',red)+
    path('M48 103L46 117 M65 105L64 119 M82 105L83 119 M99 103L102 117','none',gold,7)+
    dot(75,71,49,ice,38,ink)+dot(73,68,45,white,34)+
    pair(dot(43,82,10,pink,6)+path('M48 74Q55 62 62 74'),75)+laugh(75,85,1.1)+
    path('M72 73Q66 80 73 83L94 78Z','#ff952f',ink,2.7)+
    group('rotate(-9 75 45)',path('M34 46Q36 13 74 13Q110 13 116 46Z',teal)+
      path('M44 36L54 26L64 35L75 24L86 35L96 26L106 36','none',gold,5)+
      dot(75,13,10,gold,10,ink)+
      path('M32 40Q73 34 118 40Q128 49 118 57Q75 51 32 57Q21 48 32 40Z',teal)+
      path('M42 45L42 50 M55 44V49 M68 43V48 M81 43V48 M94 44V49 M107 45V50','none','#94f4df',4)),4)

  // 顔の中心を原点にして、正面と横顔で耳・模様を共用する。
  function head(id,fur,front) {
    const cat=id==='neko', fox=id==='kitsune', pig=id==='buta', bird=id==='penguin'
    const cream='#fff4d9'
    const ear = {
      kuma:dot(-28,-24,13,fur,13,ink)+dot(-28,-24,7,'#f19783'),
      usagi:path('M-26 -20C-44 -58 -12 -68 -9 -22Z',fur)+
        path('M-21 -25Q-28 -46 -23 -46Q-18 -46 -15 -25',pink,'none'),
      kitsune:path('M-34 -7Q-45 -29 -37 -45Q-17 -40 -9 -19Z',fur)+
        path('M-32 -17L-34 -36Q-24 -32 -19 -22Z',cream,'none'),
      neko:path('M-35 -7L-33 -37Q-31 -43 -9 -23Z',fur)+path('M-29 -17L-28 -31L-16 -21Z',pink,'none'),
      buta:path('M-14 -25Q-39 -46 -40 -15Q-39 -7 -32 -10L-19 -17Z','#f98b95'),
      penguin:''
    }[id]
    const x=front?0:16
    const mask = bird ? path('M-30 6C-30 -15 -12 -23 0 -10C14 -26 31 -14 31 5C31 34 -30 34 -30 6Z',white,'none')
      :fox ? path('M-37 0Q-12 -1 0 12Q14 -2 37 0Q25 30 0 27Q-28 28 -37 0',cream,'none')
      :cat ? path('M-10 -27L-8 -19M0 -28V-16M10 -27L8 -19','none','#637997',5)
      : ''
    const muzzle = pig ? dot(0,0,13,'#ff8993',9,ink)+pair(dot(-5,0,2.3,ink,4),0)
      :bird ? path('M-10 0Q-5 -9 1 -7L13 0Q1 11 -10 0Z',gold,ink,2.7)
      : (id==='kuma'?dot(0,3,15,cream,11):'')+
        dot(0,-2,cat?4:5,ink,3.6)+path('M0 0Q0 8 -7 5 M0 0Q2 8 7 4','none',ink,2.4)
    return pair(ear,0)+
      path(fox?'M-39 0Q-36 -30 0 -30Q36 -30 39 0L43 4Q29 29 0 29Q-29 29 -43 4Z':
        'M-38 1C-38 -18 -22 -31 0 -31C23 -31 38 -19 38 1C38 22 21 30 0 30C-22 30 -38 21 -38 1Z',fur)+
      (bird&&!front?at(6,0,mask,.94):mask)+
      (cat?pair(path('M-31 6L-43 3 M-30 12L-41 14','none',ink,2.5),0):'')+
      (front ? pair(dot(-24,8,7,pink,4.5)+path('M-21 0Q-15 -10 -9 0'),0)+
        at(0,5,muzzle,.8)+laugh(0,12,.86)
        :dot(-2,9,8,pink,5)+eye(x-6,-3)+at(fox||bird?32:29,6,muzzle))
  }
  function animal(id,fur,scarf,trim,pose) {
    const front=pose==='_a', thrown=pose==='_n', x=front?60:51
    const feet=id==='penguin'?gold:fur
    const mitten = (u,v,angle) => group(`translate(${u} ${v}) rotate(${angle})`,
      path('M-10 7C-20 -13 7 -23 10 -6C17 -11 21 3 9 8Z',scarf)+
      path('M-11 6H10V14H-11Z',trim,ink,3)+path('M-6 -4L-4 -7','none',white,2.8))
    const tail = {
      kitsune:path('M37 115Q4 129 3 84Q29 83 37 115Z',fur)+path('M5 86Q15 85 22 91L15 94L16 101L8 100Z',white,'none'),
      neko:path('M34 116Q9 125 9 98','none',ink,14)+path('M34 116Q9 125 9 98','none',fur,7),
      buta:path('M32 111C9 124 9 99 19 105Q23 113 6 109'),
      penguin:''
    }[id] ?? dot(22,110,10,fur,10,ink)
    const arm = (d) => path(d,'none',ink,19)+path(d,'none',fur,12)
    return svg(120,140,
      (front?'':tail+arm(thrown?'M68 97Q86 87 102 61':'M69 96L94 70'))+
      pair(dot(x-16,129,15,feet,9,ink),x)+
      dot(x,104,29,fur,25,ink)+dot(x+(front?0:8),108,17,'#fff6df',17)+
      (front?pair(arm('M39 102L17 80')+mitten(16,77,-30),60):
        path('M42 89Q25 82 10 95L17 108Q32 98 46 102Z',scarf)+path('M20 92L25 102','none',trim,5))+
      at(x,0,path('M-28 80Q0 86 28 80Q37 88 28 96Q0 103 -28 96Q-37 88 -28 80Z',scarf)+
        path('M-19 86L-20 95 M-6 88V97 M8 88V97 M21 86L22 94','none',trim,5))+
      at(x,60,group(front?'':'rotate(-9)',head(id,fur,front)))+
      (front?'':thrown ? mitten(103,53,28)+arm('M42 102Q56 110 83 87')+mitten(88,82,56)
        :at(80,28,ball)+arm('M43 103Q62 110 84 73')+mitten(89,66,35)))
  }
  const animals={}
  for (const [id,fur,scarf,trim] of [
    ['kuma','#c88a56',red,gold],['usagi','#fffaf4','#a16ce0','#ffd0ed'],
    ['penguin','#45658a',gold,'#ff8050'],['kitsune','#ff993c',teal,'#a5f6d8'],
    ['neko','#a6bdd5','#f25c87',gold],['buta','#ffbeb8','#4589e0','#a1f3f1']
  ]) {
    for (const pose of ['','_n','_a']) animals['yukigassen/'+id+pose]=animal(id,fur,scarf,trim,pose)
  }
  window.ART = Object.assign(window.ART || {}, {
    'yukigassen/bg':field(false), 'yukigassen/bg_goal':field(true),
    'yukigassen/kabe':wall, 'yukigassen/daruma':daruma,
    'yukigassen/mato_1':target(red), 'yukigassen/mato_2':target(teal),
    'yukigassen/mato_3':target('#9072e6'), 'yukigassen/mato_a':target(gold,true),
    'yukigassen/tama':svg(36,36,ball,3),
    'yukigassen/kesshou':svg(26,26,flake('#137fc5')+dot(13,13,2.8,gold,2.8,'#137fc5'),1.5),
    'yukigassen/kesshou_0':svg(26,26,flake('#a3cce3')),
    ...animals
  })
})()
