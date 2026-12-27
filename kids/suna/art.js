(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const at = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
  const pair = (w,body) => body + at(w,0,'-1 1',body)
  const dot = (x,y,r,color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="none"/>`
  const face = `<g stroke="none">${pair(100,dot(32,0,7,ink)+dot(30,-2,2,'white')+'<ellipse cx="17" cy="10" rx="9" ry="5" fill="#ff8d82"/>')}
    <path d="M40 7 Q50 10 60 7 Q58 21 50 21 Q42 21 40 7" fill="#a23742" stroke="${ink}" stroke-width="3"/>
    <path d="M44 16 Q50 12 56 16 Q50 23 44 16" fill="#ff948b"/></g>`
  const shell = `<path fill="#ffac92" d="M-6 7 Q-24 -4 -14 -9 Q-10 -17 -5 -13 Q0 -21 6 -13 Q13 -15 15 -8 Q22 -3 6 7Z"/><path fill="none" stroke-width="2" d="M-6 -7 L-2 2 M5 -7 L2 2"/>`
  function beach(late) {
    const cloud = '<path fill="#fffdf2" d="M0 0 Q-7 -16 13 -17 C13 -47 52 -48 56 -23 Q80 -28 80 -9 Q97 -8 91 0Z"/>'
    return svg(375,667,`<g stroke="none">
      <path fill="${late?'#ffab89':'#81d9fa'}" d="M0 0H375V250H0Z"/>
      <path fill="${late?'#ffdb96':'#b2edff'}" d="M0 138Q160 113 375 139V200H0Z"/>
      ${dot(late?187:274,late?167:109,late?47:33,'#fff493')}
      ${at(-15,129,1.5,cloud)}${at(291,164,1,cloud)}${at(174,74,.56,cloud)}
      <path fill="${late?'#739fc0':'#39bfdb'}" d="M0 190H375V280H0Z"/>
      <path fill="${late?'#efb9a4':'#7de3df'}" d="M0 216Q87 200 179 215T375 211V270H0Z"/>
      <path fill="${late?'#ffda86':'#ffe19b'}" d="M0 235H375V667H0Z"/>
      <path fill="#fff9e7" d="M0 222Q40 237 88 224T190 223T292 224T390 220V235Q336 252 291 237T190 239T88 237T0 241Z"/>
      <path fill="${late?'#ffc77e':'#ffd489'}" d="M0 475Q150 433 375 488V667H0Z"/>
      <path stroke="#fff9db" fill="none" d="M25 204h51m14 0h9m139 -5h46m24 13h32M140 212h27"/>
      ${Array.from({length:64},(_,i)=>dot(8+i*137%359,260+i*83%398,1+i%3,i%2?'#efb765':'#fff0bd')).join('')}
      ${at(38,late?545:402,.65,shell)}${at(317,late?472:625,.7,shell)}
      </g>`,3)
  }
  const art = {
    'suna/bg':beach(false), 'suna/bg_goal':beach(true),
    'suna/yama':svg(120,80,`<ellipse cx="60" cy="70" rx="59" ry="8" fill="#eab464" stroke="none"/>
      <path fill="#efb961" d="M4 66Q6 54 18 49C26 36 23 19 40 17Q56 -4 77 13Q94 13 97 36Q108 39 109 52Q128 73 96 74Q43 80 10 73Q3 72 4 66Z"/>
      <path fill="#ffdf91" stroke="none" d="M13 61Q30 45 32 32Q34 21 44 21Q59 2 76 18Q94 17 92 41Q80 36 76 48Q63 64 13 61"/>
      ${at(78,58,.72,shell)}${dot(45,30,4,'#fff3c7')}${dot(36,40,2,'#fff3c7')}${dot(29,64,3,'#dc9848')}${dot(54,43,3,'#eeb960')}`),
    'suna/shaberu':svg(90,60,`<path fill="#62d4bd" fill-rule="evenodd" d="M38 35L61 17Q63 -1 78 5L87 16Q91 31 70 29L48 47Z M69 16Q70 11 74 13L79 20Q77 24 72 21Z"/>
      <path fill="#ff7858" d="M3 39L38 24L56 42Q45 61 19 56Q5 53 3 39Z"/>
      <path fill="#ffda87" d="M5 39Q6 27 16 26Q24 6 39 22Q48 22 51 39Q29 47 5 39Z"/>${dot(23,27,3,'#fff6c7')}`),
    'suna/hata':svg(40,60,'<path d="M5 56V6"/><path fill="#ff525e" d="M5 8Q14 2 23 8T38 9L31 19L37 30Q29 35 20 29T5 30Z"/>'+dot(15,17,5,'#fff39c'),3.5)
  }
  const designs = [
    ['maru','#ff625b','M14 99L21 44C23 -8 87 -8 89 44L96 99Z','M22 44Q55 53 88 44'],
    ['shikaku','#48bafa','M12 99L15 8H31V24H46V8H64V24H79V8H95L98 99Z','M16 39H94'],
    ['tongari','#ffbf28','M14 99L20 52H10L50 9Q55 3 60 9L100 52H90L96 99Z','M20 52H90']
  ]
  for (const [name,color,shape,trim] of designs) {
    const key = 'suna/'+name
    const rim = '<rect x="6" y="100" width="118" height="16" rx="8"/>'
    art[key] = svg(130,120,`<g fill="${color}">
      <path fill-opacity=".22" d="M12 15L19 105Q19 116 32 116H98Q111 116 111 105L118 15"/>
      <path fill-opacity=".85" d="M6 14Q65 35 124 14V23Q121 40 65 40T6 23Z"/>
      <path fill="none" stroke="white" stroke-width="6" d="M29 47L31 74"/>
      ${at(33,66,.64,face)}${at(65,104,.6,shell)}</g>`)
    art[key+'_u'] = svg(130,120,`<g fill="${color}">${at(10,6,'1 .98',`<path d="${shape}"/><path fill="none" d="${trim}"/>`)}${rim}
      <path stroke="white" d="M29 63L28 80"/>${at(33,64,.64,face)}</g>`)
    art[key+'_t'] = svg(110,140,`<ellipse cx="55" cy="130" rx="54" ry="9" stroke="none" fill="#eab365"/>
      <path d="${shape}" fill="#ffda84"/><path d="${trim}" fill="none"/>
      <path fill="#edb261" d="M10 94Q55 102 100 94L106 128Q57 143 4 128Z"/>
      <path fill="#bd7847" d="M41 134V116A14 14 0 0 1 69 116V134Z"/>
      ${pair(110,'<path fill="#cb854a" d="M29 82V70A8 8 0 0 1 45 70V82Z"/>'+dot(24,110,3,'#ffe094')+dot(34,117,2,'#d69550'))}
      ${at(55,43,.68,shell)}${dot(29,55,3,'#fff0ba')}`,3.6)
  }
  const friend = body => svg(100,110,'<ellipse cx="50" cy="100" rx="47" ry="7" fill="#eeb268" stroke="none"/>'+body,3.6)
  art['suna/kani_a'] = friend(`<g fill="#ff7259">${pair(100,`
    <path fill="none" stroke-width="8" d="M26 74Q11 76 9 85M31 85L20 97M24 67L13 45"/>
    <path d="M21 54C1 56 -1 30 7 24L15 36L21 22Q38 41 21 54Z"/>
    <ellipse cx="35" cy="94" rx="11" ry="7"/>`)}
    <rect x="12" y="48" width="76" height="48" rx="24"/>${at(11,65,.78,face)}</g>`)
  art['suna/kame_a'] = friend(`<g fill="#a3e478">${pair(100,'<ellipse cx="23" cy="91" rx="16" ry="10"/><ellipse cx="12" cy="62" rx="8" ry="15" transform="rotate(-30 12 62)"/>')}
    <rect x="17" y="49" width="66" height="45" rx="21" fill="#36b99b"/>
    <path fill="#ffecac" d="M31 87Q50 65 69 87Q50 100 31 87Z"/>
    <rect x="17" y="17" width="66" height="57" rx="28"/>${at(15,42,.7,face)}</g>`)
  art['suna/ko_a'] = friend(`<g fill="#bd7049">${pair(100,`
    <path d="M40 79L38 99Q16 106 23 94L28 91V78Z"/>
    <path d="M33 68L14 51C12 39 1 43 4 55L26 81Z"/>`)}
    <path fill="#45c6c2" d="M27 64H73L77 89H23Z"/>
    <circle cx="50" cy="43" r="30"/><path fill="#513530" d="M20 46Q12 14 50 15T80 46Q68 43 61 31Q48 44 20 46Z"/>
    ${at(18,49,.64,face)}
    <path fill="#ffda75" d="M18 28Q21 2 50 2T82 28Z"/>
    <path fill="#ff6554" d="M20 17Q50 12 80 17L82 29H18Z"/>
    <ellipse cx="50" cy="30" rx="46" ry="8" fill="#ffe597"/></g>`)
  window.ART = Object.assign(window.ART || {}, art)
})()
