(() => {
  const ink = '#293953'
  const svg = (body,w=375,h=667,line=3.5) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${w===375?'preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const oval = (x,y,a,b,c,s='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const path = (d,c='none',s=ink,w=3.5) =>
    `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const pair = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('')
  const art = {}
  const garden = `<rect width="375" height="667" fill="#a5e5fa" stroke="none"/>` +
    oval(274,77,40,40,'#fff5b4') +
    path('M-10 88 Q8 63 38 70 C44 24 110 25 117 66 Q152 56 168 88Z M201 148 Q215 128 238 132 Q262 80 304 123 Q335 113 351 148Z','#f5fffd','none') +
    path('M0 238 Q100 145 212 213 Q310 160 375 202 V350 H0Z','#afe4b0','none') +
    repeat(2,i=>`<g transform="translate(${i?368:0} 0) scale(${i?-1:1} 1)">`+
      path('M0 311 L13 158 L26 164 L30 213 L72 172 L34 237 L43 311Z','#d3b884','none')+
      oval(0,137,77,76,'#83ce91')+oval(64,154,52,44,'#83ce91')+
      oval(33,110,55,52,'#9dde91')+oval(78,139,33,29,'#9dde91')+
      oval(36,84,15,6,'#c1ed9c')+'</g>')+
    path('M0 300 H375 V667 H0Z','#d6f1a4','none')+
    repeat(4,i=>{
      const x=[17,258,310,366][i], y=[245,217,182,234][i]
      return `<g transform="translate(${x} ${y})">`+
        path('M0 0 V87 M0 58 Q-27 59 -27 36 Q-7 36 0 58 M0 71 Q6 50 25 51 Q24 69 0 71','#92cd77','#92cd77',5)+
        repeat(10,j=>`<ellipse transform="rotate(${36*j})" cy="-19" rx="8" ry="14" fill="#ffe889" stroke="none"/>`)+oval(0,0,15,15,'#d8a769')+'</g>'
    })+
    repeat(9,i=>oval(i*49,304,37,13+i%3*6,'#b4e589'))
  art.bg = svg(garden+path('M0 525 Q201 460 375 498 V667 H0Z','#f9e7b1','none')+
    repeat(8,i=>oval(20+i*49,534+i*37%121,12,3,'#efd89e'))+
    oval(187,638,85,12,'#e7ce96')+oval(85,294,43,8,'#a2d37b')+oval(190,294,43,8,'#a2d37b'))
  art.bg_goal = svg(garden+path('M0 342 H375 V667 H0Z','#f9d59e','none')+
    repeat(6,i=>path('M0 '+(347+i*59)+'h375','none','#e5b781',3))+
    repeat(3,i=>oval(83+i*104,420,i===1?58:46,10,'#dfad7d'))+
    repeat(10,i=>`<rect transform="translate(${47+i*31} ${110+i*53%148}) rotate(${i*53})" width="9" height="19" rx="3" stroke="none" fill="${['#ff796c','#ffcb38','#45bcb8'][i%3]}"/>`))
  // 水路の局所座標は中心から上下に37。支柱は外壁の後ろ。
  const legs = x => `<g transform="translate(${x} ${455-.48*x})">`+
    oval(0,117,46,7,'#bedb8f')+
    path('M-17 22 L33 111 Q35 119 19 118 L-30 32Z M13 13 L-36 111 Q-39 119 -21 118 L28 17Z','#96bf53')+
    path('M-27 97 l14 6 M10 102 l14 -7','none','#668e44',5)+'</g>'
  art.take = svg(legs(56)+legs(316)+`<g transform="translate(0 455) skewY(-25.641)">`+
    path('M-60 -37 H435 V51 H-60Z','#96c84e')+
    path('M-60 -29 H435 V29 H-60Z','#87e1f7')+
    path('M-60 -36 H435 M-60 34 H435','none','#f5eb97',6)+
    path('M-60 29 H435 M-60 -29 H435','none','#418e93',2)+
    repeat(5,i=>`<g transform="translate(${i*106-25} 0)">`+
      path('M0 38 v12 M7 38 v12','none','#679b44',3)+
      path('M16 -19 h34 M56 -19 h6 M72 19 h24','none','#dfffff',4)+oval(26,12,4,3,'#edffff')+'</g>')+'</g>')
  function child(name,up,fur,cream,cloth,belt) {
    const rabbit = name==='usagi'
    const ears = {
      usagi:oval(39,32,13,29,fur,ink)+oval(39,28,6,18,'#ffb4ae'),
      tanuki:oval(26,34,13,13,fur,ink)+oval(26,34,7,7,'#624644'),
      saru:oval(18,55,16,16,fur,ink)+oval(15,55,9,9,cream),
      kaeru:oval(33,34,20,20,fur,ink)
    }
    const arm = up
      ? path('M36 96 Q20 87 15 68 C5 61 -3 76 9 91 L22 111Z',fur)
      : oval(34,103,11,10,fur,ink)
    const sleeve = up?'M40 90 L21 77 L9 99 L28 114Z':'M41 86 Q19 84 13 107 L31 115Z'
    const eyeY = name==='kaeru'?37:58
    const mask = {
      tanuki:pair(path('M54 54 C51 39 28 43 20 60 C12 80 36 76 49 66 Q56 61 54 54Z','#56352b','none'))+
        oval(60,76,25,15,cream)+
        path('M54 25 C50 8 71 4 86 6 C82 22 71 30 54 25Z','#72d452')+
        path('M49 29 Q58 19 71 15','none','#397746',3),
      saru:path('M60 47 C40 20 12 45 26 69 Q39 90 60 92 Q81 90 94 69 C108 45 80 20 60 47Z',cream,'none')+
        path('M47 26 Q54 21 47 13 Q57 13 61 20 Q66 11 74 13 Q68 19 73 26',fur),
      usagi:'',kaeru:''
    }
    return svg(pair(oval(39,126,16,8.5,fur,ink))+
      (up?pair(arm):'')+pair(path(sleeve,cloth))+
      path('M32 82 Q60 71 88 82 L98 122 Q60 132 22 122Z',cloth)+
      path('M40 87 L61 107 L80 86','none','#fff6ce',6)+
      pair(oval(36,116,4,4,'#fff7cd')+oval(42,111,2,2,'#fff7cd'))+
      path('M27 101 Q60 106 93 101 L95 111 Q60 116 25 111Z',belt,ink,2.5)+
      (!up?pair(arm):'')+pair(ears[name])+
      oval(60,60,50,36,fur,ink)+mask[name]+
      pair((name==='kaeru'?oval(34,eyeY,14,14,'#fffdf1'):'')+
        oval(name==='kaeru'?34:39,eyeY,7,9,ink)+oval(name==='kaeru'?32:37,eyeY-3,2.6,2.6,'white')+
        oval(26,73,9,5,'#ff9289'))+
      (name==='tanuki'||name==='usagi'?oval(60,65,5,3.5,ink):'')+
      (up?path('M47 71 Q60 76 73 71 C72 93 48 93 47 71Z','#85394a',ink,3)+
        path('M52 81 Q60 76 68 81 Q60 90 52 81','#ff9289','none'):
        path('M50 73 Q60 85 70 73','none',ink,4)),120,140,4)
  }
  for(const [name,...colors] of [
    ['tanuki','#ce8c56','#fff1cc','#28bcbc','#ffcb45'],
    ['usagi','#fffaf0','#fffaf0','#ff7285','#ffe471'],
    ['saru','#ae6941','#ffdaab','#ffae37','#ef5954'],
    ['kaeru','#8bdd79','#ffffcb','#589fee','#ffe058']
  ]) {
    art[name]=child(name,false,...colors)
    art[name+'_a']=child(name,true,...colors)
  }
  function noodles(color) {
    const strands = ['M9 39 C15 10 53 53 70 19','M13 45 C33 56 36 4 66 16','M11 32 C30 3 51 53 69 27','M19 44 C38 20 54 53 66 22']
    return path('M7 31 C6 10 29 10 40 16 C57 2 80 15 73 32 C69 49 54 44 42 45 C21 57 4 51 7 31Z','#fffcef',ink,4)+
      strands.map((d,i)=>path(d,'none','#d8c49c',8)+path(d,'none',i%2?color:'#fffef6',5)).join('')
  }
  art.men=svg(noodles('#fffef6'),80,60)
  art.men_p=svg(noodles('#ff91ad'),80,60)
  art.men_m=svg(noodles('#83d66b'),80,60)
  art.sakura=svg(path('M20 37 Q38 25 43 6 Q46 22 59 32','none','#48724b',5)+
    path('M43 7 Q63 0 71 13 Q53 21 43 7Z','#8bcf53')+
    oval(22,39,18,17,'#ff5363',ink)+oval(57,36,18,17,'#ef384c',ink)+
    oval(16,33,5,4,'#fff5df')+oval(51,30,5,4,'#fff5df'),80,60)
  art.hashi=svg([5,45].map((x,i)=>`<g transform="translate(${x} 0)">`+
    path(`M0 7 Q6 1 12 7 L${i?-11:24} 192 q-2 4 -5 0Z`,'#ffc56d')+
    path('M1 9 H11 L9 44 H3Z','#ed6555','none')+
    path('M3 27 h7 M3 34 h7','none','#ffe494',3)+'</g>').join(''),60,200)
  art.wan=svg(path('M52 82 V96 Q85 103 118 96 V82Z','#953c32')+
    path('M4 34 C6 116 164 116 166 34Z','#ee5946')+
    path('M19 62 Q85 104 151 62','none','#ffaf56',5)+
    oval(85,34,81,29,'#ffb35d',ink)+oval(85,34,72,24,'#87442b',ink)+
    path('M23 35 Q34 19 66 18','none','#c67a40',4)+
    [45,112,127].map((x,i)=>oval(x,32+i*5,7,4,'#9cdf73','#588e46')).join('')+
    oval(99,23,5,2,'#ffdf9b'),170,105,4)
  window.ART = Object.assign(window.ART || {}, Object.fromEntries(
    Object.entries(art).map(([key,value])=>['somen/'+key,value])))
})()

