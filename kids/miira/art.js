(() => {
  const ink = '#293953'
  const svg = (body,w=200,h=260,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const both = (b,w=200) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const cloth='#fffdf1', edge='#b6a99c'
  const bow = c => both(path('M44 28Q6 -10 4 16Q0 31 6 44Q11 54 44 34Z',c)+
    path('M36 30L23 26M12 16L16 15','none','#fff1bd'),90)+oval(45,30,12,12,c,ink)
  const art = {}
  const kids = [
    ['ao','#ffcc98','#754339','#48bcfa','M41 68Q48 35 94 37Q123 30 159 63Q119 68 100 53Q79 74 41 68Z'],
    ['aka','#bb704c','#402937','#ff5972','M38 67Q30 47 54 43Q63 22 87 35Q106 17 123 36Q151 29 153 50Q173 59 154 73Q130 81 120 59Q100 79 82 58Q60 82 38 67Z'],
    ['ki','#f1a572','#342e46','#ffcf36','M39 73Q44 31 98 31Q156 32 161 75L133 67L126 54L122 68H80L74 55L71 68Z']
  ]
  for (const [id,skin,hair,color,fringe] of kids) {
    const ribbon=bow(color)
    art['miira/'+id+'_r']=svg(ribbon,90,60,3.6)
    function child(wrapped,happy) {
      const fabric=wrapped?cloth:'#cff1ef'
      const arms=happy?'M61 150Q34 147 26 120C18 94 -6 112 7 142Q19 174 51 186Z':
        'M62 152Q28 156 19 188C12 214 39 219 46 197L65 180Z'
      const limbs=both(path(arms,wrapped?cloth:skin)+
        path('M58 202L50 232Q44 255 70 252Q91 253 93 232L94 209Z',wrapped?cloth:skin))
      const seams=wrapped?both(path((happy?'M9 145L31 133M23 167L42 145':'M22 180L46 194M36 164L54 179')+'M52 228L92 235','none',edge)):''
      const suit=path('M68 121Q40 147 42 202Q43 228 80 228L100 221L120 228Q157 228 158 202Q160 147 132 121Z',fabric)
      const folds=wrapped?path('M51 151Q99 166 149 152M45 174Q100 169 155 183M42 194Q101 207 158 196M50 218L153 213','none',edge):
        path('M43 190Q100 201 157 190L158 202Q157 228 120 228L100 221L80 228Q43 228 42 202Z','#89bade')+
        path('M46 198Q100 209 154 198','none','#e9ffff')
      const hood=oval(100,74,88,68,wrapped?cloth:hair,ink)+
        (wrapped?path('M24 40Q94 46 165 28M49 19L141 43','none',edge):'')
      const head=hood+oval(100,86,73,53,skin,ink)+path(fringe,hair)+
        both(oval(52,105,14,8,'#ff8682')+(happy?path('M58 94Q67 76 76 94'):
          oval(67,90,id==='ki'?8:9,12,ink)+oval(64,86,3,3,'white')))+
        (happy?path('M81 103Q100 109 119 103Q101 140 81 103Z','#ff7680'):
          path(id==='aka'?'M89 108Q100 123 111 108':'M90 109Q100 119 110 109'))
      const scraps=both(path('M60 230Q39 248 14 233L9 247Q39 260 64 246Z',cloth)+
        path('M51 227L92 235L87 246L49 239Z',cloth))
      const body=limbs+seams+suit+folds
      if (wrapped && !happy) {
        const mask='<mask id="face"><rect width="200" height="260" fill="white"/>'+
          oval(100,86,73,53,'black')+'</mask>'
        return svg(mask+'<g mask="url(#face)">'+body+hood+'</g>')
      }
      return svg(body+head+(wrapped?'':scraps)+(happy?at(55,163,ribbon):''))
    }
    art['miira/'+id]=child(false,false)
    art['miira/'+id+'_m']=child(true,false)
    art['miira/'+id+'_a']=child(true,true)
  }
  art['miira/maki']=svg(oval(29,29,26,26,'#f3dcbc',ink)+oval(27,26,23,23,cloth,ink)+
    path('M13 29C9 9 42 5 42 26Q42 42 25 41Q15 40 13 29','none',edge)+oval(27,26,7,7,'#bc8660',ink),58,58,3)
  const star=path('M0 -12Q2 -3 11 0Q2 3 0 12Q-2 3 -11 0Q-2 -3 0 -12Z','#fff398','none')
  const lotus=path('M0 9Q-22 10 -23 -10Q-9 -10 0 2Q9 -10 23 -10Q22 10 0 9Z','#54baba')+
    path('M0 8Q-15 -3 0 -20Q15 -3 0 8Z','#ff9873')
  const bird=path('M-22 6Q-11 7 -9 -7C-6 -23 13 -18 13 -6L22 -2L12 1Q4 22 -22 6Z','#ffbc59')+
    oval(5,-8,2,2,ink)+path('M-16 4Q-11 -6 1 1Q-4 12 -16 4Z','#57c5ca')
  function room(goal) {
    let body=path('M0 0H375V667H0Z','#ffdfaa','none')+
      path('M0 470H375V667H0Z','#f5bf87','none')+
      path('M0 470H375M0 548H375M0 642H375M75 470L12 667M300 470L363 667','none','#e9ab76')+
      path('M0 443H375V470H0Z','#f6ca91','none')+
      path('M0 0H375V23H0Z','#62b9b6','none')+
      both(path('M0 28H38V470H0Z','#facd8e','none')+at(19,165,lotus,.76),375)+
      at(187,88,lotus,1.4)+both(at(117,78,bird)+at(147,43,star)+at(90,116,star,.7),375)
    if (!goal) {
      body+=both(path('M49 236L61 221H139L151 236V257Q151 264 143 264H57Q49 264 49 257Z','#edac70','#bc8053')+
        path('M50 236H150','none','#bc8053')+oval(100,232,28,4,'#cf945e'),375)+oval(187,542,89,12,'#e6a875')
    } else {
      body+=path('M0 149Q188 229 375 149','none','#965e49')
      for(let i=0;i<9;i++) {
        const x=43+i*36, y=149+160*x*(375-x)/(375*375)
        body+=at(x,y,path('M-15 0L0 32L15 0Z',kids[i%3][3]))
      }
      for(const x of [84,187,290]) body+=oval(x,422,40,6,'#eab57e')
      body+=both(at(60,274,star)+at(116,246,star,.65)+at(145,309,star,.8)+at(62,500,lotus,.8)+at(74,573,star),375)
    }
    return svg(body,375,667,2.6)
  }
  art['miira/bg']=room(false)
  art['miira/bg_goal']=room(true)
  window.ART = Object.assign(window.ART || {},art)
})()
