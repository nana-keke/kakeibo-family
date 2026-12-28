(() => {
  const ink = '#293953'
  const art = {}
  function draw(name, w, h, body, line = 4) {
    const fit = w === 375 ? ' preserveAspectRatio="xMidYMax slice"' : ''
    art['kagiana/' + name] = `<svg viewBox="0 0 ${w} ${h}"${fit} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  }
  const path = (d, fill = 'none') => `<path d="${d}" fill="${fill}"/>`
  const oval = (x,y,rx,ry,fill) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`
  const plain = body => `<g stroke="none">${body}</g>`
  const pair = (body, width = 120) => body + `<g transform="translate(${width} 0) scale(-1 1)">${body}</g>`

  function garden(goal) {
    let scene = '<rect width="375" height="667" fill="#baebfa"/>'
    scene += path('M0 119Q12 98 36 103C43 66 96 67 101 105Q129 97 142 119Z M235 76Q245 60 264 61C276 26 318 34 322 60Q347 54 360 76Z','#fffdf1')
    scene += pair(path('M0 330Q50 234 156 318V450H0Z','#a2dbba') +
      path('M12 418L19 243H31L36 418Z','#d6bb94') +
      oval(21,221,54,99,'#80cdb1') + oval(4,207,44,78,'#a1dfb6') +
      path('M0 372Q18 345 44 369Q69 333 104 373V442H0Z','#6fc5a3'),375)
    scene += path('M0 417Q185 379 375 417V667H0Z','#b9e690')
    if (goal) scene += path('M0 440Q175 423 375 440V667H0Z','#a9df84')
    else {
      scene += path('M0 440H375V667H0Z','#f7dfbd')
      scene += '<g stroke="#e8caa8" stroke-width="3">' + path('M0 473H375M0 528H375M0 606H375M92 440L78 473M277 440L292 473M183 473V528M50 528L20 606M324 528L355 606M180 606V667') + '</g>'
      scene += oval(187,451,133,11,'#dcc29f')
    }
    for (const x of [15,48,329,362]) {
      const y = 411 + x % 19
      scene += path(`M${x} ${y}q-10 -4 -10 -10q7 0 10 5q4 -9 11 -8q-2 10 -11 13`,'#59b996')
      scene += oval(x,y-13,6,5,'#fffdf2') + oval(x,y-13,2,2,'#ffc248')
    }
    if (goal) {
      for (const [x,w] of [[83,40],[187,51],[291,40]]) scene += oval(x,423,w,7,'#83c775')
      scene += path('M44 168L50 182L65 188L50 194L44 209L38 194L23 188L38 182Z M304 95L312 116L333 124L312 132L304 153L296 132L275 124L296 116Z','#fff8ac')
    }
    draw(goal ? 'bg_goal' : 'bg',375,667,plain(scene))
  }
  garden(false)
  garden(true)

  const frame = path('M125 52V8') + path('M125 9C144 1 149 19 172 10V36C150 45 144 26 125 35Z','#ff6877') +
    oval(125,7,4,4,'#ffdb64') +
    path('M10 292V163A115 115 0 0 1 240 163V292Z','#bac5dd') +
    '<g stroke="#7786a3" stroke-width="2.5">' + pair(path('M11 170H44M11 225H44M24 108L52 124M65 66L82 95M105 51L111 84'),250) + '</g>' +
    pair(path('M5 294V273Q5 268 10 268H44V294Z','#dee4ef'),250) +
    path('M44 293V164A81 81 0 0 1 206 164V293Z','#84513e')
  const panel = path('M50 291V164A75 75 0 0 1 200 164V291Z','#e99551') +
    '<g stroke="#bc653b" stroke-width="3">' + pair(path('M75 111V289M100 95V290'),250) + path('M125 90V290') + '</g>' +
    pair(path('M49 175H79Q93 184 79 193H49Z M49 245H79Q93 254 79 263H49Z','#637696') +
      plain(oval(73,184,3,3,'#fff1ba') + oval(73,254,3,3,'#fff1ba')),250) +
    oval(125,110,48,48,'#ffbe36') + plain(oval(125,108,43,43,'#fff0a0')) +
    oval(125,199,29,32,'#ffcc53') +
    path('M118 198A13 13 0 1 1 132 198L137 216H113Z','#19263a')
  draw('tobira',250,300,frame + panel)
  draw('tobira_a',250,300,frame + path('M45 292V164A80 80 0 0 1 205 164V292Z','#fff7be') +
    plain(oval(125,210,76,81,'#fffde3')) +
    pair(path('M44 153L9 174V294L44 289Z','#ec9852') + path('M24 176V277') + oval(18,226,5,6,'#ffda60'),250))

  const shapes = {
    hoshi: ['#ffda32','M35 8Q40 -1 45 8L54 26L73 29Q81 31 75 38L61 52L64 71Q65 79 57 75L40 66L23 75Q15 79 16 71L19 52L5 38Q-1 31 7 29L26 26Z'],
    heart: ['#ff7196','M40 76C34 73 3 51 3 29C3 6 27 -1 40 18C53 -1 77 6 77 29C77 51 46 73 40 76Z'],
    hana: ['#65caff','M24 24C20 -4 60 -4 56 24C84 20 84 60 56 56C60 84 20 84 24 56C-4 60 -4 20 24 24Z'],
    tsuki: ['#66de99','M53 5C27 -1 3 17 5 43C7 79 55 90 74 57C77 52 74 50 70 52C38 64 24 23 54 11Q61 7 53 5Z']
  }
  const stem = path('M32 66V6Q32 3 36 3H65V17H53V26H61V39H48V66Z','#ffbe38') +
    plain(path('M36 7H61V11H40V58H36Z','#fff5ac')) +
    path('M29 52H51Q58 58 51 64H29Q22 58 29 52Z','#ffdd63')
  for (const [name,[color,d]] of Object.entries(shapes)) {
    const mark = path(d,color) + (name === 'hana' ? oval(40,40,11,11,'#fff090') : '') +
      plain(oval(...({hoshi:[34,24],heart:[19,22],hana:[35,15],tsuki:[20,25]})[name],4,5,'#fffde0'))
    draw('s_'+name,80,80,mark)
    draw('k_'+name,80,130,stem + `<g transform="translate(0 50)">${mark}</g>`)
  }
  const friends = {
    usagi: ['#fff7ec','#ffb0b8',path('M25 52C15 -9 51 -14 51 46Z','#fff7ec') +
      plain(oval(37,27,6,17,'#ffb0b8'))],
    kuma: ['#da925c','#ffe0a6',oval(27,44,17,17,'#da925c') + plain(oval(27,44,10,10,'#ffbf92'))],
    neko: ['#ffbb5a','#fff1ca',path('M16 66L17 26Q18 19 24 23L51 42Z','#ffbb5a') +
      plain(path('M23 49L24 32L37 41Z','#fa9181'))],
    dragon: ['#68d5a6','#fff19c',path('M29 43Q24 32 27 16Q29 10 34 16L50 36Z','#ffe471') +
      path('M16 63L5 50L23 48Z','#ff9a61')]
  }
  function friend(name, happy) {
    const [coat, accent, ear] = friends[name]
    const paw = happy ? 'M26 94C9 94 -3 72 7 65Q17 58 32 78' : 'M26 85C1 95 12 119 29 106'
    let body = pair(oval(36,125,15,9,coat) + path(paw,coat)) + pair(ear)
    body += path('M15 78C15 47 34 34 60 34S105 47 105 78C105 111 88 129 60 129S15 111 15 78Z',coat)
    body += plain(oval(60,110,24,15,name === 'usagi' ? '#ffe3e0' : accent))
    if (name === 'neko') body += plain(path('M47 36Q51 61 55 35M63 35Q68 61 72 36','#cf783f')) + pair(path('M20 82L9 80M21 89L11 93'))
    if (name === 'dragon') body += plain(pair(oval(32,58,4,5,'#39ae8a') + oval(39,51,3,3,'#39ae8a')))
    if (name === 'kuma') body += plain(oval(60,86,21,17,accent))
    body += plain(pair(oval(39,72,6.5,7.5,ink) + oval(37,69,2.3,2.3,'white') + oval(30,86,9,5,'#ff9291')))
    if (name !== 'dragon') body += plain(oval(60,79,5,3.5,ink))
    else body += plain(pair(oval(55,79,2,2,ink)))
    body += happy ? path('M47 87Q60 84 73 87C72 108 48 108 47 87Z','#ab455b') +
      plain(path('M51 96Q60 90 69 96Q60 106 51 96','#ff959d')) : path('M51 86Q60 97 69 86')
    draw(name + (happy ? '_a' : ''),120,140,body,3.5)
  }
  for (const name of Object.keys(friends)) {
    friend(name,false)
    friend(name,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()

