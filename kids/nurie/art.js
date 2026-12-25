(() => {
  const ink = '#293953'
  const svg = (w,h,body,line) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${line ? ink : 'none'}" stroke-width="${line || 0}" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g></svg>`
  const path = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const oval = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`
  const rect = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
  const flat = body => `<g stroke="none">${body}</g>`
  const mirror = (w,s) => `<g transform="translate(${w} 0) scale(-1 1)">${s}</g>`
  const pair = (w,s) => s+mirror(w,s)
  const star = (x,y,s,c) => `<g transform="translate(${x} ${y}) scale(${s})">${path('M0-14Q2-2 11 0Q2 2 0 14Q-2 2-11 0Q-2-2 0-14',c)}</g>`
  const bg = svg(375,667,`
    ${rect(0,0,375,667,0,'#f5c38b')}
    ${[0,134,268,402,536].map((y,i)=>`<g transform="translate(0 ${y})">
      ${rect(0,0,375,134,0,i%2?'#f5c18a':'#facd94')}
      ${rect(0,0,375,3,0,'#e5a977')}${rect(0,3,375,3,0,'#ffda9f')}
      <g stroke="#da945f" stroke-width="3" opacity=".27" transform="${i%2?'translate(375 0) scale(-1 1)':'translate(0 0)'}">
        ${path('M-5 22Q56 29 109 21T225 23M302 20Q348 22 382 16M-4 54Q34 47 57 55T133 57M-5 69Q33 60 62 69T158 69T310 66T383 64M-4 112C73 101 96 123 182 113S272 86 318 100Q350 111 380 104M258 117Q294 103 319 113T383 118')}
        ${oval(74,50,13,4,'none')}
      </g></g>`).join('')}
    ${rect(37,99,304,361,14,'#d99a69')}${rect(36,95,303,361,14,'#f2e4d4')}
    ${rect(36,92,303,360,14,'#ffffff')}
    <g transform="rotate(-4 187 93)">
      ${rect(146,80,83,26,2,'#78d2c7')}
      ${[154,170,186,202,218].map(x=>oval(x,93,3,3,'#ccf5da')).join('')}
    </g>
    ${rect(22,489,331,78,39,'#dfa16b')}${rect(22,485,331,77,39,'#fff2ce')}
    ${rect(26,490,323,69,35,'#f6dfb6')}
  `)
  const goal = svg(375,667,`
    ${rect(0,0,375,667,0,'#bcece4')}
    ${Array.from({length:10},(_,i)=>rect(i*40,0,17,406,0,'#caf1e8')).join('')}
    ${rect(0,390,375,277,0,'#f9cf97')}${rect(0,380,375,20,0,'#fff5d9')}
    ${rect(0,400,375,5,0,'#e6ac7e')}
    <path stroke="#b07955" stroke-width="5" d="M116 92L187.5 37 259 92"/>
    ${oval(187.5,37,8,8,'#96634e')}${oval(186,35,5,5,'#ffcc58')}
    ${rect(71,93,237,266,13,'#95cfc5')}
    ${rect(69,89,237,264,12,'#ab6246')}${rect(69,89,237,260,12,'#e88944')}
    ${rect(72,92,231,254,10,'#ffcb59')}${rect(78,98,219,242,7,'#ffae44')}
    ${rect(83,103,209,236,5,'#ae633e')}${rect(86,107,203,229,3,'#ffefd6')}${rect(92,112,191,218,0,'#fff')}
    ${pair(375,star(46,177,1.2,'#fffdf1')+star(24,209,.6,'#fff')+star(47,284,.8,'#ffac59')+star(128,381,.7,'#fff')+oval(74,425,38,7,'#dfa475'))}
  `)

  const white = '#ffffff'
  const area = d => path(d,white)
  const disk = (x,y,r) => oval(x,y,r,r,white)
  const page = (parts,detail) => svg(281,320,parts.map((p,i)=>
    `<g data-nuri="${i}">${p}</g>`).join('')+detail,6)
  const eye = (x,y) => flat(oval(x,y,7,9,ink)+oval(x-2,y-3,2.4,2.4,'#fff'))
  const fish = page([
    area('M66 150C58 88 99 38 160 44C185 47 171 73 172 123Z'),
    area('M76 211C75 269 118 293 161 270Q178 261 163 218Z'),
    area('M182 159C221 111 269 84 269 121Q259 163 269 210C270 250 207 215 182 181Z'),
    area('M12 164C12 62 156 49 211 144Q225 165 211 187C151 279 12 259 12 164Z'),
    area('M116 176C130 154 179 147 176 170C173 215 137 218 116 192Q110 184 116 176Z')
  ],eye(60,143)+path('M30 175Q48 197 65 175M88 105Q108 154 88 214M138 107q13 7 3 17M166 121q13 8 2 18')+
    oval(35,73,10,10,'none')+oval(60,40,6,6,'none'))

  const flipArea = d => area(d).replace('<path','<path transform="translate(281 0) scale(-1 1)"')
  const upper = 'M129 143C113 81 60 31 26 54C-6 76 16 163 68 174L123 182Z'
  const lower = 'M124 166C71 147 16 188 32 239C50 292 114 261 130 207Z'
  const butterfly = page([
    area(upper),flipArea(upper),area(lower),flipArea(lower),
    area('M112 147C112 105 169 105 169 147L169 212C169 276 112 276 112 212Z')
  ],pair(281,path('M131 118Q126 80 106 67M40 100Q44 82 60 91M58 222Q61 236 75 235')+
    oval(103,63,5,5,ink)+eye(128,148))+path('M133 169Q140 178 148 169M114 199Q140 210 167 199M116 224Q140 234 165 224'))

  const house = page([
    rect(44,113,193,169,10,white),
    area('M17 122L125 37Q140 25 156 37L264 122Q280 141 257 145H24Q1 141 17 122Z'),
    rect(65,174,62,62,10,white),
    area('M149 282V210C149 163 216 163 216 210V282Z'),
    disk(140,95,26)
  ],path('M96 175V235M66 205H126M127 95H153M140 82V108M25 282H256')+oval(165,239,4,4,ink))

  const car = page([
    area('M13 207V169Q13 149 35 144L49 140C61 81 84 60 134 60H147Q202 60 219 137Q269 142 269 182V207Q269 226 248 226H34Q13 226 13 207Z'),
    area('M68 132Q77 79 115 79Q130 79 130 94V132Q130 143 119 143H78Q66 143 68 132Z'),
    area('M146 94Q146 79 160 79Q194 79 204 132Q206 143 195 143H157Q146 143 146 132Z'),
    disk(70,226,36),disk(211,226,36)
  ],oval(70,226,13,13,'none')+oval(211,226,13,13,'none')+
    path('M28 167H42M237 169Q238 184 267 184M138 155V208M154 162H169M16 267H265'))


  const dino = page([
    area('M111 154C105 82 158 65 173 113C209 74 250 126 217 176L165 194Z'),
    area('M54 96H119L121 146C197 113 205 212 249 174C272 153 279 191 254 219Q231 245 189 244C110 270 44 238 51 165Z'),
    area('M14 102C14 78 29 67 48 66C57 21 134 21 134 81Q139 136 84 136C44 136 14 136 14 102Z'),
    area('M60 212C60 171 116 171 116 212V265Q116 281 100 281H64Q46 281 51 261L60 244Z'),
    area('M143 216C143 169 205 169 205 216V263Q205 281 188 281H148Q130 281 135 261L143 244Z')
  ],eye(91,75)+path('M34 91l2 1M19 117Q47 129 65 107M69 279v-9M86 279v-9M154 279v-9M171 279v-9M139 154l4 3M162 160l3 3'))

  const mushroom = page([
    area('M60 135H221Q218 190 237 250Q245 283 211 283H70Q36 283 44 250Q63 190 60 135Z'),
    area('M10 143C10 91 65 30 140 30C216 30 271 91 271 143Q271 164 247 164H34Q10 164 10 143Z'),
    disk(89,102,29),disk(192,102,29),
    area('M104 283V231C104 180 177 180 177 231V283Z')
  ],path('M35 283H246M70 189v19M211 189v19M70 233v5M211 233v5')+oval(158,244,4,4,ink))

  const painter = (fur,shirt,hat,ears,face,patch='') => svg(120,140,`
    ${pair(120,oval(40,127,15,11,fur))}
    ${path('M32 85L17 68C9 58-4 70 5 83L29 109M88 85L103 68C111 58 124 70 115 83L91 109',fur)}
    ${path('M42 74L27 78L17 92L30 106L33 104L28 123Q60 131 92 123L87 104L90 106L103 92L93 78L78 74Z',shirt)}
    <path stroke="#fff9df" stroke-width="5" d="M34 112Q60 117 86 112"/>
    ${ears}
    ${path('M17 61C17 35 35 24 60 24S103 35 103 61C103 83 84 95 60 95S17 83 17 61Z',fur)}
    ${flat(patch+pair(120,oval(32,72,8,5,'#ff9189')))}
    ${pair(120,path('M34 62Q40 51 47 62'))}
    ${face}
    <g transform="rotate(-12 61 29)">
      ${path('M58 14Q56 4 65 6L67 14',hat)}
      ${path('M27 29C15 13 45 10 63 11C86 11 103 21 90 30L84 36H34Z',hat)}
      ${path('M33 30Q59 25 87 30L85 37Q59 34 34 37Z',hat)}
      <path stroke="#fff" opacity=".7" d="M39 20l9-2"/>
    </g>
    ${pair(120,oval(13,73,10.5,12,fur)+flat(oval(13,74,5,5,'#ffa298')))}
  `,3.5)
  const laugh = path('M51 73Q60 76 69 73C68 88 52 88 51 73Z','#ff727b')
  const nose = flat(path('M55 67Q60 64 65 67Q60 77 55 67',ink))
  const bear = painter('#c98a59','#38bca9','#ff635b',
    pair(120,oval(26,35,15,15,'#c98a59')+flat(oval(26,35,8,8,'#95584b'))),
    nose+laugh,oval(60,75,20,15,'#ffe2ae'))
  const rabbit = painter('#fffaf1','#f97588','#43c5bd',
    pair(120,path('M25 45C-2 1 26-15 41 29L44 40Z','#fffaf1')+
      flat(path('M30 37C12 7 25 1 36 34Z','#ffaeae'))),nose+laugh)
  const cat = painter('#ffba54','#60b9ef','#986ace',
    pair(120,path('M17 58L15 22Q15 14 22 17L48 35Z','#ffba54')+
      flat(path('M21 40L20 24L33 32Z','#ff9090'))),
    nose+laugh+pair(120,path('M22 70L14 68M24 77L17 80')),
    path('M36 88Q60 39 84 88Q60 99 36 88','#fff3d6'))
  const pig = painter('#ffb6b5','#9d78d6','#ffb523',
    pair(120,path('M44 32Q14 13 9 36Q5 49 17 55L31 40Z','#f98d99')),
    path('M54 81Q60 88 66 81')+oval(60,71,15,10,'#ff8997')+
    flat(pair(120,oval(55,71,2.5,4,ink))))

  window.ART = Object.assign(window.ART || {}, {
    'nurie/bg':bg, 'nurie/bg_goal':goal,
    'nurie/e_sakana':fish, 'nurie/e_chou':butterfly, 'nurie/e_ie':house,
    'nurie/e_kuruma':car, 'nurie/e_kaiju':dino, 'nurie/e_kinoko':mushroom,
    'nurie/kuma_a':bear, 'nurie/usagi_a':rabbit, 'nurie/neko_a':cat, 'nurie/buta_a':pig
  })
})()
