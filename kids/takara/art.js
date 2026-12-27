(() => {
  const ink = '#293953', gold = '#ffca49', cream = '#fff5ae'
  const path = (d, color, stroke = ink) => '<path d="'+d+'" fill="'+color+'" stroke="'+stroke+'"/>'
  const dot = (x,y,r,c,h=r,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const move = (x,y,body,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`
  const pair = (body,w) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const art = {}
  function add(name,w,h,body,line=4) {
    const slice = w===375 ? ' preserveAspectRatio="xMidYMax slice"' : ''
    art['takara/'+name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${slice}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  }
  const sparkle = (x,y,r) => move(x,y,path('M0 -12 Q2 -2 10 0 Q2 2 0 12 Q-2 2 -10 0 Q-2 -2 0 -12',cream,'none'),r/12)
  const beach = path('M0 0H375V667H0Z','#94e4fa','none') +
    dot(235,124,48,'#fff6ae') +
    pair(path('M0 174 Q13 142 40 151 C48 117 98 118 103 153 Q132 148 143 174Z','#fffef2','none'),375) +
    path('M0 282Q64 208 104 260T197 282H375V410H0Z','#62cbb3','none') +
    path('M0 296H375V505H0Z','#45d4da','none') +
    path('M0 349Q86 335 164 354T375 346V499H0Z','#9bf2e4','none') +
    path('M0 389Q70 376 175 395T375 384V667H0Z','#ffe3a4','none') +
    path('M0 389Q70 376 175 395T375 384','none','#fffdf1') +
    pair(path('M0 361Q54 221 12 117L0 110Q35 225 0 302Z','#d59456') +
      path('M0 62Q88 20 137 92Q76 63 36 91Q104 96 101 179Q59 124 16 121L0 153Z','#42bb82'),375)
  const sand = Array.from({length:30},(_,i)=>dot(12+i*83%350,476+i*47%182,2+i%5,'#efc47d',2)).join('')
  add('bg_goal',375,667,beach+sand+dot(187,383,84,'#eac087',10)+pair(dot(78,418,39,'#edc588',7),374),3)
  const rocks = pair(path('M0 0H188V34L118 48L71 95L44 196L58 278L40 368L80 480L0 507Z','#898eac','#606d91')+
    path('M0 83L61 79L42 180L0 202ZM0 223L41 209L50 275L0 307ZM0 369L39 359L74 466L0 466Z','#abb2c8','#717b9b')+
    path('M0 470Q15 399 24 434Q29 376 64 374L44 438Q81 402 85 433L58 480Z','#66bb86'),375)
  add('bg',375,667,beach+rocks+
    path('M0 470Q187 462 375 470V667H0Z','#ffe3a4','none')+sand+
    path('M95 43L179 31L342 467H58Z','#fff9c7','none').replace('<path','<path opacity=".32"')+
    dot(187,440,132,'#e8bd80',12)+
    path('M0 592Q187 570 375 592V667H0Z','#a2a7bb','#697795')+
    path('M0 592Q187 570 375 592V608Q180 627 0 608Z','#d4d8df','#78859e')+
    [78,187,296].map(x=>dot(x,601,30,'#acb5c8',5)).join(''),3)
  function chest(color,dark,light,open) {
    const lid = open ? path('M12 121L21 46Q22 22 48 22H202Q228 22 229 46L238 121Z',gold)+
      path('M28 113L36 49Q37 37 52 37H198Q213 37 214 49L222 113Z',dark)+
      path('M6 122L28 91H222L244 122Z',gold)+path('M24 116L37 99H213L226 116Z','#a75338')+
      path('M44 116L17 55L83 96L65 4L121 92L154 14L161 91L225 52L205 116Z',cream,'none')+
      dot(125,110,81,'#fffce1',14)+sparkle(44,48,13)+sparkle(197,34,16)
      : path('M6 125V100Q6 51 53 51H197Q244 51 244 100V125Z',color)+
      path('M12 84Q21 56 54 56H196Q221 56 231 75Q130 66 12 84',light,'none')+
      path('M8 98H242','none',dark)+
      pair(path('M15 122V99Q15 60 48 51H72Q43 64 43 100V122Z',gold)+
        path('M29 94Q30 76 43 66','none',cream),250)
    return lid+path('M9 120H241V214Q241 234 220 234H30Q9 234 9 214Z',color)+
      path('M11 157H239M11 195H239','none',dark)+
      pair(path('M16 129H43V222H16Z',gold)+dot(29,180,5,cream,5,ink),250)+
      path('M6 116H244V136H6ZM10 214H240Q240 234 220 234H30Q10 234 10 214Z',gold)+
      pair(path('M14 123H73','none',cream)+dot(30,224,4,'#bc782b'),250)+
      (open ? sparkle(126,172,21)+pair(sparkle(76,157,9),250) :
        dot(125,155,40,gold,40,ink)+dot(125,155,35,'#ffe889')+path('M99 136Q111 120 130 123','none','#fffde0'))
  }
  ;[['#d96542','#a64333','#ff9960'],['#489de4','#296cb1','#8fdafa'],['#42ba87','#208669','#98e592']].forEach((colors,i)=>{
    add('h'+i,250,240,chest(...colors,false))
    add('h'+i+'_a',250,240,chest(...colors,true))
  })
  const shapes = {
    maru:'M0 -28A28 28 0 1 1 0 28A28 28 0 1 1 0 -28',
    hoshi:'M0 -28L9 -10L29 -7L14 7L18 27L0 17L-18 27L-14 7L-29 -7L-9 -10Z',
    heart:'M0 27C-10 18 -29 7 -29 -9C-29 -27 -10 -32 0 -18C10 -32 29 -27 29 -9C29 7 10 18 0 27Z',
    sankaku:'M0 -27L29 24H-29Z',
    hana:'M-11 -16C-10 -33 10 -33 11 -16C28 -21 35 0 19 7C30 23 9 34 0 20C-9 34 -30 23 -19 7C-35 0 -28 -21 -11 -16Z'
  }
  Object.entries(shapes).forEach(([name,d],i)=>{
    const c = [gold,'#53c7fa','#ff728a','#78d975','#c49aff'][i]
    add('a_'+name,64,64,move(32,32,path(d,'#644431')+move(0,-2,path(d,ink,'none'),.9)))
    add('k_'+name,60,110,path('M23 48H37V79H51V90H43V98H50V108H23Z',gold)+
      path('M28 60V100','none',cream)+move(30,30,path(d,c)+move(0,0,path(d,'#fff8da'),.49),.95),3.5)
  })
  function face(x,y) {
    return move(x,y,pair(dot(-23,5,7,'#ff9090',4)+dot(-14,-2,4.4,ink,6)+dot(-15,-4,1.6,'white'),0)+
      path('M-6 4Q0 14 6 4','none'))
  }
  const star = move(60,60,path(shapes.hoshi,gold),1.86).replace('<path','<path stroke-width="2.3"')
  const treasures = {
    kanmuri: path('M17 92L8 32L35 52L60 19L85 52L112 32L103 92Z',gold)+
      path('M19 87H101V103H19Z','#ff994a')+dot(60,34,7,'#ff7080',9,ink)+pair(dot(9,30,6,cream,6,ink),120)+face(60,68),
    houseki:path('M5 46L29 16H91L115 46L60 110Z','#65ddfb')+
      path('M5 46H115L91 16L77 46L60 16L43 46L29 16Z','#bcf7ff')+
      pair(path('M7 48L55 103L31 48Z','#419fe1','none'),120)+face(60,63),
    kuma:pair(dot(26,25,17,'#ce8251',17,ink)+dot(26,25,9,'#ffbd96')+dot(29,81,16,'#d99356',13,ink),120)+
      dot(60,87,31,'#d99356',25,ink)+dot(60,90,19,'#ffdfa3',18)+pair(dot(33,100,16,'#eaa566',15,ink),120)+
      dot(60,46,44,'#eaa566',36,ink)+dot(60,55,14,'#ffe6bb',11)+face(60,47)+dot(60,48,5,ink,3),
    hoshi:star+sparkle(60,32,9)+face(60,64),
    kai:path('M33 100Q-15 48 17 39Q17 19 38 21Q60 1 82 21Q103 19 103 39Q135 48 87 100Z','#ffa4b6')+
      pair(path('M38 24L49 78M18 41L41 80','none','#e16e92'),120)+
      dot(60,68,35,'#fff9ec',34,ink)+dot(45,49,7,'white')+face(60,67)+
      path('M6 82Q60 108 114 82Q109 111 60 111Q11 111 6 82Z','#ff90a5')
  }
  for(const [name,body] of Object.entries(treasures)) add('t_'+name,120,120,body)
  function explorer(skin,hair,shirt,curly) {
    return pair(path('M53 122Q28 118 14 91C-4 89 1 66 11 71Q15 60 22 74Q33 72 28 88L59 104Z',skin)+
      path('M49 133L43 149Q22 158 38 164H62L73 137Z','#995337'),150)+
      path('M48 99L30 106L40 127L50 123L46 145H104L100 123L110 127L120 106L102 99Z',shirt)+
      path('M54 106L75 131L96 106Z',cream)+
      dot(75,74,55,hair,44,ink)+
      (curly ? pair(dot(32,89,14,hair,14,ink),150) : '')+
      pair(dot(26,81,10,skin,11,ink),150)+dot(75,78,47,skin,37,ink)+
      path(curly?'M28 75Q21 41 75 37Q129 41 122 75Q111 76 107 62Q91 71 82 59Q68 73 56 61Q47 74 39 65Z':'M27 76Q19 34 73 37Q133 35 123 78L108 62L102 69L88 56Q70 72 42 65Z',hair)+
      pair(dot(44,90,9,'#ff9485',5)+dot(56,80,5,ink,7)+dot(55,78,2,'white'),150)+
      path('M64 89H86Q85 105 75 105Q65 105 64 89Z','#ff7181')+
      path('M25 48Q28 5 75 5Q122 5 125 48Z','#ffda77')+
      path('M27 34Q75 25 123 34L126 47H24Z','#47b99d')+
      dot(75,48,66,'#ffdf89',11,ink)+path('M47 24Q54 16 67 15','none',cream)
  }
  add('ko0',150,170,explorer('#ffce9f','#74412f','#ff835b',false))
  add('ko1',150,170,explorer('#c78052','#382e42','#53c9ed',true))
  window.ART = Object.assign(window.ART || {},art)
})()
