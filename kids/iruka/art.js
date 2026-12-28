(() => {
  const ink = '#293953'
  const art = {}
  const series = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('')
  function add(id,w,h,body) {
    const fit = w===375 && h===667 ? ' preserveAspectRatio="xMidYMax slice"' : ''
    art['iruka/'+id] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${fit}>
      <g stroke="${ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  }
  const oval = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="none"/>`
  const path = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const pair = (center,body) => body+`<g transform="translate(${center*2} 0) scale(-1 1)">${body}</g>`
  const eye = (x,y) => oval(x,y,5,6,ink)+oval(x-1.4,y-2,1.8,1.8,'white')
  const cheeks = (x,y) => oval(x,y,7,4,'#ff969c')
  const bubbles = [[48,495,7],[60,474,3],[310,559,10],[297,534,4],[93,619,6],[260,467,5]]
    .map(([x,y,r])=>oval(x,y,r,r,'#bdfaff')+oval(x-2,y-2,r*.38,r*.32,'white')).join('')
  const stands = series(3,row=>series(10,i=>{
    const x=i*43-15+row%2*21, y=220+row*39
    const fur=['#ffdfb4','#fff9de','#e5cbbe'][(i+row)%3]
    return pair(x,oval(x-11,y-11,6,7,fur))+oval(x,y,17,15,fur)+
      pair(x,oval(x-6,y,1.7,2,'#71879b'))+oval(x,y+4,2,1.5,'#a68e85')
  }))
  const bg = `<g stroke="none">
    <rect width="375" height="667" fill="#92e1ff"/>
    ${oval(17,132,67,19,'white')}${oval(29,118,30,25,'white')}
    ${oval(349,106,62,17,'white')}${oval(331,92,24,23,'white')}
    <rect y="188" width="375" height="242" fill="#c2eae9"/>
    ${series(3,i=>`<rect y="${231+i*39}" width="375" height="9" fill="#a8dadf"/>`)}
    <g opacity=".72">${stands}</g>
    <rect y="323" width="375" height="107" fill="#79cbd8"/>
    <rect y="317" width="375" height="13" fill="#eafff8"/>
    <rect y="411" width="375" height="19" fill="#fff4d6"/>
    ${pair(187.5,'<rect x="36" y="414" width="72" height="15" rx="7" fill="#ffbc60"/>'+oval(72,415,36,6,'#ffe49b'))}
    <rect y="430" width="375" height="237" fill="#6fe5f5"/>
    ${path('M0 517 Q90 476 200 521 T400 496 V667 H0Z','#50d5f6')}
    ${bubbles}</g>`
  const wave = 'M0 6 '+series(5,()=> 'q18.75 -10 37.5 0 t37.5 0 ')
  add('bg',375,667,bg)
  add('bg_goal',375,667,bg)
  add('mizu',375,240,`<path d="${wave}V240H0Z" stroke="none" fill="#179fee" opacity=".45"/><path d="${wave}" stroke="#efffff" fill="none"/>`)
  const splash = `<g stroke="#318fbd" stroke-width="3">
    ${path('M12 64Q-5 44 7 42Q14 40 29 51Q8 14 23 18Q32 19 44 43Q48 5 60 5Q72 5 76 43Q96 10 102 22Q106 29 91 51Q121 30 115 52L108 64Z','#efffff')}
    ${pair(60,oval(9,24,4,6,'#7edfff')+oval(37,10,3,5,'#7edfff'))}
    ${oval(60,60,49,5,'#90eaff')}</g>`
  add('shibuki',120,70,splash)
  for(const [id,color] of [['ao','#51bafa'],['momo','#ff91b6']]){
    add(id,150,90,
      path('M37 51Q13 51 4 32Q1 49 13 59Q1 67 5 84Q25 81 37 64Z',color)+
      path('M24 55Q36 28 57 20Q55 10 43 5Q64 0 77 15C103 9 125 21 128 42Q149 41 147 52C145 68 106 79 83 75Q50 74 24 62Z',color)+
      '<path stroke="none" fill="#fffbee" d="M31 63Q60 68 84 57Q105 47 126 55L145 54Q132 72 89 74Q55 74 31 63Z"/>'+
      path('M72 58Q69 77 48 82Q44 69 56 57',color)+eye(103,39)+cheeks(91,49)+
      path('M104 52Q109 65 126 55')+oval(83,24,9,3,'#ffffff99'))
    add(id+'_a',150,150,
      pair(75,path('M41 89Q-2 54 5 79Q9 105 38 113Z',color))+
      path('M33 132C10 77 23 13 75 13S140 77 117 132Z',color)+
      oval(75,109,38,35,'#fffbee')+pair(75,path('M39 60Q47 43 56 60')+cheeks(39,72))+
      path('M44 81Q75 58 106 81Q111 96 75 95Q39 96 44 81Z','#fffbee')+
      path('M56 83Q75 90 94 83Q77 119 56 83Z','#ed6378')+
      `<g transform="translate(3 120) scale(1.2 .45)">${splash}</g>`)
  }
  const colors=['#ff525d','#ffad31','#ffe655','#57da92','#50cfff','#b492ff']
  for(const id of ['wa','niji','hana']){
    const half = side=>series(6,i=>{
      const angle=side*180+i*30
      const fill=id==='wa'?['#ff525d','white'][i%2]:colors[i]
      return `<g transform="rotate(${angle} 55 55)">`+
        (id==='hana'?oval(67,10,12,9,i%2?'#ff9dc2':'#ff7595'):'')+
        `<path d="M55 9.5 A45.5 45.5 0 0 1 77.75 15.596" stroke="${id==='hana'?'#ff8eb0':fill}" stroke-width="15" stroke-linecap="butt" fill="none"/>`+
        (id==='hana'?oval(66.5,12,4,4,'#fff178'):'')+'</g>'
    })
    const rim='<path d="M55 2A53 53 0 0 1 55 108M55 17A38 38 0 0 1 55 93" stroke-width="2.6" fill="none"/>'
    const right=half(0)+rim
    add(id,110,110,right+half(1)+`<g transform="rotate(180 55 55)">${rim}</g>`)
    add(id+'_m',110,110,right)
  }
  add('ball',110,110,'<circle cx="55" cy="55" r="52" fill="#fffbee"/>'+
    '<g stroke="none">'+path('M3 55Q4 19 36 7Q23 21 39 36Q13 35 3 55','#ff6563')+
    path('M39 36Q55 4 82 12Q106 28 105 62Q84 26 39 36','#42c9fa')+
    path('M39 36Q66 81 97 83Q78 110 45 105Q22 88 39 36','#ffce38')+'</g>'+
    oval(39,36,12,11,'white'))
  for(const [id,fur] of [['penguin','#405681'],['rakko','#bc8259'],['ashika','#93a8c5'],['shirokuma','#fffdf4']]){
    const peng=id==='penguin', seal=id==='ashika'
    for(const happy of [false,true]){
      const ears=peng||seal?'':pair(45,path('M13 23C0 5 24 -2 29 14Z',fur)+oval(18,14,5,5,'#ffb7a0'))
      const arm=happy?'M23 60Q1 27 3 53Q4 67 20 73':'M20 54Q-2 78 11 79Q18 79 24 67'
      const face=peng?path('M45 25C17 0 4 53 28 57H62C86 53 73 0 45 25Z','white'):oval(45,46,19,13,'#fff1d7')
      const nose=peng?path('M34 42Q45 34 56 42L45 50Z','#ffbe38'):oval(45,40,6,4,ink)
      add(id+(happy?'_a':''),90,100,
        oval(45,92,38,4,'#648e9a55')+ears+
        path('M17 49C1 -11 89 -11 73 49Q92 94 45 93Q-2 94 17 49Z',fur)+
        oval(45,74,20,17,'#fff7df')+pair(45,path(arm,fur)+oval(28,89,12,6,peng?'#ffbe38':fur))+
        face+pair(45,(happy?path('M23 34Q29 23 35 34'):eye(29,32))+cheeks(21,43))+
        nose+(happy?path('M37 49Q45 52 53 49Q45 65 37 49Z','#ff7884'):path('M39 50Q45 56 51 50'))+
        (seal?pair(45,path('M30 47L11 44M30 51L12 55')):''))
    }
  }
  window.ART = Object.assign(window.ART || {}, art)
})()
