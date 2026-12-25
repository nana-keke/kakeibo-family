(() => {
  const ink='#293953', gold='#ffce38', honey='#ec9024', ice='#deF6ff', steel='#82a9c7', white='#fffdf1'
  const svg=(body,w=46,h=46,line=2.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p=(d,c='none',s=ink,w='inherit')=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const fill=(d,c)=>p(d,c,'none')
  const e=(x,y,r,h,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const dot=(x,y,r,c,s)=>e(x,y,r,r,c,s)
  const rect=(x,y,w,h,r,c,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at=(x,y,b,k=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${b}</g>`
  const pair=(b,w=120)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const glint=(x,y,r,c='white')=>at(x,y,fill('M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10Z',c),r/10)
  const star='M23 3Q25 3 29 15L41 16Q46 17 42 21L33 29L35 40Q35 45 31 42L23 37L13 42Q9 43 11 36L13 28L4 20Q1 16 6 16L17 15Q21 3 23 3Z'
  const coin=dot(23,23,20,honey,ink)+dot(22,21,17,gold,'#fff6a1')+
    at(11,10,p(star,honey,'#cf711c'),.48)+p('M10 18Q12 12 18 10','none','white',3)+glint(35,29,6)
  const items={
    m_kagi:p('M21 26A12 12 0 1 1 26 21L43 37L37 43L32 38L28 41L23 36L27 32Z',gold)+
      dot(14,14,5,'#fff6d9',ink)+p('M7 13Q8 7 14 7M24 23L37 36','none',white,2.6)+glint(23,11,5),
    m_coin:coin,
    m_spoon:p('M22 19C18 9 34-2 41 5S37 28 27 24L11 42C6 47-1 40 5 35Z',ice)+
      fill('M25 18Q33 22 41 10Q40 23 29 22ZM6 40L22 26L10 41Z',steel)+p('M27 14Q29 9 35 8','none','white',4)+glint(35,18,5),
    m_suzu:dot(23,8,5,'none',ink)+dot(23,25,18,gold,ink)+
      fill('M7 25Q24 42 39 22Q40 40 23 42Q10 41 7 25',honey)+p('M6 23Q23 27 40 23M18 33Q23 36 28 33M23 35V42')+
      pair(dot(17,32,3,ink),46)+p('M12 18Q14 13 20 12','none',white,3.5)+glint(32,17,5),
    m_neji:p('M9 18L19 8L42 31L43 43L31 41Z',steel)+p('M12 20L22 13M15 26L29 19M21 32L35 25M27 38L41 31','none',ink,4)+
      p('M12 20L22 13M15 26L29 19M21 32L35 25M27 38L41 31','none',ice,2)+
      p('M3 16L16 3Q19 1 22 4L26 9L9 26L3 21Q1 19 3 16Z',ice)+p('M9 10L14 15')+glint(20,8,4),
    m_ouji:p('M5 14L15 22L23 8L31 22L41 14L37 39Q23 42 9 39Z',gold)+
      pair(dot(5,13,3,gold,ink),46)+dot(23,8,4,'#ff6860',ink)+
      p('M10 34Q23 36 36 34','none','#cb7621')+p('M23 19L28 25L23 31L18 25Z','#ff5973')+glint(12,26,5)+glint(33,31,4),
    m_robot:p('M23 11V6M10 29L4 36M36 29L42 36M16 36V41M30 36V41','none',ink,6)+
      dot(23,5,3,'#ff625b',ink)+rect(11,24,24,14,4,'#4bbad3')+rect(6,10,34,17,6,ice)+
      pair(dot(16,18,3.3,ink)+dot(15,17,1,'white'),46)+rect(17,30,12,5,2,gold)+p('M11 14H20','none','white'),
    m_kuruma:p('M3 31V23Q3 19 9 19L14 11Q16 8 21 8H26Q31 8 35 20Q43 21 43 27V33H5Z','#ff6150')+
      p('M12 20L17 11H27L32 20ZM22 11V20',ice)+pair(dot(13,33,7,ink)+dot(13,33,3,ice),46)+dot(39,26,2.5,white)+p('M7 23H15','none','#ffcc9b'),
    m_hoshi:p(star,ice)+fill('M23 22L40 18L31 28L33 40L23 34L13 40Z',steel)+p('M10 19L20 18L23 10','none','white',3)+glint(27,26,7),
    m_kan:at(23,23,p('M-13-15H13V15C13 21-13 21-13 15Z',ice)+rect(-13,-10,26,22,2,'#36bcd1')+
      e(0,-15,13,4.5,steel,ink)+e(4,-15,5,2.6,ink)+p('M-7-8V8','none','#b5ffff',4)+glint(4,1,8)+dot(-1,6,1.5,white),1,18),
    x_kai:p('M14 36C9 32-2 23 5 17Q5 10 13 11Q16 4 23 7Q30 4 33 11Q41 10 41 17C48 23 36 33 32 36L33 40Q23 43 13 40Z','#ffaba6')+
      pair(p('M10 18L18 32M17 13L21 31','none','#db6471',2),46)+p('M15 36Q23 33 31 36','none','#ad5669',2),
    x_happa:p('M9 36Q1 10 41 4Q42 41 9 36Z','#7bcf59')+p('M4 42L32 14M15 30L16 20M22 24L31 23','none','#226c54',3),
    x_ball:dot(23,23,20,white,ink)+fill('M15 16Q10 5 22 4Q35 3 40 14Q27 10 15 16','#ff685f')+
      fill('M15 16Q33 15 41 29Q38 38 28 41Q32 26 15 16','#49bfeb')+fill('M15 16Q22 29 14 40Q4 35 4 23Q7 16 15 16',gold)+dot(15,16,5,white,ink),
    x_hitode:p('M17 16C21-2 26-2 30 16C48 13 48 21 33 27C42 46 33 46 23 34C11 48 5 43 13 27C-3 21 0 13 17 16Z','#ff855f')+
      pair(dot(17,22,2,ink)+dot(10,20,1.6,'#ffdf94'),46)+p('M20 26Q23 30 26 26')+dot(23,12,2,'#ffdf94')
  }
  const magnet=p('M4 89V45A42 42 0 0 1 88 45V89Q88 93 84 93H65Q61 93 61 89V45A15 15 0 0 0 31 45V89Q31 93 27 93H8Q4 93 4 89Z','#ff5058')+
    pair(fill('M24 44Q25 31 36 29Q29 35 29 45V72H24Z','#cc354a')+
      p('M4 69H31V89Q31 93 27 93H8Q4 93 4 89Z',ice)+fill('M6 85H24V71H29V89Q29 91 26 91H8Q6 91 6 89Z',steel)+
      p('M11 74V81','none','white',5)+e(29,24,5,3,'#ffa999')+e(36,17,2.8,3.6,ink),92)+
    p('M11 52V45Q11 25 26 16','none','#ffbca6',5)+p('M41 21Q46 27 51 21','none',ink,3)
  const shadow=(x,y,rx)=>e(x,y,rx,5,'#a95a3436')
  const chest=(open,rich=false)=>{
    const band=pair(rect(12,57,11,46,2,gold)+dot(17.5,93,2,'#995129'),104)
    return shadow(52,104,49)+(open?
      rect(8,5,88,57,13,gold)+rect(15,12,74,43,8,'#a1473d')+
      fill('M17 43V21Q17 14 24 14H80Q87 14 87 21V27Q46 17 17 43Z','#743446')+
      p('M12 45H92L101 65H3Z',honey)+p('M17 50H87L92 61H12Z','#512e40'):
      p('M5 63V51Q5 24 28 24H76Q99 24 99 51V63Z','#d36539')+
      p('M8 46H96','none','#944339',3)+pair(p('M12 58V49Q12 27 30 24H40Q23 30 23 50V58Z',gold),104)+
      p('M32 32H71','none','#ffa75c',5))+
      (rich?at(7,31,coin,.74)+at(57,29,coin,.84)+at(30,14,items.m_ouji,.98)+
        p('M18 52L26 44H41L49 52L33 67Z','#39e3d8')+p('M56 56L65 46H79L87 56L72 70Z','#ff6b99')+
        at(38,39,coin,.65):'')+
      rect(6,62,92,42,6,'#c45a35')+rect(9,68,86,25,3,'#ee8441','none')+
      p('M10 84H94','none','#a24b31',3)+band+rect(3,59,98,11,3,gold)+
      p('M9 63H94','none','#fff69e',2)+rect(39,56,26,28,6,gold)+dot(52,67,5,ink)+fill('M50 68L48 77H56L54 68Z',ink)+
      (rich?Array.from({length:8},(_,i)=>dot(70+i*3.7,55+19*Math.sin(i*.44),3.8,white,'#90576a')).join(''):'')
  }
  const eye=(x,y,joy)=>joy?p(`M${x-6} ${y+2}q6-11 12 0`,'none',ink,4.6):
    e(x,y,5.2,7,ink)+dot(x-1.4,y-2.6,1.9,'white')
  const smile=(y,joy)=>at(60,y,joy?p('M-11 0Q0 3 11 0Q10 15 0 15Q-10 15-11 0Z',ink)+e(0,10,6,3.8,'#ff8593'):
    p('M-8 0Q0 11 8 0'))
  const cheeks=y=>pair(e(30,y,8,5,'#ff9790'))
  const crab=joy=>pair(p('M35 99Q10 104 10 117M39 108Q17 117 23 130M46 110L41 132','none',ink,11)+
      p('M35 99Q10 104 10 117M39 108Q17 117 23 130M46 110L41 132','none','#fa664b',4)+
      at(24,86,p('M5 7Q-9 4-9-17','none',ink,12)+p('M5 7Q-9 4-9-17','none','#ff7754',5)+
        p('M-10-12C-24-14-26-36-14-42L-7-29L1-43C16-34 10-12-10-12Z','#ff654a')+dot(-14,-23,3,'#ffb989'),1,joy?6:-8))+
    e(60,89,39,32,'#ff704e',ink)+pair(dot(42,58,15,white,ink)+eye(42,58,joy))+
    cheeks(86)+smile(84,joy)+p('M47 111Q60 116 73 111','none','#ffb884',4)
  const animal=(id,joy)=>{
    const base=shadow(60,134,43)
    if(id==='kani')return base+crab(joy)
    const bunny=id==='usagi',cat=id==='neko',bear=id==='kuma',bird=id==='penguin',turtle=id==='kame'
    const color=bird?'#417396':turtle?'#87d783':cat?'#ffb554':bear?'#b97952':white
    const ears=bunny?pair(p('M31 51C7-6 46-17 49 44Z',white)+e(35,26,5,15,'#ffabae')):
      cat?pair(p('M19 53L17 17Q18 11 25 14L50 33Z',color)+fill('M24 40L23 22L39 33Z','#ff897a')):
      bear?pair(dot(29,34,17,color,ink)+dot(29,34,9,'#ffbf96')):''
    const body=(turtle?e(60,98,40,33,'#36896c',ink):'')+
      pair(at(33,94,p('M6-9C-12-11-34 13-23 20Q-9 28 9 6Z',color),1,joy?82:7))+
      e(60,98,31,34,color,ink)+e(60,105,23,23,turtle?'#ffe98c':'#fff2d9')+
      (turtle?p('M42 103H78M60 103V119','none','#d9ac57',3):'')+
      pair(e(41,128,15,9,bird?'#ffa52e':color,ink))
    const head=ears+e(60,61,45,38,color,ink)+
      (bird?fill('M60 48C35 19 9 70 35 86Q60 104 85 86C111 70 85 19 60 48',white):
       cat?fill('M48 27Q49 44 60 50Q71 44 72 27Q60 24 48 27',white)+pair(p('M22 73L10 70M23 79L12 82','none',ink,3)):
       bear?e(60,76,21,16,'#ffe3b6'):turtle?pair(dot(41,40,4,'#53b373')+dot(50,35,3,'#53b373')):'')+
      pair(eye(41,60,joy))+cheeks(73)+
      (bird?p(joy?'M46 70Q60 61 74 70Q60 94 46 70Z':'M46 70Q60 60 74 70Q60 82 46 70Z','#ffb433')+(joy?p('M49 71Q60 75 71 71'):''):
        (turtle?'':e(60,66,bear?7:4.5,bear?5:3.4,bunny?'#ee7986':ink))+smile(73,joy))
    return base+body+(cat||bunny||bear?rect(36,90,48,13,6,bunny?'#ff7796':cat?'#39bdb4':'#60b9eb')+dot(60,102,6,gold,ink):'')+head
  }
  const beach=goal=>{
    const cloud=fill('M0 0C-15-2-10-18 5-16C10-40 42-38 45-19C56-24 67-17 68-10C86-11 89 0 75 0Z',goal?'#ffe2af':'#fffdf2')
    const foam='M-8 163Q30 151 67 165T148 167T229 164T310 166T390 162'
    let scene=rect(0,0,375,667,0,goal?'#ffd28d':'#ffe5aa','none')+
      rect(0,0,375,125,0,goal?'#ff9983':'#87dcf8','none')+
      fill('M0 80Q165 41 375 76V130H0Z',goal?'#ffba76':'#b0edff')+
      dot(188,goal?105:62,goal?58:31,goal?'#ffda85':'#fff3ae')+
      dot(188,goal?105:62,goal?48:25,'#fff8c0')+
      at(50,77,cloud,.97)+at(253,59,cloud,.8)+at(285,91,cloud,.46)+
      p('M131 37q7-3 11 4q5-8 12-6M216 78q5-4 10 2q4-7 11-5','none',goal?'#ab6069':'#4896b8',2.7)+
      rect(0,113,375,51,0,goal?'#9789ba':'#42badd','none')+
      fill('M0 120Q35 114 76 124T155 124T229 123T310 123T385 123V166H0Z',goal?'#ce96b3':'#5fdad9')+
      fill(foam+'V140Q325 132 298 142T220 142T145 142T66 142T-8 142Z',goal?'#ffc0ab':'#97ebe0')+
      p(foam,'none',goal?'#ffebcc':'#fffef1',12)+
      p('M14 130h26m5 0h6m45-12h25m139 14h28m13-9h11m26 13h29M122 151h20m87 1h14','none',white,3)+
      p('M169 117h37m-45 7h30m8 0h14m-40 8h32m-43 7h24m6 0h25m-40 8h26','none','#fff8c5',4)+
      fill('M0 205Q85 189 177 202T375 199V667H0Z',goal?'#ffbc87':'#ffdb96')
    for(let i=0;i<47;i++){
      const x=(i*113+27)%375,y=217+(i*79)%445
      scene+=at(x,y,e(0,0,4,1.8,'#af622a38')+e(8,-3,2,1.5,'#af622a38')+e(-3,4,3,1.5,'#fff7ce95'),.65+i%4*.17)
    }
    scene+=pair(p('M-3 344Q12 330 29 339M2 351Q10 344 20 346M-4 550Q12 560 32 548','none',goal?'#ffdbac':'#ffedb7',4),375)
    if(goal){
      scene+=e(187,325,80,9,'#bc5d4936')+at(120,190,chest(true,true),1.29)+
        at(143,302,coin,.71)+at(202,311,coin,.56)+at(178,321,e(0,0,14,5,gold,ink))+
        [[109,219,12],[126,180,7],[156,175,12],[221,170,8],[260,201,14],[276,246,7],[115,277,8],[241,275,10],[185,233,9]].map(([x,y,r])=>glint(x,y,r,white)).join('')
      for(let i=0;i<16;i++)scene+=at((i%2?274:44)+(i*23)%57,178+(i*43)%104,rect(-3,-7,6,14,2,['#ec6277','#4cbca8','#fff3a0','#9570be'][i%4],'none'),1,i*39)
    }
    return svg(scene,375,667,3)
  }
  const art={
    'jishaku/bg':beach(false),'jishaku/bg_goal':beach(true),
    'jishaku/jishaku':svg(magnet,92,96,4),
    'jishaku/hako_0':svg(chest(false),104,110,3.4),
    'jishaku/hako':svg(chest(true),104,110,3.4)
  }
  for(const [name,body] of Object.entries(items))art['jishaku/'+name]=svg(body)
  for(const name of ['kani','penguin','kame','usagi','neko','kuma']){
    for(const joy of [false,true])art['jishaku/'+name+(joy?'_a':'')]=svg(animal(name,joy),120,140,4)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
