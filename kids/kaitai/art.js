(() => {
  const ink = '#293953'
  const svg = (w,h,d,t=3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round" fill="none">${d}</g></svg>`
  const p = (d,c='none',s=ink,t=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`
  const flat = (d,c) => p(d,c,'none')
  const o = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const box = (x,y,w,h,r,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,d,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${d}</g>`
  const both = (w,d) => d+`<g transform="translate(${w} 0) scale(-1 1)">${d}</g>`
  const gold='#ffca36', cream='#fff2cd', coral='#ff7462', blue='#43b8d9'
  const eye = (x,y,r) => o(x,y,r,r*1.28,ink)+o(x-.28*r,y-.48*r,.34*r,.34*r,'white')
  const cloud = flat('M0 0C-18-2-13-21 5-19C10-49 51-48 53-23Q76-29 80-12C97-12 96 0 83 0Z','#fffef4')
  const sky = box(0,0,375,667,0,'#a3e4ff','none')+
    o(190,428,560,246,'#c6f1ff')+at(24,151,cloud,.85)+at(247,119,cloud,1.23)+at(139,74,cloud,.47)
  const bush = flat('M-5 0V-27Q0-54 22-44C29-81 80-75 78-35Q106-43 110 0Z','#69c89b')
  const site = sky+flat('M0 464Q76 382 171 459Q276 360 375 414V560H0Z','#9edaca')+
    [0,43,96,149,202,255,308,361].map((x,i)=>at(x,510,
      box(0,-80,48,110,4,'#9fc8d8','none')+box(8,-92,24,15,2,'#9fc8d8','none')+
      [0,1,2].map(j=>box(8,-70+j*19,11,10,2,'#d4eced','none')+box(28,-70+j*19,11,10,2,'#d4eced','none')).join(''),[1.4,.88,1.05,.76,1,.87,1.32,1][i])).join('')+
    at(0,526,bush)+at(94,526,bush,.84)+at(182,526,bush)+at(289,526,bush,1.35)+
    box(-5,507,385,53,0,'#c7d9df','none')+
    Array.from({length:13},(_,i)=>box(i*32-8,508,6,52,2,'#a0bdcc','none')).join('')+
    box(-4,504,383,8,2,'#eff5ec','#8daaba')+
    box(0,560,375,107,0,'#ffe1a1','none')+p('M0 560H375','none','#b98c64',4)+
    o(100,561,68,6,'#d9ab73')+o(284,561,59,6,'#d9ab73')+
    [[48,593],[103,624],[269,599],[321,647],[28,654],[201,576]].map(([x,y])=>at(x,y,o(0,0,8,3,'#edc383')+o(14,-4,3,2,'#edc383'))).join('')
  const slide = o(0,0,82,6,'#83c97e')+
    p('M-25-8V-98H20L54-8M-1-8V-95M8-71H29M15-49H36M23-27H45','none','#356180',8)+
    box(-39,-114,66,21,7,gold)+p('M-44-114L-16-151Q-8-161 0-151L32-114Z',coral)+
    p('M-13-95C-19-53-39-24-70-24Q-84-24-79-8Q-33 6 6-94Z','#ffdd54')+
    p('M7-94Q-21-3-76-7','none','#cf5353',10)+p('M7-94Q-21-3-76-7','none',coral,5)
  const swings = o(0,0,75,6,'#83c97e')+
    p('M-51-104L-70-4M-51-104L-34-4M51-104L32-4M51-104L70-4','none','#386482',9)+
    p('M-20-103V-36M20-103V-36','none','#597086',4)+box(-27,-39,54,12,6,coral)+
    box(-62,-112,124,14,7,blue)+both(0,o(51,-105,5,5,gold))
  const bloom = at(0,0,both(0,o(4,0,3,4,'white'))+o(0,4,4,3,'white')+o(0,-4,4,3,'white')+o(0,0,3,3,gold))
  const park = sky+flat('M0 234Q60 164 182 236Q263 158 375 213V667H0Z','#a0dc9b')+
    [0,82,162,247,329].map(x=>at(x,266,bush)).join('')+
    box(0,265,375,402,0,'#bbee8e','none')+
    flat('M156 265Q240 318 80 410Q-30 485 7 667H375Q90 522 198 428Q297 319 187 265Z','#ffedbb')+
    at(105,283,slide,.95)+at(270,282,swings,.94)+
    [[46,310],[174,175],[316,317],[48,456],[89,474],[292,459],[325,507],[56,534],[285,543],[25,603],[342,636]].map(([x,y],i)=>at(x,y,bloom,i%2?.8:1.1)).join('')+
    [86,187,288].map(x=>o(x,424,x===187?46:34,6,x===288?'#92ce75':'#d6bc81')).join('')
  const car = box(8,64,114,28,14,'#495772')+
    [25,51,77,103].map(x=>o(x,78,10,10,'#b7ceda',ink)+o(x,78,4,4,'#637892')).join('')+
    box(42,12,24,41,11,'#ffa72f')+o(54,24,6,6,cream,ink)+
    p('M64 60V15Q64 5 74 5H105Q116 5 118 16L125 59Z M71 52H114V22Q114 13 106 13H79Q71 13 71 22Z',gold)+
    box(62,3,54,9,4,coral)+box(4,29,61,35,10,gold)+
    p('M12 37Q13 34 19 34H35','none','#fff3a5',4)+
    both(68,eye(23,45,3.5)+o(15,51,5,3,'#ff9060'))+p('M28 51Q34 59 40 51')+
    box(2,58,126,11,5,'#ffa432')+flat('M72 60H80L75 67H67ZM88 60H96L91 67H83ZM104 60H112L107 67H99Z',ink)+
    box(115,49,12,11,4,cream)
  const ball = o(39,10,9,8,'#89a3c5',ink)+o(39,10,4,4,'#344864')+
    o(39,43,33.5,33.5,'#58688c',ink)+
    flat('M7 43A32 32 0 0 1 68 29C76 64 23 82 7 43Z','#91aacd')+
    p('M17 31Q21 22 31 19','none','#edfaff',5)+o(38,18,2,2,'#edfaff')+
    both(78,eye(27,42,4)+o(19,50,6,4,'#ff9b9c'))+p('M33 51Q39 59 45 51')
  const block = (base,light,dark,win) => svg(50,44,
    box(1.25,1.25,47.5,41.5,5,base)+
    flat('M3 35H38Q44 35 44 29V5Q47 5 47 9V37Q47 41 43 41H7Q3 41 3 35Z',dark)+
    p('M6 15V9Q6 6 10 6H27','none',light,3.5)+
    (win?p('M14 34V21A11 11 0 0 1 36 21V34Z','#495678')+
      p('M25 12V32M16 23H34','none','#ffdf94',2.5)+p('M11 35H39','none',ink,3):
      p('M2 23H48M33 23V42M18 2L14 10L21 14L17 23M14 10L9 11','none',dark,2.6)+
      o(10,31,3,2,light)+o(39,15,2,2,dark)),2.5)
  const roof = p('M55 28V5')+p('M56 5Q65 0 74 5Q83 10 90 5L86 14L90 21Q82 25 73 20Q65 16 56 20Z',coral)+
    o(55,5,3,3,gold,ink)+p('M4 51L46 25Q55 19 64 25L106 51Z','#456fae')+
    p('M17 46L48 28M39 46L52 30M67 46L58 30','none','#82caed',4)+box(2,48,106,10,4,'#65c2dd')
  const fur = {kuma:'#bc7747',saru:'#975943',buta:'#ffabb1',neko:'#ffa34e'}
  const hat = p('M7 21Q7 4 30 4Q53 4 53 21Z',gold)+
    box(25,2,10,17,4,'#ffdf58')+p('M14 15L18 11','none','#fff8bb',3)+
    box(4,17,52,7,3.5,'#ffb324')
  const head = (id,happy) => {
    const c=fur[id], cat=id==='neko', pig=id==='buta', monkey=id==='saru'
    const ear = cat?p('M7 32L2 10Q2 6 6 8L22 19Z',c)+flat('M6 15L13 20L8 24Z','#ff9286'):
      pig?p('M14 16Q0 15 2 32Q4 36 15 27Z',c):
      o(10,monkey?33:22,8.5,9,c,ink)+o(10,monkey?33:22,4.5,5,'#f9b38a')
    return both(60,ear)+o(30,36,monkey?21:24,21,c,ink)+
      (monkey?flat('M30 28C13 16 6 41 17 50Q30 60 43 50C54 41 47 16 30 28Z','#ffdaa6'):'')+
      (cat?both(60,p('M3 39L10 41M4 47L11 45','none',ink,2))+flat('M24 22H36L30 32Z','#ce6c35'):'')+
      hat+both(60,(happy?p('M16 36Q20 29 24 36','none',ink,2.6):eye(20,34,2.9))+
        o(15,41,4.3,2.6,pig?'#f67984':'#ff9680'))+
      (pig?o(30,41,8,5,'#ff828f',ink)+both(60,o(27,41,1.2,2,ink)):
        o(30,44,10,8,cream)+o(30,40,3.3,2.2,ink))+
      (happy?p(pig?'M26 49H34Q30 56 26 49Z':'M25 44H35Q30 56 25 44Z',coral,ink,2):
        p(pig?'M26 49Q30 54 34 49':'M25 45Q30 51 35 45','none',ink,2))
  }
  const feet = c=>both(120,o(42,129,15,9,c,ink))
  const worker = id => svg(120,140,feet('#905637')+
    both(120,p('M47 90L23 73C21 59 1 62 3 77Q5 94 37 108Z',fur[id])+
      p('M38 81L24 99L40 109L51 91Z',blue))+
    box(31,80,58,49,19,blue)+
    both(120,box(39,83,10,30,4,gold)+o(44,108,2.6,2.6,ink))+
    p('M49 114H71V119Q60 130 49 119Z','#258cbf','none')+
    at(12,0,head(id,true),1.6),3.8)
  const friend = bunny => {
    const c=bunny?'#fffaf2':'#ffda45'
    return svg(120,140,feet(bunny?c:'#ff993e')+
      both(120,p('M39 89C11 46-11 81 17 99L36 108Z',c))+
      o(60,101,32,31,c,ink)+o(60,111,20,16,bunny?'#ffd8cb':'#fff1a3')+
      (bunny?both(120,p('M32 53C-1 0 46-18 51 42Z',c)+o(33,25,6,15,'#ffb7b6')):
        p('M47 45Q30 16 56 30Q71 7 70 41Z',c))+
      o(60,68,46,36,c,ink)+both(120,p('M33 67Q39 55 46 67','none',ink,5)+o(31,77,9,5,'#ff9891'))+
      (bunny?o(60,71,5,3.5,ink)+p('M51 78H69Q60 98 51 78Z',coral):
        p('M46 76Q60 62 74 76Q60 100 46 76Z','#ff923d'))+
      p('M60 107Q31 87 37 115Q40 123 60 111Q83 126 83 110Q84 92 60 107Z',bunny?coral:blue)+o(60,109,5,5,cream,ink),4)
  }
  const drivers = {}
  for (const id of Object.keys(fur)) {
    drivers['kaitai/kao_'+id]=svg(60,60,head(id,false),2.6)
    drivers['kaitai/'+id+'_a']=worker(id)
  }
  window.ART = Object.assign(window.ART || {}, {
    'kaitai/bg':svg(375,667,site), 'kaitai/bg_goal':svg(375,667,park),
    'kaitai/kuruma':svg(130,96,car,3.6), 'kaitai/tama':svg(78,78,ball,3.6),
    'kaitai/b_aka':block('#f28a70','#ffc499','#ad5247',false),
    'kaitai/b_ki':block('#ffcd66','#fff09e','#d99345',true),
    'kaitai/b_ao':block('#82c4e0','#c1efff','#4689b1',false),
    'kaitai/b_midori':block('#8dd5ac','#cbf7bc','#479d88',true),
    'kaitai/yane':svg(110,60,roof),
    ...drivers, 'kaitai/tomo_1':friend(true), 'kaitai/tomo_2':friend(false)
  })
})()
