(() => {
  const ink = '#293953', white = '#fffdf2', pink = '#ff9294'
  const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,w=3.6) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const e = (x,y,r,h,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1,a=0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${b}</g>`
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const flower = c => [0,72,144,216,288].map(a=>at(0,0,e(0,-7,5,6,c),1,a)).join('')+e(0,0,4,4,'#ffbc41')
  const park = e(185,150,520,550,'#bdefff')+e(87,127,46,13,white)+e(78,118,20,16,white)+e(295,165,55,13,white)+e(306,154,23,17,white)+
    e(184,451,510,237,'#bde78d')+pair(p('M25 245L30 155H42L48 245Z','#ca9767','none')+e(35,145,58,61,'#82cf99')+e(10,127,43,45,'#a5e294')+e(55,166,8,5,'#b1e89b'),375)+
    pair(at(82,238,flower(white),.58)+at(107,230,flower(pink),.45),375)
  const bg = park+pair(p('M0 70H19V262H0','#ffcc72','#b77850',3),375)+
    Array.from({length:9},(_,i)=>at(i*45-15,0,p('M0 -3H45V78C45 108 0 108 0 78Z',i%2?white:'#ff837b','#bc6358',2.5)+p('M7 76Q9 87 19 87','none',i%2?'#ffe6ae':'#ffb5a1',4))).join('')+
    p('M-5 262H380V670H-5Z','#ffda9d','#bd8051')+
    [322,415,541,650].map(y=>at(0,y,p('M0 0H375','none','#efb877',3)+p('M0 4H375','none','#ffedbd',3)+p('M4 -19Q44 -26 75 -20M302 -12Q333 -17 383 -14','none','#f4c486',3))).join('')+
    p('M0 262H375V280H0','#fff1bc','#c98b5c',3)+e(187,434,136,134,'#dcaa73')
  const balloon = c => p('M0 34C-29 92 25 95 3 154','none','#699b9e',2)+p('M0 31L-5 40H6Z',c)+p('M0 34C-26 30 -43 -32 0 -34C43 -32 26 30 0 34Z',c)+e(-12,-14,5,9,white)
  const goal = park+e(185,633,470,343,'#95db91')+e(187,418,92,11,'#72c58a')+
    pair(at(50,323,flower(white))+at(73,386,flower('#ff848c'),1.3)+at(24,410,flower('#ffdf77'))+at(93,448,flower(white),.8),375)+
    at(77,152,balloon('#ff8299'),1.1,-14)+at(300,174,balloon('#ffc54b'),1,13)+at(238,85,balloon('#55d6c7'),.8,8)
  const plate = e(135,135,133,133,'#bac7d1',ink)+e(135,135,125,125,'#454959',ink)+p('M26 98A115 115 0 0 1 111 23M125 21L137 20','none','#626878',5)
  const berry = p('M0 21C-8 20 -28 -12 -13 -18Q-7 -21 0 -17Q7 -21 13 -18C28 -12 8 20 0 21Z','#ff5360')+
    p('M0 14Q-19 -11 -7 -12Q0 -9 7 -12Q19 -11 0 14','#ffada0','none')+e(0,0,4,8,'#fff1ca')+pair(e(9,-6,1.5,2,'#fff5b4'),0)
  const slice = e(0,0,19,17,'#ffdc75',ink)+e(0,-2,16,13,'#fff1ab')+[0,120,240].map(a=>at(0,-2,e(0,-5,2,3,'#d89c52'),1,a)).join('')
  const swirl = p('M-35 6Q-43 -9 -27 -17Q-25 -30 -8 -30Q3 -30 5 -41Q22 -38 24 -25Q39 -21 36 -5C54 24 14 44 -12 36Q-47 32 -35 6Z',white)+
    p('M-35 6Q11 15 24 -25M36 -5Q20 30 -19 26M-27 -17Q-1 -9 9 -27','none','#eacfa9',4)
  const fruit = at(23,26,berry,1,-24)+at(65,26,berry,1,26)+at(45,60,berry,1.15,9)
  const bananas = [[24,22,-14],[63,22,16],[25,59,12],[64,59,-20]].map(([x,y,a])=>at(x,y,slice,1,a)).join('')
  const bowl = (food,c) => e(42,42,39,22,white,ink)+food+p('M3 42C5 70 22 78 42 78S79 70 81 42C78 70 6 70 3 42Z',c)+p('M16 60Q20 65 28 67','none',white,3)
  const cone = p('M6 50Q42 -10 111 43L70 151Q61 162 53 151Z','#ffcd68')+
    at(83,30,slice,1.13,27)+at(54,32,swirl,.72)+at(28,37,berry,1,-18)+at(83,51,berry,.87,19)+
    p('M6 50Q41 39 89 99L64 154Z','#ffe19a')+p('M55 86Q78 56 112 52L68 151Z','#ffbf61')+
    p('M22 82Q60 102 98 82L70 153Q60 163 50 153Z','#ff8395')+p('M29 98Q60 113 91 98','none',white,6)+at(60,123,flower(white),.94)
  const animals = {kitsune:'#ffa33e',hitsuji:'#fff8e9',penguin:'#52759a'}
  function head(id,happy) {
    const fox=id==='kitsune', wool=id==='hitsuji', c=animals[id]
    const ears=fox?pair(p('M11 52Q3 1 12 3Q28 6 44 30Z',c)+p('M16 35L14 13L31 29Z','#ffaaa0','none')):
      wool?pair(e(17,61,14,11,'#e5ad83',ink)):''
    const face=fox?p('M6 65Q29 59 60 79Q91 59 114 65Q108 100 60 103Q12 100 6 65',white,'none'):
      wool?e(60,66,41,33,'#ffdbaf',ink)+p('M27 46Q21 29 40 27Q53 12 65 24Q86 16 91 40Q84 53 70 45Q57 57 46 45Q35 52 27 46Z',white):
      p('M14 73C12 42 40 28 60 48C80 28 108 42 106 73C105 116 15 116 14 73Z',white,'none')
    return ears+e(60,61,54,43,c,ink)+
      (wool?pair(e(25,36,16,16,c)+e(44,24,16,16,c)+e(60,19,15,15,c)+e(15,78,12,14,c)): '')+
      face+pair(e(39,64,7,8,ink)+e(37,61,2.4,2.4,'white')+e(32,79,8,4.8,pink))+
      (id==='penguin'?p('M48 76Q60 65 72 76Q60 94 48 76Z','#ffb53e'):
      e(60,73,5,3.6,ink)+(happy?p('M49 79H71Q69 96 60 94Q51 95 49 79Z','#ff8187'):p('M50 80Q60 93 70 80')))
  }
  const art={'crepe/bg':svg(375,667,bg),'crepe/bg_goal':svg(375,667,goal),'crepe/teppan':svg(270,270,plate),'crepe/tsutsumi':svg(120,160,cone)}
  for(const [id,c] of Object.entries(animals)){
    const foot=id==='penguin'?'#ffbf43':c
    art['crepe/'+id]=svg(120,124,p('M21 126Q24 86 60 86Q96 86 99 126',c)+head(id,false)+pair(e(32,111,14,11,c,ink)))
    art['crepe/'+id+'_a']=svg(190,230,pair(e(65,210,21,12,foot,ink),190)+e(95,162,63,50,c,ink)+e(95,170,46,36,white)+at(17,0,head(id,true),1.3)+at(65,120,cone,.5)+pair(at(51,163,e(0,0,20,13,c,ink),1,-28),190))
  }
  for(const [id,food,color] of [['ichigo',fruit,'#ff9a98'],['banana',bananas,'#79d7ce'],['cream',at(45,46,swirl),'#acbaff']]){
    art['crepe/'+id]=svg(84,84,bowl(at(12,6,food,.67),color))
    art['crepe/'+id+'_n']=svg(90,90,food)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
