(() => {
  const ink = '#293953', white = '#fffefa', pink = '#ff8690'
  const svg = (w,h,body,line=4) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,l=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`
  const flat = (d,c) => p(d,c,'none')
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const box = (x,y,w,h,r,c,s='none',l=3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`
  const at = (x,y,b,r=0,k=1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`
  const pair = (w,b) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')
  const star = (x,y,k,c) => at(x,y,flat('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12Z',c),0,k)
  const plum = (x,y,k,c) => at(x,y,repeat(5,i=>at(0,0,e(0,-7,5.5,6,c),72*i))+e(0,0,4,4,'#ffbe44'),0,k)

  // 紙ちょうちんと折り紙の扇
  const lantern = (x,y,c) => at(x,y,
    p('M0-65V-26M0 25V36','none','#976744',3)+box(-12,-30,24,60,4,'#40516a')+
    box(-21,-24,42,48,17,c,'#995547',2.5)+
    p('M-16-17Q0-13 16-17M-16 17Q0 13 16 17','none','#fff1c1',3)+
    plum(0,0,.85,'#fff8da')+flat('M-3 34H3L6 47H-6Z','#f27554')+e(0,34,4,4,'#ffca53'))
  const fan = (x,y,r,c) => at(x,y,
    flat('M0 0L-27 13A30 30 0 0 0 27 13Z',c)+
    repeat(4,i=>at(0,0,flat('M0 0L-3 29H3Z','#fff4d6'),i*30-45))+e(0,0,5,5,'#ffc343'),r)
  const room = box(0,0,375,667,0,'#c7efdf')+
    repeat(6,j=>repeat(5,i=>plum(10+i*88+(j%2)*39,35+j*68,.73,'#dcf7e9')))+
    pair(375,box(0,0,24,410,0,'#dfa168')+box(18,0,6,410,0,'#bb7954'))+
    box(0,387,375,21,0,'#bc7952')+box(0,389,375,8,0,'#ffcb88')+
    box(0,408,375,259,0,'#ffe2ad')+
    p('M0 453H375M0 513H375M0 593H375M75 408L52 453M291 453L327 513M125 513L98 593M250 593L276 667','none','#efbf83',3)+
    p('M-8 421H50M310 432H386M32 483H102M282 489H345M8 540H57M312 556H353','none','#ffd093',4)+
    p('M-5 0Q187 103 380 0','none','#598883',3)+
    fan(119,45,11,'#fa8580')+fan(187,51,0,'#4cbbbf')+fan(255,45,-11,'#fa8580')+
    lantern(60,60,'#ff7164')+lantern(315,60,'#ff7164')+
    pair(375,star(45,156,1,'#fffef0')+star(66,134,.55,'#fffef0')+star(35,306,.8,'#fffef0'))
  const tray = box(7,512,361,162,28,'#ad613d',ink,4)+
    box(7,505,361,157,28,'#ffc36c',ink,4)+
    box(18,515,339,138,20,'#c37b45','#a05a36',2.5)+
    box(19,521,337,131,19,'#ffe1a0')+
    p('M35 581H94Q119 581 139 585M246 585Q259 582 277 582H333M50 529H100M275 529H325M108 644H157','none','#f6c985',3)+
    p('M32 511H150M166 511H200','none','#ffeba6',3)
  const confetti = repeat(32,i=>{
    const x = i<10 ? 30+i*35 : i%2 ? 18+(i*17)%44 : 357-(i*17)%44
    const y = i<10 ? 90+(i*19)%34 : 138+(i-10)*16
    return at(x,y,box(-4,-8,8,16,1,['#ff7266','#ffb31e','#369dcc','#ab79d2'][i%4]),i*53)
  })+pair(375,star(91,302,1,'#fff')+star(88,461,1.3,'#fff')+plum(46,514,1,'#ff9481'))
  const frame = box(4,5,222,262,17,'#d88230',ink,5)+
    box(4,3,222,257,17,'#ffca42',ink,4)+box(10,9,210,245,11,'none','#fff294',4)+
    box(19,19,192,226,6,'#fff7d9','#a85d2f',4)+
    pair(230,p('M9 8L19 19M9 255L19 245','none','#cd8028',3)+
      plum(14,14,.8,'#fff6ae')+plum(14,250,.8,'#fff6ae'))+
    star(115,11,.68,'#fff')+star(115,252,.68,'#fff')

  const head = 'M145 37C237 37 283 101 285 192C287 280 232 323 145 323C58 323 3 280 5 192C7 101 53 37 145 37Z'
  const chin = 'M9 222Q33 301 145 301Q257 301 281 222C271 285 224 320 145 320C66 320 19 285 9 222Z'
  const bear = pair(290,e(54,56,47,48,'#cf7946',ink)+e(54,56,28,29,'#ffbc85','#a55a3e'))+
    p(head,'#ffbd70',ink,6)+flat(chin,'#ed9854')+
    p('M105 49Q88 24 115 32Q106 5 143 32Q165 8 163 38','#ffbd70',ink,5)+
    p('M40 108Q51 86 72 73','none','#ffe4a2',8)
  const cat = p('M25 112Q12 63 26 14Q32-5 55 11L109 47Q145 40 181 47L235 11Q258-5 264 14Q278 63 265 112Q295 185 279 236C263 295 211 322 145 322C79 322 27 295 11 236Q-5 185 25 112Z','#fff5d8',ink,6)+
    pair(290,flat('M40 83Q32 56 40 24L83 55Q56 65 40 83Z','#ff9e93')+
      flat('M9 174Q63 193 8 197ZM9 209Q55 214 15 236Z','#ee9d51'))+
    flat('M95 49Q108 80 119 48L132 46Q145 98 158 46L171 48Q182 80 195 49L182 51Q145 44 108 51Z','#ee9d51')+
    flat('M15 239Q48 300 145 300Q242 300 275 239Q253 317 145 319Q37 317 15 239Z','#f7d8a3')
  const rice = p('M145 9C193 9 226 38 249 84Q280 154 284 226C290 285 261 312 211 317Q145 325 79 317C29 312 0 285 6 226Q10 154 41 84C64 38 97 9 145 9Z',white,ink,6)+
    flat('M9 245Q26 297 100 294H190Q264 297 281 245Q280 312 202 315H88Q10 312 9 245Z','#f1e4ce')+
    p('M93 318V274Q93 266 102 266H188Q197 266 197 274V318Q145 323 93 318Z','#355669')+
    p('M105 280L119 276M105 292L135 283M164 308L184 301','none','#537779',5)+
    repeat(5,i=>at([117,136,159,175,145][i],[45,30,43,57,58][i],e(0,0,3,7,'#97744e'),i*41))
  const ghost = p('M144 42Q175 28 163 9C206 12 212 34 207 51C267 77 276 139 277 206Q277 253 284 281C291 319 257 331 227 310Q207 294 188 311Q145 340 102 311Q83 294 63 310C33 331-1 319 6 281Q13 253 13 206C14 105 56 44 144 42Z',white,ink,6)+
    flat('M9 279Q24 305 56 287Q81 271 108 289Q145 313 182 289Q209 271 234 287Q266 305 281 279Q291 341 225 305Q205 292 185 309Q145 335 105 309Q85 292 65 305Q-1 341 9 279Z','#c6eaf9')+
    p('M38 143Q46 103 77 83','none','#dcf5ff',10)
  // おなかを抱えて笑う、うさぎとたぬき
  const friend = rabbit => {
    const fur = rabbit ? '#fff6e9' : '#e99b55'
    const ears = rabbit ? pair(120,
      p('M31 51C9 2 42-16 49 43Z',fur)+p('M36 21L40 39','none','#ffadb1',6)) :
      pair(120,e(29,39,17,18,fur,ink)+e(29,39,9,10,'#935039'))
    return svg(120,140,e(60,130,52,8,'#edb77c')+
      at(60,78,at(-60,-78,ears+
        e(60,101,37,30,rabbit?'#ef6461':'#35b6bb',ink)+
        plum(60,112,.75,'#fff5b2')+
        pair(120,e(24,115,15,17,fur,ink)+e(23,116,7,8,'#ffb69a'))+
        p('M10 67C10 39 35 32 60 32S110 39 110 67S86 99 60 99S10 95 10 67Z',fur)+
        pair(120,(rabbit?'':e(35,61,19,15,'#854e3b'))+
          p('M27 56L43 62L27 67','none',rabbit?ink:white,5)+e(26,77,10,6,pink))+
        p('M42 73Q60 76 78 73C76 99 44 99 42 73Z','#852d45')+
        flat('M48 84Q60 76 72 84Q60 98 48 84Z','#ff8290')+
        pair(120,p('M19 104C6 98 7 82 19 83Q25 83 34 94Q39 103 29 106Z',fur))),
        rabbit?-12:12),4)
  }
  window.ART = Object.assign(window.ART || {}, {
    'fukuwarai/bg':svg(375,667,room+e(187,450,110,15,'#eeb97c')+tray),
    'fukuwarai/bg_goal':svg(375,667,room+confetti),
    'fukuwarai/gaku':svg(230,270,frame),
    'fukuwarai/kuma':svg(290,330,bear,6),
    'fukuwarai/neko':svg(290,330,cat),
    'fukuwarai/onigiri':svg(290,330,rice),
    'fukuwarai/obake':svg(290,330,ghost),
    'fukuwarai/me_1':svg(70,70,e(35,35,30,31,white,ink)+e(35,36,20,24,ink)+
      e(28,26,8,8,white)+e(43,44,4,4,white),5),
    'fukuwarai/me_2':svg(70,70,e(35,35,31,31,white,ink)+
      p('M13 39C9 7 59 2 59 35C59 62 20 65 20 38C20 20 46 19 46 35Q46 45 35 41','none',ink,6)),
    'fukuwarai/me_3':svg(70,70,p('M7 46Q34-3 63 46Q65 54 56 51Q35 28 14 51Q5 54 7 46Z',ink)),
    'fukuwarai/hana_1':svg(70,60,e(35,30,28,25,'#ff624e',ink)+e(26,21,8,6,'#ffdfb1')+
      p('M38 48Q51 46 54 36','none','#cf3b40',5),5),
    'fukuwarai/hana_2':svg(70,60,e(35,30,31,24,'#ff9fb2',ink)+
      pair(70,e(23,31,6,11,'#813c53'))+e(30,13,8,3,'#ffe5dd')),
    'fukuwarai/hana_3':svg(70,60,p('M7 23Q-1 7 35 7T63 23L43 49Q35 59 27 49Z',ink)+
      e(26,17,12,5,'#708197')),
    'fukuwarai/kuchi_1':svg(110,70,p('M5 11Q55 2 105 11C98 84 12 84 5 11Z','#802f48',ink,5)+
      flat('M10 13Q55 6 100 13L96 23Q55 30 14 23Z',white)+
      flat('M26 49Q55 29 84 49Q55 76 26 49Z','#ff808b')),
    'fukuwarai/kuchi_2':svg(110,70,p('M6 12Q55 26 104 12Q57 78 6 12Z','#812e42',ink,5)+
      p('M40 38Q42 25 57 26L84 25Q100 62 72 65Q48 68 40 38Z','#ff7889')+
      p('M63 31L68 44','none','#be405b',4)),
    'fukuwarai/kuchi_3':svg(110,70,p('M7 35C24 30 34-9 55 14C76-9 86 30 103 35C86 40 76 78 55 57C34 78 24 40 7 35Z','#ff6577')+
      e(55,35,13,9,'#802e46',ink)+p('M33 24L40 18','none','#ffced0',5)),
    'fukuwarai/mayu_1':svg(70,34,p('M5 26Q29-13 64 19Q68 27 58 25Q34 13 11 29Q4 32 5 26Z',ink)),
    'fukuwarai/mayu_2':svg(70,34,at(35,17,box(-30,-9,60,18,8,ink),-12)),
    'fukuwarai/mayu_3':svg(70,34,p('M7 22Q19 2 35 17T63 12','none',ink,11)),
    'fukuwarai/ho_1':svg(60,50,e(30,25,28,22,'#ff8b85')+
      p('M16 28L22 19M27 30L33 21M38 30L44 21','none','#ffd5bb',4)),
    'fukuwarai/ho_2':svg(60,50,e(30,25,29,23,'#ffb39e')+
      p('M9 29C3 4 51 0 52 24S14 47 19 25C22 15 40 16 39 25Q38 31 30 28','none','#e64d5f',5)),
    'fukuwarai/ho_3':svg(60,50,flat('M30 48C-29 14 20-12 30 12C40-12 89 14 30 48Z','#fa5377')+
      e(16,14,5,4,'#ffced3')),
    'fukuwarai/tomo_1':friend(true),
    'fukuwarai/tomo_2':friend(false)
  })
})()
