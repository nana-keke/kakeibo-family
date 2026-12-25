(() => {
  const ink = '#293953', cream = '#fff5cf', pink = '#ff988d'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const e = (x,y,r,h,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const group = (t,b) => `<g transform="${t}">${b}</g>`
  const at = (x,y,b,k=1) => group(`translate(${x} ${y}) scale(${k})`,b)
  const pair = (b,w=120) => b+group(`translate(${w} 0) scale(-1 1)`,b)
  const many = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')
  const flower = (x,y,c,k=1) => at(x,y,many(5,i=>group('rotate('+72*i+')',e(0,-6,4.4,5,c)))+e(0,0,4,4,'#ffba35'),k)
  const fern = (x,y,a,k,c) => group(`translate(${x} ${y}) rotate(${a}) scale(${k})`,
    p('M0 0Q-14 -49 6 -89','none',c)+many(6,i=>at(-5+Math.pow(i-2,2)*.7,-9-i*12,
      pair(p('M0 0Q-21 3 -28 -17Q-10 -17 0 -5Z',c,'none'),0),1-i*.1))+
    p('M4 -83Q-3 -94 14 -107Q18 -90 4 -83',c,'none'))
  const palm = at(0,0,p('M-24 0Q9 -85 0 -161Q26 -91 5 0Z','#cd8a53','#995d48')+
    p('M-7 -54l16 4M-2 -80l13 4M3 -104l8 3','none','#a36b4f')+
    [-64,-24,24,72,134].map((a,i)=>group('translate(5 -150) rotate('+a+')',
      p('M0 0Q24 -65 90 -25Q63 -25 53 -14L43 -22L45 -12Q23 -12 0 0Z',i%2?'#77c858':'#37ad79','#278867'))).join('')+
    e(1,-147,8,9,'#ae653f')+e(14,-144,8,9,'#e69945'))
  function forest(goal) {
    const cloud = p('M0 0C-10 -19 12 -27 24 -23C36 -61 85 -49 84 -18Q112 -22 109 0Z','#fffdf0','none')
    const border = at(7,294,palm,1.06)+fern(6,307,38,.96,'#228c70')+fern(17,303,-8,.78,'#64c76a')
    return svg(375,667,
      p('M0 0H375V667H0Z',goal?'#a8ecff':'#a2e9ef','none')+
      at(12,103,cloud,.82)+at(225,75,cloud,.63)+at(134,43,cloud,.4)+
      e(277,101,18,12,'#fff8e3')+e(264,115,12,10,'#fff8e3')+
      p('M154 245C234 193 219 131 250 131H277C307 131 288 193 372 247Z','#a597b4','none')+
      p('M226 161Q235 130 249 130H277Q291 130 298 162Q287 152 279 164T262 159T244 165Q236 154 226 161','#ffb78b','none')+
      e(263,132,16,4,'#b07272')+
      p('M0 195Q48 151 118 211T251 222T375 195V335H0Z','#62c6a1','none')+
      p('M0 251Q42 218 82 249Q108 222 164 259Q204 225 244 250Q277 207 309 229Q349 205 375 240V350H0Z','#86d466','none')+
      p('M0 291Q170 278 375 292V667H0Z','#c6e980','none')+
      p('M0 382Q40 365 67 339C115 282 262 282 312 343Q334 370 375 383V667H0Z',goal?'#dcf49c':'#ffe3a3','none')+
      pair(border,375)+
      many(16,i=>at(8+i*24,470+(i*67)%192,e(0,0,6,2,goal?'#b4da74':'#ebc385')+e(10,-4,3,2,goal?'#b4da74':'#ebc385')))+
      pair(fern(0,675,31,1.12,'#63be70')+fern(9,679,67,.92,'#339f72')+
        p('M0 550Q18 526 36 537Q27 551 0 550M0 550Q24 550 32 564Q12 569 0 550','#79c962','none'),375)+
      (goal?many(24,i=>flower(i%2?365-(i*27)%95:12+(i*29)%94,450+(i*47)%207,['#ff8071','#fff','#ffa93e','#ed86bb'][i%4],.65+i%3*.27))+
        many(8,i=>flower(20+i*48,282+i%3*6,i%2?'#fff':'#ffcb42',.6)):'')+
      e(187,goal?341:314,82,9,'#babf69')+
      (goal? [86,187,289].map(x=>e(x,422,36,6,'#b1d26c')).join(''):e(187,547,128,16,'#dcac70')),2.5)
  }

  // The lower arc is shared by the hollow and the foreground rim.
  const arc = 'M8 30C16 61 254 61 262 30'
  const back = svg(270,95,
    pair(p('M13 37L5 13L38 24L28 6L66 20L74 4L99 16L130 5L140 32Z','#a6ce54'),270)+
    e(135,32,130,26,'#edb453',ink)+e(135,32,115,19,'#996044',ink)+
    p('M41 35Q78 16 114 23M162 23Q204 17 230 31','none','#c5894d'))
  const front = svg(270,95,
    p(arc+'Q257 92 135 92Q13 92 8 30Z','#cf8444')+
    p(arc+'Q259 50 236 59Q136 77 33 58Q15 54 8 30Z','#ffcf67')+
    p('M44 68Q86 85 156 71M119 84Q194 84 220 66M44 49L86 60M171 61L217 50','none','#945535')+
    pair(p('M34 68Q12 71 4 47Q25 47 34 68Q35 51 54 52Q50 70 34 68Z','#91ce59')+
      p('M14 54L32 66','none','#57984f'),270)+
    at(106,77,p('M0 0Q-22 6 -28 -9Q-11 -14 0 0Q7 -16 25 -12Q18 4 0 0','#82bc51'))+
    flower(105,75,'#fff6d7',1.08),3.4)

  const eye = (x,y,k=1) => at(x,y,e(0,0,6,8,ink)+e(-1.6,-3,2.6,2.6,'white'),k)
  const smile = (x,y,k) => at(x,y,p('M-13 0Q0 4 13 0C10 20 -10 20 -13 0Z',ink)+
    p('M-8 9Q0 3 8 9Q0 18 -8 9','#ff8c91','none'),k)
  function mother(joy) {
    const mint='#79dab1'
    return svg(210,220,
      p('M82 163Q32 178 8 138C-5 190 53 206 96 191Z',mint)+
      e(32,172,6,4,'#36aa95')+e(47,180,5,4,'#36aa95')+
      pair(p('M69 170Q44 181 48 200Q34 218 61 217Q92 220 90 204L92 178Z',mint)+
        p('M54 215q-1 -7 4 -8M65 216q-1 -7 4 -8'),210)+
      p('M77 67C82 125 42 123 53 169Q57 205 105 204Q153 205 157 169C168 123 128 125 133 67Z',mint)+
      p('M91 87Q93 121 80 143H130Q117 121 119 87Z',cream,'none')+
      pair(e(80,105,4,6,'#3cb095'),210)+
      p('M72 119L81 113Q105 132 129 113L138 119L134 144Q153 160 156 186Q105 215 54 186Q57 160 76 144Z','#ff9184')+
      p('M76 144Q105 153 134 144M61 180Q105 202 149 180','none','#ffdb9c')+
      flower(104,165,'#fff7dc',1.25)+flower(78,177,'white',.66)+flower(131,177,'white',.66)+
      pair(p('M62 128C39 134 32 168 56 168C69 168 83 149 71 143Q66 140 61 145',mint)+
        p('M54 165l4 -5M62 163l3 -5'),210)+
      p('M81 23C70 8 91 -4 99 12C103 -4 126 1 121 17Q142 7 143 30Z','#ffb352')+
      p('M48 60C46 27 70 15 105 15S164 27 162 60Q162 96 105 96T48 60Z',mint)+
      pair((joy?p('M65 53Q74 37 84 52'):eye(75,50,1.2))+
        e(63,65,10,6,pink)+p('M68 35q5 -5 12 -2'),210)+
      e(105,78,36,21,cream,ink)+
      pair(e(95,68,3,2.6,ink),210)+
      (joy?smile(105,76,1.04):p('M92 79Q105 92 118 79'))+
      p('M59 29Q29 34 32 14Q51 11 59 29','#5cb96c')+flower(60,24,'#fff9da',1.64),3.7)
  }

  // Body colour, markings, and a matching shell pattern for each hatchling.
  const kinds = [
    ['tyranno','#89d555','#50aa4d'],['tricera','#72caff','#408fdb'],
    ['brachio','#ff9bba','#ea608c'],['stego','#ffa84d','#ef7042'],
    ['ptera','#c49aff','#945fd1'],['ankylo','#54d7ce','#239d9b']
  ]
  function baby([name,c,d],joy) {
    const fly=name==='ptera', long=name==='brachio', rex=name==='tyranno'
    const arms = fly ? (joy?'M43 83Q19 67 5 50Q0 84 12 100Q20 87 30 104L43 98Z':
      'M44 80Q15 80 4 114Q17 105 23 119Q29 106 41 111Z') :
      (joy?'M41 85C27 84 21 67 12 73C1 81 19 105 38 104':'M40 84C17 84 16 109 29 109Q38 110 43 96')
    const head = {
      tyranno:p('M27 27Q21 11 39 16Q47 1 57 14Q76 0 79 22Z',d),
      tricera:pair(p('M60 75Q14 84 13 59Q-7 39 15 27Q11 7 34 12Q46 -3 60 12',d))+
        pair(e(20,40,6,7,c)+e(31,24,5,5,c)),
      brachio:pair(p('M39 27L29 11Q42 -2 51 24Z',d)+e(31,11,7,7,c,ink)),
      stego:pair(p('M13 61L4 37L21 34L18 14L42 20L60 3L60 53Z','#ff7661')),
      ptera:p('M40 25Q58 3 101 4L77 34Z',d),
      ankylo:pair(p('M32 60Q12 65 4 46L17 40L9 23L32 25L37 10L51 22Z',cream))
    }[name]
    const tail = name==='ankylo'?p('M74 105Q96 110 101 91L109 94Q108 120 73 120Z',c)+
      p('M97 96Q83 81 100 77Q115 69 117 88Q115 102 97 96Z',d):
      fly?'':p('M77 99Q96 108 109 96Q104 121 77 118Z',c)
    const face = p(rex?'M15 55C15 25 30 18 60 18S105 25 105 55Q105 86 60 86T15 55Z':
      'M17 51C17 28 35 18 60 18S103 28 103 51C111 91 9 91 17 51Z',c)+
      (name==='tricera'?pair(p('M24 35Q19 24 23 11Q40 22 39 34Z',cream))+p('M52 58L60 43L68 58Z',cream):
       name==='ankylo'?e(60,27,12,9,d)+pair(e(38,31,6,5,d)):
       pair(e(47,30,4,3,d))+e(60,26,5,4,d))+
      pair(eye(36,48,1.09)+e(28,61,8,4.8,pink))+
      (fly?p('M39 61Q60 47 81 61L60 80Z','#ffbf42')+p('M47 64Q60 69 73 64'):
       (rex?e(60,69,34,16,cream,ink):'')+
       pair(e(54,59,2,1.8,ink))+(joy?smile(60,65,.88):p('M48 66Q60 78 72 66'))+
       (rex?pair(p('M39 65L44 76L50 67','white')):''))
    return svg(120,130,tail+pair(p(arms,fly?d:c))+
      p(long?'M44 57C47 86 26 87 33 107Q38 124 60 121Q82 124 87 107C94 87 73 86 76 57Z':
        'M35 72Q16 121 60 121Q104 121 85 72Z',c)+
      e(60,long?90:99,17,long?27:17,cream)+
      pair(e(36,117,16,10,c,ink)+p('M29 124v-4M37 126v-5'))+
      (long?at(6,-2,face,.9):face),3.7)
  }

  function egg([name,c]) {
    const shell='M75 4C115 4 146 72 146 118C146 162 115 186 75 186S4 162 4 118C4 72 35 4 75 4Z'
    const marks=[[76,34,.78],[43,71,.95],[103,68,1],[72,106,1],[27,121,.7],[122,119,.78],[51,152,.8],[97,153,.73]]
    const pattern = name==='tricera'?
      p('M32 46Q75 21 118 46L126 63Q75 38 24 63ZM11 96Q75 66 139 96L141 115Q75 83 9 115ZM14 143Q75 118 136 143L124 161Q75 142 26 161Z',c,'none'):
      name==='ptera'?
      p('M31 50Q45 61 60 46T90 46T119 46L128 65Q113 79 94 65T61 65T22 67ZM11 100Q24 115 42 99T76 99T109 99T139 99L141 117Q126 134 108 118T75 118T42 118T9 118ZM21 151Q39 160 56 147T91 147T129 151L116 166Q99 171 89 163T59 163T34 166Z',c,'none'):
      marks.map(([x,y,k],i)=>at(x,y,group('rotate('+(i%2?14:-12)+')',
        name==='tyranno'?e(0,0,15,15,c):
        name==='brachio'?p('M0 -16L5 -5L17 -4L8 5L10 16L0 10L-11 16L-8 4L-17 -4L-5 -6Z',c,'none'):
        name==='stego'?p('M0 -16L16 12H-16Z',c,c):flower(0,0,c,1.54)),k)).join('')
    return svg(150,190,p(shell,'#fff9e4','none')+pattern+
      '<g opacity=".17">'+p('M75 186C115 186 146 162 146 118C146 94 138 66 125 44C153 147 88 193 22 165Q42 186 75 186Z','#b77647','none')+'</g>'+
      p(shell,'none')+p('M36 59Q41 43 55 33M31 73L30 77','none','white'),5)
  }
  const art = {
    'tamago/bg':forest(false), 'tamago/bg_goal':forest(true),
    'tamago/su_oku':back, 'tamago/su_mae':front,
    'tamago/sensei':mother(false), 'tamago/sensei_a':mother(true)
  }
  for (const kind of kinds) {
    const id=kind[0]
    art['tamago/'+id]=baby(kind,false)
    art['tamago/'+id+'_a']=baby(kind,true)
    art['tamago/tama_'+id]=egg(kind)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()
