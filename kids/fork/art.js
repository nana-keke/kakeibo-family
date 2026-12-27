(() => {
  const ink = '#293953', yellow = '#ffcb44', mint = '#56cdc0'
  const svg = (body,w=150,h=150,line=3.5) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',stroke=ink) => `<path d="${d}" fill="${c}" stroke="${stroke}"/>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const box = (x,y,w,h,r,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,body,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
  const both = body => body+`<g transform="translate(150 0) scale(-1 1)">${body}</g>`
  const wall = box(0,0,375,667,0,'#fff3d9','none')+
    box(0,0,375,22,0,'#f6dbad','none')+
    [12,192].map(x=>at(x,108,box(0,0,164,184,16,'#bceafa','#edd5ad')+
      path('M6 134Q55 91 98 131T159 128V175H6Z','#e3f8fa','none')+
      path('M82 2V182M2 87H162','none','white'))).join('')+
    box(0,470,375,91,0,'#f5d6ac','none')+
    box(0,560,375,107,0,'#bde9df','none')+
    path('M0 560H375M0 601H375M54 560L0 647M321 560L375 647','none','#99d6cd')
  const rack = box(216,138,128,394,8,'#f1cda2','#ad805f')+
    [250,380,510].map(y=>at(0,y,box(228,-108,104,108,4,'#ffebc6','none')+
      box(212,0,136,14,4,'#ffa85e','#92634b')+path('M218 4H342','none','#ffda96'))).join('')+
    [216,334].map(x=>box(x,131,10,417,4,'#83bccc','#527893')+oval(x+5,540,2,2,'white')).join('')
  const goal = [49,109,262,322].map((x,i)=>at(x,137+i%2*86,
    path('M0 -15Q2 0 14 0Q2 1 0 16Q-2 1 -14 0Q-2 0 0 -15',yellow,'none'))).join('')
  const art = {'fork/bg':svg(wall+oval(280,551,70,7,'#acd9cc')+rack,375,667,2.5),
    'fork/bg_goal':svg(wall+goal+oval(187,427,150,7,'#eed0a7'),375,667,2.5),
    'fork/tsume':svg(path('M2 4H98Q97 12 84 13L12 17V21H2Z','#98abba')+path('M9 8H79','none','#dcebf3'),100,24,3)}
  const wheel = x=>oval(x,125,19,19,'#465975',ink)+oval(x,125,10,10,'#dae6eb',ink)+oval(x,125,4,4,'#8196af')
  const truck = box(136,3,12,132,5,'#6f7f92')+box(22,65,20,43,7,'#52718a')+
    path('M93 103L115 74M104 66L124 82')+
    path('M5 114V91Q5 82 15 82H50L65 98H103L119 84H136V127H17Q5 127 5 114Z',yellow)+
    path('M8 111H134V124H13Z','#f39536','none')+box(10,88,12,11,4,'#ff7860')+
    wheel(35)+wheel(111)
  for(const [id,c,inner] of [['kuma','#cb8652','#ffcc98'],['zou','#91c7ea','#ffb4af'],['tora','#ffad39','#ffe1a1']]){
    const elephant=id==='zou'
    const ears=both(oval(elephant?29:40,elephant?57:32,elephant?23:15,elephant?27:15,c,ink)+
      oval(elephant?26:40,elephant?57:32,elephant?12:8,elephant?17:8,inner))
    const head=ears+oval(75,61,47,37,c,ink)+
      (id==='tora'?both(path('M30 54L43 59L30 62M33 74L44 71L37 80',ink,ink)):'')+
      both(oval(55,59,6,7,ink)+oval(53,57,2,2,'white')+oval(45,73,9,5,'#ff928c'))+
      (elephant?path('M66 70Q65 98 86 96Q105 94 100 82Q96 76 90 82Q81 89 83 70',c)+path('M72 77H77'):
      oval(75,77,21,15,'#fff1cf')+oval(75,70,6,4,ink)+path('M65 79Q75 92 85 79Z','#ff786f'))+
      path('M30 37Q33 6 75 6Q115 6 120 37Z',yellow)+
      box(24,33,102,11,5,'#ffdc59')+path('M66 13Q51 15 46 25','none','#fff6bb')+
      path('M77 14V29M70 21H84','none','#328d83')
    const body=box(45,89,60,60,22,mint)+both(box(55,96,9,37,3,yellow,'none'))
    art['fork/'+id]=svg(at(1,3,body+head,.83)+truck+
      path('M71 84Q81 74 92 80L105 76Q119 78 111 90L88 96Q75 97 71 84',c))
    art['fork/'+id+'_a']=svg(both(oval(53,153,17,11,c,ink)+
      path('M53 105L25 82C10 64 -6 86 13 101L46 131Z',c))+body+head+
      box(59,116,32,19,7,'#319eaa')+oval(75,122,3,3,'white'),150,170)
  }
  const wood = box(4,36,76,43,6,'#edad65')+path('M6 57H78M14 44V71M70 44V71')+
    box(3,34,78,10,3,'#ffda91')+box(3,69,78,10,3,'#ffda91')
  const cargo = (name,body)=> art['fork/'+name]=svg(body,84,84,2.7)
  const apple=path('M0 0C-24 -9 -20 28 -5 29H5C20 28 24 -9 0 0','#ff554e')+
    path('M0 1L-2 -7')+path('M0 -4Q4 -14 14 -9Q11 0 0 -4','#7ac955')+oval(-9,7,3,4,'#ffcdc0')
  cargo('ringo',at(41,14,apple)+at(19,25,apple,.91)+at(65,25,apple,.91)+wood)
  const bear=both(oval(51,14,11,11,'#c98753',ink))+oval(75,28,28,23,'#e8a96f',ink)+
    both(oval(64,24,3.6,4,ink)+oval(58,31,5,3,'#ff928c'))+
    oval(75,35,12,8,'#fff1d7')+oval(75,31,4,3,ink)+path('M71 36Q75 41 79 36')
  cargo('kuma_n',at(-33,0,bear)+wood+oval(21,42,9,8,'#e8a96f',ink)+oval(63,42,9,8,'#e8a96f',ink))
  const ball=(x,y,c)=>at(x,y,oval(0,0,17,17,c,ink)+path('M-14 -8Q1 -5 7 14M-5 -15Q10 -10 15 3','none','white'))
  cargo('ball',ball(42,21,'#ff7069')+ball(20,34,'#ffcc40')+ball(64,34,'#589fff')+
    path('M5 42H79L71 73Q70 79 63 79H21Q14 79 13 73Z',mint)+
    [23,36,49,62].map(x=>box(x-3,51,6,20,3,'#b1f5df','none')).join('')+box(2,36,80,10,5,'#88ebc9'))
  window.ART = Object.assign(window.ART || {},art)
})()
