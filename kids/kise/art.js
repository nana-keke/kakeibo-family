(() => {
  const ink='#293953', white='#fffef7', gold='#ffcf45', coral='#ff667d', mint='#54d5b1', blue='#57b5f5'
  const svg=(body,w=250,h=400,line=3.6)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g></svg>`
  const p=(d,c='none',s=ink,n=3.6)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${n}"/>`
  const flat=(d,c)=>p(d,c,'none')
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at=(x,y,b,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair=(b,w=250)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const star=(x,y,k,c=gold,s=ink)=>at(x,y,p('M-4-17Q0-26 4-17L9-8 20-6Q27-5 21 2L14 9 15 20Q16 26 9 23L0 18-10 23Q-17 26-15 18L-14 9-22 1Q-28-6-18-7L-9-8Z',c,s,3.2),k)
  const sparkle=(x,y,k,c=white)=>at(x,y,flat('M0-14Q2-2 11 0Q2 2 0 14Q-2 2-11 0Q-2-2 0-14',c),k)
  const flower=(x,y,k,c)=>at(x,y,flat('M-6-7C-7-20 8-20 6-7C19-13 23 3 10 3C20 14 5 20 0 10C-7 21-19 12-10 3C-24 3-18-13-6-7',c)+e(0,0,5,5,gold),k)
  const bow=(x,y,k,c)=>at(x,y,pair(p('M0 0Q-32-30-39-16Q-46 0-38 18Q-32 27 0 4Z',c)+p('M-21-4L-9 1-20 6','none','#bd365e',3),0)+e(0,1,10,11,'#ff99ac',ink),k)

  const hair=[
    pair(p('M78 119Q48 122 57 145Q60 152 53 158Q77 165 85 139Z','#854431')+e(73,138,8,6,coral,ink)),
    '', ''
  ]
  const fringe=[
    p('M69 120C50 33 194 30 181 120Q160 111 149 88Q134 106 112 107L118 96Q100 111 82 109L76 124Z','#854431')+p('M84 87Q91 77 103 75','none','#c3774c',6),
    p('M69 123Q53 102 67 85L59 83Q62 71 86 68Q104 48 132 58L128 51Q155 51 166 72Q190 78 181 122L174 125L165 98L155 106L141 91Q132 104 116 105L120 94L98 105L93 97L77 124Z','#35334a')+p('M93 79L101 75M112 72L117 71','none','#67607c',5),
    p('M72 125Q53 121 62 104Q49 87 70 80Q68 62 90 65Q99 47 115 57Q132 44 144 60Q167 53 171 73Q194 75 186 94Q203 111 178 125L170 121Q158 116 165 103Q150 108 144 96Q128 109 116 97Q102 110 90 101Q94 116 81 117Z','#502f38')+p('M78 86Q79 77 89 78M100 74Q104 66 113 70M128 67Q135 63 140 71','none','#91574d',5)
  ]
  function child(i,happy){
    const skin=['#ffdbb8','#eaa46f','#a76142'][i], cheek=['#ff9989','#fa8273','#eb8069'][i]
    return pair(p('M94 277L93 365Q79 370 82 384Q84 393 114 391Q121 390 118 372L118 277Z',skin)
      +p('M101 190Q85 187 75 204L53 249C37 258 47 280 63 274Q73 272 71 256L97 213Z',skin))
      +p('M111 155V196Q125 206 139 196V155Z',skin)
      +`<g class="kise-socks">${pair(p('M93 345H118V372Q121 390 114 391Q84 393 82 384Q79 370 93 365Z',white)
        +p('M95 352H116','none','#cce8fa',3))}</g>`
      +p('M93 248H157L160 295H132L125 280L118 295H90Z','#87d5fa')
      +p('M110 183Q125 206 140 183L151 185Q169 185 178 205L159 214V251H91V214L72 205Q81 185 99 185Z',white)
      +p('M91 214V207M159 214V207')+star(125,220,.49,gold,'#e99d32')
      +hair[i]+pair(e(70,124,11,12,skin,ink))
      +e(125,118,56,52,skin,ink)+fringe[i]
      +pair(e(92,139,10,6,cheek)+(happy?p('M94 128Q102 115 110 128','none',ink,4.8):e(102,125,6,8.5,ink)+e(100,122,2.3,2.6,white)))
      +(happy?p('M109 139Q125 142 141 139C139 162 112 162 109 139Z','#8d354b')+flat('M115 149Q125 144 135 149Q125 161 115 149','#ff8693'):p('M114 141Q125 154 136 141'))
  }

  const crown=p('M79 81L65 32L102 51L125 17L148 51L185 32L171 81Q125 69 79 81Z',gold)
    +pair(e(66,32,7,7,'#ff9865',ink)+e(93,62,5,5,'#45cfc8',ink))
    +e(125,17,7,7,coral,ink)+p('M125 43L136 55L125 68L114 55Z',coral,ink,3)
    +p('M77 81Q125 67 173 81','none',ink,12)+p('M77 81Q125 67 173 81','none','#ffad38',6)
  const ribbon=p('M64 105C58 33 192 33 186 105','none',ink,13)+p('M64 105C58 33 192 33 186 105','none','#ff93ae',7)+bow(125,48,1.45,coral)+pair(e(86,34,5,5,white)+e(78,58,4,4,white))
  const dino=p('M103 55Q104 23 125 13Q145 24 147 55',gold)
    +p('M72 157C25 102 66 38 125 38C184 38 225 102 178 157Q166 160 172 142Q184 93 125 101Q66 93 78 142Q84 160 72 157Z',mint)
    +pair(e(90,65,17,18,white,ink)+e(93,67,7,10,ink)+e(91,64,2.5,3,white)+p('M80 95L89 112L101 97Z',white,ink,2.7))
    +p('M71 99Q66 73 96 76Q125 81 154 76Q184 73 179 99Q125 105 71 99Z','#93e887')
    +pair(e(113,90,4,3,ink))
  const straw=p('M65 89Q65 30 125 30Q185 30 185 89Z','#ffdc80')
    +p('M68 70Q125 58 182 70L186 92H64Z',coral)
    +p('M43 99Q45 79 125 79Q205 79 207 99Q205 114 172 105Q125 94 78 105Q45 114 43 99Z','#ffe597')
    +p('M83 59Q125 42 167 59M56 96Q125 76 194 96','none','#e8a445',3)+flower(170,78,1.12,white)
  // The visor opening is transparent so hair and expressions show through.
  const space=`<path fill-rule="evenodd" fill="#f7fcff" d="M48 106a77 79 0 1 0 154 0a77 79 0 1 0-154 0M62 112a63 59 0 1 0 126 0a63 59 0 1 0-126 0"/>`
    +e(125,112,63,59,'#78e8ff26',ink)+pair(p('M52 95Q39 96 43 127Q45 138 60 133L61 96Z',blue)+e(52,113,4,9,'#275492'))
    +p('M80 91Q85 77 100 72M75 104L76 101','none',white,6)+star(125,40,.43,gold)
  const bunny=pair(p('M87 70C33 2 90-24 113 62Z',white)+flat('M93 56C60 12 88 2 103 55Z','#ffa3b8'))
    +p('M62 107C65 31 185 31 188 107L176 110Q125 32 74 110Z',white)+flower(169,78,.83,coral)

  const sleeve=c=>pair(p('M105 181Q85 174 74 195L50 240L78 249L98 213Z',c)+p('M56 231L81 240','none',white,5))
  const top=(c,hem)=>p('M89 186L110 177Q125 193 140 177L161 186L163 219'+hem+'L87 219Z',c)
  const legs='L167 257L164 361H129L125 291L121 361H86L83 257'
  const collar=pair(p('M109 176L125 185Q114 209 95 185Z',white,ink,2.8))
  const dress=pair(p('M99 185Q78 167 66 200Q60 220 86 224L102 205Z','#ff9dc5'))
    +top('#fa79ac','L162 232Q191 266 205 317Q187 342 164 329Q145 353 125 336Q105 353 86 329Q63 342 45 317Q59 266 88 232')
    +flat('M94 244Q87 289 64 315Q96 325 115 244M135 244Q152 325 186 315Q163 289 156 244','#ffacd0')
    +p('M87 222H163V239H87Z','#ad72d7')+collar+star(125,231,.79)
    +pair(star(82,293,.48,'#fff5af','none')+sparkle(100,267,.75))+star(125,306,.64,white,'none')
  const hero=pair(p('M99 182Q81 179 80 226Q79 286 40 308Q66 329 102 318Z','#ed4965'))
    +sleeve('#458be2')+top('#458be2',legs)+p('M85 246H165V265H85Z',gold)
    +p('M92 184L125 205L158 184','none',coral,10)+star(125,213,.95)
    +pair(p('M87 321L121 310M87 334L121 323','none','#93eaff',6))+e(125,256,10,10,coral,ink)
  const suit=sleeve(mint)+top(mint,legs)+e(125,236,33,50,'#fff5b3',ink)
    +p('M100 225H150M100 242H150M105 259H145','none','#efba59',3)
    +pair(e(101,317,9,11,'#229f90')+e(112,338,5,6,'#229f90')+e(92,336,4,4,'#229f90'))
  const yukata=pair(p('M101 181Q82 173 71 199L47 238L77 247L70 279Q98 279 104 256Z','#966ce0'))
    +top('#ac88ee','L167 253L177 362Q125 366 73 362L83 253')
    +p('M102 183L135 223M148 182L101 239','none',white,9)
    +p('M82 226H168V257H82Z',coral)+p('M85 241H165','none',gold,5)+bow(125,241,.53,coral)
    +p('M110 258L97 362','none','#744cb7',3)
    +[[135,288,1],[155,320,.6],[97,309,.75],[121,340,.74],[76,220,.54],[175,219,.55]].map(([x,y,k])=>flower(x,y,k,white)).join('')
  const astronaut=sleeve(white)+top('#eef7ff',legs)
    +p('M96 182Q125 201 154 182','none',ink,14)+p('M96 182Q125 201 154 182','none',blue,8)
    +p('M99 210H151V250H99Z','#506688')+p('M108 220H142','none','#76f9f4',6)
    +[coral,gold,mint].map((c,i)=>e(111+14*i,237,4,4,c)).join('')
    +pair(p('M87 307H122V327H87Z',blue)+p('M90 339H118M60 219L83 230','none','#ff8759',7))
    +p('M85 266H165','none','#94acc7',8)
  const coat=sleeve(gold)+top(gold,'Q175 267 187 324Q125 336 63 324')
    +p('M125 199V329','none','#dc8a27',3)+collar
    +[212,235,258,281].map(y=>e(125,y,5,5,coral,ink)).join('')
    +pair(p('M83 269L110 274Q108 306 78 295Z','#ffa740',ink,2.6)+p('M84 277L105 281','none',white,3))
    +p('M69 314Q125 324 181 314','none','#fff6ab',5)

  const shoes=(c,extra,shaft='M88 363H120')=>pair(p(shaft+'L121 390Q121 396 115 396H81Q72 396 74 384Q75 374 88 370Z',c)
    +p('M76 388H119','none',ink,3)+extra)
  const boots=shoes('#ff725b',p('M85 333H122V345H85Z',gold)+e(102,358,5,6,'#ffb99b'),'M88 338H120')
  const slippers=shoes('#ff81ae',p('M93 367Q105 385 116 367Z','#ffdec1',ink,2.2)+bow(93,376,.43,coral))
  const claws=shoes(mint,[79,93,107].map(x=>at(x,0,p('M-6 391Q-5 370 3 382L7 391Z','#fffade',ink,2.5))).join(''),'M88 354L98 360L107 354L120 359')
  const sandals=pair(p('M78 382Q92 379 120 380V392Q102 398 77 395Q70 392 78 382Z','#48c6ce')
    +p('M79 384Q81 370 94 369L112 385H98L88 377L87 385Z',gold,ink,2.6)
    +p('M89 361H119V370H89Z','#46c9d2',ink,2.7)+flower(90,372,.46,coral))
  const roller=pair(p('M87 350H120V391H77Q69 375 87 369Z','#a482ee')
    +p('M89 359H105M88 367H104','none',white,4)+p('M75 383H118','none',gold,5)
    +[84,112].map(x=>e(x,390,6.2,6.2,coral,ink)+e(x,390,2,2,white)).join(''))
  const moon=shoes(white,p('M85 348H122V362H85Z',blue)+p('M86 375H105','none','#859ab6',4)+e(112,355,4,4,gold),'M88 350H120')

  const room=flat('M0 0H375V667H0Z','#fff1db')
    +pair(flat('M0 0H23V485H0Z M95 0H104V485H95Z','#ffe5cf'),375)
    +flat('M0 475H375V667H0Z','#ffceaa')+flat('M0 469H375V485H0Z','#fffcf1')
    +p('M0 488H375M0 545H375M0 623H375M53 488L15 545M290 545L320 623M105 623L92 667','none','#efae8d',2)
    +p('M80 494V147A107.5 107.5 0 0 1 295 147V494Z','#fffdf5','#eca779',5)
    +p('M92 483V147A95.5 95.5 0 0 1 283 147V483Z','#dcf6f6','#abd8da',3)
    +flat('M94 184L217 56Q235 61 249 75L94 238Z M94 252L256 82L264 93L94 272Z M171 481L281 366V402L205 481Z','#f4fdfc')
    +pair([200,360,495].map(y=>e(65,y,34,34,'#fffdf6','#f6c79b')).join('')
      +[124,157,251,285,318,403,436].map(y=>e(86,y,3,3,'#ffd390')).join(''),375)
    +star(187.5,42,.83,gold,'#de8e50')+pair(sparkle(146,45,.72,'#ffb465'),375)
    +e(187,542,123,33,'#ed9c9b')+e(187,538,123,32,'#ffb7b4')+e(187,538,109,26,'none','#ffe0d3')
    +e(187,522,64,9,'#c17a8059')
  const stage=flat('M0 0H375V667H0Z','#7651ad')
    +flat('M0 394H375V667H0Z','#e98985')+e(187,425,210,46,'#ffc587')
    +flat('M144 0H230L349 421H25Z','#ffedbc40')+e(187,420,162,34,'#fff0b0')+e(187,423,56,8,'#dc9967')
    +pair(p('M0 0H120Q120 111 52 237Q77 321 83 411Q41 426 0 403Z','#ca365e','#922f58',4)
      +flat('M0 0H89Q87 126 39 230Q53 308 46 405H0Z','#ef5170')
      +p('M63 86Q60 154 29 215M29 263Q38 327 28 372','none','#ff8791',10)
      +p('M0 220L60 227L58 247L0 251Z',gold,'#ae4c4f',3)
      +p('M0 0H187.5V31Q108 142 0 80Z','#f75872','#ad335c',4)
      +p('M0 72Q103 133 187.5 23','none',gold,6)
      +sparkle(113,161,.9)+star(88,267,.48,gold,'none')+sparkle(99,329,.7)
      +flat('M0 443Q22 380 54 427Q57 380 88 426Q118 394 133 455L0 485Z','#45ae92')
      +flower(30,416,1.6,'#ff94aa')+flower(67,403,1.24,white)+flower(91,431,1.35,'#ff708e')+flower(51,443,.88,'#fff6cb')
      +sparkle(67,524,.9,'#fff3bb'),375)
    +star(187.5,38,1.14,gold,'#ab4258')
  const button=e(44,46,40,40,'#e78b24',ink)+e(44,42,40,40,gold,ink)
    +p('M15 28Q21 15 34 12','none','#fff29b',5)+star(44,40,1.29,'#ff9229',white)
  const items={atama_oukan:crown,atama_ribbon:ribbon,atama_kyouryu:dino,atama_mugi:straw,atama_uchuu:space,atama_usamimi:bunny,
    fuku_dress:dress,fuku_hero:hero,fuku_kyouryu:suit,fuku_yukata:yukata,fuku_uchuu:astronaut,fuku_ame:coat,
    kutsu_nagagutsu:boots,kutsu_ribbon:slippers,kutsu_kyouryu:claws,kutsu_sandal:sandals,kutsu_roller:roller,kutsu_uchuu:moon}
  const art={'kise/bg':svg(room,375,667,2.5),'kise/bg_goal':svg(stage,375,667,3),'kise/hoshi':svg(button,88,88)}
  for(let i=0;i<3;i++){
    art['kise/ko_'+(i+1)]=svg(child(i,false))
    art['kise/ko_'+(i+1)+'_a']=svg(child(i,true))
  }
  for(const [name,body] of Object.entries(items)) art['kise/'+name]=svg(body)
  // Open sandals reveal the foot. Hide only the child's socks when shoes are worn.
  // The mock places the shoe SVG in the next div without the game's data-dan.
  if(typeof document!=='undefined' && 'adoptedStyleSheets' in document){
    const shoePaths=Object.entries(items).filter(([name])=>name.startsWith('kutsu_'))
      .map(([,body])=>`path[d="${body.match(/d="([^"]+)"/)[1]}"]`).join(',')
    const sheet=new CSSStyleSheet()
    sheet.replaceSync(`
      .karada:has(~ .shina[data-dan="kutsu"]:not([data-id=""])) .kise-socks,
      div:has(+ div > svg > g > :is(${shoePaths})) > svg .kise-socks { display:none }
    `)
    document.adoptedStyleSheets=[...document.adoptedStyleSheets,sheet]
  }
  window.ART = Object.assign(window.ART || {}, art)
})()
