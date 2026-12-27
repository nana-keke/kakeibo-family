(() => {
  const ink = '#293953', white = '#fff9e8', gold = '#ffca49', pink = '#ff8793'
  const svg = (body,w=120,h=120,line=3.6) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (fill,d,stroke=ink) => `<path fill="${fill}" d="${d}" stroke="${stroke}"/>`
  const dot = (x,y,r,c,h=r,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const pair = (body,w=120) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const face = (x,y,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${pair(
    dot(-14,0,4.3,ink)+dot(-15,-1.4,1.4,'white')+dot(-21,8,5.8,pink,3.6),0)}
    ${path('none','M-6 6Q0 15 6 6')}</g>`
  const star = (x,y,r) => `<path transform="translate(${x} ${y}) scale(${r})" fill="#fff2aa" d="M0 -1Q.15 -.15 1 0Q.15 .15 0 1Q-.15 .15 -1 0Q-.15 -.15 0 -1Z"/>`
  function room(day) {
    const floor = day ? 339 : 474
    const wood = day ? '#efb781' : '#ad7180'
    return svg(`
      <rect stroke="none" width="375" height="667" fill="${day?'#ffdfae':'#696597'}"/>
      ${Array.from({length:13},(_,i)=>path('none',`M${i*31+1} 0v${floor}`,day?'#ffdaaa':'#706a9d')).join('')}
      <rect x="125" y="11" width="125" height="78" rx="18" fill="${day?'#70c7ef':'#343866'}" stroke="${day?'#fff5cf':'#b4a3ca'}" stroke-width="7"/>
      ${day ? '' : path('#ffe78c','M179 26A23 23 0 1 0 199 60Q170 61 179 26Z','none')}
      ${pair(path(day?"white":"#6569a4","M141 65C132 65 132 52 141 51C144 37 163 38 165 51C178 50 179 65 169 65Z","none"),375)}
      <rect stroke="none" y="${floor-13}" width="375" height="17" fill="${day?'#fff3ce':'#a38bb0'}"/>
      <rect stroke="none" y="${floor}" width="375" height="340" fill="${wood}"/>
      ${[32,91,169].map(v=>path('none',`M0 ${floor+v}h375`,day?'#df9e71':'#995f77')).join('')}
      ${dot(187,day?531:671,235,day?'#85cec2':'#65598e',day?176:111)}
      ${dot(187,day?531:671,218,'none',day?164:100,day?'#fff0bd':'#ab90bc')}
      ${day ? dot(187,239,205,'#ffe9bf',87)+
        dot(187,394,77,'#64afa9',10)+dot(187,424,41,'#64afa9',7)+
        pair(dot(80,421,38,'#64afa9',7)+path("#ff9275","M70 199L77 218L97 219L81 231L86 251L70 240L53 251L59 231L43 219L63 218Z","none")+ 
          path("#39bdb3","M112 164L117 176L130 177L120 186L123 199L112 192L100 199L104 186L94 177L107 176Z","none"),374)
        : [174,165,157,150].map((r,i)=>dot(187,255,r,['#877595','#b58e91','#f1bf85','#fff2c4'][i])).join('')+
        dot(187,255,143,'#fff5d2')+
        '<path fill="#fff4ab" opacity=".29" d="M154 604L54 327Q187 475 320 327L220 604Z"/>'+
        dot(187,650,52,'#504778',9)}
    `,375,667,2)
  }

  function child(dark) {
    const skin = dark?'#bd754f':'#ffcf9f', hair = dark?'#483541':'#834839'
    const cloth = dark?'#ff8b79':'#67d5c2'
    return svg(
      pair(path(cloth,'M75 126L70 156Q51 164 42 152L49 120Z')+
        path(white,'M43 148Q65 152 70 149L69 161Q58 167 40 164Q29 157 43 148Z')+
        path(skin,'M26 97Q6 92 5 75Q6 66 14 72Q22 58 29 80L38 86Z')+
        path(cloth,'M57 100L32 79L18 96Q27 114 48 120Z'),150)+
      path(cloth,'M53 89Q75 82 97 89L108 137Q75 145 42 137Z')+
      path(white,'M52 97Q75 135 98 97Z')+star(75,127,8)+
      pair(dot(24,69,12,skin,13,ink),150)+
      dot(75,61,54,skin,47,ink)+
      (dark ? [ [33,39],[46,25],[64,20],[83,20],[102,25],[116,40] ].map(([x,y])=>dot(x,y,14,hair,14,ink)).join('')+
        path(hair,'M24 40Q69 -3 126 40Q77 25 24 40','none')
        : path(hair,'M20 62Q11 16 60 10Q82 -4 110 19Q135 34 129 63Q114 57 99 35Q89 47 64 46L71 35Q48 53 20 62Z'))+
      face(75,68,1.55)+path('#e85a62','M64 80Q75 84 86 80Q85 96 75 96Q65 96 64 80Z'),150,170,4)
  }

  window.ART = Object.assign(window.ART || {}, {
    'kagee/bg':room(false),
    'kagee/bg_goal':room(true),
    'kagee/ko0':child(false),
    'kagee/ko1':child(true),
    'kagee/lamp':svg(
      dot(45,32,39,'#ffe992',29)+dot(45,33,32,'#fffbd2',24)+
      path('#eb8951','M18 68L26 44H64L72 68Z')+
      path(gold,'M8 29H82Q78 57 45 57Q12 57 8 29Z')+
      dot(45,29,37,white,11,ink)+dot(45,29,29,'#fff59c',7)+
      path('#faad54','M13 74Q11 61 23 61H67Q79 61 77 74Z')+
      dot(45,67,4,'#fff6ac'),90,80),
    'kagee/usagi':svg(
      pair(path(white,'M39 57C-1 9 42 -11 52 29L57 55Z')+
        path('#ffaea9','M43 49Q23 17 35 16Q44 16 49 48Z','none'))+
      dot(60,88,25,'#ff9996',22,ink)+
      pair(dot(38,100,11,white,7,ink)+dot(33,81,8,white,10,ink))+
      dot(60,63,37,white,29,ink)+face(60,60)+dot(60,62,3,'#b96965',2)),
    'kagee/kirin':svg(
      path(gold,'M74 81Q103 79 98 59Q109 78 90 91Z')+
      path(gold,'M38 46L65 44L69 73Q102 67 94 98Q90 109 78 100L76 94H59Q57 115 43 103Z')+
      dot(49,63,7,'#ea853c')+dot(71,82,8,'#ea853c')+
      path(gold,'M31 37Q8 35 18 24Q24 21 35 29L32 16L40 13L45 29L56 28L59 10L67 11L65 29Q88 15 83 32L70 40')+
      dot(36,16,5,'#bc6845',5,ink)+dot(63,11,5,'#bc6845',5,ink)+
      dot(50,42,27,gold,22,ink)+dot(48,52,23,'#fff0bd',12)+face(49,42,.87)),
    'kagee/zou':svg(
      path('#79bfef','M37 55Q86 25 103 61L109 58L104 72Q103 104 88 105Q79 105 79 91H61Q60 110 46 101L42 79Z')+
      path('#93d6fa','M57 80Q52 105 24 93Q7 86 7 65L20 64Q25 83 32 73C8 20 83 7 84 57L74 81Q66 85 57 80Z')+
      dot(78,52,20,'#73b2ec',25,ink)+dot(79,52,12,'#b4eaff',16)+face(43,54,.81)),
    'kagee/sakana':svg(
      path('#ffc347','M43 41Q49 12 78 23L84 43M47 83Q65 107 79 85Z')+
      path('#43cabc','M88 52Q117 17 112 44L106 60Q122 97 98 82L87 73Z')+
      dot(54,61,47,'#60dcd4',32,ink)+
      path('#fffae1','M64 32Q83 61 64 90L74 87Q90 60 74 35Z','none')+
      path(gold,'M63 62Q79 59 69 76Q59 82 56 72Z')+face(38,57,.9)),
    'kagee/fune':svg(
      path('#fff3cc','M54 81V11H61V81Z')+
      path('#ff6967','M60 8L87 15L60 24Z')+
      path('#55d5cf','M49 25L15 70H49Z')+
      path(white,'M66 30Q95 45 105 70H66Z')+
      path('#ff835c','M8 77H111Q99 104 74 104H46Q19 101 8 77Z')+
      dot(29,86,4,gold)+dot(90,86,4,gold)+face(60,86,.86)),
    'kagee/hikouki':svg(
      path('#ff7964','M53 53L38 12Q47 5 55 12L82 50Z')+
      path(gold,'M16 65L10 36Q16 28 24 36L39 51L84 43C113 41 128 70 94 74L36 78Q15 78 16 65Z')+
      path('#ff7964','M55 68L37 105Q43 113 55 106L86 69Z')+
      dot(35,62,6,'#b0f5ff',6,ink)+dot(51,60,6,'#b0f5ff',6,ink)+face(86,56,.79))
  })
})()
