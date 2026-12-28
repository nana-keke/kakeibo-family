(() => {
  const ink = '#293953', cream = '#fff9eb', white = '#fffefa'
  const svg = (body,w,h,line=4) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const pair = (body,w=120) => body+`<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const meadow = `<g stroke="none"><rect width="375" height="667" fill="#bceaff"/>
    ${path('M-5 140 Q7 120 24 124 C30 92 77 91 82 126 Q104 123 110 140Z M245 82 Q252 67 268 69 C278 40 316 50 318 72 Q335 70 340 82Z',white)}
    ${path('M-5 237 Q86 156 254 274 L380 340 H-5Z','#a8dfac')}
    ${path('M-5 309 Q255 162 380 218 V400 H-5Z','#92d3a1')}
    <g opacity=".75">${path('M269 239 V201 L296 181 L323 201 V239Z','#ee9680')}${path('M262 205 L296 175 L330 205 H320 L296 186 L272 205Z','#c66e65')}${path('M286 239 V214 H306 V239Z',cream)}${oval(296,201,5,5,cream)}</g>
    ${path('M-5 268 Q130 212 380 275 V380 H-5Z','#bce598')}
    ${path('M-5 300 Q190 290 380 301 V670 H-5Z','#d6ef9c')}
    ${path('M-5 510 Q213 465 380 510 V670 H-5Z','#cae98c')}</g>
    <g stroke="#a5d273" stroke-width="4">${path('M47 343 l-5 -7 M53 343 l4 -9 M323 460 l-4 -8 M329 460 l6 -6 M186 622 l-4 -7 M192 622 l5 -9')}</g>`
  const shade = (x,y,r) => oval(x,y,r,7,'#abcd78')
  const art = {
    'kegari/bg':svg(meadow+shade(187,571,89)+shade(292,648,43),375,667),
    'kegari/bg_goal':svg(meadow+shade(83,421,38)+shade(187,420,49)+shade(291,421,38),375,667)
  }
  function face(laugh,lashes) {
    const eye = laugh ? path('M94 48 Q101 35 109 48') :
      oval(102,45,7,8,ink)+oval(100,42,2.6,2.6,white)
    return pair(oval(87,58,10,6,'#ff9391')+eye+(lashes?path('M96 41 l-5 -5 M100 39 l-2 -6'):''),250)
      +oval(125,54,5,3,ink)
      +path(laugh?'M113 60 Q125 64 137 60 Q135 75 125 75 Q115 75 113 60Z':'M114 60 Q125 72 136 60',laugh?'#f57778':'none')
  }
  function sheep(skin,lashes,laugh) {
    return svg(pair(path('M80 236 Q69 255 77 286 Q92 302 105 285 L111 249Z',skin)+path('M75 276 Q91 281 107 276 L105 288 Q90 300 76 287Z','#967066'),250)
      +oval(125,185,92,80,skin,ink)
      +pair(path('M55 136 C15 142 3 204 32 207 Q51 209 61 169',skin)+path('M20 186 Q31 194 48 193 Q44 212 27 206 Q18 202 20 186Z','#967066'),250)
      +'<g transform="translate(0 16)">'+pair(path('M77 46 Q43 19 18 49 Q12 61 31 74 Q58 89 79 63Z',skin)+oval(46,57,16,8,'#f59586'),250)
      +oval(125,55,61,44,skin,ink)+face(laugh,lashes)
      +path('M77 31 C67 16 85 5 99 11 C107 0 124 2 130 9 C146 0 160 8 161 17 C181 21 170 42 153 34 Q140 43 126 33 Q109 44 98 33 Q85 39 77 31Z',cream)+'</g>',250,300,4.5)
  }
  for(const [id,skin,lashes] of [['mei','#ffd5a4',false],['moko','#ffcbcf',true]]) {
    art['kegari/'+id]=sheep(skin,lashes,false)
    art['kegari/'+id+'_k']=sheep(skin,lashes,true)
    art['kegari/'+id+'_a']=svg(pair(oval(42,125,10,9,skin,ink)+path('M32 92 Q3 60 4 83 Q8 103 30 109Z',skin))
      +oval(60,96,37,32,skin,ink)
      +`<g transform="translate(-2.5 31) scale(.5)">${pair(path('M76 45 Q26 12 15 51 Q27 88 75 64Z',skin),250)}${oval(125,55,63,47,skin,ink)}${face(true,lashes)}</g>`
      +path('M35 45 C26 33 40 23 48 27 Q58 14 69 26 Q89 22 85 38 Q91 50 74 48 Q62 55 54 47 Q41 54 35 45Z',cream),120,140,3.6)
  }
  for(const [id,color] of [['s',white],['p','#ffccdf'],['m','#bcf2ff']]) {
    art['kegari/ke_'+id]=svg(path('M16 26 C12 10 29 4 38 11 C48 -2 68 8 65 23 C82 26 81 47 71 52 C76 69 58 77 48 70 C38 83 18 76 19 63 C0 62 -2 34 16 26Z',color)
      +`<g stroke="#fff" stroke-width="5">${path('M23 23 Q24 16 32 17')}</g>`,80,80,3.5)
  }
  art['kegari/barikan']=svg(path('M9 32 V6 H51 V32Z','#e4f5fc')+path('M16 6 V16 M23 6 V16 M30 6 V16 M37 6 V16 M44 6 V16')
    +path('M6 28 Q30 22 54 28 L48 100 C46 122 14 122 12 100Z','#ffce46')+path('M7 41 Q30 36 53 41 L54 28 Q30 22 6 28Z','#61c9ca')
    +oval(30,63,10,13,cream,ink)+oval(30,59,6,6,'#fa7966')+path('M24 93 H36 M25 100 H35'),60,120)
  art['kegari/kago']=svg(path('M7 19 L15 56 Q17 67 48 65 Q79 67 81 56 L89 19Z','#efaf58')
    +`<g stroke="#c98342" stroke-width="3">${path('M14 39 Q48 54 82 39 M16 50 Q48 65 80 50 M26 30 L31 62 M48 32 V64 M70 30 L65 62')}</g>`
    +oval(48,19,43,15,'#bc7748',ink)+path('M5 19 C5 39 91 39 91 19 Q96 30 85 35 Q48 51 11 35 Q1 30 5 19Z','#ffda84'),96,70,3.5)
  function friend(id,fur,yarn,trim) {
    const rabbit=id==='usagi', fox=id==='kitsune', raccoon=id==='tanuki'
    const ears=rabbit?oval(39,29,11,26,fur,ink)+oval(39,23,5,14,'#ffb8b3'):
      fox?path('M15 58 L9 20 Q10 14 37 33Z',fur):oval(22,40,15,15,fur,ink)
    return svg(pair(oval(42,124,11,10,fur,ink)+path('M32 92 Q6 58 4 80 Q5 99 29 110Z',fur))
      +oval(60,99,36,30,fur,ink)+oval(60,110,20,13,cream)
      +path('M72 93 L95 112 L83 123 L62 99Z',yarn)
      +path('M26 81 Q60 89 94 81 Q107 96 91 100 Q60 108 29 100 Q14 96 26 81Z',yarn)
      +pair(ears)+oval(60,62,46,30,fur,ink)
      +(fox?path('M16 68 Q37 62 60 78 Q83 62 104 68 Q96 91 60 90 Q24 91 16 68Z',cream):oval(60,76,19,12,cream))
      +pair((raccoon?oval(39,66,15,11,'#79524c'):'')+oval(31,76,7,4,'#ff9291')+path('M33 67 Q39 57 45 67'))
      +oval(60,70,5,3,ink)+path('M52 76 Q60 86 68 76')
      +path(rabbit?'M23 44 Q60 6 97 44Z':'M23 44 C25 1 95 1 97 44Z',yarn)
      +oval(60,rabbit?21:12,10,9,trim,ink)
      +path('M20 42 Q60 32 100 42 Q108 47 101 55 Q60 47 19 55 Q12 48 20 42Z',trim)
      +`<g stroke-width="2" stroke="#ffffff" opacity=".7">${path('M37 87 l-4 4 4 4 M46 88 l-4 4 4 4 M55 89 l-4 4 4 4 M64 89 l-4 4 4 4')}</g>`,120,140,3.6)
  }
  art['kegari/kuma']=friend('kuma','#eaaa69','#e96456','#ffce59')
  art['kegari/usagi']=friend('usagi',white,'#469fca','#99ebdf')
  art['kegari/kitsune']=friend('kitsune','#ffab50','#339f91','#fff2a7')
  art['kegari/tanuki']=friend('tanuki','#c79270','#aa83d7','#ffc0d8')
  window.ART = Object.assign(window.ART || {},art)
})()
