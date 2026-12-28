(() => {
  const ink = '#293953', cream = '#fff6df', gold = '#ffce59', red = '#ff6269'
  const svg = (body,w,h,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const box = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const star = (x,y,k,c=gold,s='none') => at(x,y,k,path('M0 -18 Q3 -18 7 -7 L18 -5 Q21 -3 12 5 L13 16 Q12 19 0 12 Q-16 22 -13 12 L-12 5 Q-25 -6 -15 -6 L-6 -7 Q-2 -18 0 -18Z',c,s))
  const flower = (x,y,k,c) => at(x,y,k,Array.from({length:5},(_,i)=>`<g transform="rotate(${72*i})">${oval(0,-10,8,9,c)}</g>`).join('')+oval(0,0,7,7,gold))
  function room(goal) {
    const y = goal?421:520
    return svg(box(-5,-5,385,680,0,'#ffe9d9')+
      box(39,62,297,288,42,'#f6c7ad')+box(44,55,287,284,38,cream)+
      box(56,67,263,260,29,'#a6ade6')+box(56,187,263,140,25,'#cabdea')+
      path('M56 260 Q90 221 150 267 T319 246 V300 Q319 327 290 327 H85 Q56 327 56 298Z','#efd1e6','none')+
      path('M265 88 A32 32 0 1 0 297 133 Q255 141 265 88','#fff1be','none')+
      [[92,116,0.6],[151,156,.4],[211,98,.35],[287,210,.5],[104,237,.3],[231,253,.6],[140,288,.4]].map(p=>star(...p,'#fff6d5')).join('')+
      box(181,63,13,268,2,cream)+box(50,179,276,12,2,cream)+box(32,322,311,17,8,cream)+
      pair(path('M-8 26 H96 Q92 133 31 201 Q68 266 69 344 Q34 359 -8 345Z','#9cdcd6','none')+path('M56 29 Q50 127 11 189 M16 220 Q39 279 38 340','none','#83cfc9')+box(-6,192,47,17,8,'#ffcc74'),375)+
      box(-6,y,390,260,0,'#f7c38e')+box(-6,y,390,8,0,'#ffe0ae')+
      path(`M-5 ${y+49}h385 M-5 ${y+136}h385`,'none','#edaf7e')+
      (goal?[83,187,291].map(x=>oval(x,421,40,7,'#df9e77')).join('')+
      [[75,208,1],[131,128,.75],[221,194,.55],[297,243,.85],[55,287,.42],[259,157,.4],[159,225,.38]].map(p=>star(...p,'#ffea79','#fffbed')).join(''):oval(159,584,118,13,'#dfa178')),375,667,3)
  }
  const art = {
    bg:room(false), bg_goal:room(true),
    hako_oku:svg(box(5,-68,215,94,14,gold,ink)+box(13,-60,199,78,10,'#bb4359',ink)+
      box(20,-53,185,59,9,'#ed6872')+pair(path('M20 -45 Q38 -40 43 -22 M22 -24 L34 -15','none','#ff9892'),225)+
      box(2,3,221,36,9,'#9b4057',ink),225,150),
    hako:svg(pair(box(17,120,35,24,10,gold,ink),225)+
      box(5,12,215,119,14,'#58bbb9',ink)+box(12,27,201,92,10,'#8be1d1')+
      box(2,12,221,17,7,gold,ink)+box(9,16,206,4,2,cream)+
      box(5,112,215,20,8,gold,ink)+
      pair(flower(37,72,.89,'#fff7db')+star(66,50,.4)+star(68,93,.34)+oval(37,122,4,4,'#e39046'),225)+
      oval(112,71,34,34,'#fff2c9',ink)+star(112,71,1.37,gold,ink)+oval(107,64,4,3,cream)+
      oval(208,85,10,10,gold,ink),225,150),
    nigiri:svg(oval(25,25,23,23,'#d93f55',ink)+oval(24,22,20,19,red)+oval(17,15,7,5,'#fff0df'),50,50),
  }
  const animals = [
    ['usagi','#fffaf0','#ef729e'],['kuma','#e7a267','#52b9be'],
    ['penguin','#52688b','#ffc34f'],['neko','#ffbe65','#a08ae6'],['hitsuji','#fff6df','#ff8779']
  ]
  function doll(name,fur,dress,happy) {
    const bunny=name==='usagi', bird=name==='penguin', sheep=name==='hitsuji'
    const paw=sheep?'#efbd96':bird?'#ffbd54':fur
    let ears='', face=''
    if(bunny) ears=pair(box(30,3,22,49,11,fur,ink)+box(37,10,8,28,4,'#ffb2bd'))
    if(name==='kuma') ears=pair(oval(26,35,16,16,fur,ink)+oval(26,35,8,8,'#fa8875'))
    if(name==='neko') ears=pair(path('M17 54 L20 20 Q21 14 27 18 L50 34',fur)+path('M25 40 L26 26 L38 35Z','#ff927d','none'))
    if(sheep) ears=pair(oval(18,59,14,10,paw,ink))
    if(bird) face=pair(oval(43,64,23,24,cream))+oval(60,75,31,14,cream)
    if(sheep) face=oval(60,64,38,29,'#ffdbb6')+pair(path('M20 54 Q4 40 24 33 Q23 16 43 22 Q49 9 60 18',fur))+oval(60,32,21,12,fur)
    if(name==='neko') face=pair(path('M41 32 l6 12 M21 68 l9 -2 M23 77 l8 -3','none','#df864f'))
    if(name==='kuma') face=oval(60,73,18,13,cream)
    const eyes=happy?oval(40,60,6,7,ink)+oval(38,58,2,2,'white'):path('M33 59 Q40 68 47 59')
    const mouth=bird?path('M49 70 Q60 61 71 70 Q60 86 49 70Z',gold):
      oval(60,68,5,3,ink)+(happy?path('M51 73 H69 Q60 91 51 73Z','#ff8391'):path('M60 69 V72 Q55 78 51 73 M60 72 Q65 78 69 73'))
    return svg(pair(oval(42,126,14,8,paw,ink))+
      pair(happy?path('M42 98 Q13 60 6 77 Q2 92 35 112Z',fur):
        path('M39 91 Q12 91 16 105 Q20 117 40 105Z',fur))+
      oval(60,103,29,24,dress,ink)+
      (bunny||sheep?path('M35 102 Q60 111 85 102 L101 118 Q93 129 79 122 Q60 133 41 122 Q27 129 19 118Z',dress)+pair(path('M45 112 l-4 5','none',cream)):
        pair(path('M60 96 Q33 77 40 108Z',gold))+oval(60,97,6,6,red,ink))+
      ears+oval(60,59,46,34,fur,ink)+face+
      pair(eyes+oval(sheep?32:30,72,8,5,'#ff969c'))+mouth+
      (bunny?flower(34,34,.56,dress):''),120,140,4.5)
  }
  for(const [name,fur,dress] of animals){
    art[name]=doll(name,fur,dress,false)
    art[name+'_a']=doll(name,fur,dress,true)
  }
  ;[red,'#55c5b8','#be92ee'].forEach((color,i)=>{
    art['onpu'+i]=svg(i===1?
      path('M12 37 V12 L45 4 V39 C45 50 27 51 27 42 Q27 34 38 35 V17 L19 22 V44 C19 56 2 56 2 46 Q2 38 12 37Z',color):
      path('M20 34 V4 Q38 6 44 23 Q35 18 28 18 V42 C28 56 4 57 4 44 Q4 33 20 34Z',color)+oval(13,41,4,2,cream),50,56)
  })
  window.ART = Object.assign(window.ART || {},Object.fromEntries(
    Object.entries(art).map(([key,value])=>['orugo/'+key,value])))
})()
