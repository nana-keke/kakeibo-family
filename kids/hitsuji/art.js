(() => {
  const ink = '#293953'
  const svg = (w,h,line,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s='inherit') => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const flat = (d,c) => p(d,c,'none')
  const o = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`
  const both = (w,b) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const eye = (x,y,happy,c=ink) => at(x,y,happy?p('M-4 1Q0-6 4 1','none',c):
    o(0,0,3.9,5.3,c)+o(-1,-2,1.5,1.6,c===ink?'white':ink))
  const laugh = p('M-8 0Q0 3 8 0C8 14-8 14-8 0Z',ink)+flat('M-5 5Q0 2 5 5Q0 12-5 5','#ff8492')

  function sheep(kind,front) {
    const dark = kind==='kuro', pink = kind==='momo'
    const wool = pink?'#ffdee6':'#fffef6', shade = pink?'#f6a8bf':'#e0dcec'
    const skin = dark?'#70473f':'#ffdfb6', detail = dark?'#fff6dc':ink
    const foot = (x,y,r) => `<g transform="translate(${x} ${y}) rotate(${r})">${p('M-5-20H5V-5Q5 0 0 0Q-5 0-5-5Z',skin)+flat('M-4-7H4V-3Q0 2-4-3Z','#5c4651')}</g>`
    const legs = front?foot(33,84,0)+foot(67,84,0):
      foot(36,78,-15)+foot(56,78,18)+foot(18,83,28)+foot(76,84,-29)
    const fleece = p('M14 38C6 27 18 16 29 20C34 6 50 7 55 16C67 9 80 19 78 30C92 32 95 46 87 53C95 66 80 77 70 72C65 82 51 81 46 75C36 83 23 77 22 70C9 73 3 59 10 52Q3 44 14 38Z',wool)
      +flat('M10 57Q17 70 27 62Q32 76 46 68Q58 78 68 66Q80 72 88 57Q87 74 69 70Q61 82 46 73Q30 81 23 68Q11 70 10 57',shade)
    const face = both(0,p('M-15-13Q-40-16-34-4Q-29 5-17-2Z',skin)+flat('M-30-9Q-32-1-20-7Z','#ed9286'))
      +p('M-23-6C-24-33 21-33 23-7C28 25-26 27-23-6Z',skin)
      +both(0,eye(-10,-3,front,detail)+o(-15,5,5,3,dark?'#eb8d80':'#ff9987'))
      +flat('M-3 1Q0 0 3 1Q0 7-3 1',detail)
      +(front?at(0,6,laugh,.73):p('M-5 6Q0 12 6 6','none',detail))
      +p('M-21-13C-30-20-21-30-14-28C-11-39 4-39 7-31C16-36 26-27 22-20C29-10 13-6 9-13Q1-5-7-13Q-13-8-21-13Z',wool)
      +p('M-8-23Q-6-29 0-27','none',shade)
    return svg(100,90,3.6,legs+(front?'':o(12,40,9,9,wool,ink))+fleece+
      (front?'':p('M19 43Q21 34 30 38Q35 39 34 33','none',shade))+
      at(front?50:63,front?42:41,face,front?1.07:.94))
  }

  function dog(white,sit) {
    const coat = white?'#fffdf1':'#dc8440', patch = white?'#49536b':'#935131'
    const cream = '#fff9e7'
    const tail = p('M33 69C6 78-3 41 8 37C17 33 17 56 35 49Z',coat)
      +flat('M7 51Q3 35 11 39L19 48L13 47L14 52Z',cream)
    const body = sit?both(110,o(35,81,13,11,coat,ink))+
      p('M30 82L36 48H74L80 82Q56 100 30 82Z',coat)+
      flat('M40 58L55 87L70 58Z',cream)+
      both(110,p('M36 70L38 82C25 95 52 99 52 89L50 74',cream)):
      p('M37 60L24 79C17 92 37 92 46 70L66 86Q79 89 73 78L63 56Z',patch)+
      p('M62 44Q24 38 21 59L6 75C0 84 12 90 20 83L36 70Q48 76 62 72L85 90C95 99 106 86 94 80L75 62L77 47Z',coat)+
      flat('M10 74L17 83Q5 87 8 76M86 77L93 82Q102 88 91 91L81 84Z',cream)
    const scarf = p('M-24 10L-31 19L-20 18L-23 25L-12 20L0 33L18 15Z','#f34350')+
      p('M-20 12Q0 25 20 12L18 20Q0 32-20 20Z','#ff5651')
    const head = both(0,p('M-12-19Q-32-40-36-24L-42-3Q-41 8-31 2L-21-5Z',patch))+
      p('M-29-4C-29-37 28-38 29-4C39 23-37 26-29-4Z',coat)+
      (white?flat('M-26-7Q-26-21-13-23Q-4-22-5-5Q-7 7-22 5Z',patch):'')+
      flat('M-5-25Q0-27 5-25L9-6Q28 2 19 10Q0 23-19 10Q-27 1-9-6Z',cream)+
      both(0,o(-21,4,5,3,'#ff9584'))+
      eye(-13,-5,sit,white?'#fff':ink)+eye(13,-5,sit)+
      at(0,6,laugh,1.13)+p('M-6 0Q0-3 6 0Q5 5 0 5Q-5 5-6 0Z',ink)+o(-2,1,2,1,'white')
    return svg(110,100,3.6,tail+body+at(sit?55:67,sit?40:34,scarf+head,sit?1.18:.95))
  }
  const edge = '#765143'
  const post = (x,y) => at(x,y,p('M-6 0V-37L0-43L6-37V0Z','#efaf64',edge)+
    flat('M-4-36L0-40V-2H-4Z','#ffdb94')+o(1,-26,1.6,1.6,edge)+o(1,-10,1.6,1.6,edge))
  const rails = (x,y,w) => [0,16].map(d=>at(x,y+d,
    p(`M0 0h${w}v10H0Z`,'#df9153',edge)+flat(`M1 1h${w-2}v3H1Z`,'#ffd284'))).join('')
  const fence = svg(220,50,2.4,both(220,rails(7.5,15,43)+post(7.5,45)+post(50.3,45)))
  const pen = flat('M85 145H290V263Q256 273 227 268Q184 281 147 269L85 265Z','#ffdf8b')+
    flat('M91 148H285V160Q184 151 91 166Z','#efbb65')+
    [103,139,180,228,258].map((x,i)=>at(x,173+i%2*62,p('M0 0l8-3m-2 7l6-2','none','#fff6bf'))).join('')+
    rails(85,119,205)+[85,153,222,290].map(x=>post(x,150)).join('')+
    both(375,flat('M79 147L96 150V266H79Z','#d79e58')+
      p('M81 124L89 128V246L81 242Z','#ffcf7e',edge)+post(85,207)+
      o(108,267,33,5,'#8ab968')+o(107,265,28,4,'#dda45a'))
  const tree = (x,y,s) => at(x,y,o(0,0,23,5,'#78b876')+
    flat('M-4 0L-3-28H3L5 0Z','#99694c')+
    flat('M0-12C-39-9-22-62 0-65C22-65 37-11 0-12','#519e77')+
    o(-5,-43,12,17,'#7aca76'),s)
  const cloud = flat('M0 0C-12-1-9-14 3-13C5-34 33-35 36-17C47-22 57-13 56-8Q74-6 66 0Z','#fffbeb')
  const blooms = (x,y,s) => at(x,y,flat('M0 0Q-12-3-12-12Q0-10 0 0Q2-12 12-10Q10 0 0 0','#62b370')+
    both(0,o(-4,-15,4,4,'#fffdf1')+o(-3,-10,3,3,'#fffdf1'))+
    o(0,-18,4,4,'#fffdf1')+o(0,-14,3,3,'#ffae35'),s)
  function field(goal) {
    const sky = flat('M0 0H375V667H0Z',goal?'#ffad93':'#a1e3fc')+
      o(goal?188:245,goal?112:60,goal?51:27,goal?51:27,'#fff0a0')+
      at(82,65,cloud,.85)+at(271,85,cloud,.7)+
      flat('M0 96Q80 55 178 110Q304 55 375 93V667H0Z',goal?'#d49787':'#7bc79c')+
      flat('M0 110Q83 85 211 120Q320 91 375 112V667H0Z',goal?'#b89776':'#93d77c')
    if(goal) return svg(375,667,2.4,sky+
      flat('M0 175Q175 127 375 175V667H0Z','#dfb764')+
      rails(-5,190,386)+[-2,59,123,188,253,317,378].map(x=>post(x,221)).join('')+
      flat('M0 222Q180 204 375 222V667H0Z','#ffda88')+
      both(375,at(13,208,p('M0 0L-13 218H-3L10 0Z','#ffd488',edge))+post(17,301)+post(9,416))+
      o(187,347,55,9,'#eeb267')+o(187,422,153,12,'#eeb267')+
      both(375,[[60,269,1],[97,308,.6],[116,251,.48],[63,491,.7]].map(([x,y,s])=>
        at(x,y,flat('M0-15Q2-2 10 0Q2 2 0 15Q-2 2-10 0Q-2-2 0-15','#fffceb'),s)).join('')+
        p('M61 379l12-5m-4 10 11-4M98 545l10-4m-21 0 7-3M43 594l13-4','none','#efb35a')))
    return svg(375,667,2.4,sky+
      flat('M0 150Q186 112 375 150V667H0Z','#b5e588')+
      flat('M0 309Q102 273 213 295T375 274V667H0Z','#ace286')+
      flat('M0 569Q129 534 229 563T375 542V667H0Z','#a4dc82')+
      tree(28,159,.97)+tree(56,155,.65)+tree(331,160,.85)+tree(362,152,1.12)+
      [[47,230],[18,323],[128,306],[245,334],[335,407],[148,384],[236,462],[44,444],[109,561],[321,579],[260,624],[55,647],[174,654],[304,233],[153,505],[223,585]].map(([x,y],i)=>
        at(x,y,flat('M-9-5Q-4-5-2-1Q-4-11 0-10L2-2Q6-8 10-6L5 0H-5Z',i%2?'#8dce76':'#d3ef98'),.65+i%3*.15)).join('')+
      blooms(55,292,.8)+blooms(42,299,.52)+blooms(318,191,.68)+blooms(327,310,.75)+
      blooms(48,594,.95)+blooms(65,602,.6)+blooms(309,650,.85)+pen)
  }
  window.ART = Object.assign(window.ART || {}, {
    'hitsuji/bg':field(false), 'hitsuji/bg_goal':field(true), 'hitsuji/saku_mae':fence,
    'hitsuji/shiro':sheep('shiro',false), 'hitsuji/shiro_a':sheep('shiro',true),
    'hitsuji/momo':sheep('momo',false), 'hitsuji/momo_a':sheep('momo',true),
    'hitsuji/kuro':sheep('kuro',false), 'hitsuji/kuro_a':sheep('kuro',true),
    'hitsuji/inu_cha':dog(false,false), 'hitsuji/inu_cha_a':dog(false,true),
    'hitsuji/inu_shiro':dog(true,false), 'hitsuji/inu_shiro_a':dog(true,true)
  })
})()
