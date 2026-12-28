(() => {
  const ink = '#293953', cream = '#fff5da', gold = '#ffcc42', red = '#ff5359'
  const oval = (x,y,w,h,c,s=ink) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const dot = (x,y,r,c) => oval(x,y,r,r,c,'none')
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const pair = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const svg = (body,w,h,line=3.4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const art = {}
  const add = (key,value) => { art['tamanori/'+key] = value }
  function tent(goal) {
    const floor = goal ? 391 : 540
    let body = path('M0 0H375V667H0Z','#fff5dd','none')
    for(let x=-520;x<900;x+=148)
      body += path(`M${187+(x-187)*.19} 0h14L${x+74} 570H${x}Z`,'#ffd9cc','none')
    body += path('M-5 42Q187 151 380 42','none','#ce9281')
    for(let i=0;i<=12;i++){
      const t=i/12, x=384*t-5, y=48+218*t*(1-t)
      body += dot(x,y,11,'#fff5bd') + oval(x,y,6,7,'#fffdf2','#ebb34b')
    }
    body += path(`M0 ${floor-56}H375V667H0Z`,'#f8c48d','none')
      + oval(187,floor+141,300,141,'#eb8274','none')
      + oval(187,floor+130,278,122,'#ffdf96','none')
      + oval(187,floor+130,262,115,'#fff0be','none')
    if(goal){
      for(const x of [83,187,291]) body += oval(x,422,42,7,'#f2c684','none')
      for(const [x,y,c] of [[65,160,red],[105,218,gold],[298,180,'#43bcb5'],[245,135,red],[48,264,'#43bcb5'],[318,250,gold],[151,151,'#43bcb5']])
        body += path(`M${x} ${y}l8 -5 5 14 -8 4Z`,c,'none')
    } else body += oval(187,580,68,9,'#edbe80','none') + [79,296].map(x=>oval(x,646,43,7,'#edbe80','none')).join('')
    return svg(body,375,667,2)
  }
  add('bg',tent(false))
  add('bg_goal',tent(true))
  const star = path('M0 -17L5 -6 17 -5 8 4 11 16 0 10 -11 16 -8 4 -17 -5 -5 -6Z',gold,'none')
  add('tama',svg(oval(70,70,68,68,red)
    +path('M14 98Q77 153 131 48Q143 107 91 132Q41 147 14 98','#df3854','none')
    +[[68,69,1.42],[27,42,.68],[109,35,.65],[32,107,.55],[105,103,.8]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${star}</g>`).join('')
    +oval(49,21,12,5,'#ffb6a5','none'),140,140,4))
  const coats = {
    kuma:['#cc8349','#37bdbd'], zou:['#92c8ed','#ef527c'],
    lion:['#ffce55','#409ddc'], panda:['#fffaf0','#f16b4e'],
    azarashi:['#effaff','#9281dd'], saru:['#aa603b','#26bba5']
  }
  function animal(id,state) {
    const [fur,suit]=coats[id], happy=state==='_a', panic=state==='_b'
    const seal=id==='azarashi', monkey=id==='saru', panda=id==='panda'
    const limb=panda?ink:fur
    let body=pair(oval(45,124,12,10.3,limb))
    const arm = (x,y) => path(`M40 103Q30 111 ${x-6} ${y+6}C${x-17} ${y-3} ${x-4} ${y-17} ${x+6} ${y-6}L44 87Z`,limb)
    if(state==='_o'){
      const reach=arm(13,80)+arm(14,111)
      body+=seal?`<g transform="translate(120 0) scale(-1 1)">${reach}</g>`:reach
    } else body+=pair(happy?arm(12,52):panic?arm(13,112):arm(12,seal||monkey?75:94))
    body+=path('M39 78Q24 99 32 116Q60 129 88 116Q96 99 81 78Z',suit)
      +path('M31 106Q60 116 89 106L89 114Q60 124 31 114Z',gold,'none')
      +pair(path('M60 91Q37 76 43 102Q49 106 60 96Z',red))+oval(60,94,5,5,gold)
    if(id==='lion'){
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6
        body+=oval(60+39*Math.cos(a),48+33*Math.sin(a),15,14,'#ec8036')
      }
      body+=oval(60,48,47,40,'#ec8036','none')
    }
    if(!seal) body+=pair(id==='zou'?oval(26,49,21,28,fur)+oval(23,49,12,18,'#ffb5ae','none'):
      oval(monkey?22:32,monkey?51:26,monkey?18:14,monkey?18:14,limb)+dot(monkey?22:32,monkey?51:26,8,panda?ink:'#ffb29b'))
    body+=oval(60,51,id==='zou'?36:41,36,fur)
    if(monkey) body+=path('M60 38C24 12 12 76 60 84C108 76 96 12 60 38',cream,'none')
    if(panda) body+=pair(oval(42,52,12,14,ink,'none')+dot(44,51,8,'white'))
    if(seal) body+=pair(path('M33 63L14 60M34 69L16 73'))
    const dx=happy?0:seal?7:monkey?-7:0
    body+=`<g transform="translate(${dx} 0)">`+pair(oval(36,65,7,4.5,'#ff918e','none')
      +(happy?path('M38 53Q44 43 50 53'):dot(44,51,6,ink)+dot(42,49,2,'white')))
    if(id==='zou') body+=path('M53 60Q52 86 74 75Q82 69 74 64Q65 69 66 60',fur)+path('M57 66L61 65')
    else body+=oval(60,68,15,12,cream,'none')+oval(60,62,5,3.5,ink,'none')
      +(panic?oval(60,73,5,6,red):happy?path('M50 69Q60 73 70 69Q61 88 50 69',red):path('M52 70Q60 79 68 70'))
    body+='</g>'
    if(panic) body+=path('M103 16Q87 35 103 36Q117 35 103 16','#72dafa')
    return svg(body,120,140)
  }
  for(const id of Object.keys(coats))
    for(const state of ['', '_a', id==='azarashi'||id==='saru'?'_o':'_b']) add(id+state,animal(id,state))

  const leaf=path('M24 13Q24 1 41 4Q38 16 24 13','#67c75d')
  const fruit=(name,body)=>add(name,svg(body,50,50,3))
  fruit('ringo',path('M25 14C3 2 -3 33 15 46Q20 49 25 46C45 55 59 3 25 14','#ff4954')+path('M25 16L21 4')+leaf+dot(14,22,3,'white'))
  fruit('mikan',oval(25,28,22,19,'#ff9c22')+leaf+path('M11 26Q12 21 16 20','none','#fff7b2'))
  fruit('budou',leaf+[[25,40],[18,29],[32,29],[10,17],[39,17],[25,16]].map(([x,y])=>oval(x,y,8,8,'#a577ed')+dot(x-2,y-3,2,'#eedaff')).join(''))
  fruit('banana',path('M5 31Q34 40 38 8L37 4H44L45 11Q52 51 9 44L3 38Z','#ffdc3f')+path('M13 39Q34 42 40 23','none','#e79d20'))
  fruit('momo',leaf+path('M25 47C-9 40 0 4 25 14C50 2 59 40 25 47','#ff9bad')+path('M25 14Q34 20 30 30','none','#ed607e'))
  fruit('ichigo',path('M25 48C13 46 -12 10 25 10C62 10 37 46 25 48','#ff4757')+path('M25 9L16 3 17 10 7 14 21 16 25 21 30 16 42 14 33 9 35 3Z','#68c95b')+[[15,24],[25,29],[35,24],[25,38]].map(([x,y])=>dot(x,y,2,'#ffe88a')).join(''))
  window.ART = Object.assign(window.ART || {},art)
})()
