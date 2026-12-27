(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const flip = (body,w) => `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const pair = (body,w) => body + flip(body,w)
  const sky = '<rect width="375" height="667" fill="#92dff8" stroke="none"/>' +
    e(109,84,42,42,'#fff6b2') +
    p('M-15 160 Q0 132 24 141 C31 99 88 107 89 143 Q121 137 126 160Z M245 68Q249 48 268 51Q282 18 306 52Q329 48 337 68Z','#fff','none')
  const peaks = p('M0 345L70 234Q78 222 88 237L170 360L288 202Q298 190 308 205L375 312V667H0Z','#83bed9','none') +
    p('M42 278L70 234Q78 222 88 237L115 279L90 268L78 281L64 267Z M257 244L288 202Q298 190 308 205L340 256L308 239L296 251L281 235Z','#f1fcff','none') +
    p('M0 370Q48 309 94 355T223 374Q315 282 375 356V667H0Z','#60b9b2','none')
  const mist = p('M0 438Q23 392 63 416Q99 374 150 422L240 432Q267 390 306 410Q342 367 375 397V667H0Z','#e9fbff','none') +
    p('M0 518Q53 463 104 510Q177 452 241 511Q290 465 327 493Q355 468 375 480V667H0Z','#fff','none')
  const summit = p('M99 371V137','#fff','#825645') +
    p('M99 140C137 117 159 158 202 135L202 197C164 220 135 177 99 202Z','#ff6267') +
    e(99,134,7,7,'#ffcf47',ink) + e(149,165,15,15,'#fff7ce') +
    p('M-9 536L41 467L69 411Q78 392 108 385Q182 368 265 387Q295 392 311 430L385 546V670H-9Z','#d49b77','none') +
    p('M57 433Q61 386 132 381Q234 368 287 395Q304 403 312 432Q302 450 272 442Q245 465 205 448Q165 465 137 446Q106 459 90 439Q66 448 57 433Z','#b5df77','#679557') +
    e(187,414,76,11,'#89c16c')
  const art = {
    'yama/bg':svg(375,667,sky+peaks+mist),
    'yama/bg_goal':svg(375,667,sky+peaks+mist+summit)
  }
  // 上下端は同じ断面。左右の輪郭も同じ向きでつなぐ。
  const wall = 'M10 0L16 52L5 102L12 174L4 219L18 278L8 333L4 388L10 440H273L280 379L270 318L282 256L275 198L278 130L267 80L273 0Z'
  art['yama/kabe'] = svg(285,440,p(wall,'#efbb8a','none') +
    p('M10 0L16 52L5 102L12 174L4 219L18 278L8 333L4 388L10 440H24L18 389L32 283L19 215L25 166L18 104L29 49L24 0Z','#ffdaaa','none') +
    p('M273 0L267 80L278 130L275 198L282 256L270 318L280 379L273 440H249L256 380L245 313L263 244L251 182L257 130L245 83L249 0Z','#db9e77','none') +
    p('M10 0L16 52L5 102L12 174L4 219L18 278L8 333L4 388L10 440 M273 0L267 80L278 130L275 198L282 256L270 318L280 379L273 440','none','#a76b54') +
    p('M16 52L85 64L122 48L177 56L193 39L267 80M122 48L111 15L115 0M115 440L119 416L94 384L4 388M94 384L180 370L213 389L280 379M180 370L191 306L165 278L18 278M165 278L221 252L282 256M5 102L67 150L151 137L171 153L278 130M151 137L177 56M67 150L78 205L4 219','none','#d59269') +
    p('M32 79L84 89L103 72L83 100Z M123 175L172 169L149 195L117 194Z M44 300L134 292L101 311L62 315Z M202 357L216 286L246 274L232 330Z','#f9cc99','none'),2.8)
  ;[['#ff6669','#ce465d'],['#46c7ee','#318bc7'],['#ffcf39','#ed9137'],['#82df68','#36ad83']].forEach(([light,dark],i)=>{
    art['yama/i'+i] = svg(70,60,
      p('M4 32Q5 17 24 9Q47 0 60 18Q73 38 57 49Q44 58 18 53Q2 50 4 32Z',dark) +
      p('M6 30Q11 12 36 10Q55 8 61 25Q60 40 37 42Q12 45 6 30Z',light,'none') +
      p('M17 25Q21 18 32 17','none','#fff9df') + e(39,17,2,2,'white'),3.2)
  })
  const animals = {
    yagi:['#fff8de','#c99662','#42c9d8'],
    risu:['#e18a46','#944c36','#90d85a'],
    panda:['#fffdfa',ink,'#ff7965'],
    neko:['#ffbd55','#eb773c','#ba96ff']
  }
  function face(id,x,y) {
    const patch = id==='panda'?pair(e(-15,0,11,14,ink),0):''
    const eyes = pair(e(-15,0,5.6,7,ink)+e(-16,-2,2,2,'white')+e(-26,10,7,4,'#ff9492'),0)
    return `<g transform="translate(${x} ${y})">${patch}${eyes}
      ${e(0,5,4,3,ink)}${p('M-8 10Q0 19 8 10')}</g>`
  }
  function head(id,front) {
    const [fur,tip,hat] = animals[id]
    const ear = {
      yagi:p('M26 42Q-5 29 8 52Q17 64 29 51Z',fur)+p('M31 25Q20 12 32 4Q34 14 44 19Z',tip),
      risu:p('M21 37Q7 -2 26 9Q38 16 37 31Z',fur)+e(24,23,5,9,'#ffb49c'),
      panda:e(24,24,16,16,ink,ink)+e(24,24,8,8,'#65708a'),
      neko:p('M14 43L12 10Q15 2 39 25Z',fur)+p('M19 30L18 17L30 27Z','#ff9385','none')
    }[id]
    return pair(ear,120)+e(60,59,45,36,fur,ink) +
      (id==='risu'?e(front?60:52,70,28,21,'#ffe6bb'):'') +
      (id==='neko'?pair(p('M17 55L29 59L17 62Z',tip,'none'),120):'') +
      face(id,front?60:49,61) +
      p('M17 38C19 -2 101 -2 103 38Z',hat) +
      p('M36 29Q40 16 55 16','none','#fff') +
      p('M14 37Q57 28 106 37Q113 40 106 46Q61 39 14 46Q7 42 14 37Z',hat)
  }
  function animal(id,front) {
    const [fur,tip,hat] = animals[id]
    const limb = id==='panda'?ink:fur
    const arm = front?'M56 107Q35 104 23 71C19 55 1 61 5 77Q14 116 48 128Z':
      'M39 99Q14 88 5 44Q2 30 14 30Q24 30 25 45Q28 70 47 77Z'
    const arms = front?pair(p(arm,limb),170):
      p(arm,limb)+p('M82 81Q99 77 100 65C102 50 119 55 117 69Q115 92 89 104Z',limb)
    const tail = id==='risu'?p('M71 121C123 148 130 79 102 87C87 91 110 112 78 106Z',fur)+p('M99 119Q117 112 108 98','none','#ffd690'):
      id==='neko'?p('M70 119Q104 138 111 110Q113 98 103 102Q99 114 75 106Z',fur):e(60,123,9,8,limb,ink)
    const body = pair(p(front?'M31 136Q12 171 30 174Q47 177 50 142Z':'M32 111Q14 145 31 147Q45 149 50 118Z',limb),120) +
      e(60,front?115:101,35,front?40:29,fur,ink) +
      (front?e(60,124,23,24,'#fff3d7')+pair(p('M36 88L41 113','none',hat),120):
        tail+p('M34 112V93Q34 78 60 78Q86 78 86 93V112Q86 123 60 123Q34 123 34 112Z','#ff704f')+
        p('M41 100Q60 95 79 100V111Q60 118 41 111Z','#ffcf49')+e(60,103,5,5,'#fff',ink))
    return arms+`<g transform="translate(${front?25:0} 0)">${body}${head(id,front)}</g>`+
      (front?pair(p('M8 41L15 48M29 25L32 34','none','#ffad27'),170):'')
  }
  for(const id of Object.keys(animals)){
    const left = animal(id,false)
    art['yama/'+id+'_l'] = svg(120,150,left)
    art['yama/'+id+'_r'] = svg(120,150,flip(left,120))
    art['yama/'+id+'_a'] = svg(170,180,animal(id,true))
  }
  window.ART = Object.assign(window.ART || {},art)
})()
