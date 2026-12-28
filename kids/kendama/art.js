(() => {
  const ink = '#293953'
  const svg = (body,w=120,h=140) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const oval = (x,y,a,b,color,line='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}" stroke="${line}"/>`
  const pair = s => s + `<g transform="translate(120 0) scale(-1 1)">${s}</g>`
  const garden = goal => svg(`
    <g stroke="none">
      <path fill="#c8edf6" d="M0 0H375V667H0Z"/>
      <path fill="#fffdf0" d="M-5 120Q8 96 34 104C42 70 99 72 104 108Q134 101 143 120Z"/>
      ${[14,48,76,355,382].map((x,i)=>`<g transform="translate(${x} 0) rotate(${i%2?5:-4})">
        <path stroke="#abdac0" stroke-width="13" d="M0 0V310"/>
        <path stroke="#90cba9" d="M-7 66H7M-7 156H7M-7 246H7"/>
        <path fill="#99d2b4" d="M0 66Q20 34 53 37Q29 55 0 66Q27 57 39 80Q13 77 0 66M0 156Q-27 121 -48 135Q-31 150 0 156Q-26 157 -33 182Q-9 173 0 156"/>
      </g>`).join('')}
      <path fill="#b4df98" d="M-20 287V207Q0 174 35 188Q65 145 108 196Q150 175 170 214Q217 189 254 211Q282 174 310 191Q358 151 395 199V287Z"/>
      <path fill="#ddedab" d="M0 251Q180 223 375 246V667H0Z"/>
      ${[28,166,207,344].map((x,i)=>`<g transform="translate(${x} ${269+i%2*29})"><path fill="#95c887" d="M0 4Q-14 4 -15 -7Q-4 -7 0 4Q3 -10 13 -12Q13 0 0 4"/>${oval(0,-10,7,6,i%2?'#fffaf0':'#ffb8a4')}${oval(0,-10,3,3,'#ffd267')}</g>`).join('')}
      <g transform="translate(0 ${goal?460:330})">
        <path fill="#bc8156" d="M0 0H375V360H0Z"/>
        <path fill="#ffdfac" d="M0 14H375V350H0Z"/>
        <path fill="#f5c98e" d="M0 0H375V10H0ZM0 89H375V178H0ZM0 285H375V350H0Z"/>
        <path stroke="#d99d67" stroke-width="3" d="M0 89H375M0 178H375M0 285H375M160 14L154 89M323 89L338 178M69 178L49 285"/>
        <path stroke="#eab77f" stroke-width="3" d="M22 44Q63 38 104 43M284 62H350M15 145H80M257 218Q290 211 359 215M84 318H149"/>
      </g>
      ${goal?[83,187,291].map(x=>oval(x,423,43,6,'#bad58b')).join(''):oval(95,329,46,6,'#bbcf84')}
    </g>`,375,667)

  function child(kind,happy) {
    const chick = kind==='hiyoko', panda = kind==='panda', cat = kind==='neko'
    const coat = {kuma:'#cb854e',neko:'#ffb457',hiyoko:'#ffda49',panda:'#fffdf4'}[kind]
    const paw = panda?ink:chick?'#ff9940':coat
    const ears = chick ? '<path fill="#ffbd32" d="M48 26Q33 3 57 16Q73 -7 70 24Z"/>' :
      pair(cat ? '<path fill="#ffb457" d="M17 47L19 12Q20 5 27 9L51 26Z"/><path fill="#ff9883" stroke="none" d="M24 32L25 16L39 26Z"/>' :
        oval(27,26,17,17,paw,ink)+oval(27,26,10,10,panda?'#596580':'#f3ac86'))
    const arms = happy ? 'M32 99C16 101 -1 73 5 65Q12 55 24 70L37 79' :
      'M29 88Q8 106 23 113Q33 117 44 98'
    const eyes = pair((panda?oval(40,53,14,16,ink):'')+
      oval(41,52,7,9,panda?'white':ink)+oval(40,49,2.6,2.6,panda?ink:'white')+
      oval(27,68,9,5,'#ff938a'))
    const smile = happy ?
      '<path fill="#873e42" d="M48 64Q60 61 72 64C70 85 50 85 48 64Z"/><path fill="#ff8b87" stroke="none" d="M53 73Q60 68 67 73Q60 82 53 73"/>' :
      '<path fill="none" d="M51 67Q60 77 69 67"/>'
    return svg(`
      ${pair(oval(39,125,15,10,paw,ink))}
      <path fill="${coat}" d="M27 76Q11 130 60 129Q109 130 93 76Z"/>
      ${oval(60,104,24,22,chick?'#fff2a1':'#fff3db')}
      ${pair(`<path fill="${panda?ink:coat}" d="${arms}"/>`)}
      ${ears}
      <path fill="${coat}" d="M12 57C12 30 34 18 60 18S108 30 108 57Q108 90 60 90T12 57Z"/>
      ${cat?pair('<path fill="#ce713b" stroke="none" d="M49 21L53 34Q57 37 57 19Z"/><path stroke-width="3" d="M23 59L13 56M23 63L12 65"/>'):''}
      ${kind==='kuma'?oval(60,66,20,16,'#ffe4be'):''}
      ${eyes}
      ${chick?'<path fill="#ff9927" stroke-width="3" d="M46 62Q60 51 74 62Q60 76 46 62Z"/>':oval(60,60,5,3.5,ink)}
      ${chick&&!happy?'':smile}
    `)
  }

  const ken = svg(`
    <path fill="#ffda91" d="M68 80L85 14L102 80L110 104Q109 111 101 112L109 182Q120 188 116 198Q85 210 54 198Q50 188 61 182L69 112Q61 111 60 104Z"/>
    <path fill="#eba55f" stroke="none" d="M96 110L106 184L98 187L89 111Z"/>
    <path fill="none" stroke="#fff0bf" stroke-width="6" d="M75 121L69 177"/>
    <path fill="#ffbf70" d="M4 82Q22 89 40 82L48 91L119 86L132 78Q150 86 167 78Q162 116 128 111L42 114Q10 115 4 82Z"/>
    <path fill="#dc9653" stroke="none" d="M12 96Q28 108 48 105L130 102Q149 105 162 92Q154 112 129 109L42 112Q21 113 12 96"/>
    ${oval(22,82,18,5,'#b87540',ink)}
    ${oval(150,78,17,6,'#b87540',ink)}
    <path fill="#ffd98c" d="M62 86Q85 90 108 85L114 110Q85 121 56 111Z"/>
    <path fill="none" stroke="#bf7748" d="M62 183Q85 191 108 183"/>
    ${oval(76,142,3,4,ink)+oval(94,142,3,4,ink)+oval(70,149,4,3,'#ff9682')+oval(100,149,4,3,'#ff9682')}
    <path fill="none" stroke-width="3" d="M80 149Q85 156 90 149"/>
  `,170,210)

  const ball = (color,shade) => svg(`
    ${oval(40,40,37.5,37.5,shade,ink)}
    ${oval(37,36,33,32,color)}
    <path fill="white" stroke="none" d="M42 17L48 30L63 32L52 42L55 57L42 50L29 57L32 42L21 32L36 30Z"/>
    ${oval(21,19,6,3.5,'white')}
    ${oval(40,69,8,3.5,ink)}
  `,80,80)

  const animals = {}
  for (const kind of ['kuma','neko','hiyoko','panda']) {
    animals['kendama/'+kind] = child(kind,false)
    animals['kendama/'+kind+'_a'] = child(kind,true)
  }
  window.ART = Object.assign(window.ART || {}, {
    'kendama/bg': garden(false),
    'kendama/bg_goal': garden(true),
    ...animals,
    'kendama/ken': ken,
    'kendama/tama_r': ball('#ff5756','#da3947'),
    'kendama/tama_b': ball('#4bbcff','#2879dd'),
    'kendama/tama_k': ball('#ffda32','#f79b22')
  })
})()
