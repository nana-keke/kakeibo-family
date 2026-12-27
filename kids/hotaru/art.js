(() => {
  const ink = '#293953', cream = '#fff2cf'
  const svg = (body,w=80,h=90,line=2.7) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const e = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`
  const p = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const soft = body => `<g stroke="none">${body}</g>`
  const pair = body => body+`<g transform="translate(80 0) scale(-1 1)">${body}</g>`
  const repeat = (xs,f) => xs.map(f).join('')
  function forest(night,goal) {
    const color = (day,dusk) => night?dusk:day
    const leaf = color('#46ac82','#514f99'), grass = color('#9bdd91','#7771bc')
    const bark = color('#b87350','#555095'), light = color('#ffda89','#8981ce')
    let s = soft(p('M0 0H375V667H0Z',color('#75d6ed','#45478e'))+
      e(188,202,280,119,color('#b8f0ec','#6261ae'))+
      e(197,78,37,37,color('#fff7bb','#dddafa'))+
      repeat([[68,98],[120,44],[268,74],[319,124],[153,132],[237,151],[92,152]],([x,y])=>
        `<g transform="translate(${x} ${y})">${p('M0 -7Q1 -1 6 0Q1 1 0 7Q-1 1 -6 0Q-1 -1 0 -7','#fff6c4')}</g>`))
    s += repeat([0,42,143,234,335,382],(x,i)=>soft(
      e(x,213,48,60,color('#63b8a1','#54569f'))+
      p(`M${x-8} 183l-7 132h30l-9 -132Z`,color('#809d83','#505091'))))
    s += p('M-8 312Q65 268 181 291T385 269V680H-8Z',grass)
    s += soft(p('M0 345Q160 291 375 335V667H0Z',color('#bce89a','#827bc4'))+
      p('M-5 473Q178 403 380 466V667H-5Z',grass))
    for(const x of [88,280]) {
      s += p(`M${x-31} 100q8 130 -19 179q50 15 100 0q-20 -20 -20 -179Z`,bark)
      s += p(`M${x-19} 140q5 19 0 37m39 -36l2 28`, 'none')
      s += p(`M${x-122} 98q-8 -42 38 -47q5 -59 61 -45q56 -42 83 18q52 0 41 58q30 50 -27 54q-30 34 -69 5q-45 28 -64 -3q-61 16 -63 -40Z`,leaf)
      s += soft(repeat([-52,-17,22,54],(dx,i)=>e(x+dx,94+i%2*21,10,5,color('#89d980','#6563ac'))))
    }
    s += p('M48 268V227C48 166 128 166 128 227V268Z',color('#794957','#424483'))
    s += p('M36 269Q82 263 141 269L132 278H46Z',bark)
    s += p('M216 293Q207 265 229 248Q229 206 268 207Q311 183 330 231Q369 242 355 291Q302 308 216 293Z',color('#97afc4','#5b599e'))
    s += soft(p('M240 242Q248 212 273 216Q309 198 318 231Q282 219 240 242',color('#d4e4ea','#706cb3')))
    s += p('M213 282Q236 266 252 283Q275 264 294 285Q323 263 351 289L350 300H213Z',leaf)
    const shade = color('#71bd87','#6863ab')
    if(goal) {
      s += soft(e(187,358,111,69,'#ffe19c')+e(187,360,73,48,'#fff0b9'))
      for(const {x,y,w} of [{x:130,y:330,w:78},{x:244,y:330,w:78},{x:79,y:428,w:84},{x:187,y:428,w:88},{x:296,y:428,w:84}]) s+=soft(e(x,y-5,w*.38,6,shade))
      s += p('M154 369L213 350Q225 351 220 363L163 382Z',bark)+
        p('M153 357Q152 348 164 349L222 369L214 382L155 365Z',bark)+e(217,375,7,7,light)
      s += p('M185 362C143 352 174 325 167 311Q180 315 181 328Q196 308 186 282Q209 294 203 327L215 314Q224 357 185 362Z','#ff7746')+
        soft(p('M188 358Q167 354 185 330L189 339L197 319Q210 353 188 358','#ffde51')+e(176,292,3,5,'#ffa334')+e(205,273,3,5,'#ffa334'))
    } else {
      s += p('M66 378C58 342 123 322 174 332C247 315 336 357 293 393C316 434 178 439 132 419C86 426 41 404 66 378Z',color('#63d9ed','#6664b4'))
      s += soft(e(187,400,52,7,color('#399fc4','#53549d'))+e(187,400,44,4,light))
      s += p('M88 369h26m141 12h19M116 401h13M218 351h16')
      s += soft(p('M112 385L91 374A24 14 0 1 0 112 385',leaf))
      s += p('M63 524Q78 493 69 456H108Q99 493 116 524Z',cream)
      s += p('M17 450C21 375 147 368 158 448Q160 469 89 464Q13 470 17 450Z',color('#ff7263','#595397'))
      s += soft(e(57,424,12,10,cream)+e(103,407,11,8,cream)+e(131,438,9,9,cream))
      s += p('M198 518L267 408Q274 397 285 402L342 422L391 510L341 527Z',color('#f5a452','#625da6'))+
        p('M198 518L270 406Q277 396 284 409L349 526Z',light)+
        p('M231 519L277 432L324 523Z',color('#85516a','#46468a'))
      for(const {x,y,w} of [{x:88,y:270,w:74},{x:280,y:300,w:74},{x:187,y:405,w:74},{x:88,y:530,w:74},{x:286,y:530,w:74}]) if(y!==405) s+=soft(e(x,y-4,w*.45,5,shade))
    }
    for(let i=0;i<34;i++){
      const x=(i*97)%375,y=544+i*37%126
      s+=soft(e(x,y,7,3,shade)+e(x+6,y-4,4,3,shade))
    }
    return svg(s,375,667,3)
  }
  const art = {'hotaru/bg':forest(false,false),'hotaru/yoru':forest(true,false),'hotaru/bg_goal':forest(false,true)}
  art['hotaru/me']=svg(soft(pairEye(12)+pairEye(38)),50,24)
  function pairEye(x){
    return e(x,12,12,12,'#fff6aa',)+e(x,12,9,9,'#ffdf68')+e(x-2,9,3,3,'white')
  }
  function animal(id,fur,joy){
    const owl=id==='fukurou', bunny=id==='usagi', otter=id==='kawauso'
    const dark='#62445a'
    let s=''
    if(owl){
      s+=pair(e(28,80,9,5,'#ffbc4d'))+e(40,57,25,25,'#885335')+soft(e(40,63,17,16,cream))
      s+=soft(repeat([30,40,50],x=>p('M'+(x-4)+' 60q4 9 8 0q-4 3-8 0',fur))+pair(p('M31 68q4 9 8 0q-4 3-8 0',fur)))
      s+=pair(p(joy?'M20 47Q-4 30 2 56Q9 69 21 61Z':'M20 43Q3 52 14 75Q26 69 24 50Z','#77442e'))
      s+=p('M9 31L8 12L21 18Q40 9 59 18L72 12L71 31Q78 58 40 58Q2 58 9 31Z',fur)
      s+=pair(e(24,36,16,16,cream)+e(24,36,9,9,ink)+soft(e(21,33,3,3,'white')))
      return svg(s+p('M33 42H47L40 52Z','#ffb545'))
    }
    if(id==='risu') s+=p('M44 77C104 87 108 5 76 7C52 8 56 39 76 35C90 32 81 16 73 24M76 35Q88 53 44 58',fur)
    if(id==='tanuki') s+=p('M48 79Q80 78 76 55Q67 45 58 65Z',dark)
    if(id==='harinezumi') s+=p('M15 74L3 68L8 58L2 46L9 39L6 26L18 24L22 13L33 17L41 7L50 17L61 13L64 25L75 27L72 39L78 48L71 57L76 68L60 76Z','#975947')
    s+=pair(e(27,80,10,5,fur))+e(40,64,24,18,fur)+soft(e(40,67,15,12,cream))
    s+=pair(joy?p('M21 71Q5 67 2 48C1 38 12 38 15 47L26 57',fur):e(19,64,7,10,fur))
    if(bunny) s+=pair(e(26,22,9,20,fur)+soft(e(26,21,4,14,'#ffadac')))
    else if(id==='risu') s+=pair(e(20,18,8,8,fur)+soft(e(20,18,4,4,'#ffbb99')))
    else if(id!=='harinezumi') s+=pair(e(17,otter?30:23,otter?8:11,otter?8:11,fur)+soft(e(17,otter?30:23,6,6,'#ffb292')))
    s+=e(40,40,id==='harinezumi'?29:33,bunny?23:26,id==='harinezumi'?cream:fur)

    if(id==='tanuki') s+=soft(pair(e(24,39,15,12,dark)))
    if(id==='risu'||otter) s+=soft(e(40,49,25,13,cream))

    s+=soft(pair(e(19,48,6,3.7,'#ff9495')+e(29,38,5.3,6,ink)+e(27.5,36,1.9,1.9,'white')))
    s+=soft(e(40,45,4,2.7,ink))
    s+=joy?p('M34 52Q40 54 46 52C45 61 35 61 34 52Z','#ff827e'):p('M35 52Q40 58 45 52')
    if(otter) s+=pair(p('M16 51L8 53M17 55L11 59'))
    if(id==='risu') return svg('<g transform="translate(-1 0) scale(.79 1)">'+s+p('M35 54H45V60H35ZM40 54V60','white')+'</g>')
    return svg(s)
  }
  for(const [id,fur] of Object.entries({fukurou:'#c18a63',tanuki:'#ce9362',risu:'#ff964c',harinezumi:'#df9965',usagi:'#fffaf1',kawauso:'#ac7451'})){
    art['hotaru/'+id]=animal(id,fur,false)
    art['hotaru/'+id+'_a']=animal(id,fur,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
