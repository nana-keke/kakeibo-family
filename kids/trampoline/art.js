(() => {
  const ink = '#293953'
  const svg = (w,h,t,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p = (c,d,s='none',w=3) => `<path fill="${c}" d="${d}" stroke="${s}" stroke-width="${w}"/>`
  const line = (d,c=ink,w=3) => p('none',d,c,w)
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const cloud = (x,y,k) => at(x,y,k,
    p('#e3f6ff','M0 0C-13-1-11-23 6-23C9-51 49-54 54-27Q75-35 79-15C99-16 98 0 85 0Z')+
    p('#fff','M-6-9Q-5-23 8-21C14-51 48-47 53-24Q73-32 78-12Q90-14 91-6Q22-2-6-9'))
  const sky = p('#99defc','M0 0H375V667H0Z')+
    p('#b7ebff','M0 211Q190 166 375 210V667H0Z')+
    p('#d7f6ff','M0 361Q220 325 375 356V667H0Z')
  const tree = (x,y,k) => at(x,y,k,
    e(0,0,30,5,'#75bd76')+
    p('#bc8153','M-7 0L-4-65H5L8 0Z','#526354')+
    p('#36a77c','M-35-78C-45-104-28-110-26-117C-16-161 26-145 28-112C52-95 35-46 8-51Q-45-43-35-78Z','#347c6c')+
    p('#63cb78','M-33-80Q-41-99-24-115C-16-148 12-145 21-117Q34-81 9-77Q-12-55-33-80')+
    line('M-15-111Q-13-121-6-125M-23-98l-1 3','#b3e875',6)+
    line('M0-28V-66M0-41L-16-56M0-50L13-63','#526354',4))
  const flower = (x,y,k,c) => at(x,y,k,
    line('M0 0V13L-6 8M0 13L7 7','#479e70',3)+
    p(c,'M-4-5C-5-13 6-13 5-5C14-6 12 4 6 4C9 12 0 12 0 7C-4 14-12 7-7 3C-15 1-11-8-4-5Z')+e(0,0,4,4,'#ffba36'))
  const park = svg(375,667,3, sky+cloud(-37,133,1.05)+cloud(307,237,1.1)+cloud(156,56,.72)+
    p('#8bd8ac','M0 384Q78 369 196 435Q305 359 375 380V520H0Z')+
    p('#a6df79','M0 423Q77 392 219 451Q330 394 375 411V667H0Z')+
    p('#c4ed8d','M0 472Q175 443 375 471V667H0Z')+
    tree(21,474,1.04)+tree(358,466,1.15)+
    p('#ade37d','M0 607Q93 579 192 607T375 602V667H0Z')+
    e(187,576,154,22,'#92ce76')+
    line('M80 462l-4-6m7 6 4-9M282 470l-4-6m8 6 6-7M110 619l-3-7m7 7 5-6M304 649l5-8m-10 7-4-6M23 554l-5-5m9 5 3-7','#70bd6d',3)+
    flower(53,476,.72,'#fffdf2')+flower(322,466,.68,'#fffdf2')+
    flower(54,619,1.1,'#fffdf2')+flower(79,638,.8,'#ff93ae')+flower(316,606,.92,'#ff92ab')+flower(340,621,.7,'#fffdf2'))
  const house = (x,y,k,c) => at(x,y,k,
    p('#fff3cf','M-23 0V-36L0-54L23-36V0Z','#547289',2.5)+
    p(c,'M-29-35L-4-58Q0-61 4-58L29-35Q31-30 23-30L0-48L-23-30Q-31-30-29-35Z','#547289',2.5)+
    p('#8edbee','M-16-25H-4V-12H-16ZM4 0V-21Q11-26 16-21V0Z','#547289',2))
  const goal = svg(375,667,3,sky+cloud(-24,215,.9)+cloud(313,104,1.15)+cloud(265,384,1.42)+cloud(-40,331,1.48)+
    cloud(55,448,.61)+cloud(307,497,.78)+
    p('#89cdd1','M0 511Q57 460 193 546Q306 477 375 513V667H0Z')+
    p('#8dd6a1','M0 538Q114 492 214 555Q316 513 375 530V667H0Z')+
    house(80,546,.66,'#f9ab58')+house(296,545,.75,'#669ceb')+
    tree(102,563,.37)+tree(350,559,.46)+house(37,575,1.06,'#ff8273')+house(317,579,.95,'#ff9274')+
    p('#b6e580','M0 570Q85 555 182 593Q319 558 375 580V667H0Z')+tree(6,606,.55)+tree(367,616,.65)+
    p('#87ce83','M0 609Q118 598 178 647Q320 592 375 620V667H0Z'))
  const back = svg(290,110,4,
    p('#ffbb35','M3 20C3-3 287-3 287 20L270 21C252 10 38 10 20 21Z',ink,4)+
    line('M50 10Q85 5 151 6','#fff19a',3))
  const front = svg(290,110,4,
    pair(p('#8bb9d4','M30 26L47 30L39 98H23Z',ink,4)+
      line('M32 54L28 90','#dff7ff',4)+
      p('#497197','M22 92H40Q44 92 44 104Q44 108 38 108H20Q15 108 17 102L18 96Q19 92 22 92Z',ink,4),290)+
    p('#f28b32','M3 20C25 38 265 38 287 20V34C287 59 3 59 3 34Z',ink,4)+
    p('#ffcf43','M3 20Q5 15 20 19C31 32 259 32 270 19Q286 15 287 20C287 48 3 48 3 20Z',ink,4)+
    line('M25 28Q49 34 96 34','#fff7ae',3)+
    pair(line('M57 30L55 42M88 33L87 45','#dc7432',3),290))
  const balloon = (c,shade) => svg(54,70,3,
    p(c,'M27 56L21 67Q27 69 33 67Z',ink)+
    p(shade,'M27 2C-10 2-2 53 27 61C56 53 64 2 27 2Z',ink)+
    p(c,'M26 3.5C-1 4-3 39 20 52C45 56 55 24 42 10Q36 3 26 3.5')+
    line('M11 20Q13 13 20 11','#fff',4)+e(10,25,2,2,'#fff')+
    pair(e(18,31,2.2,3,ink)+e(13,37,4,2.6,'#ff9685'),54)+line('M22 36Q27 43 32 36',ink,2.5))
  const animal = (id,jump) => {
    const rabbit = id==='usagi', bear = id==='kuma', cat = id==='neko'
    const frog = id==='kaeru', pig = id==='buta', panda = id==='panda'
    const fur = {usagi:'#fffbf3',kuma:'#d99150',neko:'#ffb340',kaeru:'#83dc79',buta:'#ffb1bc',panda:'#fffdf7'}[id]
    const paw = panda ? '#40516c' : fur
    const shape = (d,c=fur) => p(c,d,ink,4)
    const ears = rabbit ?
      shape('M30 45C18 24 21 4 31 3C42 1 46 17 47 37Z')+e(35,24,5,14,'#ffafbb') :
      cat ? shape('M18 57L16 21Q16 13 23 16L51 34Z')+p('#ff998b','M23 43L22 23L39 35Z') :
      pig ? shape('M46 36Q30 15 12 28Q8 33 21 54Z') :
      frog ? '' : e(26,35,17,17,paw,ink)+e(26,35,9,9,panda?'#62718a':'#ffbd94')
    const head = frog ?
      shape('M18 50C12 23 39 12 51 31Q60 29 69 31C81 12 108 23 102 50C124 79 98 96 60 96S-4 79 18 50Z') :
      shape('M60 30C89 30 106 46 106 68C106 89 85 97 60 97C35 97 14 89 14 68C14 46 31 30 60 30Z')
    const marks = cat ?
      p('#fff3d9','M20 79Q40 84 53 65Q60 57 67 65Q80 84 100 79Q94 95 60 95Q26 95 20 79')+
      line('M49 34l2 8M60 33v12M71 34l-2 8','#dd7634',5)+
      pair(line('M22 71L7 68M23 78L10 82',ink,2.8)) :
      panda ? pair('<ellipse cx="37" cy="62" rx="14" ry="16" transform="rotate(28 37 62)" fill="#374660" stroke="none"/>') :
      bear ? e(60,74,21,16,'#ffdfaa') :
      frog ? pair(e(35,42,15,15,'#fffef0')) : ''
    const eye = frog ? 42 : 61, ex = frog ? 35 : 39
    const eyes = pair((jump ?
      line(`M${ex-6} ${eye+2}q6-11 12 0`,panda?'white':ink,4) :
      (panda?e(ex,eye,7,8,'white'):'')+e(ex,eye,5,6,ink)+e(ex-1.5,eye-2,1.8,1.8,'white'))+
      e(29,frog?64:panda?79:74,7.5,4.6,pig?'#ff7b8d':'#ff9791'))
    const nose = pig ? e(60,69,14,10,'#ff859c',ink)+pair(e(55,69,2,3,ink)) :
      frog ? pair(e(55,55,1.6,2,ink)) :
      p(ink,'M54 66C54 62 66 62 66 66Q60 75 54 66')
    const mouth = jump ?
      at(60,pig?81:frog?64:73,pig?.66:frog?1.32:1,
        p('#963e50','M-12 0Q0 3 12 0Q10 15 0 15Q-10 15-12 0Z',ink,3)+
        p('#ff898f','M-7 9Q0 4 7 9Q0 18-7 9')) :
      pig ? line('M54 83Q60 89 66 83') :
      frog ? line('M40 65Q60 84 80 65',ink,4) :
      line('M60 69V73Q54 82 48 74M60 73Q66 82 72 74',ink,3.4)
    const arms = pair(jump ?
      shape('M44 96L21 77C9 67-3 81 7 94L36 112Z',paw) :
      shape('M41 95Q22 95 18 110C15 122 29 125 36 115L46 107Z',paw))
    const legs = pair(jump ?
      shape('M48 115L26 109C9 105 8 127 20 132Q37 138 55 129Z',paw)+
      e(24,121,6,7,panda?'#8190a4':'#ffb29f') :
      shape('M35 115Q20 136 36 138H49Q58 138 56 123Z',paw))
    const body = shape('M60 80Q35 80 33 109Q29 131 60 131Q91 131 87 109Q85 80 60 80Z')+
      e(60,114,17,14,rabbit?'#ffdfda':'#fff4d4')+
      p('#ff635a','M35 91Q60 99 85 91L82 101Q60 110 38 101Z',ink,3)+
      e(60,104,5,5,'#ffdc48',ink)
    return svg(120,140,4,arms+legs+body+pair(ears)+head+marks+eyes+nose+mouth)
  }
  const art = {
    'trampoline/bg':park, 'trampoline/bg_goal':goal,
    'trampoline/waku_oku':back, 'trampoline/waku':front,
    'trampoline/f_aka':balloon('#ff6962','#e44153'),
    'trampoline/f_ao':balloon('#62bcff','#3588ea'),
    'trampoline/f_ki':balloon('#ffe454','#ffb328'),
    'trampoline/f_midori':balloon('#66e2a0','#22bf90'),
    'trampoline/f_momo':balloon('#ff9dd2','#ed65aa')
  }
  for (const id of ['usagi','kuma','neko','kaeru','buta','panda']) {
    art['trampoline/'+id] = animal(id,false)
    art['trampoline/'+id+'_a'] = animal(id,true)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()
