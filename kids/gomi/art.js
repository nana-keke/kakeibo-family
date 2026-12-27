(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const e = (x,y,r,c,h=r,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const box = (x,y,w,h,r,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const row = (xs,draw) => xs.map(draw).join('')
  const eyes = row([-10,10],x=>e(x,0,4,ink,5)+e(x-1,-2,1.4,'white')+e(x*1.8,8,5,'#ff9187',3))
  const smile = eyes+p('M-5 7Q0 14 5 7')
  const yellow = '#ffcf47', teal = '#40c8b2'
  function street(done) {
    const tree = box(-5,0,10,72,4,'#bb966c')+e(0,-6,31,'#82ce88',46)+e(-9,-19,17,'#a7df8e',23)
    const house = (roof) => box(-49,0,98,98,4,'#fff3d7')+
      p('M-58 6L-10 -40Q0 -49 10 -40L58 6Z',roof)+
      row([-25,23],x=>box(x-11,21,22,26,3,'#ace1ee')+p(`M${x} 22v24`))+
      box(-12,60,24,38,5,'#d9aa85')
    const bloom = row([0,72,144,216,288],a=>`<g transform="rotate(${a})">${e(0,-6,4,'#ff8193',5)}</g>`)+e(0,0,4,yellow)
    const shine = p('M0 -15Q2 -2 12 0Q2 2 0 15Q-2 2 -12 0Q-2 -2 0 -15Z','#fffcec')
    return svg(375,667,box(0,0,375,667,0,'#bdeaff','none')+e(260,87,36,'#fff6b6')+
      row([80,310],(x,i)=>at(x,99+i*49,e(-25,0,26,'white',11)+e(0,-8,23,'white')+e(24,0,26,'white',11)))+
      e(182,330,300,'#b3e39e',130)+
      '<g stroke="#799696" stroke-width="2">'+at(185,190,house('#8fbce2'),.84)+at(47,204,house('#ffab88'))+at(322,198,house('#ef9990'))+
      at(114,235,tree)+at(251,220,tree,1.2)+'</g>'+
      row([0,53,108,164,220,275,330,380],x=>e(x,309,42,'#77c88c',32))+
      box(0,330,375,337,0,'#ffe6bc','none')+box(0,348,375,113,0,'#b0c3d0','none')+
      p('M0 330H375M0 348H375M0 461H375M0 472H375M0 583H375M0 652H375')+
      row([20,120,220,320],x=>box(x,445,51,5,2,'#fffbe9','none'))+
      (done?row([42,70,113,245,287,327],(x,i)=>at(x,300-i%2*10,bloom))+
        row([65,127,210,302],(x,i)=>at(x,130+i%2*26,shine)):row([78,187,296],x=>e(x,562,40,'#edca98',7))),1.4)
  }
  const wheel = e(0,0,29,'#40506a',29,ink)+e(0,0,18,'#cedce5',18,ink)+e(0,0,8,'#8299b2',8,ink)+p('M-18 -13Q-12 -22 0 -22')
  const bear = row([-21,21],x=>e(x,-20,10,'#bd7843',10,ink)+e(x,-20,5,'#ffba89'))+
    e(0,0,30,'#eaa05c',27,ink)+e(0,10,12,'#fff1cf',10)+eyes+e(0,6,5,ink,3)+p('M-5 12Q0 17 5 12')
  const truck = e(150,218,135,'#293953',8).replace('ellipse ','ellipse opacity=".12" ')+
    box(36,159,250,32,9,'#586e89')+
    p('M192 175V72Q192 57 206 57H249Q264 57 269 73L289 128V178Z',yellow)+
    p('M204 133V79Q204 71 212 71H248Q254 71 258 81L276 133Z','#b7eeff')+
    at(236,104,bear,.93)+p('M204 134H279L289 141V177H204Z',yellow)+
    box(257,144,32,16,6,'#fff9d1')+box(263,169,33,16,6,'#e2edf4')+
    box(216,42,26,15,6,'#ff814d')+
    p('M7 177V91L34 35Q40 20 59 20H174Q193 20 193 40V179Z',teal)+
    p('M16 85L41 36Q45 28 60 28H173Q184 28 184 40V47H53L34 85Z','#91ebce')+
    box(4,90,72,90,8,'#667281')+box(9,95,62,80,5,'#414956')+
    box(86,59,13,94,6,'#83e6c9')+box(112,59,13,94,6,'#83e6c9')+
    box(139,45,43,111,11,'#219e99')+box(144,111,34,40,7,'#ffe181')+
    box(4,181,37,12,5,'#ff795d')+at(78,195,wheel)+at(235,195,wheel)
  function bag(color,inside) {
    return svg(84,84,p('M36 19L28 7Q27 1 35 3L42 7Q57 -3 55 8L48 20Z',color)+
      p('M34 18Q4 32 4 57Q4 79 42 79Q80 79 80 57Q80 33 50 18Z',color)+
      inside+box(31,14,22,7,3,yellow)+
      '<g stroke="white" stroke-width="4">'+p('M15 44Q18 37 25 33')+'</g>'+at(42,52,smile,.88))
  }
  function worker(dog) {
    const fur = dog?'#ffca7d':'#ae704e'
    return svg(90,120,
      row([34,60],x=>box(x-10,95,20,20,8,'#38577a'))+
      p('M31 68Q9 72 10 45L20 41Q22 58 37 54M64 64Q82 66 82 90H70L59 79',teal)+
      p('M9 51Q1 44 2 32Q3 26 8 29Q10 17 16 24L18 32Q27 27 24 38L19 49Z','white')+
      e(77,91,10,'white',10,ink)+box(22,58,49,45,15,teal)+box(23,83,47,9,3,yellow)+p('M46 70V101')+
      row([14,77],x=>e(x,43,11,fur,12,ink))+
      e(46,44,35,fur,29,ink)+
      (dog?p('M23 23Q2 23 5 54Q11 70 22 48Z M69 23Q89 23 86 54Q80 70 70 48Z','#925433')+e(46,55,16,'#fff4da',13):
      p('M46 38C22 18 9 57 31 64Q46 74 62 64C83 56 70 19 46 38Z','#ffe0b1'))+
      at(46,45,eyes+e(0,6,4,ink,3)+p('M-6 11Q0 18 6 11'))+
      p('M16 26Q18 5 45 5Q73 5 76 26Z',teal)+box(12,22,63,9,5,yellow))
  }
  window.ART = Object.assign(window.ART || {}, {
    'gomi/bg':street(false), 'gomi/bg_goal':street(true),
    'gomi/kuruma':svg(300,230,truck,4),
    'gomi/futa':svg(90,90,box(2,2,86,86,6,'#aabbc9')+box(4,4,82,25,4,yellow)+row([27,45,63],x=>p(`M${x} 42v30`))),
    'gomi/lever':svg(30,80,box(11,15,8,59,4,'#eef4fb')+e(15,15,13,'#ff5354',13,ink)+e(11,10,4,'#ffbbb0')+e(15,71,8,'#aebed1',7,ink)),
    'gomi/shiro':bag('#fffdf5',p('M23 67L31 61L41 68L54 63L63 71Q43 80 23 67','#e0e7f2')),
    'gomi/ao':bag('#82d8ff',box(23,62,38,10,5,'#51b3eb','none')+e(58,34,7,'#b9efff')),
    'gomi/ki':bag('#ffe37b',row([28,43,57],x=>e(x,66,8,'#ffb547',6))),
    'gomi/midori':bag('#8ce7ad',p('M42 73Q26 74 23 61Q36 60 42 73Q47 59 62 61Q58 74 42 73','#51bd88')),
    'gomi/inu':worker(true), 'gomi/saru':worker(false)
  })
})()
