(() => {
  const ink = '#293953', milk = '#fff9e9'
  const svg = (w,h,b,line=3.4) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`
  const p = (c,d,s=ink) => `<path fill="${c}" stroke="${s}" d="${d}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const rect = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const line = (d,s=ink) => p('none',d,s)
  const flower = (x,y,c,k) => at(x,y,p(c,'M-5-6C-5-17 7-16 6-6C16-9 17 4 7 4C13 14 1 17 0 8C-5 17-15 9-8 3C-18 2-15-10-5-6Z','none')+e(0,0,4,4,'#ffc44f'),k)
  const star = on => svg(40,40,
    p(on?'#ffcf36':'#35959e','M17 5Q20-1 23 5L27 13L35 14Q41 15 36 20L30 26L31 34Q32 40 26 37L20 33L13 37Q8 40 9 34L10 26L4 20Q-1 15 5 14L13 13Z',on?ink:'#236679')+
    line('M8 18L15 17L19 9',on?'#fff8bb':'#297784'),2.6)

  // The receiver rests above the screen, clear of the two corner controls.
  const bg = svg(375,667,
    rect(0,0,375,667,0,'#fff0ce')+
    Array.from({length:10},(_,i)=>rect(40*i,0,16,667,0,'#ffdfb5')).join('')+
    rect(20,78,335,640,46,'#2696ac',ink)+
    rect(25,81,325,630,42,'#65d9cf')+
    line('M32 154V123Q32 89 66 89H307Q336 89 342 115','#c1fff0')+
    rect(37,96,301,245,30,'#baffea')+
    rect(37,95,301,242,30,'#317a91',ink)+
    rect(44,103,287,228,23,'#20304b',ink)+
    [402,502].map(y=>[88,187,286].map(x=>
      e(x,y+2,47,47,'#aff6dc')+e(x,y-1,47,47,'#329ba4')+e(x,y+2,45,44,'#247789')).join('')).join('')+
    rect(93,557,189,99,49,'#a3f2dd')+rect(93,554,189,99,49,'#51c7c1')+
    pair(line('M52 595H70M48 606H66M52 617H70','#297d90'),375)+
    line('M198 60C231 57 208 28 204 49S237 68 234 45S212 56 238 61S258 31 248 44S265 72 272 52Q277 44 282 78')+
    p('#ee5263','M79 61Q82 24 145 23Q201 22 211 56L211 70Q210 79 181 77Q172 76 171 67L169 56Q146 49 120 58L119 70Q118 80 88 79Q77 78 79 61Z')+
    p('#ff8376','M82 60Q89 26 146 25Q196 25 208 55L175 57L171 53Q143 45 117 56Z','none')+
    line('M81 61L118 59M173 59L210 57')+line('M99 43Q109 35 128 34M137 33H142','#ffe3c6'),4)

  const windowPane = rect(0,0,68,88,12,'#fffbe5','#9b6865')+
    rect(7,7,54,74,7,'#96dbea')+p('#c6f3ef','M7 51L48 7H60V22L7 76Z','none')+
    line('M34 5V84M5 43H63','#fffbe5')
  const garden = svg(375,667,
    rect(0,0,375,667,0,'#aae5fa')+e(188,85,165,60,'#fffdf2')+
    rect(-5,133,385,210,0,'#ffe6b6')+
    p('#de655a','M-15 132L175 33Q188 27 201 33L390 132V151H-15Z','#764c56')+
    line('M-5 133L186 40L380 134','#ffac77')+
    p('#fff0c9','M58 156L187 67L317 156Z','#82555a')+
    p('#ff8663','M42 150L178 53Q187 46 196 53L332 150Q334 166 318 166L187 75L56 166Q40 166 42 150Z','#764c56')+
    e(187,121,18,18,'#8ddfdc','#995e54')+line('M187 106V136M172 121H202',milk)+
    at(24,182,windowPane)+at(283,182,windowPane)+
    rect(117,155,140,226,65,milk,'#a56c5f')+rect(127,166,120,202,56,'#47b8b1','#376375')+
    rect(126,234,122,120,0,'#47b8b1')+
    e(187,220,33,33,'#baf1ed','#376375')+line('M187 190V250M157 220H217',milk)+
    e(226,275,8,8,'#ffd157',ink)+
    pair(p('#5eb77d','M-8 258Q20 232 41 269C64 244 94 258 95 288Q134 285 123 346H-8Z','#408574')+
      flower(28,276,'#fff9ed',.8)+flower(66,272,'#ff9789',.7),375)+
    rect(-6,338,388,340,0,'#ade18c')+rect(99,327,176,27,9,'#ffcb94','#ad775b')+
    p('#ffe2af','M104 354H270L480 667H-105Z','none')+
    e(187,412,223,51,'#ffe2af')+
    [86,187,289].map(x=>e(x,421,38,7,'#e6b477')).join('')+
    pair(flower(61,479,'#fff8ec',.9)+flower(37,500,'#ff8794',.7)+
      line('M75 515L69 506M81 515L85 503M28 541L21 534','#6bb673'),375))

  // Faces share a local centre (60,48). Ears and markings sit on separate layers.
  const fur = {
    inu:['#ffc276','#91e4ff'], neko:['#fff2da','#ff987d'],
    buta:['#ffadc0','#bd9df8'], ushi:[milk,'#8cdeb0'],
    hiyoko:['#ffe35a','#ffacbf'], hitsuji:['#fff9ee','#7fc6ff'],
    kaeru:['#8fe07b','#ffe17a'], raion:['#ffce57','#7be0d9']
  }
  const cocoa = '#a45b40', blush = '#ff8891', orange = '#ff933e'
  const fleece = 'M22 60C7 58 6 39 19 35C13 22 27 11 38 16C39 3 55 1 61 10C71 0 85 8 84 18C98 13 108 28 101 37C116 43 110 60 100 61C105 78 88 85 79 80C73 94 52 94 45 82C32 89 16 77 22 60Z'
  function face(id,happy,button=false) {
    const c = fur[id][0]
    let back='', head=e(60,48,40,34,c,ink), marks='', nose='', eyesY=47, mouthY=62
    switch(id) {
      case 'inu':
        marks=pair(p(cocoa,'M40 20C30 7 11 25 10 48Q11 62 24 56Q31 53 32 39L40 26'))+
          e(60,62,22,16,milk)+e(60,55,7,4.8,ink)
        break
      case 'neko':
        head=p(c,'M23 40L24 14Q25 6 33 11L48 19Q60 16 72 19L87 11Q95 6 96 14L97 40C114 97 6 97 23 40Z')
        marks=pair(p('#ff9a94','M30 31L30 17L42 24Z','none')+
          line('M32 57L16 54M32 63L18 67'))+
          p(orange,'M45 21Q50 40 55 20Q61 46 66 20Q72 39 76 19Q60 15 45 21Z','none')
        nose=p('#a84f53','M55 54Q60 51 65 54Q60 63 55 54','none')
        break
      case 'buta':
        back=pair(p('#f17d94','M24 43Q7 7 17 8Q35 7 44 22Z'))
        nose=e(60,56,16,10,'#ff839c',ink)+pair(e(54,56,2.6,4,ink))
        eyesY=43; mouthY=69
        break
      case 'ushi':
        back=pair(p('#ffcf72','M32 24Q24 17 32 5Q36 16 48 16Z')+
          p('#535471','M31 31Q3 16 9 35Q13 48 28 41Z'))
        marks=p('#595974','M24 37Q31 17 54 16Q61 29 48 32Q30 30 33 44Q30 51 22 48Z','none')+
          p('#595974','M69 17Q88 20 96 37Q76 39 69 17Z','none')
        nose=e(60,65,27,17,'#ffbdac',ink)+pair(e(52,59,2.6,3,ink))
        eyesY=43; mouthY=66
        break
      case 'hiyoko':
        back=p(c,'M49 20Q36-3 58 11Q73-4 68 18')
        nose=p(orange,'M44 58Q60 43 76 58Q60 82 44 58Z')+
          line('M46 58Q60 '+(happy?'69':'62')+' 74 58')
        mouthY=0
        break
      case 'hitsuji':
        back=p(c,fleece)
        head=pair(e(23,53,13,10,'#e6b390',ink))+e(60,49,34,31,'#ffdbb2',ink)
        marks=p(c,'M26 35Q17 23 35 17Q43 4 57 13Q74 3 82 18Q99 21 93 36Q82 43 74 32Q62 44 51 33Q36 44 26 35Z')
        nose=e(60,56,5,3.5,ink)
        break
      case 'kaeru':
        head=p(c,'M24 38C17 13 44 1 56 21H64C76 1 103 13 96 38C120 95 0 95 24 38Z')
        marks=pair(e(40,32,13,14,milk))+e(60,65,29,13,'#dcf6a7')
        eyesY=33; mouthY=53
        break
      case 'raion':
        back=p('#ef773a',fleece)+pair(e(32,28,11,11,c,ink)+e(32,28,6,6,cocoa))
        head=e(60,49,35,31,c,ink)
        marks=pair(e(53,60,12,10,milk))
        nose=p(ink,'M53 53Q60 50 67 53Q60 65 53 53Z','none')
        break
    }
    const eyes=pair(at(id==='kaeru'?40:43,eyesY,happy?
      line('M-6 1Q0-9 6 1'):e(0,0,4.6,6.2,ink)+e(-1.3,-2.5,1.65,1.65,'white')))
    const cheeks=pair(e(id==='hitsuji'||id==='raion'?35:33,eyesY+10,6.6,4,blush))
    const smile=button?line('M-8 0Q0 8 8 0'):
      p('#903c50','M-10 0Q0 2 10 0C9 15-9 15-10 0Z')+
      p('#ff9394','M-6 6Q0 2 6 6Q0 13-6 6Z','none')
    return back+head+marks+cheeks+eyes+nose+(mouthY?at(60,mouthY,smile,id==='kaeru'?1.45:id==='buta'?.7:1):'')
  }
  const receiver = p('#ef5264','M24 34Q30 34 31 41L32 51Q32 57 21 58Q19 68 26 76Q36 71 39 78L43 88Q45 95 32 98C8 99-9 40 24 34Z')+
    line('M11 57L21 58M17 82L26 76')+line('M15 46L20 42','#ffd7bd')
  function animal(id,happy) {
    const c=fur[id][0], foot=['ushi','hitsuji'].includes(id)?'#545572':id==='hiyoko'?orange:c
    const paw=p(c,'M40 90Q28 87 21 75C14 63 1 71 5 84Q11 104 37 110Z')
    const body=pair(e(44,126,14,12,foot,ink))+
      p(c,'M40 72Q26 87 29 111C32 135 88 135 91 111Q94 87 80 72Z')+
      e(60,105,21,19,id==='hitsuji'?'#ffe4bf':milk)+
      p('#2bbab8','M36 80Q60 90 84 80L87 89Q61 103 33 89Z')+
      e(60,95,6,6,'#ffcc43',ink)
    return svg(120,140,(happy?pair(paw):p(c,'M83 86Q103 90 101 109C97 123 84 117 84 108L79 97'))+
      body+face(id,happy)+(happy?'':receiver+e(24,96,12,11,c,ink)))
  }
  const art={'denwa/bg':bg,'denwa/bg_goal':garden,'denwa/hoshi':star(true),'denwa/hoshi_0':star(false)}
  for(const [id,[,color]] of Object.entries(fur)){
    const k=['raion','hitsuji','ushi','buta'].includes(id)?.69:.74
    art['denwa/kao_'+id]=svg(88,88,e(44,44,40.5,40.5,color,ink)+
      line('M17 21Q34 2 59 11','#fff6dc')+
      at(44,44,at(-60,-48,face(id,false,true)),k),3)
    art['denwa/'+id]=animal(id,false)
    art['denwa/'+id+'_a']=animal(id,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
