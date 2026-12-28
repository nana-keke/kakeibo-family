(() => {
  const ink = '#293953'
  const art = {}
  function add(name, w, h, body, line = 4) {
    const fit = w === 375 ? ' preserveAspectRatio="xMidYMax slice"' : ''
    art['daruma/'+name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${fit}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  }
  const oval = (x,y,a,b,color,stroke='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}" stroke="${stroke}"/>`
  const pair = (body,width=120) => body + `<g transform="translate(${width} 0) scale(-1 1)">${body}</g>`
  const eye = (x,y) => oval(x,y,7,8,ink)+oval(x-2,y-3,2.4,2.5,'white')
  const laugh = y => `<g transform="translate(0 ${y})">
    <path fill="#81394a" d="M47 0Q60 3 73 0C72 24 48 24 47 0Z"/>
    <path fill="#ff8890" stroke="none" d="M51 10Q60 5 69 10Q60 21 51 10"/></g>`

  function room(goal) {
    const shelf = pair(`<path fill="#f4d29e" d="M0 120H84V330H0Z" stroke="none"/>
      <path fill="#ffe8bd" stroke="none" d="M0 131H74V218H0ZM0 230H74V316H0Z"/>
      <path stroke="#dfb57f" d="M0 220H83M0 318H83"/>
      <path stroke="#d7ad77" d="M43 215L37 167"/>
      <g transform="translate(37 167)">${['#efa393','#99d6cb','#f2c665','#bfb7df'].map((c,i)=>
        `<path transform="rotate(${90*i})" fill="${c}" stroke="none" d="M0 0L-22-20Q5-33 0 0"/>`).join('')}
        ${oval(0,0,5,5,'#fff7cc')}</g>
      <path stroke="#cfa879" d="M41 282V315M12 281L26 268M57 268L68 281"/>
      ${oval(41,268,20,21,'#efa493')}${oval(41,268,16,17,'#fff5d6')}
      ${oval(12,282,4,4,'#e79b82')}${oval(68,282,4,4,'#e79b82')}
      ${oval(41,268,6,6,'#efb182')}`,375)
    return `<g stroke="none">
      <path fill="#fff1cf" d="M0 0H375V340H0Z"/>
      <path fill="#ffe4af" d="M99 0H276V295H99Z"/>
      <path fill="#fffce6" d="M108 0H267V286H108Z"/>
      <path fill="#ffedc4" d="M157 0H162V286H157ZM213 0H218V286H213ZM108 80H267V85H108ZM108 157H267V162H108ZM108 234H267V239H108Z"/>
      <path fill="#eac18c" d="M0 316H375V335H0Z"/>
      <path fill="#e6edaf" d="M0 330H375V667H0Z"/>
      <path fill="#c4dca0" d="M0 337V330H375V337ZM0 464H375V473H0ZM87 330H93L50 464H41ZM281 330H287L334 464H325ZM182 473H192L194 667H180Z"/>
      </g><g opacity=".68" stroke-width="3">${shelf}</g>
      <g opacity=".18" fill="none" stroke="#97aa69" stroke-width="2">
      <path d="M13 387h44m-30 6h21M308 365h41M9 523h74m-47 7h35M282 604h87M8 659h90M247 652h79"/></g>
      <g opacity=".23">${goal ? [83,187,291].map(x=>oval(x,422,39,7,'#85974c')).join('') :
        oval(187,588,81,11,'#85974c')+pair(oval(72,637,33,6,'#85974c'),375)}</g>`
  }
  add('bg',375,667,room(false))
  add('bg_goal',375,667,room(true))

  const animals = {
    usagi: ['#fffaf1', '#ffafba', '<path d="M29 51C5-9 48-14 49 45Z"/><path stroke="#ffaaba" stroke-width="8" d="M32 17Q32 28 37 39"/>'],
    buta: ['#ffb5b9', '#ed808b', '<path d="M12 61Q-1 14 38 32L43 47Z"/><path fill="#ef8797" stroke="none" d="M17 48L15 34Q24 33 31 39Z"/>'],
    inu: ['#ffc979', '#bc7545', ''],
    koala: ['#adc9db', '#ffb9ae', oval(26,47,23,23,'#adc9db',ink)+oval(25,47,14,14,'#ffe3cf')]
  }
  for (const [name,[fur,accent,ears]] of Object.entries(animals)) {
    const dog = name==='inu', pig = name==='buta'
    for (const happy of [false,true]) {
      const arms = happy ? 'M37 103C17 105 23 79 9 84C-8 92 14 126 37 121' :
        'M34 102C14 110 17 132 30 125L39 114'
      const face = pair(eye(41,67)+oval(28,81,10,6,'#ff8686'))
      const nose = pig ? oval(60,79,15,10,accent,ink)+pair(oval(55,79,2,4,ink)) :
        name==='koala' ? oval(60,76,9,12,ink) :
        oval(60,76,dog?7:4,dog?5:3,dog?ink:accent)
      add(name+(happy?'_a':''),120,140,`<g fill="${fur}">
        ${pair(`<path d="${arms}"/>${oval(43,126,15,10,fur,ink)}`)}
        ${oval(60,108,31,23,fur,ink)}${oval(60,114,19,14,'#fff5dc')}
        ${pair(ears)}
        <path d="M10 73C10 45 30 31 60 31S110 45 110 73C110 97 86 103 60 103S10 97 10 73Z"/>
        ${dog ? pair('<path fill="#c27a49" d="M30 37C14 29-5 72 8 81Q24 89 30 37Z"/>')+oval(60,83,26,17,'#fff2d6') : ''}
        ${face}${nose}
        ${happy ? `<g transform="translate(15 25) scale(.75)">${laugh(pig||name==='koala'?87:79)}</g>` :
          '<path fill="none" d="M52 91Q60 98 68 91"/>'}
        </g>`,4.5)
    }
  }

  for (const [id,color,shade,trim] of [['dr','#fc5143','#d93436','#ffda61'],['dk','#ffcf35','#f69a26','#f36b39']]) {
    for (const happy of [false,true]) {
      add(id+(happy?'_a':''),130,130,`
        <path fill="${color}" d="M36 126C10 125 1 105 3 77C6 34 27 4 65 4S124 34 127 77C129 105 120 125 94 126Z"/>
        <path stroke="none" fill="${shade}" d="M6 91Q22 119 65 116Q109 119 124 91Q121 124 93 124H37Q11 124 6 91"/>
        <path fill="#fff5dc" d="M16 65C16 33 39 14 65 22C91 14 114 33 114 65C114 87 91 94 65 94S16 87 16 65Z"/>
        ${pair(oval(32,68,10,6,'#ff9681')+
          '<path fill="none" stroke-width="6" d="M32 36Q38 33 52 42"/>'+
          (happy?'<path fill="none" stroke-width="5" d="M33 57Q42 44 51 57"/>':eye(44,56))+
          `<path fill="none" stroke="${trim}" stroke-width="5" d="M37 101L45 112M50 103L54 115"/>`,130)}
        ${happy ? `<g transform="translate(5 66)">${laugh(0)}</g>` :
          '<path fill="none" d="M54 77Q65 71 76 77"/><path fill="#ed9461" stroke="none" d="M58 64Q65 58 72 64Q65 70 58 64"/>'}
        ${oval(65,110,5,8,trim)}
        <path fill="none" stroke="#fff7cf" stroke-width="5" d="M23 32Q27 25 34 21"/>`,3.6)
    }
  }

  const paints = [
    ['#ff6054','#ffaca0','#da3d42'],['#ffce39','#ffe890','#ed9926'],
    ['#53d696','#abefae','#2cb085'],['#55bafa','#abe6ff','#368cda'],
    ['#b68afa','#ddc0ff','#9261da']
  ]
  paints.forEach(([base,top,edge],i) => {
    add('dan'+i,150,54,`
      <path fill="${base}" d="M2 9H148V45C148 54 2 54 2 45Z"/>
      <path fill="${edge}" stroke="none" d="M4 38C20 47 133 47 146 38V45C138 52 12 52 4 45Z"/>
      ${oval(75,9,73,7.4,top,ink)}
      <path fill="none" stroke="white" opacity=".65" stroke-width="5" d="M14 22V33"/>
      <path fill="none" stroke="${edge}" stroke-width="2" d="M91 26Q112 27 131 23M112 31L124 29"/>`,3)
  })
  add('kizuchi',120,80,`
    <path fill="#eda34c" d="M35 26L114 63Q123 72 109 78L29 40Z"/>
    <path stroke="#ffdc88" stroke-width="4" d="M54 39L108 66"/>
    <g transform="rotate(24 36 35)">
      <rect x="12" y="7" width="48" height="56" rx="7" fill="#ffca66"/>
      <path fill="#e59440" d="M13 51H59V57Q59 63 53 63H19Q13 63 13 57Z"/>
      <path fill="#ffecaa" d="M13 19V13Q13 7 19 7H53Q59 7 59 13V19Z"/>
      <path stroke="#fff0ad" stroke-width="5" d="M22 26V42"/>
      <path stroke="#de8e38" stroke-width="2" fill="none" d="M47 26Q44 34 46 43M40 36V43"/>
    </g>`,3.5)
  window.ART = Object.assign(window.ART || {}, art)
})()
