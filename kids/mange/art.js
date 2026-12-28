(() => {
  const ink='#293953', gold='#ffcf51', white='#fffaf0'
  const art={}
  function add(name,w,h,body,line=3.5){
    art['mange/'+name]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  }
  const oval=(cx,cy,rx,ry,fill,s=ink)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${s}"/>`
  const dot=(x,y,r,c,s='none')=>oval(x,y,r,r,c,s)
  const path=(d,c,s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}"/>`
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const spin=(angle,x,y,b)=>`<g transform="rotate(${angle} ${x} ${y})">${b}</g>`
  const star='M22 2L28 15L42 17L32 27L34 41L22 34L10 41L12 27L2 17L16 15Z'
  const room=`<g stroke="none">
    <path fill="#272550" d="M0 0H375V667H0Z"/>
    <path fill="#403774" d="M0 230Q187 -145 375 230V570H0Z"/>
    <path fill="#564686" d="M0 365Q187 5 375 365V567H0Z"/>
    <path fill="#8970ad" d="M0 560H375V667H0Z"/>
    <path fill="#675494" d="M0 544H375V560H0Z"/>
    </g>${path('M0 586H375M0 635H375M123 560L72 667M252 560L303 667','none','#79629e')}
    ${[[96,90,6],[236,43,4],[304,111,7],[55,221,4],[321,301,5],[61,475,7],[274,505,4],[145,524,3],[151,36,3]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) scale(${r/10})">${path('M0 -14Q2 -2 10 0Q2 2 0 14Q-2 2 -10 0Q-2 -2 0 -14','#ffe39f','none')}</g>`).join('')}
    ${repeat(16,i=>dot(44+i*19,50+i*137%487,1.7,'#c8bdec'))}`
  for(const name of ['bg','bg_goal']) add(name,375,667,room,2)
  add('waku',330,330,path('M165 2a163 163 0 1 1 0 326a163 163 0 1 1 0 -326M165 17a148 148 0 1 0 0 296a148 148 0 1 0 0 -296','#e59539','none')+
    dot(165,165,155,'none','#fff19b')+
    repeat(12,i=>spin(i*30,165,165,dot(165,9.5,6,i%2?'#ff8796':'#57e0db','#994f39')+dot(163,8,2,white))),2)
  const gems={
    hoshi:path(star,'#ffda36','#e88a19')+dot(20,19,4,'#fff9ae'),
    hana:repeat(6,i=>spin(i*60,22,22,oval(22,12,8,10,'#ff83c0','#dc4488')))+dot(22,22,8,gold,'#dc4488'),
    shizuku:path('M22 2C18 9 5 19 5 26A17 16 0 0 0 39 26C39 19 26 7 22 2Z','#48d9ff','#257bc7')+oval(15,25,4,6,white,'none'),
    hishi:path('M22 2L40 22L22 42L4 22Z','#b18aff','#774ace')+path('M22 5V22H7Z','#f4ddff','none')+path('M22 39V22H37Z','#8654ea','none'),
    heart:path('M22 41C18 36 2 26 2 15C2 3 15 0 22 11C29 0 42 3 42 15C42 26 26 36 22 41Z','#ff576c','#d62b59')+dot(12,14,4,'#ffdbd8'),
    maru:dot(22,22,20,'#48e1ac','#179e94')+dot(22,22,13,'#aaffca')+dot(15,14,5,white)
  }
  for(const [name,b] of Object.entries(gems)) add(name,44,44,b,2)
  for(const [name,fur] of [['fukurou','#df965d'],['usagi','#fff1df'],['araiguma','#9fb4ca']]){
    const bunny=name==='usagi', owl=name==='fukurou'
    const ears=bunny?repeat(2,i=>spin(i?18:-18,i?74:36,43,oval(i?74:36,27,11,24,fur)+oval(i?74:36,27,5,16,'#ffa99e','none'))):
      owl?path('M20 50L14 23L44 36M90 50L96 23L66 36',fur):[25,85].map(x=>dot(x,39,14,fur,ink)+dot(x,39,8,ink)).join('')
    const hat=path('M33 34Q40 17 62 9L76 35Z','#8371ea')+path('M35 33Q54 27 75 34','none',gold)+
      `<g transform="translate(50 1) scale(.49)">${path(star,gold)}</g>`
    for(const happy of [false,true]){
      const arms=repeat(2,i=>spin((i?1:-1)*(happy?42:-35),i?92:18,80,oval(i?92:18,80,9,16,fur)))
      const face=owl? [39,71].map(x=>dot(x,60,21,white,'none')).join(''):
        bunny?'':path('M17 58Q34 42 55 60Q76 42 93 58Q83 82 55 68Q27 82 17 58', '#53627e','none')+oval(55,73,20,11,white,'none')
      const eyes=[38,72].map(x=>happy?path(`M${x-7} 61q7 -13 14 0`,'none',ink):
        dot(x,57,8,ink,owl?ink:white)+dot(x-2,54,2.8,'white')).join('')
      add(name+(happy?'_a':''),110,120,
        oval(55,112,40,5,'#493d76','none')+ [36,74].map(x=>oval(x,108,12,6,owl?gold:fur)).join('')+
        arms+oval(55,86,31,24,fur)+oval(55,93,18,13,white,'none')+ears+
        oval(55,61,43,34,fur)+face+eyes+
        [26,84].map(x=>oval(x,71,7,4,'#ff938f','none')).join('')+
        (owl?path('M48 67H62L55 75Z',gold):oval(55,67,4,3,ink,'none')+
        (happy?path('M46 73Q55 76 64 73Q55 91 46 73Z','#ff707d'):path('M48 73Q55 81 62 73','none')))+hat)
    }
  }
  window.ART=Object.assign(window.ART||{},art)
})()

