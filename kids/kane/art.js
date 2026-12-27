(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3.6) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,color='none') => `<path d="${d}" fill="${color}"/>`
  const oval = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`
  const pair = body => body + `<g transform="translate(100 0) scale(-1 1)">${body}</g>`
  const paint = body => `<g stroke="none">${body}</g>`
  const bell = svg(170,210,`
    <g fill="#50988c">
      <path d="M67 33C47 9 77 -8 85 11C96 -9 124 14 103 33L94 27Q104 10 85 24Q67 10 76 27Z"/>
      <path d="M13 184Q26 159 27 88Q27 29 85 27Q143 29 143 88Q144 159 157 184Z"/>
    </g>
    ${paint(path('M32 160Q40 121 39 77Q44 38 83 35Q59 48 58 80L53 160Z','#78bdab')+
      path('M117 46Q140 73 121 176H151Q141 129 140 88Q139 59 117 46','#397c79'))}
    ${path('M26 80Q85 69 144 80L145 90Q85 80 25 90Z M21 149Q85 139 149 149L151 159Q85 149 19 159Z','#8ac6ac')}
    ${[51,74,97,120].map(x=>oval(x,59,6,7,'#acd8b3')).join('')}
    ${path('M72 85V145M98 85V145')}
    ${oval(85,116,22,22,'#91cbb0')+oval(85,116,12,12,'#5dab9b')}
    ${oval(135,151,13,16,'#eac373')+oval(135,151,6,9,'#cb8c49')}
    ${path('M4 186Q6 176 17 174Q85 163 153 174Q164 176 166 186V197Q85 219 4 197Z','#65ae99')}
    ${path('M5 186Q85 205 165 186')}
    ${paint(path('M21 180Q43 176 68 177L68 183Q44 183 21 187Z','#bde6c8'))}
  `,3.8)
  const log = svg(150,40,`
    ${path('M14 2H136C152 2 152 38 136 38H14Z','#d28a49')}
    ${paint(path('M20 6H135Q141 6 142 13H20Z','#ffca78')+path('M22 29Q87 33 145 25Q143 36 136 36H15Z','#ac633e'))}
    <g stroke="#965334" stroke-width="2">${path('M49 17Q65 14 81 17T110 16M59 25Q68 23 77 25M94 24H106')}</g>
    ${oval(14,20,12,18,'#ffdb93')+oval(14,20,6,11,'#f1ac56')}
    ${[35,121].map(x=>`<g transform="translate(${x} 0)">${path('M-7 3Q0 0 7 3V37Q0 40 -7 37Z','#ffe29d')}<g stroke="#bc8648" stroke-width="2">${path('M-5 13L5 7M-5 23L5 17M-5 33L5 27')}</g></g>`).join('')}
  `,3)
  const background = goal => svg(375,667,`
    ${paint(`
      <path fill="${goal?'#ffe6a3':'#a6e4f6'}" d="M0 0H375V667H0Z"/>
      <path fill="#fff0bf" d="M0 215Q172 165 375 209V400H0Z"/>
      ${oval(254,235,goal?74:42,goal?74:42,'#fffbd6')}
      ${path('M0 196H81C95 196 94 183 78 183Q69 160 49 176Q34 162 23 183H0ZM274 255H375V233H348Q330 204 311 232Q294 224 289 243H274Q261 249 274 255','#fffdf0')}
      ${path('M0 268Q66 214 115 256T213 279Q274 223 318 267L375 234V450H0Z','#abaed1')}
      ${path('M0 296Q64 249 136 305T281 301Q333 276 375 300V466H0Z','#83c3b6')}
      ${path('M0 373Q16 337 50 354Q89 304 132 359Q203 329 240 370Q283 323 317 352Q364 332 375 358V667H0Z','#add977')}
      ${path('M0 459H375V667H0Z','#ffe4b2')}
      <g stroke="#efca98" stroke-width="3">${path('M0 508H375M0 580H375M0 661H375M125 470L114 508M245 470L257 508M186 508V580M90 580L65 661M280 580L308 661')}</g>
      ${path('M0 475Q56 501 27 551Q58 584 34 616Q64 619 75 667H0ZM375 478Q322 502 349 547Q319 570 342 610Q301 631 299 667H375Z','#acd967')}
    `)}
    ${[45,330].map(x=>`<g transform="translate(${x} 0)">
      ${path('M-16 131H16V438H-16Z','#dc7350')}
      ${paint(path('M-12 159H-6V425H-12Z','#ffad72'))}
      ${path('M-21 421H21L25 449H-25Z','#bbc7cd')}
      ${path('M-24 136H24V164H-24Z','#ffbd62')}
    </g>`).join('')}
    ${path('M0 447H375V470H0','#cd8458')}
    ${path('M0 435H375V452H0','#ffc480')}
    ${path('M16 118H359V150H16Z','#b96043')}
    ${path('M3 81Q69 104 153 50Q187 27 222 50Q306 104 372 81Q357 119 328 130H47Q18 119 3 81Z','#516d88')}
    ${path('M5 83Q83 124 187 60Q292 124 370 83L360 102Q298 137 187 82Q76 137 15 102Z','#87b6bf')}
    ${path('M169 127L187 109L205 127L187 145Z','#ffcf61')}
    ${goal ? path('M181 143H193V164H181Z','#c18c50')+
      '<g transform="translate(187 156) scale(.71) translate(-85 0)">'+
      bell.replace('<svg ', '<svg width="170" height="210" ')+'</g>'+
      path('M0 407H375V435H0Z','#ffda98')+
      path('M0 419H375M111 407L105 435M187 407V435M263 407L269 435')
      :path('M124 150H136V209H124Z','#c18c50')}
    ${paint((goal?[74,149,226,301]:[78,296,98,276]).map((x,i)=>oval(x,goal?424:i<2?554:644,32,6,'#e8bb86')).join(''))}
  `,3)
  const animals = {
    neko:['#ffb54e','#fff2cc',path('M12 45L14 9Q15 3 21 7L43 24Z','#ffb54e')+paint(path('M18 31L19 15L32 24Z','#ff9283'))],
    inu:['#fff1d1','#d88a50',path('M34 24Q16 8 8 34Q-1 68 21 57Q32 48 34 24Z','#bb7042')],
    tanuki:['#c68a62','#704539',oval(24,23,15,15,'#a46948')+paint(oval(24,23,8,8,'#654338'))],
    suzume:['#dc8550','#fff2cf',path('M50 27Q27 13 39 5Q45 2 50 14Q58 3 63 10Q66 17 50 27Z','#c46b3d')]
  }
  function sleeping(id) {
    const [coat,accent,ear] = animals[id]
    if (id==='suzume') return svg(100,90,`
      ${path('M64 62L94 51L88 68L66 75Z','#995137')}
      ${oval(49,50,38,34,coat)}
      ${paint(oval(43,59,30,23,accent)+oval(29,48,16,14,'#fff6dc')+oval(36,52,5,5,'#744439'))}
      ${path('M13 48L4 54L16 58Z','#ffbe36')}
      ${path('M19 42Q26 49 33 42')}
      ${path('M43 55Q52 28 80 46Q82 70 53 73Q36 72 43 55Z','#b56240')}
      ${path('M55 55Q61 62 70 55')}
    `,3.5)
    const tail = {neko:'#ed913a',inu:accent,tanuki:'#805047'}[id]
    return svg(100,90,`
      ${oval(59,52,37,31,coat)}
      ${path('M84 40C109 67 83 89 50 83C38 80 41 66 53 67Q81 72 78 52',tail)}
      ${id==='tanuki'?paint(path('M60 69L64 83L74 81L69 67ZM79 59L91 66L95 57L79 51Z','#503c42')):''}
      ${oval(30,78,19,6,'#fff0ce')}
      <g transform="translate(2 24) scale(.58 .65)">
        ${pair(ear)}
        ${oval(50,49,41,32,coat)}
        ${id==='neko'?path('M37 20L40 30M50 18V29M63 20L60 30'):''}
        ${id==='inu'?paint(oval(31,44,17,19,accent)):''}
        ${id==='tanuki'?paint(path('M11 44Q27 29 50 39Q73 29 89 44Q83 70 50 58Q17 70 11 44','#644044')):''}
        ${paint(oval(50,66,19,11,'#fff4da'))}
        <g stroke-width="5">${pair(path('M23 47Q31 55 39 47'))}</g>
        ${oval(50,61,5,3,ink)}
      </g>
    `,3.5)
  }
  function child(id) {

    const [coat,paw,ear] = animals[id]
    const bird = id==='suzume'

    const face = path('M10 49C10 6 90 6 90 49C90 92 10 92 10 49Z',coat)
    const markings = {
      neko:path('M39 18L41 27M50 17V29M61 18L59 27'),
      inu:paint(oval(32,43,16,19,paw)+oval(50,58,17,12,'#fffaf0')),
      tanuki:paint(path('M14 43Q24 27 50 38Q76 27 86 43Q84 73 50 57Q16 73 14 43','#644044')+oval(50,60,17,11,'#fff1d4')),
      suzume:paint(pair(oval(32,53,18,19,paw)+oval(21,54,7,8,'#744439')))
    }[id]
    const eyes = oval(33,46,5.6,7,ink)+oval(31.5,43.5,2,2,'white')
    const mouth = bird?path('M40 54L50 49L60 54L50 62Z','#ffbe36'):
      oval(50,54,4,2.7,ink)+(path('M42 58Q50 62 58 58Q57 73 50 71Q43 71 42 58Z','#ff7971'))
    return svg(100,110,`
      ${pair(oval(33,99,12,6,bird?'#ffb334':paw)+path('M30 84Q3 77 3 51Q7 40 18 53L36 65Z',coat))}
      ${oval(50,74,31,26,coat)}
      ${paint(oval(50,81,21,16,'#fff1cd'))}
      <g transform="translate(0 0)">
        ${bird?ear:pair(ear)}
        ${face+markings}
        ${id==='neko'?pair(path('M10 54L4 52M12 60L5 63')):''}
        ${paint(pair(oval(33,57,8,4.6,'#ff9185')+eyes))+mouth}
      </g>

    `,4)
  }
  const parts = {}
  for (const id of Object.keys(animals)) {
    parts['kane/'+id] = sleeping(id)
    parts['kane/'+id+'_a'] = child(id)
  }
  window.ART = Object.assign(window.ART || {}, {
    'kane/bg':background(false), 'kane/bg_goal':background(true),
    'kane/kane':bell, 'kane/bou':log, ...parts
  })
})()

