(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,t=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`
  const e = (x,y,a,b,c,s='none',t=3) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`
  const box = (x,y,w,h,r,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const star = (x,y,r,c) => p(`M${x} ${y-r}q1 ${r} ${r} ${r}q-${r} 1 -${r} ${r}q-1 -${r} -${r} -${r}q${r} -1 ${r} -${r}`,c,'none')
  function garden(day) {
    let scene = ''
    for(let i=0;i<40;i++){
      const a=day?[126,204,251]:[75,75,157], b=day?[255,243,191]:[177,170,238]
      scene+=box(0,i*10,375,11,0,'rgb('+a.map((v,j)=>Math.round(v+(b[j]-v)*i/40)).join(',')+')','none')
    }
    scene+=day ? e(185,97,56,56,'#fff7c9')+e(185,97,43,43,'#ffdc72') :
      p('M211 38C144 7 127 126 203 111Q230 105 234 83C191 103 170 53 211 38Z','#ffdf81',ink,2.5)+e(170,82,5,4,'#ffc56e')
    if(!day) for(const [x,y,r] of [[92,52,9],[130,105,6],[260,46,5],[287,93,10],[56,117,4],[143,26,4],[226,126,4],[121,258,8],[238,220,6],[303,272,8],[53,228,5]])
      scene+=star(x,y,r,'#ffe89a')
    for(const [x,y] of [[-12,263],[248,182],[62,197]])
      scene+=p(`M${x} ${y}q0 -17 19 -17c7 -30 48 -31 55 0q22 -1 22 17Z`,day?'#fffdf1':'#9291d6','none')
    if(!day){
      for(const x of [30,345]) scene+=box(x-8,126,16,292,7,'#cb8970')+box(x-12,121,24,19,8,'#ffd184')+box(x-5,162,4,170,2,'#efb682','none')
      scene+=p('M30 150H345', 'none',ink,5)+p('M30 150H345','none','#ffe2a1',2.5)
    }
    scene+=box(0,340,375,86,0,day?'#64b580':'#397f86','none')
    for(let i=0;i<11;i++){
      const x=i*39-6,y=332+12*Math.cos(i*2)
      scene+=e(x,y,34,37,day?'#80ce83':'#519e99')+e(x-8,y-22,9,4,day?'#b6e790':'#79c6af')
    }
    scene+=p('M0 395Q195 378 375 395V667H0Z',day?'#b9df83':'#81bca1','none')
    for(let i=0;i<6;i++){
      const y=409+i*48
      for(let j=-1;j<5;j++) scene+=box(j*105+(i%2)*52,y,100,43,16,day?'#ffe6bb':'#b9c3df','none')
    }
    for(const x of [15,168,318,362]){
      scene+=p(`M${x} 401q-14 -4 -14 -12l12 6q-4 -17 4 -21l3 19 10 -8q0 12 -15 16`,day?'#569d67':'#357c72','none')
      for(let i=0;i<5;i++) scene+=e(x+6*Math.cos(i*1.257),377+6*Math.sin(i*1.257),4,4,'#fff4df')
      scene+=e(x,377,4,4,'#ffb853')
    }
    scene+='<g opacity=".24">'+(day?[85,187,289].map(x=>e(x,422,41,7,'#706486')).join(''):e(255,543,84,12,'#364574')+e(95,543,49,9,'#364574')+e(69,383,25,5,'#364574')+e(135,383,25,5,'#364574'))+'</g>'
    return svg(375,667,scene)
  }
  const accessories = {
    shiro:p('M45 21Q22 20 24 4Q46 2 49 18Q53 3 74 6Q71 24 45 21Z','#8bda72')+p('M37 12L49 19L62 13','none','#428962',2),
    momo:p('M49 12Q24 -6 28 19Q29 30 49 19Q71 31 72 18Q76 -6 49 12Z','#ff647e')+e(50,15,6,6,'#ffbe65',ink),
    sora:box(34,3,32,19,7,'#5684db')+box(34,12,32,7,1,'#ffda68','none')+box(26,17,48,7,4,'#82bbff')
  }
  function ghost(id,state) {
    const hung=state==='h', dirty=state===''
    const color={shiro:'#ffffff',momo:'#ffe3ee',sora:'#dcf6ff'}[id]
    const crown=hung?'M14 57Q16 27 24 7Q26 2 31 8Q50 24 69 8Q74 2 76 7Q84 27 86 57':'M14 57C14 1 86 1 86 57'
    const arms=hung?'Q104 85 84 83L88 99':dirty?'C104 55 99 81 85 78L88 99':'C100 29 105 62 85 72L88 99'
    const left=hung?'L16 83Q-4 85 14 57':dirty?'L15 78C1 81 -4 55 14 57':'L15 72C-5 62 0 29 14 57'
    let body=p(crown+arms+'C91 113 78 113 70 105Q63 99 57 107Q50 114 43 107Q37 99 30 105C22 113 9 113 12 99Z'+left+'Z',color)
    body+=p('M15 92Q22 103 32 96Q39 91 46 98Q51 103 58 96Q66 91 73 98Q81 104 85 92L86 101Q85 114 71 103Q63 97 56 106Q50 112 44 106Q37 97 28 104Q13 115 14 99Z','#9bbce0','none').replace('<path','<path opacity=".36"')
    if(dirty) body+=p('M19 42Q23 23 40 20Q50 25 42 30Q36 31 36 37Q35 45 28 40Q26 36 19 42M60 87Q56 78 66 79Q75 82 76 72Q85 66 84 86L86 100Q85 111 74 103Q69 98 63 100Z','#b97b51','none')+e(49,35,4,3,'#cd9061')+e(30,85,7,5,'#bd8056')+e(20,78,3,3,'#cd9061')
    for(const x of [33,67]){
      body+=e(x===33?25:75,65,8,4.8,'#ff98a2')
      body+=hung?p(`M${x-6} 55q6 8 12 0`):e(x,55,5.6,6.6,ink)+e(x-1.5,53,2,2,'white')
      if(dirty) body+=p(x===33?'M26 46Q31 46 36 42':'M64 42Q69 46 74 46')
    }
    body+=dirty?p('M44 70Q50 64 56 70'):hung?p('M44 65Q50 72 56 65'):p('M40 64Q50 67 60 64C58 83 42 83 40 64Z','#f87583')+star(16,29,9,'#ffc441')+star(87,37,7,'#ffc441')
    return svg(100,116,body+accessories[id],3.4)
  }
  const art={'sentaku/bg':garden(false),'sentaku/bg_goal':garden(true)}
  for(const id of Object.keys(accessories))
    for(const state of ['','a','h']) art['sentaku/'+id+(state?'_'+state:'')]=ghost(id,state)
  art['sentaku/ki']=svg(170,187,
    box(16,168,29,15,5,'#52668a')+box(125,168,29,15,5,'#52668a')+
    box(2,3,166,173,22,'#6ac9d1')+box(3,3,164,164,21,'#fff9e7','none')+
    box(2,3,166,173,22,'none')+box(2,3,166,42,20,'#ffb463')+
    box(15,15,52,17,7,'#fff1ca')+p('M29 23H53')+
    e(101,24,6,6,'#92e1b0',ink)+e(121,24,6,6,'#ff7880',ink)+e(145,24,12,12,'#fff',ink)+p('M145 17V22')+
    e(85,107,59,59,'#81dce5',ink)+e(85,107,52,52,'#298bc2',ink)+box(139,94,13,26,6,'#fff5cc'),3.5)
  art['sentaku/futa']=svg(104,104,'<g opacity=".52">'+p('M13 39Q18 18 41 12M67 92Q83 86 90 70','none','white',7)+e(49,11,3,3,'white')+'</g>')
  art['sentaku/basami']=svg(20,32,p('M3 5Q3 1 7 2L10 11L13 2Q18 1 17 6L14 16L18 28Q18 31 12 30L10 24L8 30Q2 31 2 28L6 16Z','#ffcf55',ink,2)+e(10,16,3,3,'#fff4ce',ink,2))
  art['sentaku/awa']=svg(104,104,[[24,21,9],[48,10,7],[75,17,9],[94,47,8],[83,81,9],[53,94,8],[22,82,10],[10,49,7]].map(([x,y,r])=>
    `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#cbfaff" fill-opacity=".76" stroke="#efffff" stroke-width="2"/>${p(`M${-r*.6} -2Q${-r*.5} ${-r*.6} -1 ${-r*.65}`,'none','white',3)}</g>`).join(''))
  window.ART = Object.assign(window.ART || {},art)
})()
