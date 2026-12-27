(() => {
  const ink = '#293953'
  const svg = (w,h,s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${w===375?'preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`
  const path = (d,c,line=ink,t=3) => `<path d="${d}" fill="${c}" stroke="${line}" stroke-width="${t}"/>`
  const oval = (x,y,a,b,c,t=0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke-width="${t}"/>`
  const dot = (x,y,r,c,t=0) => oval(x,y,r,r,c,t)
  const pair = s => s+`<g transform="translate(70 0) scale(-1 1)">${s}</g>`
  const star = (x,y,r,c) => `<g transform="translate(${x} ${y}) scale(${r})">${path('M0 -1 Q.13 -.15 .85 0 Q.13 .15 0 1 Q-.13 .15 -.85 0 Q-.13 -.15 0 -1',c,'none')}</g>`
  const art = {}
  const add = (key,s) => art['pinball/'+key]=s
  const arch = 'M40 680V210 Q40 95 187.5 95 T335 210V680'
  const sky = Array.from({length:94},(_,i)=>{
    const x=(i*137)%375, y=(i*i*17+31*i+9)%667
    return i%7 ? dot(x,y,1+i%3*.35,'#939be9') : star(x,y,5+i%6,i%2?'#fff0a9':'#a8f6ff')
  }).join('')
  const planet = (x,y,r,c) => `<g transform="translate(${x} ${y}) rotate(-22)">${dot(0,0,r,c)}${oval(-r*.25,-r*.48,r*.39,r*.14,'#ffffff80')}${path('M-17 -4 C-48 8 48 8 17 -4','none','#ffdf94',4)}</g>`
  function board(goal) {
    const stage = [310,420].map(y=>
      oval(187,y+7,146,21,'#7454be',3)+oval(187,y,146,16,'#a9ebff',3)+
      [88,187,286].map(x=>oval(x,y,32,7,'#7bbddd')).join('')
    ).join('')
    return svg(375,667,
      path('M0 0H375V667H0Z','#45368b','none')+
      path(arch,'#323677','#272e68',34)+path(arch,'#353978','#5589d7',23)+
      path(arch,'#353978','#8fe0f5',12)+path(arch,'#353978','#d5faff',4)+sky+
      [222,285,348,411,474,537,600].map(y=>dot(24,y,4,'#ffeeab')+dot(351,y,4,'#ffeeab')).join('')+
      (goal ? planet(187,147,20,'#ff969d')+stage+
        Array.from({length:26},(_,i)=>`<rect x="${55+i*71%264}" y="${111+i*43%95}" width="5" height="11" rx="2" transform="rotate(${i*47} ${55+i*71%264} ${111+i*43%95})" stroke="none" fill="${['#ffe488','#ff99b8','#77e8dd'][i%3]}"/>`).join('')
        : planet(270,432,19,'#a68bec')+star(88,386,11,'#fddf87')+star(104,399,5,'#fff')+
        path('M45 506L108 559 45 608Z M330 506L267 559 330 608Z','#6861c8','#5955af',4)+
        [64,82,100].map(x=>dot(x,558,3,'#a7bbff')+dot(375-x,558,3,'#a7bbff')).join('')))
  }
  add('bg',board(false))
  add('bg_goal',board(true))
  add('tama',svg(30,30,dot(15,15,14,'#849bcb',2)+dot(14,13,12,'#d3edff')+
    oval(11,10,8,7,'#f6fcff')+dot(8,9,3,'white')+path('M13 23Q20 25 24 17','none','white',2)))
  add('hane',svg(76,24,path('M12 2L68 6Q79 12 68 18L12 22A10 10 0 0 1 12 2Z','#ff9067')+
    path('M12 6L66 9','none','#ffe894',4)+dot(12,12,6,'#ffe36a',2)+dot(10,10,2,'white')))

  // 顔は全状態で同じ座標を使う
  const animals = [
    ['usagi','#fff2f4','#ff98b2'],['kuma','#efaa69','#ffe2ad'],
    ['neko','#ffbe68','#fff0c7'],['kaeru','#80e09c','#dbffae'],
    ['hiyoko','#ffdf57','#ff982e'],['panda','#fffaf1',ink]
  ]
  function head(id,c,a,awake,full) {
    const top = full ? 10 : 9
    let ears='', detail='', mouth=''
    if(id==='usagi') ears=pair(`<g transform="rotate(-14 22 22)">${oval(22,top+12,7,full?20:13,c,2.6)}${oval(22,top+11,3,full?14:8,a)}</g>`)
    if(id==='kuma'||id==='panda') ears=pair(dot(16,20,10,id==='panda'?ink:c,2.6)+dot(16,20,5,'#ffac97'))
    if(id==='neko') {
      ears=pair(path('M10 32Q7 8 12 10L30 21Z',c)+path('M14 24L13 15 22 21Z','#ff9185','none'))
      detail=pair(path('M9 40L15 41M10 46L15 45','none',ink,1.7))+path('M30 20L31 25M39 20L38 25','none','#dc8541',3)
    }
    if(id==='kaeru') ears=pair(dot(21,24,12,c,2.5))
    if(id==='hiyoko') ears=path('M26 21Q17 8 33 15Q40 3 42 20',c)
    const y=id==='kaeru'?26:36
    if(id==='panda') detail=pair(oval(23,y,8,9,ink))
    if(id==='kuma') detail=oval(35,44,11,8,a)
    const eyes=pair(awake ? dot(23,y,5,id==='panda'?'white':ink)+dot(22,y-1,2,id==='panda'?ink:'white')
      : path(`M18 ${y}q5 6 10 0`,'none',id==='panda'?'white':ink,2.6))
    if(id==='hiyoko') mouth=path('M27 43Q35 35 43 43Q35 53 27 43Z',a,ink,2)
    else if(awake) mouth=path('M28 43Q35 46 42 43C41 55 29 55 28 43Z','#fa7586',ink,2)
    else mouth=path('M31 45Q35 48 39 45','none',ink,2)
    if(!['hiyoko','kaeru'].includes(id)) mouth+=oval(35,39,3.3,2.2,id==='usagi'?a:ink)
    return ears+oval(35,38,28,22,c,2.7)+
      (id==='kaeru'?pair(dot(21,24,10,c)):'')+detail+eyes+
      pair(oval(17,id==='kaeru'?37:44,5,3,'#ff93a0'))+mouth
  }
  for(const [id,c,a] of animals) {
    for(const awake of [false,true]) {
      const rim=awake?'#fff279':'#9ed0ec'
      add(id+(awake?'_h':''),svg(70,70,
        dot(35,35,33,rim,2)+dot(35,35,29,awake?'#fffbd3':'#777dc3')+
        head(id,c,a,awake,false)+
        (awake?pair(star(8,25,8,'#fff')+star(57,54,6,'#fff')):dot(35,35,32,'#303e7838'))))
    }
    const limb=id==='panda'?ink:id==='hiyoko'?a:c
    const body=oval(35,67,21,21,c,3)+oval(35,70,14,14,id==='kaeru'?a:'#fff5dd')+
      pair(oval(22,89,10,6,limb,2.5)+path('M17 71C5 70 -4 51 5 49Q12 46 22 60',limb))
    add(id+'_a',svg(90,100,`<g transform="translate(4 0) scale(1.17 1)">${body}${head(id,c,a,true,true)}</g>`+
      star(7,23,7,'#fff184')+star(82,33,6,'#ffcf60')))
  }
  window.ART = Object.assign(window.ART || {},art)
})()

