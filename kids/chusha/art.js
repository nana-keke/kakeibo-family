(() => {
  const ink = '#293953'
  const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const oval = (x,y,a,b,c,line='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${line}"/>`
  const rect = (x,y,w,h,r,c,line=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${line}"/>`
  const pair = (body,w=120) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const at = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
  const colors = {
    aka:['#ff625c','#ffc09a','#bd7149'],
    ao:['#459eff','#c1eaff','#fff9ef'],
    kiiro:['#ffca39','#fff3a4','#ffbc63'],
    midori:['#53d488','#c4faa8','#8add78']
  }
  function head(id) {
    const fur = colors[id][2]
    const ear = {
      aka:oval(33,39,15,15,fur,ink)+oval(33,39,8,8,'#ffae94'),
      ao:oval(44,27,11,24,fur,ink)+oval(44,26,5,16,'#ffb5bc'),
      kiiro:'<path fill="#ffbc63" d="M22 51 Q20 20 26 19 Q31 17 49 35"/><path fill="#ff9391" stroke="none" d="M28 41 L28 27 L40 37Z"/>',
      midori:oval(37,39,17,17,fur,ink)
    }[id]
    const frog = id==='midori'
    return pair(ear)+oval(60,63,46,35,fur,ink)+
      (id==='kiiro'?pair('<path d="M23 56l8 3 M22 65l8 1" stroke="#d78042"/>'):'')+
      (id==='aka'?oval(60,74,21,15,'#ffe4bc'):'')+
      pair(oval(30,74,9,5.5,'#ff9293')+oval(42,frog?48:59,6,7.5,ink)+oval(40,frog?45:56,2,2,'white'))+
      (frog?'':oval(60,68,4.5,3.2,ink))+
      '<path d="M49 74 Q60 89 71 74" fill="none" stroke-width="4"/>'
  }
  function child(id) {
    const [paint,light,fur] = colors[id]
    return svg(120,140,pair(oval(39,125,15,9,fur,ink)+
      '<path fill="'+paint+'" d="M43 96 Q24 94 17 73 L5 80 Q10 106 36 112Z"/>'+
      oval(12,73,9,11,fur,ink))+
      `<path fill="${paint}" d="M39 85 Q60 77 81 85 L90 116 Q60 129 30 116Z"/>`+
      oval(60,108,7,7,light)+head(id))
  }
  function car(id) {
    const [paint,light] = colors[id]
    return svg(80,130,pair(rect(3,22,12,25,5,ink)+rect(3,91,12,25,5,ink)+rect(2,49,13,10,5,paint),80)+
      rect(7,2,66,126,23,paint)+
      pair(oval(20,13,7,4,'#fff9c4')+rect(14,115,12,6,3,'#ffede0','none')+
      oval(32,19,2.3,3,ink)+rect(11,64,7,28,3,'#456688','none'),80)+
      '<path d="M37 23q3 4 6 0" fill="none" stroke-width="2"/><path fill="#ade7f4" d="M12 58 Q12 27 25 29 H55 Q68 27 68 58 Q40 69 12 58Z"/>'+
      at(20,24,.333,head(id))+
      '<path fill="#547694" d="M15 96 Q40 90 65 96 L61 108 Q40 114 19 108Z"/>'+
      rect(19,60,42,37,10,light)+
      '<path d="M26 71q0-4 5-4h12" stroke="white" fill="none" stroke-width="4"/>')
  }
  function tree(x,y,s) {
    return at(x,y,s,oval(0,3,31,28,'#97ce83')+pair(oval(15,0,17,19,'#80ce80'),0)+
      oval(0,-9,23,21,'#91db89')+oval(-7,-15,8,5,'#b9eda0'))
  }
  const ground = rect(0,0,375,667,0,'#e7e9ed','none')+
    '<path fill="#c1eaa1" stroke="none" d="M0 0H375V97Q310 128 192 107T0 111Z M0 612Q88 627 196 610T375 618V667H0Z"/>'+
    [[5,75,1.3],[52,64,.9],[128,25,1],[255,29,1.2],[343,73,1.2],[377,64,1],[12,648,1.2],[66,666,1],[308,665,1.2],[361,640,1]].map(p=>tree(...p)).join('')+
    [82,187,292].map(x=>rect(x-19,92,38,6,3,'#fff','none')).join('')
  const gate = '<path fill="#c1edff" stroke="none" d="M0 0H375V259H0Z"/>'+
    oval(65,82,59,17,'white')+oval(310,95,52,15,'white')+
    pair(rect(64,113,32,154,6,'#ff9384')+rect(57,245,46,24,5,'#ffc553')+
      '<path fill="#ff6963" d="M48 126L80 58L112 126Z"/><path fill="#fff1c9" d="M66 126L80 58L94 126Z"/>'+
      oval(80,57,7,7,'#ffce49',ink)+tree(21,245,1.5),375)+
    '<path fill="#ffce56" d="M94 134 Q187 5 281 134 V174 Q187 65 94 174Z"/>'+
    [119,149,187,225,255].map((x,i)=>oval(x,[130,106,96,106,130][i],7,7,'#fffbe2')).join('')+
    [83,187,291].map((x,i)=>car(['aka','ao','kiiro'][i]).replace('<svg ',`<svg x="${x-27}" y="196" width="54" height="88" `)).join('')
  const art = {'chusha/bg':svg(375,667,ground),'chusha/bg_goal':svg(375,667,ground+gate)}
  for (const id of Object.keys(colors)) {
    art['chusha/'+id] = car(id)
    art['chusha/'+id+'_ko'] = child(id)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()
