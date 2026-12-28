(() => {
  const ink = '#293953'
  const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const oval = (x,y,a,b,c,s=ink) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const dot = (x,y,r,c) => oval(x,y,r,r,c,'none')
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const pair = (w,a) => a+`<g transform="translate(${w} 0) scale(-1 1)">${a}</g>`
  const star = (x,y,r,c) => `<g transform="translate(${x} ${y}) scale(${r/20})">${path('M0 -20 Q3 -21 7 -7 Q32 -7 13 5 Q20 29 0 15 Q-21 29 -13 5 Q-32 -7 -7 -7 Q-3 -21 0 -20',c,'none')}</g>`
  const room = night => {
    const wall = night?'#737ca9':'#fff1db', wood=night?'#aba4bc':'#ffe1b6'
    const light = night?'#ffe7ac':'#fff9e8'
    return svg(375,667,`<g stroke="none">
      <path fill="${wall}" d="M0 0H375V667H0Z"/>
      <path fill="${wood}" d="M0 430H375V667H0Z"/>
      <path fill="${light}" d="M0 416H375V430H0Z"/>
      <rect x="218" y="61" width="177" height="222" rx="28" fill="${light}"/>
      <rect x="228" y="71" width="163" height="199" rx="20" fill="${night?'#465785':'#bce7f5'}"/>
      ${night?star(268,107,8,light)+star(337,214,10,light)+star(254,236,5,light):oval(311,180,45,16,'white','none')+dot(325,169,22,'white')}
      <path fill="${light}" d="M302 69H311V275H302ZM225 139H380V148H225Z"/>
      <rect x="209" y="269" width="197" height="16" rx="8" fill="${light}"/>
      ${pair(375,path('M-10 44H77Q84 172 37 206L63 319Q26 336 -10 322Z',night?'#928bb9':'#f7c1b6','none')+path('M0 202L43 197V211L0 217Z',wood,'none'))}
      ${oval(187,night?425:598,night?160:178,night?15:24,night?'#948fae':'#efc797','none')}
      </g><g opacity="${night?.9:.68}">
      ${path('M187 0V125M105 160Q187 91 269 160M105 160V212M269 160V194M187 126V185','none',night?'#e3d9ee':'#c79e85')}
      ${dot(187,126,9,'#ef997f')}${star(105,228,22,'#ffbb65')}${star(269,205,17,'#ff9d94')}
      ${path('M198 178A36 36 0 1 0 221 231Q173 239 198 178','#ffcf59','none')}
      ${dot(151,172,6,light)}${dot(226,253,5,light)}</g>`)
  }
  const art = {
    bg:room(false), bg_goal:room(true),
    kago_oku:svg(290,210,
      path('M8 70Q10 10 145 12Q280 10 282 70L256 127H34Z','#ca8058')+
      path('M16 71Q19 24 145 25Q271 24 274 71L246 129H44Z','#945949')+
      path('M26 91Q10 28 60 35Q145 48 230 35Q280 28 264 91L237 134H53Z','#fff6dc')),
    kago:svg(290,210,
      pair(290,path('M55 134H82L74 185H46Z','#cb8054'))+
      path('M15 156Q145 213 275 156Q292 165 278 176Q145 232 12 176Q-2 165 15 156Z','#eda769')+
      path('M10 65Q145 85 280 65L263 132Q256 160 222 161H68Q34 160 27 132Z','#ffbc76')+
      path('M29 126Q145 157 261 126Q256 159 220 159H70Q34 159 29 126','#ed985d','none')+
      pair(290,path('M52 91L61 134M87 97L92 144','none','#db8852'))+
      path('M12 59Q145 79 278 59Q296 62 284 80Q145 103 6 80Q-6 62 12 59Z','#ffdf9e')+
      oval(145,119,33,31,'#86d6c9')+star(145,118,24,'#fff3bc')),
    miruku:svg(58,110,
      path('M13 29C13 19 22 22 22 11Q22 2 29 2Q36 2 36 11C36 22 45 19 45 29Z','#ffbc89')+
      path('M12 37Q5 40 5 52V94Q5 108 19 108H39Q53 108 53 94V52Q53 40 46 37Z M11 42V102H47V42Z','#aeebf4','none')+
      path('M12 37Q5 40 5 52V94Q5 108 19 108H39Q53 108 53 94V52Q53 40 46 37Z')+
      '<rect x="4" y="25" width="50" height="15" rx="7" fill="#fa8f9e"/>'+
      path('M13 50V69','none','white'))
  }
  const eyes = (w,x,y) => pair(w,dot(x,y,8,ink)+dot(x-2,y-3,2.7,'white'))
  function baby(id,color,ears,bib) {
    const base = oval(82,126,55,21,bib)+oval(82,119,31,23,'#fff8e7')+
      ears+path('M16 77C16 7 149 7 149 77C155 142 10 142 16 77Z',color)+
      pair(165,oval(40,94,12,7,'#ff9997','none'))+
      pair(165,oval(20,104,17,16,color)+path('M13 101Q15 96 20 96','none','#ffffff'))
    const mouth = id==='hiyoko'?oval(82,95,15,9,'#ffb147'):''
    const happy = path('M71 92Q82 96 93 92Q82 116 71 92Z','#fa8187')
    const faces = {
      '':pair(165,path('M46 68Q56 69 62 61M46 84L60 78L48 73')+
        path('M46 84C42 91 32 99 41 104Q56 109 46 84Z','#83ddff'))+oval(82,95,10,11,'#ce556a'),
      _n:eyes(165,54,77)+oval(82,95,5,5,'#da6976'),
      _g:eyes(165,54,77)+happy,
      _s:pair(165,path('M44 77Q54 87 64 77'))+path('M76 95Q82 101 88 95')
    }
    for(const [suffix,face] of Object.entries(faces)) art[id+suffix]=svg(165,150,base+mouth+face)
  }
  baby('usagi','#fffaf4',pair(165,oval(52,32,16,29,'#fffaf4')+oval(52,26,7,16,'#ffb7bd','none')),'#fc93ab')
  baby('kuma','#eeb27c',pair(165,oval(36,40,22,21,'#eeb27c')+dot(36,40,12,'#f48e82'))+oval(82,83,23,21,'#ffe4bb','none'),'#85d8cf')
  baby('hiyoko','#ffdc65',path('M71 34Q44 5 79 18Q96 -6 94 16Q128 8 94 36','#ffdc65'),'#9fcafb')
  function friend(id,color,ears,tail,shirt) {
    art[id]=svg(120,140,tail+pair(120,oval(39,125,18,9,color))+
      oval(60,99,34,31,shirt)+ears+oval(60,51,48,40,color)+
      pair(120,oval(29,64,9,5,'#ff9895','none'))+eyes(120,40,49)+
      oval(60,60,5,3,ink,'none')+path('M50 66Q60 76 70 66')+
      oval(31,100,11,14,color)+
      path('M86 108Q102 92 73 80L69 68Q61 56 56 68L59 88Q49 97 64 105Q76 115 86 108Z',color))
  }
  friend('neko','#fff2da',pair(120,path('M14 42L16 5Q19 1 46 19','#fff2da')+path('M21 27L22 13L33 20','#ffaaa3','none')),path('M82 113Q114 111 104 89Q97 76 113 80Q128 122 83 125','#ffd195'),'#f89992')
  friend('inu','#ffd8a1',pair(120,path('M42 18Q19 -8 4 49Q2 75 26 62L37 30','#b97b59')),'','#76caca')
  friend('risu','#eea268',pair(120,oval(28,21,15,17,'#eea268'))+path('M47 15L51 30M60 13V28M73 15L69 30','none','#995538'),path('M65 123C130 135 129 52 91 60Q66 69 89 88Q101 100 67 102Z','#ce774c'),'#adabea')
  window.ART = Object.assign(window.ART || {},Object.fromEntries(
    Object.entries(art).map(([name,value])=>['akachan/'+name,value])))
})()
