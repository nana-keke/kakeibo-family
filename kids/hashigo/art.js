(() => {
  const ink = '#293953', red = '#f44840', milk = '#fff9e9', gold = '#ffca43'
  const svg = (w,h,body,line=3.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,l=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`
  const r = (x,y,w,h,b,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}" stroke="${s}"/>`
  const e = (x,y,a,b,c,s=ink) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const dot = (x,y,a,b,c) => e(x,y,a,b,c,'none')
  const at = (x,y,k,body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
  const both = body => body+`<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const row = (xs,draw) => xs.map(draw).join('')
  const cloud = p('M0 0C-17 0-12-25 6-22C10-51 50-53 54-26C69-32 80-22 80-15C98-17 99 0 85 0Z','#fffefa','none')
  const sky = r(0,0,375,667,0,'#a7e4fa','none')+at(14,134,.91,cloud)+at(257,108,1.16,cloud)+at(97,72,.46,cloud)+
    p('M0 329Q70 281 148 334T375 304V450H0Z','#80c9bc','none')+
    row([-15,31,77,123,169,215,261,307,353],(x,i)=>at(x,305+i%3*18,1,
      r(0,0,42,130,5,['#d6eef2','#fff2ce','#f9d7bc'][i%3],'none')+row([8,25],u=>r(u,10,9,15,3,'#a6d4df','none')+r(u,34,9,15,3,'#a6d4df','none'))))
  const bush = p('M-5 0V-15Q-1-40 20-34C22-67 65-61 65-31Q88-37 90-12V0Z','#79c970','#559e70',2)+p('M24-23l-5-5m12 3 5-9M61-14l7-6','none','#c4ec86',5)
  const glass = (x,y) => at(x,y,1,r(0,0,25,38,6,'#83cfe4','#596982')+p('M5 17L14 7','none','#dcfaff',4)+p('M1 21H24','none','#596982',2)+r(-3,36,31,6,3,milk,'#596982'))
  const shadow = (x,y,w,h) => dot(x,y,w,h,'#34496a29')
  const tower = shadow(187,409,48,7)+r(153,205,68,204,4,'#ffde99','#665972')+
    r(160,215,54,67,12,'#fff0c9','none')+e(187,249,24,24,'#4c99aa')+e(187,249,19,19,milk)+
    p('M187 235V249L197 254')+dot(187,249,3,3,red)+
    r(150,287,74,9,4,'#ed9663','#665972')+p('M168 408V361A19 19 0 0 1 206 361V408Z','#bc8264','#665972')+
    p('M187 349V407','none','#905a50',2)+dot(180,385,3,3,gold)+
    row([149,167,187,207,225],x=>r(x-2,185,4,19,2,'#499ab3','none'))+
    r(144,181,86,6,3,'#76c5d3','#497487')+r(144,201,86,14,5,'#50a5b7')+r(146,203,82,5,2,'#fff3ce','none')
  const house = shadow(291,425,53,7)+r(250,210,82,215,5,'#fff1ce','#76565a')+
    glass(258,224)+glass(299,224)+glass(258,309)+glass(299,309)+
    r(273,368,36,57,8,'#68b9bd','#456880')+dot(300,398,3,3,milk)+
    p('M245 211L260 179Q262 175 267 175H315Q320 175 322 179L337 211Z','#ea7054','#76565a')+
    p('M267 184L260 203M315 184L322 203','none','#ffac72',4)+r(244,207,94,9,4,'#ff9970','#76565a')+
    row([250,266,282,300,316,332],x=>r(x-2,260,4,20,1,'#996353','none'))+
    r(245,255,92,6,3,'#ffbe87','#805a57')+r(244,277,94,14,4,'#e78456','#76565a')+r(246,279,90,5,2,'#fff6dc','none')
  const tree = shadow(73,431,59,8)+
    p('M-8 313Q-22 280 7 263C-5 233 14 210 36 211C48 174 101 183 105 217C134 217 146 250 125 271C147 298 127 325 102 323Q75 353 46 328Q10 349-8 313Z','#70c96a','#397960')+
    p('M9 254Q2 219 42 218C56 179 99 201 100 223Q71 215 64 238Q41 229 32 255Z','#b0e875','none')+
    p('M16 288l-6-8m15 6 5-10M109 244l6-5M64 211l6-4','none','#cef38d',6)+
    p('M25 430Q46 407 38 345L15 315Q10 303 21 303L43 319L45 287Q49 275 56 288L62 318H119Q134 318 126 329Q117 338 71 340Q64 403 90 430Z','#bc8050','#674842')+
    p('M55 326H119','none','#f6bd78',6)+p('M54 359Q57 383 50 401M65 413l4 8','none','#925a40',4)
  const town = sky+r(0,394,375,90,0,'#bdE587','none')+at(0,408,1,bush)+at(97,404,.72,bush)+at(211,407,.64,bush)+at(320,420,1,bush)+
    tower+house+tree+at(-18,440,.72,bush)+at(314,439,.77,bush)+
    r(0,449,375,218,0,'#c4d4df','none')+r(0,444,375,10,0,milk,'none')+
    p('M0 456H375','none','#94abbf',3)+p('M-5 517H41M333 517H380','none',milk,8)+
    r(0,575,375,92,0,'#ffe6b7','none')+r(0,572,375,7,0,milk,'none')+shadow(187,557,122,9)+
    ''
  const badge = p('M0-14Q6-9 13-10V0Q12 10 0 15Q-12 10-13 0V-10Q-6-9 0-14Z',gold)+
    p('M0-8L2-3L8-2L4 2L5 8L0 5L-5 8L-4 2L-8-2L-2-3Z',milk,'none')
  const station = sky+r(0,268,375,399,0,'#ffebc4','none')+shadow(187,280,176,12)+
    r(25,124,325,154,5,'#ffac79')+r(17,113,341,19,7,red)+
    p('M110 125L187 68L264 125Z',milk)+p('M107 125L187 65L267 125','none',ink,16)+p('M107 125L187 65L267 125','none',red,9)+
    at(187,104,1.18,badge)+row([45,305],x=>glass(x,153)+glass(x,211))+
    r(87,146,201,132,8,milk)+r(96,155,183,123,5,'#60788e')+
    row([158,172,186],y=>r(98,y,179,13,2,'#b7d4e0','#647f95'))+
    at(-12,291,.85,bush)+at(314,291,.85,bush)+shadow(187,314,111,8)+
    row([80,187,295],x=>shadow(x,425,34,6))+
    p('M0 474L35 460M375 474L340 460M0 560L35 536M375 560L340 536','none','#f5d5a5',5)
  const truck = r(7,58,231,25,7,'#465975')+r(5,27,164,49,7,red)+
    r(6,22,158,8,4,'#e0edf2')+r(103,12,44,11,3,'#ef9428')+r(96,6,58,12,6,gold)+
    p('M104 10H135','none',milk,3)+r(15,36,51,28,4,'#dbebf1')+p('M22 45H59M22 54H59','none','#718aa0')+
    r(117,37,38,26,4,'#b12f37')+dot(128,49,6,6,gold)+dot(144,49,6,6,'#afe8ee')+
    p('M8 69H165','none',milk,5)+e(91,51,20,20,'#fff0b7')+
    p('M111 51Q110 65 92 65C70 65 73 38 91 38C107 38 108 57 94 57C85 57 84 48 92 48')+
    r(174,3,28,20,8,red)+p('M181 12L185 8','none','#ffc1a0',4)+
    p('M163 79V26Q163 17 173 17H210Q221 17 226 27L242 56V79Z',red)+
    p('M173 53V31Q173 26 178 26H211Q216 26 219 32L230 53Z','#96e2ef')+
    p('M183 45L194 32M194 46L199 40','none','white',4)+p('M207 27V53M175 61H185')+
    r(227,59,16,12,5,'#fff4a9')+r(222,74,25,10,4,'#d5e4ee')+r(2,72,21,10,4,'#d5e4ee')+
    row([45,198],x=>e(x,78,20,20,'#40516b')+e(x,78,12,12,'#e1f1f6')+dot(x,78,5,5,'#7992aa'))
  const basket = r(3,4,8,27,4,red)+r(59,4,8,27,4,red)+
    p('M3 13H67L63 33Q62 38 57 38H13Q8 38 7 33Z',red)+
    p('M7 22H63L62 29H8Z',milk,'none')+r(2,10,66,7,3,red)
  const hat = p('M30 32Q30 7 60 7Q90 7 90 32Z',red,ink,4)+
    p('M48 25L50 8Q60 1 70 8L72 25',red)+r(24,26,72,11,6,'#465673')+at(60,23,.74,badge)
  const animals = {
    neko:['#ffb656','#fff2d8',
      p('M17 54L19 17Q20 10 27 14L50 32M70 32L93 14Q100 10 101 17L103 54','#ffb656',ink,4),
      both(p('M25 40L26 23L40 33Z','#ff8b80','none'))+p('M50 31L52 42M60 30V45M70 31L68 42','none','#d57639',5),
      p('M80 127Q110 133 106 106','none',ink,17)+p('M80 127Q110 133 106 106','none','#ffb656',10)],
    risu:['#d97a42','#ffe8ba',
      both(e(30,33,14,20,'#d97a42')+dot(30,31,7,12,'#ffa585')),
      p('M43 31L51 44M60 29V46M77 31L69 44','none','#914524',6),
      p('M72 131C115 152 127 87 103 81C83 75 76 103 97 102Q87 114 73 107Z','#d97a42',ink,4)],
    panda:['#fffdf4',milk,both(e(28,34,21,21,'#39465c')),
      both(p('M26 69C23 56 39 45 48 54C57 65 31 88 26 69Z','#44526a','none')),''],
    hiyoko:['#ffda54','#fff1a6',p('M46 35Q27 9 55 21Q62 1 68 22Q93 13 74 36','#ffda54',ink,4),'',''],
    koala:['#a5bccb','#eef4f4',both(e(26,48,23,25,'#a5bccb')+dot(25,48,15,16,'#ffc0b3')),'','']
  }
  const animal = (id,salute) => {
    const [fur,cream,ears,marks,tail] = animals[id]
    const chick=id==='hiyoko', panda=id==='panda', koala=id==='koala'
    const paw=panda?'#39465c':fur
    const body = tail+both(e(41,139,15,9,chick?'#ff9e32':paw))+
      p('M31 120Q31 85 60 85Q89 85 89 120C89 145 31 145 31 120Z',fur,ink,4)+
      dot(60,118,19,16,cream)+p('M34 101Q60 115 86 101','none',panda?ink:red,8)
    const head = ears+p('M15 70C15 41 34 26 60 26S105 41 105 70C105 94 84 103 60 103S15 94 15 70Z',fur,ink,4)+marks+
      (id==='risu'||id==='neko'?p('M22 79Q26 68 42 74Q60 61 78 74Q94 68 98 79Q94 100 60 100Q26 100 22 79Z',cream,'none'):'')+
      both(dot(30,77,8,5,'#ff937f')+(salute?p('M34 64Q40 54 46 64','none',panda?milk:ink,4):
        dot(40,62,5.5,7,panda?milk:ink)+dot(39,60,2,2,panda?ink:'white')+p('M34 49L43 45','none',ink,3)))+
      (chick?p('M45 75Q60 61 75 75Q60 100 45 75Z','#ff9f30')+p(salute?'M49 75Q60 81 71 75':'M49 75H71'):
        dot(60,koala?66:70,koala?9:5,koala?11:3.5,ink)+
        (salute?p('M50 81Q60 86 70 81Q60 101 50 81Z','#ff8179'):e(60,86,6,7,'#b95756')))
    const hands = salute ? p('M34 104Q14 108 18 121Q24 132 39 118',paw,ink,4)+
      p('M84 112Q119 103 106 76L96 52C90 42 79 50 82 60L91 86L77 99Q73 108 84 112Z',paw,ink,4):
      both(p('M33 115Q12 108 27 91L37 81C46 73 54 84 48 93L42 106Q40 114 33 115Z',paw,ink,4))
    return svg(120,150,body+head+(salute?hat:'')+hands,4)
  }
  const art = {
    'hashigo/bg':svg(375,667,town,2.5),
    'hashigo/bg_goal':svg(375,667,station,3),
    'hashigo/shobosha':svg(250,100,truck),
    'hashigo/kago':svg(70,40,basket,3)
  }
  for (const id of Object.keys(animals)) {
    art['hashigo/'+id] = animal(id,false)
    art['hashigo/'+id+'_a'] = animal(id,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
