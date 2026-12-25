(() => {
  const ink = '#293953', cream = '#fff4d9', yellow = '#ffce38'
  const svg = (w,h,body,line=3.5) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${line}">${body}</g></svg>`
  const at = (x,y,s,b) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`
  const p = (d,c='none',stroke=ink) => `<path d="${d}" fill="${c}" stroke="${stroke}"/>`
  const flat = (d,c) => p(d,c,'none')
  const oval = (x,y,r,h,c,stroke='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${stroke}"/>`
  const box = (x,y,w,h,r,c,stroke=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}"/>`
  const both = b => b + `<g transform="translate(60 0) scale(-1 1)">${b}</g>`
  const eyes = happy => both(happy ? p('M14 35Q19 26 24 35') :
    oval(20,34,3,4.3,ink)+oval(19,32.5,1.1,1.2,'white'))
  const face = (kind,happy,hat=true) => {
    const fur = {kuma:'#c88652',saru:'#986044',inu:'#fff0cc',neko:'#ffb455'}[kind]
    const ear = {
      kuma:oval(12,17,9,9,fur,ink)+oval(12,17,5,5,'#ffb68a'),
      saru:oval(10,34,8,10,fur,ink)+oval(10,34,4,6,'#ffb18e'),
      inu:p('M18 15Q3 12 2 36Q2 46 13 41L21 18Z','#ad6540'),
      neko:p('M7 30L6 6Q6 3 10 5L26 16Z',fur)+flat('M10 21L10 10L19 17Z','#ff9785')
    }[kind]
    const marks = {
      kuma:oval(30,44,12,10,cream),
      saru:flat('M30 26C11 12 0 50 30 54C60 50 49 12 30 26','#ffdfb1'),
      inu:oval(19,32,9,10,'#de9254'),
      neko:flat('M11 45Q30 25 49 45Q46 55 30 55Q14 55 11 45',cream)+both(p('M4 41L11 42M5 48L12 46'))
    }[kind]
    return both(ear)+p('M7 35C7 17 17 11 30 11S53 17 53 35C56 49 44 57 30 57S4 49 7 35Z',fur)+marks+
      both(oval(14,42,4.8,3,'#ff9382'))+eyes(happy)+
      (kind==='saru'?oval(30,38,2,1.5,ink):oval(30,39,4,2.8,ink))+
      (happy?p('M22 44Q30 46 38 44C37 56 23 56 22 44Z','#f57068'):p('M25 45Q30 50 35 45'))+
      (hat?p('M8 21Q9 3 30 3Q51 3 52 21Z',yellow)+box(26,2,8,16,3,'#ffe980')+
        box(4,17,52,7,3.5,'#ffb423')+oval(18,11,3,2,'#fffbd5'):'')
  }

  // The opening between the posts is transparent for the driver.
  const machine =
    p('M25 52V10H30V52M75 52V10H80L84 52','#ffaf29')+
    box(18,3,69,9,4,yellow)+flat('M24 5H80L78 7H23Z','#fff6ac')+
    box(94,19,8,24,3,'#667991')+box(91,17,14,7,3,'#849cb4')+
    p('M11 71V49Q11 44 17 44H30L35 49H71L79 36H109Q119 36 119 47V72Z',yellow)+
    flat('M13 60H117V69H13Z','#ffa12a')+
    p('M42 55H50M20 51V56M26 51V56')+
    at(74,19,.72,eyes(false)+both(oval(13,43,5,3,'#ff9065'))+p('M23 42Q30 51 37 42'))+
    box(4,66,110,36,18,'#465773')+
    box(11,72,96,24,12,'#899ab1')+
    [24,47,70,93].map(x=>oval(x,84,10,10,'#d9e6ef',ink)+oval(x,84,4,4,'#647993')).join('')+
    p('M77 80L127 69L131 84L80 91Q70 89 77 80Z','#ffad21')+
    oval(81,85,3,3,ink)+
    p('M130 49Q136 47 139 53Q124 77 147 97L147 100H124Q106 75 130 49Z','#93b5ce')+
    flat('M131 53L136 53Q121 77 141 95H135Q116 76 131 53','#e8f8ff')+
    p('M120 90H139L148 101H125Z','#ffc335')+oval(130,95,2,2,ink)

  const bus = happy => {
    const riders = ['neko','kuma','inu'].map((k,i)=>{
      const x=17+i*51
      return box(x,27,48,54,12,'#a1deef')+
        at(x+2,35,.73,face(k,happy,false))+
        [12,36].map(dx=>oval(x+dx,78,6,4,cream,ink)).join('')
    }).join('')
    const wheel = x=>oval(x,115,21,21,'#49566d',ink)+oval(x,115,12,12,'#f3f6f4',ink)+oval(x,115,5,5,'#87a4bc')
    return p('M6 106V39Q6 10 35 10H163Q190 10 197 33L208 68Q224 72 224 89V107Q224 116 213 116H18Q6 116 6 106Z','#ff7359')+
      flat('M8 84H222V97H8Z','#ffe79d')+
      box(28,15,139,6,3,'#ffb39b','none')+riders+
      p('M176 67V34Q176 24 186 32L198 67Z','#a6e6f8')+
      flat('M179 54V44L186 36L189 43Z','#eafcff')+
      at(164,56,.85,eyes(happy)+both(oval(13,43,5,3,'#ff9986'))+p('M23 42Q30 51 37 42'))+
      box(3,101,24,11,5,'#d5e9ee')+box(196,104,31,11,5,'#d5e9ee')+
      oval(216,89,6,8,'#fff8b7',ink)+wheel(48)+wheel(151)
  }
  const cloud = (x,y,s) => at(x,y,s,flat('M0 0C-16 0-15-22 3-22C6-48 44-49 48-26C62-33 73-23 73-14C92-15 91 0 79 0Z','#fffef3'))
  const house = (x,y,c) => at(x,y,1,box(0,0,40,46,3,'#fff3cf','none')+
    flat('M-5 2L19-19L45 2Z',c)+box(7,9,10,12,2,'#86c8d3','none')+box(24,9,10,12,2,'#86c8d3','none'))
  const flower = (x,y,s,c) => at(x,y,s,flat('M-1 16V0H2V11Q5 4 13 6Q11 16-1 16M0 15Q-11 15-12 6Q-3 6 0 15','#43966c')+
    [0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${oval(0,-5,4,5,c)}</g>`).join('')+oval(0,0,4,4,'#ffb82d'))
  const landscape = goal =>
    box(0,0,375,667,0,'#a5e5fc','none')+
    oval(235,104,36,36,'#ffef9c')+oval(235,104,29,29,'#ffdc66')+
    cloud(29,145,1.1)+cloud(250,134,.81)+cloud(148,72,.49)+
    flat('M0 211Q51 128 121 206Q184 104 271 214Q336 144 375 185V324H0Z','#79c9bd')+
    flat('M0 219Q94 172 203 244Q306 183 375 214V320H0Z','#a7db85')+
    house(9,235,'#ef9275')+house(66,227,'#639bc0')+house(242,231,'#f2aa65')+house(298,219,'#ed8269')+
    flat('M0 255Q76 244 180 262Q312 238 375 253V667H0Z','#88ce79')+
    [0,36,119,144,229,286,359].map((x,i)=>oval(x,255,23,19+i%3*5,'#62b887')).join('')+
    (goal?
      oval(90,300,52,6,'#65b16b')+at(42,234.72,.64,machine)+
      [[155,291,1,'white'],[181,282,.78,'#ff8681'],[301,290,1.2,'white'],[327,285,.8,'#ff8281'],[30,298,.7,'#fff4a9']].map(f=>flower(...f)).join('')+
      box(0,316,375,351,0,'#ffe6a9','none')+box(0,324,375,343,0,'#8799ae','none')+
      box(0,337,375,5,0,'#fff7d1','none')+oval(187,419,124,10,'#697e97')+
      [0,94,188,282].map(x=>box(x,470,59,9,4,'#fff7d1','none')).join(''):
      box(0,319,375,348,0,'#ffe5af','none')+box(0,322,375,23,0,'#c39e78','none')+
      oval(187,332,85,5,'#987659')+
      [27,62,277,329].map((x,i)=>oval(x,355+i%2*12,12,3,'#f3ce93')).join(''))

  const soil = p('M2 54Q3 46 12 44Q12 33 23 30Q24 17 32 16Q35 4 45 4Q56 4 59 19Q69 21 68 34Q77 36 77 45Q82 47 82 54Q43 56 2 54Z','#bd7440')+
    flat('M6 50Q8 46 16 46Q15 35 27 33Q27 20 36 19Q40 1 53 11L46 12Q42 26 35 26Q35 37 23 40Q20 51 6 50','#f2b565')+
    flat('M30 52Q36 42 47 45Q55 31 66 38Q73 39 75 48L79 52Z','#99512f')+
    p('M31 46L35 38L43 39L46 46Z','#a89888','#724532')+
    p('M47 26L51 21L57 24L56 29Z','#dbc1a1','#724532')+
    oval(63,46,4,3,'#e69e58')+oval(21,49,3,2,'#894529')
  const badge = on => svg(30,30,oval(15,15,13.5,13.5,on?'#ffbe24':'#916343',ink)+
    (on?flat('M15 4L18 11L26 12L20 17L22 25L15 21L8 25L10 17L4 12L12 11Z','#fffbd3'):
      p('M6 15Q8 5 18 6','none','#704a36')),2.5)

  const drivers = {}
  for (const k of ['kuma','saru','inu','neko']) {
    for (const happy of [false,true]) {
      drivers['dozer/'+k+(happy?'_a':'')] = svg(60,60,face(k,happy),3)
    }
  }
  window.ART = Object.assign(window.ART || {}, {
    'dozer/bg':svg(375,667,landscape(false)),
    'dozer/bg_goal':svg(375,667,landscape(true)),
    'dozer/dozer':svg(150,105,machine),
    'dozer/tsuchi':svg(84,58,soil,3),
    'dozer/maru':badge(true), 'dozer/maru_0':badge(false),
    'dozer/bus':svg(230,140,bus(false)),
    'dozer/bus_a':svg(230,140,bus(true)),
    ...drivers
  })
})()
