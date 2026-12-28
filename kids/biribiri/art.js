(() => {
  const ink = '#293953', white = '#fffaf0'
  const svg = (size, body, fit='') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size}" ${fit} stroke="none" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`
  const oval = (x,y,a,b,c,s=0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s?ink:'none'}" stroke-width="${s}"/>`
  const path = (d,c,s=0) => `<path d="${d}" fill="${c}" stroke="${s?ink:'none'}" stroke-width="${s}"/>`
  const rect = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
  const both = draw => draw()+`<g transform="translate(80 0) scale(-1 1)">${draw()}</g>`
  const star = (x,y,r,c) => `<path transform="translate(${x} ${y}) scale(${r/10})" fill="${c}" d="M0 -10L3 -3 10 -2 5 3 6 10 0 6 -6 10 -5 3 -10 -2 -3 -3Z"/>`
  const art = {}
  function stage(goal) {
    let scene = rect(0,0,375,667,0,'#afe5dd')
    for(let x=0;x<375;x+=38) scene+=rect(x,0,17,667,0,'#c3eee2')
    scene+=rect(0,568,375,100,0,'#ffddaf')+rect(14,86,347,494,19,'#b86842')+
      rect(16,87,343,487,17,'#efa566')+rect(22,90,331,5,3,'#ffce87')+
      rect(29,101,317,463,6,'#985339')+rect(33,105,309,455,0,'#ffec91')
    for(let x=56;x<342;x+=44) scene+=path(`M188 438L${x} 105h22Z`,'#fff2ac')
    const top=goal?411:440
    scene+=rect(33,top,309,560-top,0,'#ffc276')+rect(33,top,309,5,0,'#fff1b2')+
      rect(33,top+38,309,522-top,0,'#e58b56')+rect(33,top+38,309,6,0,'#ffda8c')
    for(const x of [23,352]) for(const y of [96,570]) scene+=oval(x,y,4,4,'#be7349')
    for(let i=0;i<7;i++) scene+=path(`M${44+i*41} 12q20 7 40 0l-20 37Z`,['#ff8584','#ffcf55','#53bdb8'][i%3])
    if(goal) for(let i=0;i<32;i++){
      const x=59+(i%8)*36+Math.round(9*Math.sin(i*17))
      const y=135+Math.floor(i/8)*42+Math.round(13*Math.cos(i*23))
      const c=['#ef6682','#37b9ae','#9980da','#ff9246'][i%4]
      scene+=i%3?`<rect x="${x}" y="${y}" width="7" height="15" rx="2" transform="rotate(${i*43} ${x} ${y})" fill="${c}"/>`:star(x,y,10,c)
    }
    return svg('375 667',scene,'preserveAspectRatio="xMidYMax slice"')
  }
  art.bg=stage(false)
  art.bg_goal=stage(true)
  const cloud=(x,y)=>`<g transform="translate(${x} ${y})">${path('M0 0C-37 0 -34 -47 -4 -44C2 -88 62 -85 66 -43C103 -54 111 0 79 0Z','#fff')}</g>`
  art.kami0=svg('306 455',rect(0,0,306,455,0,'#75d7fa')+
    ['#ff717b','#ffa34b','#ffe15a','#65d79a','#659ef4','#b191ed'].map((c,i)=>
      `<circle cx="153" cy="279" r="${136-i*14}" fill="none" stroke="${c}" stroke-width="15"/>`).join('')+
    rect(0,279,306,176,0,'#75d7fa')+cloud(37,313)+cloud(193,313)+cloud(124,105)+cloud(92,431)+
    star(52,86,19,'#fff49b')+star(259,366,23,'#fff49b'))
  function balloon(x,y,c){
    return `<g transform="translate(${x} ${y})">${path('M0 60C38 110 -42 130 5 203','none',3)+path('M0 53L-9 67H9Z',c)+oval(0,0,51,59,c)+oval(-21,-29,10,14,'#ffffffaa')}</g>`
  }
  art.kami1=svg('306 455',rect(0,0,306,455,0,'#ffbdd6')+
    balloon(76,131,'#ff5976')+balloon(232,105,'#39c7cf')+balloon(152,276,'#ffad36')+
    star(145,62,24,'#fff894')+star(259,254,29,'#fff')+star(46,334,28,'#fff894')+star(223,403,20,'#fff'))
  const coats={usagi:'#fff9ee',kuma:'#d79157',lion:'#ffca50',penguin:'#486282',
    kaeru:'#80dc82',buta:'#ffa6af',neko:'#ffb452',koala:'#acbbcf'}
  function animal(id,c,open){
    let body=both(()=>oval(27,99,10,5.5,c,3))+oval(40,81,23,20,c,3)+oval(40,86,14,12,white)
    if(id==='lion') for(let i=0;i<10;i++){
      const t=i*Math.PI/5
      body+=oval(40+26*Math.cos(t),50+25*Math.sin(t),11,11,'#ec793b',2.5)
    }
    body+=both(()=>{
      switch(id){
        case 'usagi': return oval(26,24,9,21,c,3)+oval(26,23,4,14,'#ffafbc')
        case 'koala': case 'kuma': return oval(17,31,14,14,c,3)+oval(17,31,8,8,id==='koala'?white:'#995637')
        case 'neko': return path('M10 44Q9 12 16 16L34 30Z',c,3)+path('M15 35L16 23L26 31Z','#ff9381')
        case 'buta': return path('M12 43Q-6 10 30 26Z','#ed778f',3)
        case 'kaeru': return oval(24,34,13,13,c,3)
        default:return ''
      }
    })
    body+=oval(40,52,31,27,c,3)
    if(id==='penguin') body+=path('M40 43C9 9 -4 76 40 77C84 76 71 9 40 43',white)
    if(id==='neko') body+=both(()=>path('M31 27l2 9','none',3))+path('M40 26v12','none',3)
    const eye=id==='kaeru'?36:48
    body+=both(()=>oval(20,58,6,4,'#ff8291')+oval(27,eye,4,5,ink)+oval(26,eye-2,1.4,1.4,'white'))
    if(open) body+=path('M31 60Q40 63 49 60C49 77 31 77 31 60Z','#fa637b',2.5)
    else body+=path('M34 61Q40 68 46 61','none',2.5)
    if(id==='buta') body+=oval(40,55,9,5,'#f77994',2)+both(()=>oval(37,55,1.3,2,ink))
    else if(id==='koala') body+=oval(40,52,6,8,ink)
    else if(id==='penguin') body+=path('M33 54L40 50L47 54L40 59Z','#ffb538',2)
    else if(id!=='kaeru') body+=oval(40,54,4,3,ink)
    body+=both(()=>open?path('M20 79C9 83 -4 62 7 60Q12 58 21 69',c,3):
      path('M20 82C12 75 27 57 35 59C47 62 35 78 28 81',c,3))
    return svg('80 110',body)
  }
  for(const [id,color] of Object.entries(coats)){
    art[id]=animal(id,color,false)
    art[id+'_a']=animal(id,color,true)
  }
  window.ART = Object.assign(window.ART || {}, Object.fromEntries(
    Object.entries(art).map(([name,value])=>['biribiri/'+name,value])))
})()
