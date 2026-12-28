(() => {
  const art = {}
  const ink = '#293953'
  function add(name,w,h,body,line=4) {
    const slice = w===375 ? ' preserveAspectRatio="xMidYMax slice"' : ''
    art['ningyo/'+name] = `<svg viewBox="0 0 ${w} ${h}"${slice} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  }
  const oval = (x,y,a,b,color) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}"/>`
  const dot = (x,y,r,c) => oval(x,y,r,r,c)
  const path = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const plain = s => `<g stroke="none">${s}</g>`
  const at = (t,s) => `<g transform="${t}">${s}</g>`
  const pair = s => s+at('translate(150 0) scale(-1 1)',s)
  const gold = '#ffcb48', cream = '#fff5d8', pink = '#ff9090'
  function stage(y) {
    const curtain = path('M-5 0H48Q56 190 20 342Q38 410 39 566Q16 580 -5 573Z','#ed5655')
      +path('M20 0Q31 180 6 337Q20 448 13 571H-5V0Z','#d44351')
      +path('M-4 325Q12 334 27 327L24 350Q9 356 -4 346Z',gold)
    return plain(path('M0 0H375V667H0Z','#fff4cf')
      +oval(187,278,159,257,'#fff9e4')
      +path(`M0 ${y}H375V667H0Z`,'#f6bf83')
      +path(`M0 ${y}h375v9H0Z`,'#ffda98')
      +`<path d="M0 ${y+53}H375M0 ${y+119}H375M99 ${y}L52 667M275 ${y}L322 667" stroke="#eaaa72" stroke-width="2"/>`
      +curtain+at('translate(375 0) scale(-1 1)',curtain)
      +path('M0 0H375V64Q323 76 293 38Q187 100 82 38Q52 76 0 64Z','#ffcb58')
      +path('M0 0H375V56Q323 68 293 30Q187 92 82 30Q52 68 0 56Z','#ed5655'))
  }
  add('bg',375,667,stage(520))
  add('bg_goal',375,667,stage(395)+plain([83,187,291].map(x=>oval(x,422,39,6,'#e5a26b')).join('')
    +[ [85,195],[187,134],[285,183],[127,229],[249,220] ].map(([x,y],i)=>at(`translate(${x} ${y})`,path('M0 -16Q3 -3 13 0Q3 3 0 16Q-3 3 -13 0Q-3 -3 0 -16',i%2?pink:gold))).join('')))
  add('bou',300,34,'<rect x="2" y="2" width="296" height="30" rx="15" fill="#eaa35a"/>'+plain(path('M10 16Q10 8 20 8H280Q289 8 290 13Z','#ffda91')+oval(95,21,14,3,'#ce884b')))
  ;['#fa5151','#ffcd25','#409cf3','#45ce87'].forEach((c,i)=>{
    add('wa'+i,50,50,`<circle cx="25" cy="25" r="17" fill="none" stroke-width="15"/><circle cx="25" cy="25" r="17" fill="none" stroke="${c}" stroke-width="9"/><path d="M11 17Q15 10 22 10" stroke="white" fill="none" stroke-width="3"/>`)
  })
  const wood = '#ffcf98', fur = '#ce884e', snow = '#fffaf2', metal = '#83dce0'
  const heads = {
    pinoko: pair(dot(20,82,15,wood))+oval(75,66,66,60,'#854338')
      +path('M18 69Q20 119 75 123Q131 119 132 67Q91 64 72 37Q62 61 18 69Z',wood)
      +path('M98 26Q103 2 118 11Q130 23 111 32Q107 52 94 43Q82 34 98 26Z','#ff626a')+dot(103,29,7,gold),
    kuma: pair(dot(27,32,23,fur)+plain(dot(27,32,12,'#ffbe93')))
      +oval(75,72,69,54,fur)+plain(oval(75,96,28,22,cream))+oval(75,87,8,5,ink),
    usagi: pair(path('M38 58C5 -2 54 -19 64 47Z',snow)+plain(path('M45 47Q25 4 47 18L55 45Z','#ffadb3')))
      +oval(75,80,65,46,snow)+oval(75,89,5,3,pink),
    robo: path('M75 31V14')+dot(75,12,9,gold)+pair(oval(13,78,10,18,'#ff745a'))
      +'<rect x="12" y="28" width="126" height="97" rx="30" fill="#83dce0"/><rect x="23" y="44" width="104" height="71" rx="24" fill="#edfffb"/>'
  }
  const colors = {
    pinoko:[wood,'#ff606d','#47bdb7'],
    kuma:[fur,'#53c7b2','#fa794e'],
    usagi:[snow,'#ab91ed','#ea638b'],
    robo:[metal,gold,'#498cd5']
  }
  for (const [id,[skin,suit,shoe]] of Object.entries(colors)) {
    function doll(happy) {
      const eyes = happy ? path('M42 81Q50 66 58 81') : dot(50,78,8,ink)+dot(48,75,3,'white')
      return path('M48 119Q75 108 102 119L105 181Q105 200 88 200H62Q45 200 45 181Z',suit)
        +path('M48 124Q50 153 75 135Q100 153 102 124Z',cream)
        +dot(75,157,6,gold)+dot(75,178,6,gold)
        +heads[id]+plain(pair(eyes+oval(37,95,10,6,pink)))
        +path(happy?'M60 96H90C88 117 62 117 60 96Z':'M64 97Q75 110 86 97',happy?'#ff7778':'none')
    }
    const arm = '<rect x="10" y="3" width="24" height="74" rx="12" fill="'+suit+'"/>'
      +dot(22,78,19,skin)+plain(oval(15,73,4,6,'#ffffff99'))
    const leg = '<rect x="10" y="3" width="24" height="79" rx="12" fill="'+skin+'"/>'
      +path('M7 68H36V74Q49 77 47 91Q46 100 36 100H14Q5 100 5 90Z',shoe)
      +path('M7 89H47Q48 100 36 100H14Q5 100 7 89Z',cream)
    add(id+'_do',150,210,doll(false))
    add(id+'_te',44,100,arm)
    add(id+'_ashi',50,104,leg)
    const foot = at('translate(80 188) scale(.35)',leg)
    const hand = at('translate(98 131) rotate(-125) scale(.9) translate(-22 -10)',arm)
    add(id+'_a',120,140,at('translate(13.5 0) scale(.62)',pair(foot)+pair(hand)+doll(true)))
  }
  window.ART = Object.assign(window.ART || {},art)
})()
