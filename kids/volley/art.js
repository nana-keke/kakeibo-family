(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const pair = (body,w=120) => body+`<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const art = {}
  function park(goal) {
    let sky = '<rect width="375" height="667" fill="#bcecff" stroke="none"/>'
    for (const [x,y] of [[63,116],[309,79],[253,169]]) {
      sky += oval(x,y,43,11,'#fffef6')+oval(x-9,y-9,19,17,'#fffef6')+oval(x+13,y-5,14,12,'#fffef6')
    }
    sky += path('M0 303 Q74 234 194 306 Q311 245 375 279 V460 H0Z','#b3e69d','none')
    sky += pair(path('M8 378 L14 215 H29 L35 378Z','#d6a474','none')+
      oval(15,212,58,68,'#80d497')+oval(47,235,37,39,'#80d497')+oval(20,177,43,39,'#a1e58d')+
      oval(37,164,8,4,'#d6f6a2')+oval(12,186,6,4,'#d6f6a2'),375)
    for(let x=0;x<400;x+=26) sky+=oval(x,354,25,25+x%17,'#66c595')
    for(let x=5;x<390;x+=19) {
      const y=342+9*Math.sin(x)
      const petal=['#fffaf1','#ffabb5','#ffdf75'][x%3]
      for(let i=0;i<5;i++) sky+=oval(x+5*Math.cos(i*1.257),y+5*Math.sin(i*1.257),4,4,petal)
      sky+=oval(x,y,3,3,'#ffa853')
    }
    sky+=path('M0 364 Q180 352 375 364 V667 H0Z','#b9eb90','none')
    sky+=path('M0 430 Q187 421 375 430 V667 H0Z','#a8e584','none')
    return svg(375,667,sky+(goal?oval(187,420,68,8,'#91d579')+pair(oval(84,421,45,6,'#91d579'),375):oval(187,370,60,7,'#98d97a')))
  }
  art.bg=park(false)
  art.bg_goal=park(true)
  let mesh=''
  for(let x=54;x<330;x+=15) mesh+=`M${x} 17V92`
  for(let y=31;y<95;y+=15) mesh+=`M49 ${y}H326`
  art.net=svg(375,110,pair(oval(47,99,20,5,'#91ce73')+
    path('M40 98V11Q47 4 54 11V98Q47 102 40 98Z','#edab65')+
    path('M45 17V88','none','#ffdb91')+oval(47,10,7,5,'#ffce83',ink),375)+
    `<g stroke-width="1.6">${path(mesh,'none','#fcfff3')}</g>`+
    path('M49 12H326V22H49Z','#fffdf0')+path('M49 90H326V95H49Z','#fffdf0'),2.6)
  const eye = (x,y) => oval(x,y,5,7,ink)+oval(x-1,y-3,1.9,2,'white')
  ;['#ff6575','#53baff','#ffda49'].forEach((color,i)=>{
    art['f'+i]=svg(100,110,path('M48 93L44 106Q50 108 56 106L52 93Z',color)+
      oval(50,50,46,46,color,ink)+path('M19 36Q23 22 37 19','none','#fff9ea')+
      oval(45,16,3,2,'white')+pair(eye(35,49)+oval(24,61,8,5,i===0?'#ffadb0':'#ff958e'),100)+
      path('M42 60Q50 72 58 60'))
  })
  function animal(id,pose,fur,trim) {
    const bunny=id==='usagi', bird=id==='penguin', panda=id==='panda'
    const up=!!pose, joy=pose==='_a'
    const ear=bunny?oval(39,30,12,27,fur,ink)+oval(39,30,5,19,'#ffb4bb'):
      bird?'':oval(27,37,16,16,panda?ink:fur,ink)+oval(27,37,9,9,panda?'#51617a':'#e49b69')
    const paw=panda?ink:bird?'#ffb647':fur
    const feet=pair(oval(39,126,17,10,paw,ink))
    const suit=path('M28 88Q12 133 60 131Q108 133 92 88Z',trim)+
      path('M28 86L25 113Q60 119 95 113L92 86Z','#fffdf5')+
      path('M46 96Q60 114 74 96', 'none',trim)+path('M60 118V129')
    const arms=pair(up?path('M29 105Q2 85 6 39Q7 24 20 27Q30 29 27 46L44 86Z',paw):
      path('M34 94Q8 95 14 111Q19 121 39 111Z',trim))
    const face=oval(60,65,49,38,fur,ink)+
      (bird?path('M17 73Q19 42 60 57Q101 42 103 73Q98 100 60 101Q22 100 17 73','#fffdf6','none'):'')+
      path('M14 51Q60 41 106 51L109 61Q60 52 11 61Z',trim)+
      oval(60,51,6,4,'#fff8cf')+
      pair((panda?oval(39,72,13,13,ink):'')+
        (joy?path('M33 73Q39 62 45 73','none',panda?'white':ink):
        panda?oval(39,71,6,7,'white')+oval(40,72,4,5,ink)+oval(39,70,1.5,1.5,'white'):eye(39,71))+
        oval(27,84,8,5,'#ff9ba1'))+
      (bird?path('M49 81Q60 72 71 81Q60 96 49 81Z','#ffc047'):
      oval(60,79,4,3,ink)+(joy?path('M51 84H69Q68 101 60 96Q52 96 51 84Z','#ff7880'):path('M51 84Q60 94 69 84')))
    return svg(120,140,feet+suit+arms+pair(ear)+face+
      (up?'':pair(oval(40,106,13,11,paw,ink))))
  }
  for(const [id,fur,trim] of [['usagi','#fff8f3','#fa616e'],['kuma','#f5ba78','#39bbaa'],['panda','#fffefa','#ff914c'],['penguin','#43729a','#ed6495']]){
    for(const pose of ['','_t','_a']) art[id+pose]=animal(id,pose,fur,trim)
  }
  for(const key of Object.keys(art)) art['volley/'+key]=art[key]
  window.ART=Object.assign(window.ART||{},Object.fromEntries(Object.entries(art).filter(([key])=>key.startsWith('volley/'))))
})()
