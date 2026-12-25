(() => {
  const ink = '#293953'
  const svg = (body,bg=false) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bg?'375 667" preserveAspectRatio="xMidYMax slice':'100 100'}"><g stroke="${bg?'none':ink}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const at = (x,y,s,b) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`
  const pair = b => b + `<g transform="translate(100 0) scale(-1 1)">${b}</g>`
  const dot = (x,y,r,c,h=r,line='none') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${line}"/>`
  const path = (c,d,line='none',w=3.4) => `<path fill="${c}" d="${d}" stroke="${line}" stroke-width="${w}"/>`
  const arc = (d,c=ink,w=3.4) => path('none',d,c,w)
  const star = (x,y,s,c='#fff') => at(x,y,s,path(c,'M0-11Q2-2 9 0Q2 2 0 11Q-2 2-9 0Q-2-2 0-11Z'))
  const colors = {
    momo:['#ff83a9','#ed5188','#ffc0cc','#ff6981'],
    mizu:['#68dcff','#389eee','#bcf6ff','#ff939e'],
    ki:['#ffda4b','#ffa332','#fff39a','#ff9063']
  }
  function ears(key,base,light) {
    if (key==='momo') return pair(dot(21,21,13,base,13,ink)+dot(21,22,7,light)+dot(16,15,2.6,'white'))
    if (key==='mizu') return pair(path(base,'M12 37Q9 22 15 7Q17 2 22 6L38 19Z',ink)+path(light,'M17 29L19 13L30 21Z'))
    return pair(path('#79d755','M48 25Q17 30 12 5Q38 1 48 25Z',ink)+arc('M20 10Q32 13 41 22','#daf883',3))
  }
  const crown = path('#ffcc37','M34 22L30 6L42 12L50 2L58 12L70 6L66 22Q50 19 34 22Z',ink,3)
    + arc('M36 16L43 15','#fff69a',2.6)+path('#ff5670','M50 9L54 14L50 18L46 14Z','#ad5b35',1.4)
  function face(d) {
    if (d===1) return pair(arc('M25 52Q31 59 38 52',ink,4.2))+dot(50,63,3.7,ink,4.5)
    if (d==='a') return pair(arc('M24 54Q31 41 39 53',ink,4.6))
      + path('#932e50','M37 60Q50 63 63 60C61 82 39 82 37 60Z',ink,3)
      + path('#ff91a0','M42 69Q50 63 58 69Q50 80 42 69Z')
    const eye = dot(32,50,5.1,ink,6.8)+dot(30.6,47.5,1.9,'white')
    return pair(eye)+(d===2 ? arc('M41 60Q50 72 59 60',ink,3.8)
      : pair(arc('M26 39Q30 36 35 37',ink,2.8)+arc('M38 59Q43 68 50 60')))
  }
  function jelly(key,d) {
    const [base,dark,light,blush] = colors[key]
    return svg(ears(key,base,light)+dot(50,54,44,dark,44,ink)
      +dot(49,50,40.4,base,38)
      +path(light,'M13 48C16 5 79 0 87 46Q56 24 13 48Z')
      +arc('M21 36Q25 29 32 26','white',6)+dot(39,23,2.6,'white')
      +arc('M58 89Q70 87 76 80',light,3.5)+dot(81,75,1.8,light)
      +pair(dot(22,62,7.6,blush,4.7)+dot(20,61,1.6,'#ffe5cf',1.2))
      +face(d)+(d===3 || d==='a' ? crown : ''))
  }
  // 池のふちの棒つきキャンディー
  function tree(x,y,s,c) {
    return at(x,y,s,dot(0,0,21,'#96dace',4)+arc('M0 0V-56','#d29674',10)
      +arc('M-1-3V-54','#fff7cf',5)+dot(0,-61,31,c,31,'#897b99')
      +arc('M-23-54C-30-83 9-95 20-70C31-44-9-33-13-57C-16-71 5-76 7-63Q8-57 2-57','#fff9ec',7)
      +dot(-15,-79,4,'white'))
  }
  const bank = path('#fff4ce','M0 0H375V667H0Z')
    +path('#b6efd9','M0 56Q89 83 172 61T375 57V655Q175 605 0 662Z')
    +path('#f9ffed','M0 94Q81 66 180 78T375 88V629Q301 669 170 648T0 650Z')
    +path('#d7f8f7','M0 104Q72 75 180 86T375 97V620Q310 661 170 640T0 640Z')
    +dot(185,357,180,'#e1fbf8',268)
  const rim = tree(19,96,.96,'#ffa8bf')+tree(63,80,.54,'#ffcf72')
    +tree(353,102,1.03,'#c1aaff')+tree(308,86,.62,'#ffacaa')
    +tree(9,681,.84,'#c4a4ef')+tree(366,673,.76,'#ffb195')
    +[[20,228],[344,474],[27,557],[357,144],[52,628],[280,607],[127,102]].map(([x,y]) =>
      star(x,y,.74)+dot(x+9,y-10,3,'white')).join('')
  function tower(x,y,s,roof,wall) {
    return at(x,y,s,`<g stroke="#725880" stroke-width="3">
      <rect x="-31" y="0" width="62" height="112" rx="11" fill="${wall}"/>
      <path fill="${roof}" d="M-40 4Q-42-8-11-60Q0-78 11-60Q42-8 40 4Q0 16-40 4Z"/>
      </g>`+arc('M-26-12L-10-44','#fff9df',7)+dot(0,-68,8,'#ff657e',8,'#725880')
      +dot(-2,-71,2.5,'white')+arc('M-21 18V78','#fffce4',5)
      +path('#8472b2','M-9 53V34A9 9 0 0 1 9 34V53Z','#fff9e8',4)
      +path('white','M-38 6Q-32 26-21 10Q-12 28 0 11Q12 28 21 10Q32 26 38 6Q0 12-38 6Z'))
  }
  const castle = dot(187,303,144,'#9cdbd4',19)
    +tower(187,163,1.23,'#ff829d','#ffe1a0')
    +tower(100,190,1,'#ad92ef','#ffbbca')+tower(274,190,1,'#ad92ef','#ffbbca')
    +path('#ffbe80','M120 306V225H143V237H164V225H210V237H231V225H254V306Z','#805c81',3)
    +path('#b17194','M161 305V276A26 26 0 0 1 213 276V305Z','#fff1bf',7)
    +arc('M187 257V302','#895e83',3)+dot(178,284,3,'#ffe165')+dot(196,284,3,'#ffe165')
    +pairBushes()
    +star(133,113,1.1,'#ffbd31')+star(248,89,.75,'#ffbd31')+star(187,143,1.25)
    +[87,187,287].map(x=>dot(x,423,40,'#a5e2dd',6)).join('')
  function pairBushes() {
    const bush = dot(67,292,20,'#77d9ae')+dot(95,284,26,'#85e8bd')+dot(127,294,17,'#77d9ae')
      +dot(87,270,7,'#f6fff2',4)+dot(108,289,5,'#fff39a')
    return bush+`<g transform="translate(374 0) scale(-1 1)">${bush}</g>`
  }
  const art = {
    'gattai/bg':svg(bank+rim,true),
    'gattai/bg_goal':svg(bank+rim+castle,true)
  }
  for (const key of Object.keys(colors)) {
    for (const d of [1,2,3,'a']) art[`gattai/${key}_${d}`] = jelly(key,d)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
