(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const oval = (x,y,rx,ry,color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`
  const path = (d,color='none') => `<path d="${d}" fill="${color}"/>`
  const soft = body => `<g stroke="none">${body}</g>`
  const pair = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const star = (x,y,r,color) => `<g transform="translate(${x} ${y}) scale(${r/10})">${path('M0 -10 L3 -4 10 -3 5 2 6 9 0 6 -6 9 -5 2 -10 -3 -3 -4Z',color)}</g>`
  function stage(night) {
    let sky = soft(path('M0 0H375V310H0Z',night?'#444680':'#ffabb0') +
      path('M0 124 Q170 190 375 118V310H0Z',night?'#6264a4':'#ffcc98') +
      path('M0 251 Q65 201 136 257 Q238 192 375 236V310H0Z',night?'#8984bc':'#ffe2ae'))
    if (night) {
      for(let i=0;i<44;i++) sky += soft(star(8+i*83%360,10+i*47%253,i%3+2,'#fff5bf'))
    }
    let lights = path('M0 25 Q187 140 375 25')
    for(let i=0;i<9;i++) {
      const x=43+i*36, y=25+230*(x/375)*(1-x/375)
      lights += path(`M${x} ${y}v10`) + soft(oval(x,y+16,15,15,'#fff5b849')) +
        oval(x,y+16,8,9,i%2?'#fffbd6':'#ffdf72')
    }
    const curtain = path('M0 0H59 Q55 105 16 182 Q36 251 30 312H0Z','#d85a78') +
      path('M0 0H34Q31 116 0 171Z','#f87b89') + path('M0 177L20 173 23 187 0 193Z','#ffd475')
    let floor = path('M0 300H375V667H0Z',night?'#cf8791':'#efac80')
    for(let x=-300;x<700;x+=82) floor += path(`M${187+(x-187)*0.42} 300L${x} 667`)
    floor += path('M0 326H375M0 402H375M0 521H375')
    const shadows = (night?[83,187,291]:[81,187,294]).map(x=>oval(x,night?422:x===187?307:302,34,6,'#91445138')).join('')
    return svg(375,667,sky + `<g stroke="#655071" stroke-width="2.5">${lights}</g>` +
      soft(curtain+`<g transform="translate(375 0) scale(-1 1)">${curtain}</g>`) +
      `<g stroke="#ad615a" stroke-opacity=".23" stroke-width="2">${floor}</g>` + soft(shadows))
  }

  const wood = 'M4 130 C4 30 73 -14 149 18 C218 49 231 12 291 22 C395 39 401 222 291 238 C231 248 218 211 149 242 C73 274 4 230 4 130Z'
  const guitar = svg(375,260,'<g transform="translate(0 27.3) scale(1 .79)">'+path(wood,'#df8043') +
    `<g transform="translate(9 7) scale(.952 .946)" stroke="#a95432" stroke-width="2">${path(wood,'#ffc467')}</g>` +
    soft(path('M35 80Q58 16 126 34Q67 34 35 80','#ffe499') +
      path('M32 186Q70 247 136 221Q69 254 32 186','#efa04d')) +
    '</g>'+oval(187,130,72,72,'#fff0bb') + oval(187,130,62,62,'#693f46') +
    soft(path('M128 130A59 59 0 0 1 246 130Q189 45 128 130','#513844')) +
    [58,202].map(y=>star(98,y,14,'#fff298')+star(285,y===58?68:192,13,'#ff8878')).join(''),3.5)

  function dancer(id,color,joy) {
    const cat=id==='neko', panda=id==='panda', frog=id==='kaeru'
    const paw=panda?ink:color
    let ears='', markings=''
    if(cat) {
      ears=pair(path('M15 63Q9 11 19 13L48 33Z',color)+soft(path('M21 43L21 24 35 35Z','#ff9989')))
      markings=pair(path('M17 65l8 3M19 76l7 -1'))
    } else if(panda) {
      ears=pair(oval(25,35,17,17,ink))
      markings=pair(oval(40,64,14,16,'#57617b'))
    } else if(frog) {
      ears=''
    } else if(id==='usagi') {
      ears=pair(oval(40,32,13,29,color)+soft(oval(40,30,6,20,'#ffabb4')))
    } else {
      ears=Array.from({length:10},(_,i)=>`<g transform="rotate(${36*i} 60 64)">${oval(60,28,19,17,'#ed813e')}</g>`).join('')+
        pair(oval(32,39,10,10,color))
      markings=soft(oval(60,76,19,12,'#ffedbc'))
    }
    const up=path('M42 99C28 99 21 78 10 85C-5 96 23 119 42 114Z',paw)
    const down=path('M40 97C22 91 5 109 15 118Q23 124 40 111Z',paw)
    const body=pair(oval(42,127,14,7,paw))+oval(60,106,31,23,color)+
      soft(oval(60,111,18,14,'#fff2d7'))+up+`<g transform="translate(120 0) scale(-1 1)">${joy?up:down}</g>`
    const head=frog?path('M17 50C6 22 42 9 56 28H64C78 9 114 22 103 50C134 114 -14 114 17 50Z',color):oval(60,65,id==='lion'?38:46,35,color)
    const eyeY=frog?43:62
    const face=pair(soft(oval(40,eyeY,7,8,ink)+oval(38,eyeY-3,2.4,2.4,'white')+
      oval(32,frog?67:76,8,5,'#ff9394'))) +
      (frog?path('M44 66Q60 72 76 66Q60 94 44 66Z','#ff7983'):
      path('M51 74Q60 78 69 74Q60 94 51 74Z','#ff7983'))
    const bow=pair(path('M60 105Q36 86 42 114Q44 119 60 108Z',panda||cat?'#48c8ca':'#ff6079'))+oval(60,106,5,6,'#ffda62')
    return svg(120,140,body+ears+head+markings+face+bow)
  }
  const art={'gita/bg':stage(false),'gita/bg_goal':stage(true),'gita/gita':guitar}
  Object.entries({neko:'#ffb665',panda:'#fffdf6',lion:'#ffda69',usagi:'#fff9ee',kaeru:'#91df88'}).forEach(([id,color])=>{
    art['gita/'+id]=dancer(id,color,false)
    art['gita/'+id+'_a']=dancer(id,color,true)
  })
  ;['#ff689a','#ffdc44','#64dbff'].forEach((color,i)=>{
    art['gita/onpu'+i]=svg(50,56,path('M21 35V5Q22 1 27 3L45 10V22L29 16V42C28 54 5 58 4 46Q3 34 21 35Z',color)+soft(oval(12,42,4,2,'#ffffffaa')),4)
  })
  window.ART=Object.assign(window.ART || {},art)
})()

