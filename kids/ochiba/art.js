(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,color='none') => `<path d="${d}" fill="${color}"/>`
  const oval = (x,y,a,b,color) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}"/>`
  const pair = part => part + `<g transform="translate(120 0) scale(-1 1)">${part}</g>`
  const place = (x,y,s,r,part) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${part}</g>`
  const art = {}
  const leaves = [
    ['M28 45L9 43L14 37L3 25L17 27L15 11L25 19L31 3L36 19L47 12L44 28L57 24L47 37L52 42L33 45Z','#ff5544','M30 55L31 20M30 40L16 31M31 39L44 30'],
    ['M29 46Q12 41 4 28Q5 11 25 6L30 20L34 6Q51 7 56 25Q51 39 32 46Z','#ffda36','M31 56Q31 32 17 21M31 44Q33 31 44 21'],
    ['M12 46Q2 12 51 5Q58 46 12 46Z','#ff932e','M5 55L42 15M20 37L19 25M29 28L42 28'],
    ['M27 47C12 49 7 40 16 35C1 31 5 19 18 22C12 10 24 9 30 4C38 9 47 12 42 22C56 18 58 32 44 35C54 44 41 49 33 47Z','#c87842','M30 56V16M30 39L19 29M30 33L40 24']
  ].map(([d,c,v],i)=>{
    const leaf = path(d,c)+`<g stroke="#88402f" stroke-width="2.6">${path(v)}</g>`
    art['ochiba/ha'+i]=svg(60,60,leaf,3)
    return leaf
  })
  function park(goal) {
    let scene = '<g stroke="none"><path fill="#d6f2fb" d="M0 0H375V667H0Z"/>'
    scene += oval(187,80,62,12,'#fffdf2')+oval(167,72,23,18,'#fffdf2')+oval(200,67,28,24,'#fffdf2')
    scene += path('M0 214Q73 178 175 220Q290 170 375 209V667H0Z','#cedfa0')
    for (const [x,y,s,c] of [[90,242,.68,'#ffdc86'],[296,239,.72,'#ffbf91'],[20,269,1,'#ffa894'],[358,270,1.05,'#ffda79']]) {
      scene += place(x,y,s,0,oval(0,-103,61,78,c)+oval(-33,-83,39,40,c)+oval(36,-87,37,45,c)+path('M-10 1L-6 -65L-34 -98L-5 -78L0 -130L5 -86L32 -107L6 -70L11 1Z','#d4a581'))
    }
    scene += path('M0 260Q192 237 375 260V667H0Z','#ffebc2')+path('M0 260Q192 237 375 260V281Q180 249 0 285Z','#dfdf98')
    for(const [x,y] of [[78,345],[174,291],[310,416],[121,507],[260,550],[39,641],[195,657],[226,389]]) {
      scene += oval(x,y,12,3,'#f6d69e')+oval(x+16,y-5,4,2,'#f6d69e')
    }
    scene += '</g>'
    const feet = goal ? [[83,422,39],[187,421,47],[291,422,39]] : [[187,251,48]]
    for(const [x,y,w] of feet) scene += `<g stroke="none">${oval(x,y,w,7,'#d3b58066')}</g>`
    if(goal) [[58,105],[138,151],[248,115],[313,191],[94,232],[201,205],[52,470],[313,508],[111,67],[280,265]].forEach(([x,y],i)=>{
      scene += place(x,y,.46+i%3*.1,i*77,place(-30,-30,1,0,leaves[i%4]))
    })
    return svg(375,667,scene,3)
  }
  art['ochiba/bg']=park(false)
  art['ochiba/bg_goal']=park(true)
  function friend(name,fur,scarf,joy) {
    const rabbit=name==='usagi',fox=name==='kitsune', squirrel=name==='risu'
    const cream='#fff4da'
    let body = squirrel ? path('M39 122C-9 131 -4 56 25 69Q42 75 26 94Q19 103 40 101Z',fur) : ''
    body += pair(oval(41,126,14,8,fur))+oval(60,104,36,25,fur)
    body += `<g stroke="none">${oval(60,114,20,12,cream)}</g>`
    body += pair(joy ? path('M31 112C13 111 -4 81 9 78Q18 74 24 90L38 96Z',fur) : oval(31,105,11,13,fur))
    body += path('M69 99Q92 97 98 113L88 122L68 108Z',scarf)+path('M24 88Q60 97 96 88Q103 98 94 104Q60 114 26 104Q18 99 24 88Z',scarf)
    body += pair(rabbit ? place(40,32,1,-13,oval(0,0,13,28,fur)+oval(0,0,5,18,'#ffb4b3')) :
      fox ? path('M14 58L12 10Q14 3 48 33Z',fur)+path('M21 40L20 23L34 34Z',cream) :
      oval(29,31,squirrel?13:17,17,fur)+oval(29,31,7,8,'#f3a089'))
    body += path(rabbit?'M60 37C124 37 128 99 60 99C-8 99 -4 37 60 37Z':'M60 23C124 23 132 99 60 99C-12 99 -4 23 60 23Z',fur)
    body += '<g stroke="none">'
    if(fox||squirrel) body += path('M13 67Q33 59 60 77Q87 59 107 67Q103 97 60 97Q17 97 13 67',cream)
    else if(!rabbit) body += oval(60,77,23,17,cream)
    if(squirrel) body += pair(path('M43 27L48 40Q51 44 52 25Z','#934928'))+path('M56 25L60 42L64 25Z','#934928')
    body += pair(oval(40,61,6,7,ink)+oval(38,59,2,2,'white')+oval(28,75,9,5,'#ff9090'))
    body += oval(60,70,5,3.5,ink)+'</g>'
    body += joy ? path('M48 77Q60 80 72 77C71 99 49 99 48 77Z','#ff7380') : path('M50 77Q60 89 70 77')
    art['ochiba/'+name+(joy?'_a':'')]=svg(120,140,body)
  }
  for(const joy of [false,true]){
    friend('risu','#eb9953','#49c9bb',joy)
    friend('kuma','#bf8056','#ffcf38',joy)
    friend('kitsune','#ff9039','#55bce9',joy)
    friend('usagi','#fffaf1','#ff657a',joy)
  }
  let pile=path('M6 105Q32 67 64 51Q112 -22 171 53Q206 70 224 110Q125 138 6 105Z','#de7735')
  for(const [row,count] of [3,5,7,8].entries()){
    for(let i=0;i<count;i++){
      const x=115+(i-(count-1)/2)*26
      const y=26+row*24+Math.abs(i-(count-1)/2)*2
      pile+=place(x,y,.69,(i*97+row*49)%150-75,place(-30,-30,1,0,leaves[(i+row*3)%4]))
    }
  }
  art['ochiba/yama']=svg(230,130,pile,3)
  art['ochiba/hoki']=svg(70,150,
    path('M29 94V10A6 6 0 0 1 41 10V94Z','#cf8346')+
    path('M28 14V10Q35 1 42 10V25H28Z','#49c9bb')+
    path('M21 85Q35 79 49 85L66 137Q35 151 4 137Z','#ffcf50')+
    '<g stroke="#ce802e" stroke-width="3">'+path('M15 139L23 113M27 142L30 117M43 142L40 112M55 139L48 116')+'</g>'+
    path('M20 86Q35 82 50 86L54 101Q35 106 16 101Z','#ef5950'),3.5)
  window.ART = Object.assign(window.ART || {},art)
})()

