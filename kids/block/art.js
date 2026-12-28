(() => {
  const ink = '#293953'
  const svg = (body,w=120,h=140,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const path = (d,c,s='none') => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const pair = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const cream = '#fff5d7'
  const sky = goal => {
    const cloud = (x,y,r) => `<g transform="translate(${x} ${y}) scale(${r})">${path('M-60 0C-82 0-80-35-52-33C-47-73 10-77 20-39C42-50 55-33 55-24C83-25 83 0 61 0Z','#fffefa')}</g>`
    const rainbow = ['#ffb7b5','#ffdb9c','#fff6ad','#acf1ce','#a8dbff','#d1c4ff'].map((c,i)=>
      `<path d="M-58 385 A246 246 0 0 1 434 385" fill="none" stroke="${c}" stroke-width="${(goal?19:12)*2*(6-i)}"/>`).join('')
    return svg(`<g stroke="none"><path fill="#a6e6ff" d="M0 0H375V667H0Z"/>
      <path fill="#caf3ff" d="M0 288Q180 242 375 288V667H0Z"/>
      <g opacity="${goal ? .85 : .38}">${rainbow}</g>
      ${cloud(20,132,.8)}${cloud(338,92,.68)}${cloud(8,390,1)}${cloud(368,365,.85)}
      ${cloud(61,590,1.4)}${cloud(313,568,1.2)}
      ${goal?cloud(164,455,2.2)+cloud(331,463,1.4)+cloud(12,465,1.3):''}
      <path fill="#ffebba" d="M0 600H375V667H0Z"/>
      <path fill="#fff7d8" d="M0 600H375V610H0Z"/>
      ${goal?[83,187,291].map(x=>oval(x,421,41,6,'#d8edf5')).join(''):''}
      </g>`,375,667)
  }
  const art = {bg:sky(false),bg_goal:sky(true)}
  const animals = {
    kuma:['#d99457','#ffcb88'], usagi:['#fffaf3','#ffa3ab'],
    kaeru:['#83de80','#e4fa97'], inu:['#ffcc80','#ac6445'],
    hiyoko:['#ffdf55','#ff9a3e'], nezumi:['#abbdf7','#ffb6bf'], risu:['#ee9053','#a75936']
  }
  function friend(name,happy) {
    const [fur,accent] = animals[name]
    const ear = {
      kuma:oval(29,46,16,16,fur,ink)+oval(29,46,8,8,accent),
      usagi:oval(42,31,11,28,fur,ink)+oval(42,30,5,19,accent),
      kaeru:oval(36,50,18,17,fur,ink),
      inu:path('M41 43Q15 18 8 58C3 91 27 87 34 66Z',accent,ink),
      nezumi:oval(26,41,21,21,fur,ink)+oval(26,41,13,13,accent),
      risu:path('M22 61Q13 9 44 46Z',fur,ink)+oval(30,42,5,8,cream),
      hiyoko:''
    }[name]
    const tail = name==='risu'?path('M80 119C122 117 127 64 98 68Q76 70 92 93L75 99Z',accent,ink):''
    const arm = happy?'M29 106Q3 94 4 73C6 58 18 64 22 74L41 90Z':
      'M33 103Q8 91 8 24C8 8 25 8 26 24L44 87Z'
    const eyeY = name==='kaeru'?51:happy?67:59
    const eye = oval(41,eyeY,6,7,ink)+oval(39.5,eyeY-2,2,2,'white')
    const mouth = name==='hiyoko'?path('M48 77Q60 66 72 77Q60 96 48 77Z',accent,ink):
      (name==='kaeru'?'':oval(60,76,21,15,cream)+oval(60,69,6,4,ink))+
      path('M49 76Q60 81 71 76Q69 89 60 89Q51 89 49 76Z','#ff7881',ink)
    return svg(tail+pair(path(arm,fur,ink))+
      pair(oval(40,125,16,9,name==='hiyoko'?accent:fur,ink))+
      oval(60,101,33,26,fur,ink)+oval(60,108,20,15,cream)+pair(ear)+
      oval(60,70,45,35,fur,ink)+
      (name==='kaeru'?pair(oval(36,51,16,16,fur)):'')+
      (name==='inu'?oval(39,63,15,18,accent):'')+
      (name==='risu'?pair(path('M40 42L47 55L49 37Z',accent)):'')+
      pair(eye+oval(30,78,8,5,'#ff9295'))+mouth)
  }
  for(const name of Object.keys(animals)) {
    const holds = ['kuma','usagi','kaeru','inu'].includes(name)
    art[name] = friend(name,!holds)
    if(holds) art[name+'_a'] = friend(name,true)
  }
  const gold = '#ffdc55'
  ;['#ff6267','#53b6ff','#ffce39','#56d99c'].forEach((color,i)=>{
    const ribbon = i===2?'#ff795b':cream
    art['hako'+i] = svg(`<rect x="6" y="23" width="66" height="36" rx="7" fill="${color}"/>
      ${path('M8 29H70V36H8Z','#293953','none').replace('fill=', 'opacity=".13" fill=')}
      ${pairBow(ribbon)}
      <rect x="3" y="15" width="72" height="16" rx="5" fill="${color}"/>
      ${path('M32 32H46V57H32Z M31 17H47V29H31Z',ribbon)}
      ${oval(39,13,7,6,ribbon,ink)}`,78,62,3.4)
  })
  function pairBow(c) {
    return path('M39 15C10 23 14-12 39 12C64-12 68 23 39 15Z',c,ink)
  }
  art.hoshi = svg(path('M25 7Q30-2 35 7L41 18L54 20Q62 22 55 30L46 39L48 52Q48 60 40 55L30 50L18 56Q10 59 12 50L14 39L4 29Q-1 21 8 20L20 18Z',gold,ink)+oval(23,29,2.6,4,ink)+oval(37,29,2.6,4,ink)+path('M25 36Q30 42 35 36','none',ink),60,60,3)
  art.toranpo = svg(`<rect x="7" y="12" width="116" height="19" rx="9" fill="#198bb8"/>
    ${oval(65,12,62,9,'#59e2db',ink)}${oval(65,12,49,5,'#fff5d7')}
    ${[22,46,70,94].map(x=>path('M'+x+' 23h10v6h-10Z',gold)).join('')}`,130,34,3.5)
  art.ball = svg(oval(25,25,23,23,'#ff8256',ink)+oval(15,11,5,3,'#ffe4ba')+
    oval(16,24,2.8,4,ink)+oval(34,24,2.8,4,ink)+path('M19 31Q25 39 31 31','none',ink),50,50,3)
  window.ART = Object.assign(window.ART || {},Object.fromEntries(
    Object.entries(art).map(([key,value])=>['block/'+key,value])))
})()

