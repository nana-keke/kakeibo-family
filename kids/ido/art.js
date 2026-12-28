(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const pair = (body,w=120) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const flower = (x,y,c) => `<g transform="translate(${x} ${y})">${path('M0 0v23q-12 0-13-10q9 0 13 8q5-11 13-10q-1 11-13 12','#69bc6e','#69bc6e')}
    ${[0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${oval(0,-7,5,7,c)}</g>`).join('')}${oval(0,0,5,5,'#ffd64e')}</g>`
  function garden(goal) {
    return svg(375,667,`<g stroke="none">
      <rect width="375" height="667" fill="#a2e6ff"/>
      ${pair(path('M-10 106Q0 81 29 89C36 56 87 61 92 93Q125 88 130 106Z','#fffef0','none'),375)}
      ${path('M0 260Q68 176 153 251T375 214V372H0Z','#a0dcbc','none')}
      <g stroke="#bcaa81" stroke-width="2">
        ${path('M259 274h91v62h-91Z','#fff2c7','#bcaa81')}
        ${path('M244 278Q271 250 281 218H327Q337 251 365 278Q300 285 244 278Z','#eed199','#bcaa81')}
        ${path('M282 218h44M276 263l6-12m49 16-6-13M296 331v-35h20v35','none','#bcaa81')}
      </g>
      ${path('M0 319Q49 274 92 316Q143 290 204 322Q251 286 290 320Q343 295 375 314V351H0Z','#82cc87','none')}
      <rect y="330" width="375" height="337" fill="#cfed91"/>
      ${path('M0 477Q170 419 375 481V667H0Z','#b6e581','none')}
      ${[ [46,385],[290,475],[22,518],[265,634],[348,568],[116,463],[223,376] ].map(([x,y])=>path(`M${x} ${y}l-5-6m10 6 5-8`,'none','#93cf78')).join('')}
      ${goal ? [83,187,291].map(x=>oval(x,423,39,7,'#98ce72')).join('') : oval(153,614,125,19,'#93cc72')+oval(70,653,41,7,'#91ca72')}
      ${(goal ? [[47,287],[124,249],[244,274],[321,293],[63,476],[306,505],[116,546],[266,455],[47,603],[326,591],[184,224]] : [[18,409],[282,550],[337,422],[164,639]]).map(([x,y],i)=>flower(x,y,['#fffdec','#ff929a','#ffa855'][i%3])).join('')}
    </g>`,2)
  }
  const wood = '#e59950'
  const gold = '#ffcf60'
  const art = {
    'ido/bg': garden(false),
    'ido/bg_goal': garden(true),
    'ido/yane': svg(250,460,pair(
      path('M16 52H38V456H16Z',wood)+path('M23 96v238M31 177v59','none','#ffc779')+
      path('M37 111L86 63H60L37 84Z','#bc7142'),250)+
      path('M14 51H236V77H14Z','#ae613d')+
      path('M3 62Q24 50 42 17Q48 5 65 5H185Q202 5 208 17Q226 50 247 62Q247 70 232 68H18Q3 70 3 62Z','#ef6057')+
      path('M42 23Q48 9 66 9H184Q196 9 200 16H70Q55 16 42 23','#ffad76','none')+
      path('M9 60H241M48 59Q65 37 68 25M94 59L99 25M156 59L151 25M202 59Q185 37 182 25','none','#ba4947')+
      path('M115 68H135V87H115Z',wood)),
    'ido/kassha': svg(50,50,oval(25,25,23,23,gold,ink)+oval(25,25,15,15,wood,ink)+oval(25,25,6,6,'#fff5cb',ink),3.5),
    'ido/ido_oku': svg(230,190,oval(115,32,112,29,'#fff2cb',ink)+oval(115,32,99,21,'#536984',ink)+oval(115,41,88,12,'#6697ac')),
    'ido/ido': svg(230,190,
      path('M3 32C3 71 227 71 227 32V155C227 196 3 196 3 155Z','#c1cbd1')+
      path('M193 53Q216 48 225 39V155Q223 175 178 179Q198 155 193 53','#9baec1','none')+
      path('M3 78C3 117 227 117 227 78M3 119C3 158 227 158 227 119M46 56V101M124 62V107M193 54V99M81 106V146M160 105V145M32 139V175M114 149V184M199 139V175','none','#657990')+
      path('M3 32C3 71 227 71 227 32V49C227 88 3 88 3 49Z','#ffebba')+
      path('M21 95l8 4M66 121l-12-2M137 161l14-1','none','#f4f6e9')),
    'ido/oke': svg(90,80,
      path('M4 22Q45 36 86 22L79 69Q45 83 11 69Z',wood)+
      path('M19 30L24 71M36 32L37 74M54 32L53 74M71 30L66 71','none','#a65f36')+
      [35,58].map(y=>path(`M7 ${y}q38 12 76 0l-1 7q-37 12-74 0Z`,'#96b5bc')).join('')+
      path('M6 23Q13 16 23 23Q33 28 43 25Q57 23 61 31V43C61 52 73 52 73 42V32Q84 34 86 22','#65dafa','#306a92')+
      oval(17,25,5,2,'white')+oval(67,38,2,5,'white'),3)
  }
  const colors = {
    kaeru:'#89db70', kame:'#72dbac', ahiru:'#ffdf60', kappa:'#77dada',
    inu:'#ffba72', usagi:'#fff6ed', tanuki:'#cf9061'
  }
  function friend(id,happy) {
    const fur = colors[id]
    const hat = ['inu','usagi','tanuki'].includes(id)
    const bill = id==='ahiru'||id==='kappa'
    const ears = {
      inu: pair(path('M38 38Q13 24 7 66Q4 92 28 81L40 56Z','#ad623d')),
      usagi: pair(oval(39,29,13,26,fur,ink)+oval(39,26,6,16,'#ffacb3')),
      tanuki: pair(oval(26,42,16,17,'#825038',ink)+oval(26,42,9,10,'#ffbd99')),
      ahiru: path('M47 29Q32 6 58 18Q75 0 69 19Q89 14 74 29',fur),
      kappa: path('M27 34L17 18L40 21L47 6L60 17L76 6L81 21L104 19L91 36Z','#42b77b')+
        oval(60,22,29,9,'#ffe38a',ink)+oval(60,20,20,4,'#fffbd1')
    }
    const hands = happy
      ? path('M36 91C21 82 22 66 10 69C-6 74 10 105 31 112',fur)
      : oval(25,hat?103:73,12,11,fur,ink)
    const head = id==='kaeru'
      ? path('M18 44C7 14 46 5 53 24H67C74 5 113 14 102 44C129 97-9 97 18 44Z',fur)
      : oval(60,hat?66:51,hat?44:46,hat?34:32,fur,ink)
    const eyeY = id==='kaeru'?34:hat?66:48
    const mouthY = hat?81:62
    return svg(120,140,`
      ${id==='kame'?oval(60,96,44,33,'#469876',ink):''}
      ${id==='tanuki'?path('M83 115C117 129 125 79 99 85Q84 89 83 115Z','#754539'):''}
      ${happy?pair(hands):''}
      ${oval(60,100,35,31,fur,ink)}
      ${oval(60,105,23,22,id==='kame'?'#ffe188':'#fff2ce')}
      ${id==='kame'?path('M41 103h38M60 87v36','none','#dcab54'):''}
      ${pair(oval(37,126,17,9,id==='ahiru'?'#ff973c':fur,ink))}
      ${ears[id]||''}${head}
      ${id==='tanuki'?pair(oval(40,67,17,14,'#654139')):''}
      ${id==='inu'||id==='tanuki'?oval(60,81,24,15,'#fff1cf'):''}
      ${hat?path('M24 39Q26 10 60 10T96 39Z','#ffda72')+
        path('M26 30Q60 24 94 30L96 42H24Z','#ff6962')+
        path('M5 45C5 30 115 30 115 45Q115 53 95 50Q60 44 25 50Q5 53 5 45Z','#ffe28b')+
        path('M39 24l3-4m8 2 2-4','none','#fff7bf'):''}
      ${pair(oval(40,eyeY,7,8,ink)+oval(38,eyeY-3,2.6,2.6,'white')+
        oval(29,hat?80:58,8,5,'#ff9195'))}
      <g transform="translate(60 ${mouthY})" stroke-width="3">
        ${bill?path('M-18 0Q-17-6-8-6Q0-12 8-6Q17-6 18 0Q16 11 0 11T-18 0Z','#ffae38'):''}
        ${hat?oval(0,-7,6,4,ink):''}
        ${happy?path('M-10-2Q0 0 10-2C10 14-10 14-10-2Z','#ff6874'):path('M-8-1Q0 7 8-1')}
      </g>
      ${happy?'':pair(hands)}`,4.5)
  }
  for (const id of Object.keys(colors)) {
    art['ido/'+id] = friend(id,false)
    art['ido/'+id+'_a'] = friend(id,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
