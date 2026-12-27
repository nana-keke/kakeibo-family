(() => {
  const ink = '#293953'
  const svg = (size, body, line) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const oval = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="none"/>`
  const at = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
  const eye = (x,y,r) => oval(x,y,r,r,ink)+oval(x-r*.3,y-r*.35,r*.33,r*.33,'white')
  const feet = `<path fill="#ff992f" d="M35 78v8Q17 86 20 93Q25 96 43 94V78Z M63 78l6 9Q54 89 57 94H81Q84 90 72 78Z"/>`
  const water = `<path fill="none" stroke="#37afc6" d="M9 89Q20 96 35 92T63 92T92 88"/><path fill="none" stroke="white" d="M17 86Q29 92 42 88M58 88Q73 92 85 86"/>`
  function duck(brown, swim) {
    const coat = brown?'#c68756':'#fffefa'
    const scarf = brown?'#ff5956':'#42b6f5'
    return svg(100,`
      ${swim?'':feet}
      <path fill="${coat}" d="M22 48C10 65 17 85 44 87C71 91 92 81 96 56Q96 50 90 54Q80 61 65 52L53 44Z"/>
      <path fill="${brown?'#ffe1ac':'#dcecf5'}" stroke="none" d="M19 66Q30 85 61 80Q76 79 85 74Q73 88 44 85Q21 83 19 66"/>
      <path fill="${brown?'#985537':'#f8fcff'}" d="${swim?'M49 64C56 52 73 30 81 39Q86 46 79 54Q91 51 85 62Q76 76 56 75':'M49 61Q60 56 74 64Q88 64 79 72Q78 80 62 78Q52 77 49 71'}"/>
      <path fill="${scarf}" d="M51 49Q69 43 77 53L69 55L70 62Q59 55 51 58Z M22 48Q39 56 56 43L61 53Q44 68 21 57Z"/>
      <path fill="${coat}" d="M14 32C14 17 25 9 38 10Q33 1 45 7Q54 6 56 15C73 28 65 55 40 56Q13 57 14 32Z"/>
      ${brown?'<path fill="#ffe6bc" stroke="none" d="M16 32Q32 15 45 31Q49 37 62 34Q61 54 39 54Q15 54 16 32"/>':''}
      <path fill="#ffad34" d="M20 32Q14 37 6 36Q0 38 6 44Q16 53 27 43Q29 37 20 32Z"/>
      <path fill="none" stroke-width="2" d="M6 41Q14 44 21 40"/>
      ${oval(46,42,8,4.6,'#ffaaa0')}
      ${swim?'<path fill="none" d="M26 31Q32 20 38 30"/>':eye(32,30,5.6)}
      ${swim?water:''}`,3)
  }
  function chick(mood) {
    const happy = mood==='a'
    return svg(60,`
      ${happy?'':at(0,0,.59,feet)}
      <path fill="#ffdf49" d="M14 29C7 42 16 52 31 52Q53 53 57 33Q58 29 53 32Q47 36 39 29C45 16 36 8 28 8Q19 1 21 9C11 9 5 21 14 29Z"/>
      <path fill="#fff199" stroke="none" d="M14 37Q26 50 48 44Q41 53 25 50Q15 47 14 37"/>
      <path fill="#ffca32" d="${happy?'M31 37Q43 15 49 23Q52 34 37 40':'M30 36Q35 30 46 37Q41 48 32 42'}"/>
      <path fill="#ff9932" d="M14 23Q10 26 4 26Q0 32 13 33L18 29Z"/>
      ${oval(30,29,5,3.1,'#ff9680')}
      ${happy?'<path fill="none" d="M17 23Q21 16 25 22"/>':eye(21,23,3.8)}
      ${mood==='m'?'<path fill="none" d="M16 17Q20 16 22 13"/><path fill="#94eaff" stroke="#428ebf" stroke-width="1.3" d="M34 18Q26 27 34 27Q41 27 34 18"/>':''}
      ${happy?at(0,0,.6,water):''}`,2.1)
  }
  const flower = (x,y,s,c) => at(x,y,s,
    Array.from({length:5},(_,i)=>`<g transform="rotate(${72*i})">${oval(0,-5,3.6,5,c)}</g>`).join('')+oval(0,0,3.6,3.6,'#ffba38'))
  const bush = (x,y,s) => at(x,y,s,`
    <path fill="#83cd81" d="M-42 0Q-46-23-24-21C-19-48 15-46 19-22Q42-27 43 0Z"/>
    <path fill="#65b876" d="M-42 0Q-35-16-18-9Q-3-26 14-10Q34-16 43 0Z"/>
    ${oval(-12,-25,5,3,'#bce989')}${oval(-22,-18,3,2,'#bce989')}`)
  const reeds = `<path fill="#67b778" d="M0 0Q-17-12-15-28Q-4-20 0 0Q2-25 15-31Q14-10 0 0"/>
    <path fill="none" stroke="#568f61" stroke-width="3" d="M0 0L-5-37M4-2L9-28"/>
    <path stroke="#bd8752" stroke-width="7" d="M-5-35L-7-47M9-26L11-36"/>`
  function meadow(goal) {
    const [x,y,a,b] = goal?[187,346,175,137]:[262,175,84,48]
    const pond = (pad,c) => oval(x,y,a+pad,b+pad,c)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 375 667" preserveAspectRatio="xMidYMax slice">
      <rect width="375" height="667" fill="#bcecff"/>
      ${oval(174,49,39,10,'#fffefa')}${oval(167,40,19,15,'#fffefa')}
      <path fill="#ade38f" d="M0 72Q100 34 240 77Q319 43 375 60V667H0Z"/>
      ${[4,61,109,266,326,379].map((u,i)=>at(u,88,i%2?1:.72,`
        <rect x="-5" y="-48" width="10" height="54" rx="4" fill="#b98a57"/>
        ${oval(0,-47,34,40,'#6cc78a')}${oval(-5,-57,29,30,'#92dc84')}${oval(-16,-69,8,5,'#c1ee93')}`)).join('')}
      <path fill="#d1efa0" d="M0 103Q115 78 239 98T375 92V667H0Z"/>
      <path fill="none" stroke="#e8efac" stroke-width="58" d="M135 690C-61 468 412 496 172 343S194 210 236 182"/>
      ${bush(14,145,1.3)}${bush(361,561,1.4)}${bush(6,630,1.5)}
      ${goal?bush(310,205,1.1):bush(367,414,1)}
      ${Array.from({length:54},(_,i)=>at((i*137)%375,117+(i*83)%540,.6+i%4*.12,'<path fill="#a9da80" d="M0 0L-6-8L1-4L5-11L5 0Z"/>')).join('')}
      ${at(26,320,.85,'<path fill="#c7905c" d="M-19-29H19L26 2Q0 11-26 2Z"/><path stroke="#a67750" stroke-width="3" d="M-10-18L-12 1M11-17L13 0"/> '+oval(0,-28,20,10,'#ffe1a1')+oval(0,-28,13,6,'#d8a369')+oval(0,-28,9,4,'#ffe1a1'))}
      ${pond(9,'#b2d889')}${pond(5,'#fff0b9')}${pond(0,'#58cbd6')}${oval(x,y+4,a-2,b-5,'#89e4ed')}
      ${at(x-a*.76,y-b*.62,.8,reeds)}${at(x+a*.78,y-b*.57,.95,reeds)}
      ${[-1,1].map(d=>oval(x+d*a*.8,y+b*.61,12,7,'#adc2b6')+oval(x+d*a*.8,y+b*.61-2,10,4,'#dbe1ca')+oval(x+d*a*.66,y+b*.77,7,4,'#bac7bb')).join('')}
      <path fill="none" stroke="#d5ffff" stroke-width="4" stroke-linecap="round" d="M${x-a*.49} ${y-b*.59}q14-6 30-4m10 0h6M${x+a*.21} ${y+b*.62}q13 3 26-1"/>
      ${[[46,170],[58,178],[146,133],[332,270],[21,393],[155,490],[165,481],[329,609],[39,577],[249,546],[115,218],[355,294],[49,657],[301,653]].map(([u,v],i)=>flower(u,v,i%2?.6:.95,['#fffef4','#ffabc0','#fffef4'][i%3])).join('')}
    </svg>`
  }
  window.ART = Object.assign(window.ART || {}, {
    'ahiru/bg': meadow(false),
    'ahiru/bg_goal': meadow(true),
    'ahiru/shiro': duck(false,false),
    'ahiru/shiro_a': duck(false,true),
    'ahiru/cha': duck(true,false),
    'ahiru/cha_a': duck(true,true),
    'ahiru/hina': chick('walk'),
    'ahiru/hina_m': chick('m'),
    'ahiru/hina_a': chick('a')
  })
})()
