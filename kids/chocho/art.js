(() => {
  const ink = '#293953'
  const svg = (body,w=100,h=100,line=3.5) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,fill='none',stroke=ink,width=3) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
  const oval = (x,y,rx,ry,fill,stroke='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}"/>`
  const pair = (x,body) => body+`<g transform="translate(${2*x} 0) scale(-1 1)">${body}</g>`
  const face = (x,y,s=1,mood='smile') => `<g transform="translate(${x} ${y}) scale(${s})">
    ${pair(0,oval(-16,5,5,3.5,'#ff9a91')+(mood==='joy'?path('M-14 0Q-10 -8 -6 0'):
      mood==='sleep'?path('M-14 -2Q-10 4 -6 -2'):oval(-10,-2,3.7,4.6,ink)+oval(-11,-3.5,1.35,1.35,'white')))}
    ${mood==='eat'?oval(1,7,6,6,ink)+oval(1,10,4,2,'#ff9093'):
      mood==='joy'?path('M-7 5Q0 8 7 5C6 16 -6 16 -7 5Z','#ff797c',ink,2.4):
      path('M-5 5Q0 11 5 5','none',ink,2.5)}</g>`
  const star = (x,y,s) => `<path transform="translate(${x} ${y}) scale(${s})" stroke="none" fill="#fffbd1" d="M0 -12Q2 -2 10 0Q2 2 0 12Q-2 2 -10 0Q-2 -2 0 -12"/>`
  const petals = (count,radius,offset,color) => Array.from({length:count},(_,i)=>
    `<circle transform="rotate(${360*i/count})" cy="-${offset}" r="${radius}" fill="${color}" stroke="none"/>`).join('')
  function field(goal) {
    const bloom = (x,y,s,color) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${path('M0 0Q-4 32 3 60','none','#80c67e',5)}
      ${path('M0 44Q-26 42 -27 23Q-9 22 0 44M0 35Q10 12 28 17Q25 34 0 35','#82cc83','none')}
      ${petals(6,10,13,color)+oval(0,0,9,9,'#ffcd61')}</g>`
    return svg(`<g stroke="none"><rect width="375" height="667" fill="#bbecfa"/>
      <path fill="#dcf7fa" d="M0 209Q180 145 375 235V500H0Z"/>
      <path fill="#fffef4" d="M-20 161Q-5 131 21 139C24 95 89 89 97 135Q126 129 137 161Z M238 78Q244 57 267 61C276 27 324 31 330 62Q354 57 363 78Z"/>
      <path fill="#c0edaa" d="M-10 424Q64 393 186 470Q295 379 390 415V680H-10Z"/>
      <path fill="#a4df91" d="M-10 480Q134 447 390 491V680H-10Z"/>
      <path fill="#8ad58c" d="M-5 603Q209 515 385 574V680H-5Z"/></g>
      ${goal?'':path('M390 84Q305 104 232 119L182 99Q172 98 178 108L204 127Q165 138 112 132Q95 138 113 148Q209 163 390 118Z','#dbad78','#bd9166',3)+
        path('M275 122C248 75 207 75 202 78Q218 122 275 122M279 121Q303 69 343 78Q332 119 279 121','#99d984','#79be79',3)+
        path('M186 148Q174 183 187 226','none','#77b765',10)}
      ${[[9,460,.8],[364,482,.75],[117,635,1],[278,615,.8],[35,584,1.15],[337,650,1.4],[213,658,.7],
        ...(goal?[[14,396,1.6],[352,385,1.45],[69,503,1.65],[302,510,1.7],[121,462,.85],[257,459,.8],[18,631,1.4],[362,576,1.3]]:[])]
        .map(([x,y,s],i)=>bloom(x,y,s,['#fffdf2','#ffe595','#ffb8bc','#f4d2ff'][i%4])).join('')}
      ${goal?star(101,244,1.3)+star(288,268,1)+star(219,185,.8)+star(143,393,.8):''}`,375,667)
  }
  const leaf = svg(path('M145 6C225 6 284 60 280 110C276 165 215 204 145 204S14 165 10 110C6 60 65 6 145 6Z','#93de65',ink,5)+
    path('M18 129Q131 243 272 133C239 212 58 233 18 129','#74cb59','none')+
    path('M145 3V194M145 76Q107 45 71 43M145 121Q85 80 34 86M145 166Q94 129 52 133M145 76Q181 46 215 43M145 121Q202 81 256 86M145 166Q198 129 235 133','none','#70be58',5)+
    path('M39 70Q61 35 106 27','none','#c5f592',8),290,210)
  function worm(eat) {
    return svg([[16,47],[31,41],[47,37],[62,42],[82,40]].map(([x,y],i)=>
      oval(x-4,61,5,3.5,'#ffb957',ink)+oval(x,y,i===4?25:13+i,i===4?23:13+i,i===4?'#dcfa86':i%2?'#a5e557':'#81d957',ink)+
      oval(x-5,y-(i===4?16:8),4,2.3,'#efffb6')).join('')+
      path('M70 20Q67 10 61 9M89 18Q91 9 97 7')+oval(60,8,4,4,'#ffcc55',ink)+oval(98,7,4,4,'#ffcc55',ink)+
      face(85,39,.94,eat?'eat':'smile'),110,70,2.8)
  }
  function cocoon(crack) {
    return svg(path('M55 1V20M45 11Q55 5 65 11L60 27H49Z','#89bd57',ink,4)+
      path('M55 165C27 153 5 114 7 77Q8 44 38 28L48 14H62L73 28Q107 46 103 86Q100 139 55 165Z','#c4ed69',ink,4)+
      path('M13 95Q55 124 97 95Q84 143 55 161Q22 137 13 95','#9bd557','none')+
      path('M13 98Q55 126 97 98M23 124Q55 144 87 124M41 31Q55 42 69 31','none','#6eb54f',4)+
      path('M22 63Q24 51 35 46','none','#f4ffbc',7)+face(55,74,1.65,'sleep')+
      (crack?path('M10 87L34 107L47 99L62 118L77 104L99 93','none','#ffda51',10)+
        path('M10 87L34 107L47 99L62 118L77 104L99 93','none','#fffde0',5)+star(33,106,1)+star(83,97,.85):''),110,170,4)
  }
  function butterfly(top,bottom,spot) {
    const wing = path('M68 66C41 -5 0 2 3 39Q4 62 24 73C-1 102 36 135 68 93Z',top)+
      path('M24 73Q42 68 67 79L68 93C36 135 -1 102 24 73Z',bottom)+
      path('M52 63C33 27 11 24 17 44Q22 61 52 63',spot,'none')+
      oval(34,91,10,10,'#fff7ce')+oval(34,91,5,5,top)+oval(17,23,5,4,'white')+oval(29,27,3,3,'white')
    return svg(`<g class="hane">${wing}</g><g class="hane" transform="translate(140 0) scale(-1 1)">${wing}</g>`+
      pair(70,path('M63 38Q62 17 49 12')+oval(48,11,5,5,bottom,ink)+path('M63 85L53 78M64 100L57 107','none',ink,5))+
      oval(70,88,12,23,'#ffce64',ink)+path('M60 94Q70 99 80 94')+
      oval(70,58,26,25,'#fff1b1',ink)+oval(61,41,6,3,'white')+face(70,58,1.07),140,120)
  }
  function flower(color,light,on) {
    const ring = petals(8,16,26,color)
    return svg(`<g transform="translate(45 45)">
      ${on?star(-33,-33,1)+star(33,33,1)+star(33,-33,.8)+star(-33,33,.8):''}
      <g stroke="none" fill="${ink}">${Array.from({length:8},(_,i)=>`<circle transform="rotate(${45*i})" cy="-26" r="18"/>`).join('')}</g>
      ${ring}${Array.from({length:8},(_,i)=>`<ellipse transform="rotate(${45*i})" cy="-32" rx="7" ry="5" fill="${light}" stroke="none"/>`).join('')}
      ${oval(0,0,20,20,on?'#fff6a0':'#ffce56',ink)}${on?face(0,0,.83)+star(22,-24,.9)+star(-25,19,.7):oval(-6,-7,6,4,'#fff098')}
    </g>`,90,90,2.8)
  }
  const feet = pair(50,oval(35,90,10,5,'#ffbc59',ink))
  const feelers = pair(50,path('M39 32Q39 18 26 13')+oval(25,12,5,5,ink))
  const art = {
    bg:field(false),bg_goal:field(true),ha:leaf,imu:worm(false),imu_m:worm(true),
    sanagi:cocoon(false),sanagi_w:cocoon(true),
    cho_p:butterfly('#ff82b2','#ffd354','#ffe89c'),
    cho_b:butterfly('#62caff','#b494ff','#dcfaff'),
    cho_o:butterfly('#ffa23c','#ff665d','#fff18f'),
    tentou:svg(feet+feelers+pair(50,path('M23 69L8 51','none',ink,6))+
      oval(50,65,36,28,'#ff5d54',ink)+path('M50 62V92')+
      pair(50,oval(30,72,7,7,ink)+oval(18,62,4,4,ink))+
      oval(50,42,29,25,ink)+oval(50,46,24,19,'#fff0c6')+face(50,44,1.05,'joy')),
    hachi:svg(feet+pair(50,oval(23,49,20,16,'#d8f7ff',ink)+oval(19,42,6,3,'white'))+
      oval(50,68,26,25,'#ffcf39',ink)+path('M25 68Q50 78 75 68M30 82Q50 89 70 82','none',ink,6)+
      feelers+oval(50,42,30,26,'#ffe572',ink)+face(50,41,1.15,'joy')+
      pair(50,path('M28 64L15 58','none',ink,6))),
    katatsumuri:svg(oval(34,61,30,29,'#ffa76f',ink)+path('M49 78C18 94 4 49 30 46C52 43 51 70 35 68Q24 66 32 58','none','#b64e43',5)+
      path('M58 42L52 21M82 42L90 19')+oval(51,19,5,5,'#ffca6a',ink)+oval(90,18,5,5,'#ffca6a',ink)+
      path('M5 85Q45 81 47 64C36 19 97 18 97 55Q96 68 86 74Q84 96 56 94Q8 96 5 85Z','#ffe497')+face(72,54,1,'joy'))
  }
  for (const [key,color,light] of [['hana_r','#ff696c','#ffb7a0'],['hana_y','#ffdf42','#fff69c'],['hana_m','#c28aff','#ebcaff']]) {
    art[key] = flower(color,light,false)
    art[key+'_a'] = flower(color,light,true)
  }
  window.ART = Object.assign(window.ART || {}, Object.fromEntries(
    Object.entries(art).map(([key,value])=>['chocho/'+key,value])))
})()
