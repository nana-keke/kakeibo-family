(() => {
  const ink = '#293953', gold = '#ffce48', brown = '#aa582f', cream = '#fff2c7'
  const svg = (size,body,fit='') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size}" ${fit}><g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const oval = (x,y,r,h,color,line=ink) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${color}" stroke="${line}"/>`
  const path = (d,color='none',line=ink,w=3.5) => `<path d="${d}" fill="${color}" stroke="${line}" stroke-width="${w}"/>`
  const both = body => body + `<g transform="translate(90 0) scale(-1 1)">${body}</g>`
  const face = (happy,eyeY=35) => both(
    oval(22,43,6,3,'#ff9291','none') +
    (happy ? path('M25 36Q30 27 35 36') : oval(30,eyeY,4,5,ink,'none') + oval(31,eyeY-2,1.4,1.4,'white','none'))
  ) + (happy ? path('M38 45Q45 48 52 45Q51 58 45 57Q39 57 38 45Z','#f46b72',ink,2.5) : path('M40 46Q45 52 50 46','none',ink,2.5))
  const bg = svg('375 667',`
    <g stroke="none">
      <path fill="#aff0ff" d="M0 0H375V667H0Z"/>
      <path fill="#fffdf1" d="M52 119Q43 100 67 100C70 68 112 69 117 97Q144 94 140 119Z M239 72Q237 56 255 56C266 27 299 36 301 55Q323 52 325 72Z"/>
      <path fill="#a1df89" d="M0 353Q88 309 201 356Q318 311 375 337V447H0Z"/>
      ${[18,355].map(x=>`<g transform="translate(${x} 0)"><path fill="#cb925b" d="M-8 398L-6 283H6L9 398Z"/>${oval(0,268,48,73,'#65c797','none')}${oval(-9,244,34,48,'#89df9c','none')}</g>`).join('')}
      <path fill="#75ce85" d="M0 391Q24 345 61 380Q97 356 122 391H249Q273 353 302 379Q347 341 375 384V441H0Z"/>
      <path fill="#ffb46e" d="M0 430H375V667H0Z"/>
      <path fill="#ffc489" d="M0 430H375V452H0Z"/>
    </g>
    ${path('M0 478H375M48 478L-24 624M327 478L399 624M-12 605Q187 486 387 605','none','#ffe0b8',5)}
  `,'preserveAspectRatio="xMidYMax slice"')
  const kirin = happy => svg('130 300',`
    <g opacity="0.2">${oval(65,291,40,5,'#93451e','none')}</g>
    ${[46,84].map(x=>oval(x,274,14,20,gold)+oval(x,286,15,9,brown)).join('')}
    ${path('M46 142H84V212C84 228 106 234 102 258C98 284 32 284 28 258C24 234 46 228 46 212Z',gold)}
    ${oval(65,252,21,23,cream,'none')}
    ${oval(55,185,8,10,brown,'none')+oval(75,207,7,8,brown,'none')}
    ${[false,true].map(right=>`<g transform="${right?'translate(130 0) scale(-1 1)':'translate(0 0)'}">
      ${happy
        ? path('M44 231Q14 205 16 165H35Q34 196 55 218',gold)
        : path('M44 231C3 201 0 100 33 40L48 45C23 122 23 179 55 218',gold) + oval(40,40,11,10,brown)}
      ${path('M43 108V85H53V108Z',gold)+oval(48,84,8,7,brown)}
      ${path('M35 113Q-3 89 6 120Q14 139 36 126Z',gold)+oval(19,118,7,5,'#ff9d78','none')}
    </g>`).join('')}
    ${oval(65,136,47,39,gold)}
    ${path('M53 99Q45 80 65 94Q77 80 77 99Q65 108 53 99Z',brown)}
    ${oval(65,155,37,22,cream)}
    ${oval(57,146,2,2,brown,'none')+oval(73,146,2,2,brown,'none')}
    <g transform="translate(2 93) scale(1.4)">${face(happy,40)}</g>
    ${happy ? [26,104].map(x=>path(`M${x} 172V157`,'none',ink,21)+path(`M${x} 172V157`,'none',gold,14)+oval(x,152,11,12,brown)).join(''):''}
  `)
  const rim = d => path(d,'none',ink,10)+path(d,'none','#ff5145',6)
  const mesh = 'M9 22L25 72M101 22L85 72M21 29L54 76M42 32L76 74M63 32L92 59M69 29L36 75M48 32L20 64M88 28L57 76M24 70Q55 81 86 70'
  const art = {
    'basket/bg':bg,'basket/bg_goal':bg,
    'basket/kirin':kirin(false),'basket/kirin_a':kirin(true),
    'basket/kago_oku':svg('110 80',rim('M7 18A48 14 0 0 1 103 18')),
    'basket/kago':svg('110 80',path(mesh,'none','#7299ae',5)+path(mesh,'none','white',3)+rim('M7 18A48 14 0 0 0 103 18'))
  }
  const ball = (color,body) => svg('74 74',oval(37,37,35,35,color)+body+path('M16 18Q19 14 24 12','none','#fff9db',4))
  art['basket/ball0']=ball('#ff892d',path('M4 27L70 47M47 4L27 70M21 7Q46 34 5 51M69 23Q28 39 53 67','none',ink,3))
  art['basket/ball1']=ball('#21bee2',[[34,14],[14,36],[40,39],[60,27],[29,60],[57,56]].map(([x,y])=>oval(x,y,7,7,'#fff8df','none')).join(''))
  art['basket/ball2']=ball('#a280ec',path('M37 11L45 28L64 31L50 44L53 62L37 53L20 62L24 43L10 31L29 28Z','#ffdf4b','#fff6bd',3))
  function friend(id,color,happy) {
    const panda=id==='panda', pig=id==='buta', dog=id==='inu'
    const paw=panda?ink:color
    const ear=dog?oval(16,30,12,21,brown):pig?path('M12 25Q7 -8 34 13Z','#ff8b99'):oval(21,16,12,12,panda?ink:color)
    const arm=happy?'M22 69Q10 63 9 51':'M23 64L10 71'
    return svg('90 100',`
      ${oval(45,93,36,5,'#df914e','none')}
      ${id==='risu'?path('M57 82C98 93 95 38 70 52Q56 62 72 67Q81 65 76 60',color):''}
      ${both(oval(29,88,12,8,paw))}
      ${oval(45,68,25,22,color)+oval(45,73,15,14,cream,'none')}
      ${both(path(arm,'none',ink,18)+path(arm,'none',paw,12)+path(happy?'M6 61L17 56':'M13 63L18 73','none','#23c6bf',6))}
      ${both(ear)}
      ${oval(45,35,35,28,color)}
      ${panda?both(oval(30,35,10,11,'#848497','none')):''}
      ${dog||id==='risu'?oval(45,46,20,13,cream,'none'):''}
      ${pig?oval(45,45,12,9,'#ff899b')+both(oval(41,45,2,3,ink,'none')):oval(45,41,4,3,ink,'none')}
      <g transform="translate(0 ${pig?9:0})">${face(happy)}</g>
    `)
  }
  for(const [id,color] of Object.entries({inu:'#ffcd88',risu:'#ed944e',panda:'#fffdfa',buta:'#ffb9bf'})){
    art['basket/'+id]=friend(id,color,false)
    art['basket/'+id+'_a']=friend(id,color,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
