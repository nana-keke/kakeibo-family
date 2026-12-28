(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,fill='none') => `<path d="${d}" fill="${fill}"/>`
  const oval = (cx,cy,rx,ry,fill,stroke=ink) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}"/>`
  const both = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const blue='#74caff', pink='#ff91b0', green='#75d7a2', cream='#fff1cf'
  const button = (x,y,r) => oval(x,y,r,r,'#fff9de')
  const face = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})">${both(
    oval(42,0,5,6,ink,'none')+oval(43,-2,1.7,1.7,'white','none')+oval(30,10,8,5,'#ff9086','none')
  )}${path('M51 9 Q60 13 69 9 C68 26 52 26 51 9Z','#ff786e')}</g>`
  function child(kind,happy) {
    const rabbit=kind==='usagi', bear=kind==='kuma'
    const fur=rabbit?'#fff7ec':bear?'#eca961':'#ae704d'
    const color=happy?(rabbit?pink:bear?blue:green):'white'
    const ears=rabbit?both(path('M31 44 C7 -7 48 -11 49 39Z',fur)+oval(37,24,5,13,'#ffb4bd','none')):
      both(oval(21,bear?31:60,17,17,fur)+oval(21,bear?31:60,9,9,'#ffba99','none'))
    const arms=happy?'M35 92 Q13 92 14 74 C14 62 27 63 29 73 L44 81Z':'M36 83 Q8 96 18 110 Q26 118 40 98Z'
    const head=oval(60,rabbit?62:54,44,rabbit?32:39,fur)
    const bib=happy&&kind==='saru'
    return svg(120,140,
      both(oval(42,125,13,9,fur)+path(arms,fur))+
      path('M31 106 H89 L90 122 Q78 128 64 124 L60 116 L56 124 Q42 128 30 122Z',bib?green:'#738ab6')+
      path('M39 80 L20 88 L28 102 L35 99 L32 114 Q60 119 88 114 L85 99 L92 102 L100 88 L81 80Z',bib?'white':color)+
      (happy&&rabbit?path('M37 98 H83 L99 121 Q60 131 21 121Z',pink)+path('M37 98 H83','#fff'): '')+
      (happy&&bear?path('M60 92 V116')+both(path('M39 90 L53 103 L60 94','white'))+button(60,109,2.5):'')+
      (bib?both(path('M36 86 H46 V104 H36Z',green))+path('M35 99 H85 V118 H35Z',green)+both(button(42,104,3)):'')+
      ears+head+(!rabbit&&!bear?path('M60 44 C34 21 13 61 34 78 Q60 100 86 78 C107 61 86 21 60 44Z',cream):'')+
      (bear?oval(60,69,17,14,cream,'none'):'')+face(0,rabbit?60:56,1)+
      (!rabbit?oval(60,60,5,3.5,ink,'none'):'')+
      (rabbit?path('M60 31 Q40 14 41 34 Q42 44 60 34 Q78 44 79 31 Q78 16 60 31',pink)+button(60,32,4):'')
    )
  }
  const art={}
  for(const name of ['kuma','usagi','saru']){
    art['airon/'+name]=child(name,false)
    art['airon/'+name+'_a']=child(name,true)
  }
  const mirror = body => body+`<g transform="translate(220 0) scale(-1 1)">${body}</g>`
  Object.assign(art,{
    'airon/shatsu':svg(220,220,
      path('M75 13 L145 13 L181 23 L216 80 L175 105 L158 81 L166 201 Q110 214 54 201 L62 81 L45 105 L4 80 L39 23Z',blue)+
      path('M75 13 Q110 71 145 13Z','#418aca')+path('M110 43 V207')+
      mirror(path('M75 13 L58 20 L78 62 L110 43 Q85 34 75 13Z','#e7f8ff')+path('M11 71 L51 95'))+
      [74,110,146,182].map(y=>button(110,y,5)).join('')+path('M128 81 H155 V107 Q141 120 128 107Z','#a9e3ff'),4),
    'airon/suka':svg(220,220,
      path('M78 9 Q110 46 142 9 Q197 12 214 72 L166 93 L158 74 L160 99 Q196 146 215 196 Q110 233 5 196 Q24 146 60 99 L62 74 L54 93 L6 72 Q23 12 78 9Z',pink)+
      mirror(path('M78 9 Q57 47 110 40 V27 Q92 27 78 9Z','white')+path('M60 108 L40 154 M85 110 L78 137'))+
      path('M60 92 H160 V106 H60Z','#ff617f')+mirror(path('M110 99 Q73 71 79 105 Q82 122 110 99Z','#fff1cb'))+button(110,99,8)+
      path('M12 185 Q110 217 208 185','none').replace('<path','<path stroke="white" stroke-width="6"'),4),
    'airon/zubon':svg(220,220,
      mirror(path('M43 78 L52 6 H80 L76 78Z',green))+
      path('M39 48 H181 L185 91 L208 101 L212 211 H124 L110 154 L96 211 H8 L12 101 L35 91Z',green)+
      mirror(button(59,62,7)+path('M11 108 Q50 116 50 94')+path('M8 190 H100 L96 211 H8Z','#adf1c6'))+
      path('M78 76 H142 V110 Q110 139 78 110Z','#a6efc4'),4),
    'airon/shiwa':svg(70,50,'<g opacity=".45">'+path('M5 33 L24 16 L33 30 L49 10 L65 20 M22 40 L32 35 M45 32 L57 25')+'</g>',4),
    'airon/dai':svg(330,270,
      path('M3 126 Q4 14 64 14 H266 Q327 14 327 126 V157 Q327 266 263 266 H67 Q3 266 3 157Z','#72bac9')+
      '<rect x="3" y="4" width="324" height="248" rx="65" fill="#a6e6ec"/>'+
      Array.from({length:9},(_,j)=>Array.from({length:11},(_,i)=>{
        const x=18+i*28+j%2*14
        return (j===0||j===8)&&(x<46||x>284)?'':oval(x,19+j*27,5,5,'#eaffff','none')
      }).join('')).join(''),4),
    'airon/airon':svg(110,90,
      path('M20 53 Q29 8 57 7 L91 7 Q104 7 101 24 L95 58 H78 L82 25 H57 Q43 25 39 53Z','#ff5354')+
      path('M4 74 Q29 39 67 38 H97 Q105 40 106 78 L102 84 H10 Q3 84 4 74Z','#afc9dc')+
      path('M4 73 Q27 35 63 34 H93 Q103 35 105 73Z','white')+
      path('M15 60 Q43 26 96 35 L100 44 Q53 40 15 60Z','#ff5354')+face(33,54,.61),3),
    'airon/yuge':svg(60,60,'<g stroke="white" fill="none" opacity=".92"><path d="M12 50 C-3 33 23 32 13 18 M31 53 C13 31 44 28 30 7 M48 45 C38 32 56 26 49 16"/></g>',7)
  })
  const sky='<g stroke="none">'
  art['airon/bg']=svg(375,667,sky+`
    <path fill="#fff5dc" d="M0 0H375V667H0Z"/>
    <rect x="62" y="42" width="251" height="200" rx="12" fill="#fff" />
    <path fill="#d9f5ff" d="M72 52H303V230H72Z"/>
    <circle cx="232" cy="98" r="31" fill="#fff2b4"/>
    <path fill="white" d="M72 129 Q91 91 114 117 Q140 114 148 138 H72Z M183 50H192V230H183Z M70 142H305V151H70Z"/>
    <path fill="#f9d6cb" d="M45 35H126Q113 118 78 164L95 267Q63 277 33 264Z M330 35H249Q262 118 297 164L280 267Q312 277 342 264Z"/>
    <path fill="#ffe0ae" d="M0 300H375V667H0Z"/>
    <path fill="#fffdf0" d="M0 286H375V301H0Z"/>
    <path stroke="#f5ca96" stroke-width="3" d="M0 371H375M0 523H375M0 636H375"/>
    <ellipse cx="187" cy="286" rx="57" ry="8" fill="#efdcc0"/>
    <ellipse cx="187" cy="567" rx="151" ry="18" fill="#efc28c" opacity=".55"/>
    <ellipse cx="40" cy="647" rx="68" ry="9" fill="#efc593"/>
    <ellipse cx="40" cy="585" rx="61" ry="20" fill="#d6a878"/>
    <path fill="#fffaf0" d="M-10 589Q-9 555 23 570Q45 544 62 577Q89 566 94 591Z"/>
    <path fill="#f4be82" d="M-21 582Q39 610 101 582L88 638Q43 655 -8 638Z"/>
    <path stroke="#ffdaa8" stroke-width="6" d="M4 608L7 629M24 612L25 633M45 613V634M66 611L64 632M85 606L81 627"/>
    </g>`)
  art['airon/bg_goal']=svg(375,667,sky+`
    <path fill="#ace7ff" d="M0 0H375V667H0Z"/>
    <circle cx="265" cy="115" r="48" fill="#fff3a2"/>
    <path fill="white" d="M20 152Q17 123 50 121C54 75 120 73 129 118Q166 113 170 152Z M204 206Q205 172 240 177Q263 136 296 174Q341 164 347 206Z"/>
    <path fill="#a6e397" d="M0 263Q88 208 200 268Q305 216 375 248V667H0Z"/>
    <path fill="#ffdfa7" d="M140 273H231L515 667H-140Z"/>
    ${[83,187,291].map(x=>oval(x,422,43,7,'#edbf88','none')).join('')}
    ${[50,101,274,322].map((x,i)=>oval(x,282+i%2*19,8,8,i%2?'#fff':'#ffad93','none')+oval(x,282+i%2*19,3,3,'#ffd450','none')).join('')}
    </g>`)
  window.ART = Object.assign(window.ART || {},art)
})()
