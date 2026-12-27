(() => {
  const ink = '#293953', gold = '#ffcf49', red = '#ef4560', pink = '#ff9897'
  const oval = (x,y,rx,ry,color,line=0) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" stroke-width="${line}"/>`
  const path = (d,color='none',line=3) => `<path d="${d}" fill="${color}" stroke-width="${line}"/>`
  const group = (transform,body) => `<g transform="${transform}">${body}</g>`
  const star = (x,y,s,c=gold) => group(`translate(${x} ${y}) scale(${s})`,
    path('M0 -10 L3 -3 10 -2 5 3 6 10 0 7 -6 10 -5 3 -10 -2 -3 -3Z',c,0))
  const face = (x,y,s=1) => group(`translate(${x} ${y}) scale(${s})`,
    [-1,1].map(i=>oval(i*21,7,6,3.6,pink)+oval(i*12,0,4,4.7,ink)+oval(i*12-1,-1.5,1.3,1.3,'white')).join('')+
    path('M-5 5 Q0 13 5 5'))
  const art = {}
  function add(name,body,w=110,h=110) {
    const slice = w===375 ? ' preserveAspectRatio="xMidYMax slice"' : ''
    art['tejina/'+name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${slice}><g stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  }
  function flower(x,y,r,c) {
    return Array.from({length:6},(_,i)=>group(`rotate(${60*i} ${x} ${y})`,oval(x,y-r*.55,r*.38,r*.47,c))).join('')+oval(x,y,r*.36,r*.36,gold)
  }
  const curtain = path('M0 0H155Q118 132 32 218Q66 343 47 542H0Z','#c93154',0)+
    path('M0 0H119Q95 138 23 209Q48 355 21 535H0Z','#f3515a',0)+
    path('M144 0Q120 121 30 211M0 227L38 217','none',7).replace('<path','<path stroke="#ffca55"')
  const stage = path('M0 0H375V667H0Z','#ffe3ac',0)+
    oval(187,325,162,300,'#fff1ca')+
    path('M0 310Q187 276 375 310V667H0Z','#efa170',0)+
    oval(187,459,180,110,'#ffd589')+oval(187,457,155,91,'#ffe7a6')+
    curtain+group('translate(375 0) scale(-1 1)',curtain)+
    path('M0 0H375V105Q320 107 291 64Q188 143 84 64Q48 107 0 105Z','#d93552',0)+
    path('M0 97Q48 99 84 56Q188 135 291 56Q320 99 375 97','none',6).replace('<path','<path stroke="#ffcd52"')+
    star(187,62,1.8)+star(142,48,.8)+star(232,48,.8)+
    path('M0 544Q187 578 375 544V667H0Z','#ab3855',0)+
    path('M0 544Q187 578 375 544','none',10).replace('<path','<path stroke="#ffcc57"')+
    Array.from({length:14},(_,i)=>flower(12+i*27,575+12*Math.sin(i*.24),13,i%2?'#ff9392':'#fff4d2')).join('')
  add('bg',stage+oval(187,563,74,8,'#9f5435',.0).replace('<ellipse','<ellipse opacity=".19"'),375,667)
  add('bg_goal',stage+path('M33 343Q187 315 342 343V367Q187 395 33 367Z','#e68252',0)+
    oval(187,341,154,14,'#ffd47e')+
    [[79,347,32],[296,347,32],[187,381,59],[100,425,34],[276,425,34]].map(([x,y,r])=>oval(x,y,r,6,'#e8a360')).join('')+
    Array.from({length:36},(_,i)=>group(`translate(${41+i*83%295} ${109+i*47%185}) rotate(${i*37})`,
      path('M-3 -6H3V6H-3Z',[red,'#38bdb4',gold,'#9973df'][i%4],0))).join(''),375,667)
  add('dai',path('M104 34H136Q125 109 173 126Q198 144 120 148Q42 144 67 126Q115 109 104 34Z','#8352af',4)+
    oval(120,105,19,8,gold,4)+
    path('M3 14V37Q120 70 237 37V14Z','#ca3261',4)+
    path('M5 28Q120 57 235 28','none',5).replace('<path','<path stroke="#ffd054"')+
    oval(120,14,117,12,'#ff9383',4)+star(120,38,.9),240,150)
  const hats = ['#5253ae','#147f92','#993c82']
  function hat(c) {
    return path('M-31 0L-26 32H26L31 0Q0 -7 -31 0Z',c,3.5)+
      path('M-27 19H27L26 30H-26Z',red,2)+oval(0,32,40,6,c,3.5)+star(0,23,.75)
  }
  ;['shiro','cha','hai'].forEach((name,i)=>{
    const fur = ['#fffdfa','#eaa362','#b6c4db'][i]
    const body = oval(55,164,22,11,fur,4)+oval(95,164,22,11,fur,4)+
      path('M45 113Q14 172 75 169Q136 172 105 113Z',hats[i],4)+
      oval(75,145,20,22,'#fff9df',3)
    const head = [-1,1].map(d=>group(`translate(${75+d*35} 42) rotate(${d*20})`,
      oval(0,0,15,39,fur,4)+oval(0,0,7,29,pink))).join('')+
      oval(75,88,54,42,fur,4)+group('translate(75 25)',hat(hats[i]))+
      path('M75 135Q40 108 51 149L75 140Q110 160 99 123Z',red,3)+oval(75,135,8,8,gold,3)
    for(const pose of ['','_w','_a']) {
      const joy = pose==='_a', wave = pose==='_w'
      const arms = oval(24,joy?117:133,17,13,fur,4)+oval(126,joy?117:133,17,13,fur,4)
      const wand = joy?'':path(wave?'M128 135L100 72':'M128 135L141 71','none',7)+
        (wave?star(100,72,1.5):star(138,71,1.1))
      const smile = joy ? path('M64 103Q75 106 86 103C85 122 65 122 64 103Z',red) :
        path('M67 105Q75 114 83 105')
      const eyes = wave ? path('M49 94L60 90L49 86M101 94L90 90L101 86','none',4) :
        [55,95].map(x=>oval(x,90,6,7,ink)+oval(x-2,88,2,2,'white')).join('')
      add(name+pose,body+head+oval(42,101,9,5,pink)+oval(108,101,9,5,pink)+eyes+
        oval(75,98,4,3,ink)+smile+wand+arms,150,180)
    }
  })
  ;['#f44258','#328eea','#9655df'].forEach((c,i)=>{
    add('n'+i,path('M4 133C26 104 12 9 85 9S144 99 166 133Q150 153 127 139Q108 128 94 141Q77 151 57 139Q48 133 35 142Q15 149 4 133Z',c,4)+
      path('M33 139Q44 123 45 97M126 138Q116 120 118 104M92 141L87 120','none',4).replace('<path','<path stroke="#293953" opacity=".32"')+
      path('M49 42Q57 29 72 25','none',7).replace('<path','<path stroke="white" opacity=".55"')+
      star(83,71,2.2)+star(39,89,1)+star(118,48,.9)+star(111,101,.75,'white')+star(63,117,.8,'white'),170,150)
  })
  add('tamago',path('M55 21C22 21 1 105 55 105S88 21 55 21Z','#fffdf1',4)+oval(43,45,6,9,'#ffebbf'))
  add('hiyoko',path('M54 24Q29 2 51 8Q74 0 62 24',gold,4)+
    oval(39,99,13,6,'#ff8c36',3)+oval(71,99,13,6,'#ff8c36',3)+
    oval(55,59,44,42,'#ffdf49',4)+face(55,50,1.2)+oval(55,59,9,5,'#ff9034',2)+
    path('M19 66Q-5 59 14 82Q26 92 31 78M91 66Q115 59 96 82Q84 92 79 78',gold))
  const pot = path('M25 64L32 101Q55 108 78 101L85 64Z','#f48559',4)+
    path('M21 56H89V69H21Z','#ffa16c',4)+oval(55,55,34,6,'#985944',3)
  add('tane',pot+oval(55,46,11,13,'#e6b169',3)+oval(51,42,3,4,'#fff3cc'))
  add('hana',pot+path('M55 58V32M55 57Q23 61 22 38Q45 35 55 57Q67 35 88 38Q87 61 55 57','#64c984')+
    flower(55,34,32,'#ff6386')+face(55,32,.54))
  add('boushi',group('translate(55 50) scale(1.18 1.45)',hat(hats[0])))
  add('hato',path('M36 65Q-7 18 6 65Q13 89 41 90M74 65Q117 18 104 65Q97 89 69 90','white',4)+
    oval(41,100,11,5,gold,3)+oval(69,100,11,5,gold,3)+
    path('M44 15Q29 0 54 9Q78 0 65 15C109 25 76 47 88 71C100 113 10 113 22 71C34 47 1 25 44 15Z','white',4)+
    face(55,36)+path('M46 44L55 41L64 44L55 52Z',gold,2)+path('M35 75Q55 88 75 75','none',3))
  add('hako',path('M20 53H90V104H20Z','#59ccc4',4)+path('M14 40H96V60H14Z','#82e4d6',4)+
    path('M48 104V40Q12 23 41 21L55 36Q77 6 81 30Q81 40 62 40V104Z',red))
  add('cake',oval(55,98,51,7,'#95dfeb',3)+path('M12 45H98V92Q55 106 12 92Z','#ffcc75',4)+
    path('M14 79Q55 88 96 79','none',6).replace('<path','<path stroke="#ff7386"')+
    path('M10 57Q4 28 55 30Q106 28 100 57Q93 70 83 54Q73 64 65 54Q54 64 44 54Q34 65 26 54Q16 69 10 57Z','#fffdf4')+
    path('M55 40C12 6 98 6 55 40Z',red)+path('M43 8L55 13L67 8','#53bb79')+face(55,69))
  add('ringo',path('M54 39Q52 21 61 14','none',6)+path('M55 30Q30 34 27 12Q49 9 55 30','#6bc76a')+
    path('M55 37C-3 10 11 119 55 102C99 119 113 10 55 37Z',red,4)+oval(32,53,5,8,'#ffb2ac'))
  const brown = '#d78b54'
  add('kuma',[25,85].map(x=>oval(x,23,18,18,brown,4)+oval(x,23,10,10,'#ffbe95')+
    oval(x,74,17,11,brown,3)+oval(x,92,16,13,brown,3)).join('')+
    oval(55,78,25,24,brown,3)+oval(55,83,15,13,'#ffe2ba')+
    oval(55,42,41,32,brown,4)+oval(55,52,15,11,'#ffe5c3')+face(55,42,1.2)+oval(55,47,5,3,ink))
  window.ART = Object.assign(window.ART || {}, art)
})()

