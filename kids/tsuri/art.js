(() => {
  const ink = '#293953', cream = '#fff7df'
  const svg = (w,h,body,line=3.6,aspect='') =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':aspect}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p = (fill,d,stroke=ink,w=3.6) => `<path fill="${fill}" d="${d}" stroke="${stroke}" stroke-width="${w}"/>`
  const flat = (c,d) => p(c,d,'none')
  const line = (d,c=ink,w=3) => p('none',d,c,w)
  const o = (x,y,a,b,c,s='none',w=3.6) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const at = (x,y,s,b) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const eye = (x,y) => o(x,y,4.2,5.7,ink)+o(x-1,y-2,1.5,1.6,'white')
  const blush = (x,y) => o(x,y,6,3.5,'#ff9290')
  const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('')
  // id を使わず、浅瀬から湖底まで細い帯で色をつなぐ。
  const wash = (y,h,a,b) => repeat(h,i=>{
    const color = a.map((v,j)=>Math.round(v+(b[j]-v)*i/h))
    return `<rect x="0" y="${y+i}" width="375" height="2" fill="rgb(${color})"/>`
  })
  const cloud = flat('#fffef7','M0 0C-16-1-11-18 4-16C6-41 43-41 45-21Q65-26 68-11C85-12 87 0 74 0Z')
  const sky = wash(0,255,[133,213,255],[255,251,211])+
    o(250,69,40,40,'#fff6bb')+o(250,69,33,33,'#ffda68')+
    at(43,105,1.24,cloud)+at(263,108,.85,cloud)+at(139,62,.58,cloud)+
    flat('#95d8ce','M0 178Q38 125 84 160T162 172Q211 118 255 163T375 145V259H0Z')+
    flat('#69c2af','M0 160C66 154 94 237 175 213S317 146 375 182V259H0Z')+
    flat('#9bd582','M0 207Q46 193 94 226Q177 257 268 216Q339 185 375 199V260H0Z')+
    pair(repeat(7,i=>at(i*13,239-Math.sin(i*.7)*5,1-i*.06,
      flat(i%2?'#449e86':'#5ab18a','M-13 0Q-19-10-10-19Q-12-27 0-43Q12-31 10-20Q18-9 13 0Z'))),375)+
    flat('#66b99c','M0 229Q98 248 189 242T375 227V255H0Z')+
    flat('#a5eee3','M0 245H375V260H0Z')+line('M9 249H88M273 250H356M201 249h29','#faffeb',3)
  const weed = flat('#219990','M0 0C-41-24-12-64-32-99C5-80-22-36 3-25C15-56-7-99 19-130C11-86 43-62 13-14Q33-20 34-63Q58-37 20 0Z')+
    line('M5-5Q21-37 14-74M-4-9Q-19-28-19-53','#6ad5ae',4)
  const rock = (x,y,s) => at(x,y,s,flat('#4286a6','M-36 0Q-35-29-4-30Q24-33 36 0Z')+
    flat('#73b1c0','M-34-5Q-28-33 1-30Q15-29 21-17Q-9-22-16-5Z'))
  const shell = at(90,641,.8,p('#ffd4a8','M-5 0Q-34-18-20-23Q-17-36-7-31Q1-43 8-31Q22-34 21-22Q32-15 6 0Z','#477d99',2.8)+line('M-7-6L-17-21M0-7V-28M6-6L15-21','#ed977a',3))
  const lake = wash(255,412,[107,236,230],[24,119,189])+
    '<g opacity=".15">'+flat('white','M55 255H102L0 551V368ZM123 255H144L23 594ZM289 255H363L146 636Z')+'</g>'+
    flat('#3899ae','M0 577Q58 561 147 614T375 565V667H0Z')+
    at(31,627,1.03,weed)+at(344,613,1.19,weed)+at(298,625,.62,weed)+
    rock(39,627,1.6)+rock(325,634,1.3)+rock(279,641,.74)+
    flat('#8dd2cf','M0 611C78 635 152 652 197 652S310 619 375 614V667H0Z')+
    flat('#bee6d7','M0 627Q142 674 228 660T375 626V667H0Z')+shell+
    o(56,648,13,5,'#72b4be')+o(315,648,9,4,'#73bbbf')+o(331,641,5,3,'#eff7d8')+
    '<g opacity=".65">'+[[44,432,6],[53,417,3],[137,548,7],[131,528,4],[145,518,2],[316,313,5],[325,301,3],[257,568,5],[267,554,3],[209,392,4]].map(([x,y,r])=>
      o(x,y,r,r,'none','#d4ffff',1.6)+o(x-r*.3,y-r*.4,r*.24,r*.24,'white')).join('')+'</g>'
  const pier = flat('#67d6da','M0 255H375V667H0Z')+
    line('M20 271h45M294 264h50M269 285h28M54 294h31','#d0fff4',4)+
    pair(flat('#80c569','M0 269Q40 300 66 297L103 667H0Z')+
      flat('#b3df76','M0 280Q30 306 70 314L108 667H0Z')+
      line('M18 327l-7-14M20 327l9-13M43 306l-2-10','#559d62',4),375)+
    p('#f1b575','M64 302H311L510 670H-135Z','#98604d',4)+
    [304,344,418,511,627].map((y,i)=>{
      const x=64-(y-302)*.54
      return line(`M${x} ${y}H${375-x}`,'#b97350',4)+line(`M${x} ${y+4}H${375-x}`,'#ffd898',3)+
        line(`M${x+32} ${y+14}q28 4 55 0m75 5h35`,'#de975f',2.6)+
        pair(o(x+13,y+11,3,2,'#a46449'),375)
    }).join('')+
    o(187,332,62,9,'#ce8556')+repeat(5,i=>o(61+63*i,410,24,5,'#cb8055'))
  const bg = body => svg(375,667,'<g stroke="none">'+sky+body+'</g>')
  const wave = svg(375,30,'<g opacity=".64">'+flat('#6ce9e3','M0 6Q16 0 32 6'+ 't32 0'.repeat(11)+'V26Q368 20 352 24'+'t-32 0'.repeat(11)+'Z')+
    line('M0 6Q16 0 32 6'+'t32 0'.repeat(11),'#f8ffff',3)+line('M25 16h28M88 13h19M148 18h52M255 14h31M314 17h38','#bbfff6',3)+'</g>')

  const boat = svg(150,75,
    p('#bb643d','M4 10Q65 23 146 5Q136 66 109 72H40Q12 68 4 10Z')+
    flat('#ed9651','M9 19Q78 35 141 15Q133 47 115 57Q75 64 29 56Q13 43 9 19Z')+
    line('M14 36Q76 49 136 32M25 56Q74 66 124 53','#8a4838',2.8)+
    line('M24 29l21 3M78 34l29-3M42 49q26 4 45 1','#ffcd79',3)+
    p('#ffcb72','M3 8Q4 5 10 7Q72 21 143 3Q149 2 147 12Q146 16 141 17Q73 34 7 20Q1 19 3 8Z')+
    line('M11 11Q68 24 139 8','#fff2ac',2.6)+
    pair(o(26,16,2.6,2.6,ink),150)+
    o(75,42,18,18,'#fff4d9',ink,3)+
    line('M64 33Q68 28 74 28M89 40Q90 46 86 50M66 53Q61 49 61 43','#ff654c',7)+
    o(75,42,8,8,'#b26241',ink,3))
  const bucket = svg(50,46,
    p('#42bcce','M4 10L9 39Q24 48 41 39L46 10Z')+
    flat('#86f1ed','M8 16L12 37Q15 39 19 39L17 18Z')+
    line('M9 30Q25 37 41 30','#237b97',3)+
    o(25,10,22,7.5,'#c7ffff',ink)+o(25,10,16,4,'#317599')+
    line('M6 18Q25 42 44 18',ink,3)+o(25,27,7,3,'#ffbf48',ink,2.5))
  const rod = svg(100,90,line('M4 86Q55 14 96 4',ink,6.5)+
    line('M4 86Q55 14 96 4','#ffcd5b',2.6)+line('M5 85L17 69',ink,9)+
    line('M5 85L17 69','#ec8050',4)+line('M43 37l3 3M70 15l2 3',ink,3)+o(96,4,2.4,2.4,'#ff674d',ink,2),3.6,' preserveAspectRatio="none"')
  const animals = {
    neko:['#ffa94b','#fff4d8','#28b8af'],
    kuma:['#c68254','#ffe0ad','#f65f56'],
    penguin:['#38557a','#fffdf1','#58a5f4']
  }
  function angler(id,up) {
    const [fur,muzzle,vest] = animals[id], cat=id==='neko', bear=id==='kuma'
    const foot = cat||bear?fur:'#ffaf38'
    const arms = up ? pair(p(fur,'M42 83Q27 77 19 61C11 48-2 57 5 73Q13 94 36 99Z')) :
      p(fur,'M60 81Q82 83 101 69C114 61 123 77 109 85L68 99Z')
    const body = arms+p(vest,'M27 110Q27 64 59 63Q90 63 92 110Q89 124 60 124Q30 124 27 110Z')+
      flat('#fff5cf','M50 76H70L64 112H56Z')+
      line('M39 99h9M72 99h9','#ffe473',5)+
      line('M60 85v29',ink,2.6)+
      (up?pair(o(41,118,15,10,foot,ink)):o(78,117,16,11,foot,ink)+o(45,117,15,11,foot,ink))
    const ears = cat ? pair(p(fur,'M19 40L23 10Q25 3 31 8L51 26Z')+flat('#ff9282','M26 31L28 15L40 26Z')) :
      bear ? pair(o(32,22,15,15,fur,ink)+o(32,22,8,8,'#905139')) : ''
    const face = p(fur,'M18 50C18 25 37 17 60 17S102 26 102 50C106 73 84 81 60 81S14 73 18 50Z')+
      (cat ? flat(muzzle,'M29 65Q36 51 50 59Q60 65 70 59Q87 51 93 65Q88 79 60 79Q36 79 29 65Z')+
        line('M52 32l2 7M63 32v8M74 32l-2 6','#d97033',4)+
        pair(line('M25 58l-13-3M26 64l-12 4',ink,2.6)) :
      bear ? o(up?60:71,63,18,13,muzzle) :
        flat(muzzle,'M25 55C25 31 49 26 61 43C76 25 96 35 97 55Q99 78 60 78Q23 78 25 55Z'))
    const x = up?60:70
    const expression = blush(x-21,62)+blush(x+21,62)+
      (up ? pair(line('M40 53q5-10 11 0',ink,4)) : eye(56,51)+eye(84,51))+
      (cat||bear ? o(x,59,cat?4:6,cat?3:4,ink)+
        (up?p('#ff7770','M51 64Q60 67 69 64Q67 75 60 75Q53 75 51 64Z',ink,2.5):
          line('M61 64q4 6 9-1q5 7 10 0',ink,2.6)) :
        p('#ffb537',`M${x-11} 61q11-12 23 0q-11 16-23 0Z`,ink,2.8)+line(`M${x-7} 62q7 3 15 0`,ink,2))
    const hat = p('#ffda72','M35 24Q36 2 59 2Q83 2 85 24Z')+
      p('#ff6952','M36 16Q60 19 84 16L85 25H35Z',ink,2.5)+
      p('#ffe18a','M16 24Q60 18 104 24Q112 26 106 31Q61 38 14 31Q8 26 16 24Z')+
      line('M45 11l4-2M56 8h6M23 27h12','#fff6bf',3)
    return svg(120,130,body+at(up?0:-8,0,1,ears+face+expression+hat)+
      (up?'':p(fur,'M50 84Q55 77 65 82Q79 87 95 74C107 65 115 81 103 89Q73 106 52 96Q46 92 50 84Z')))
  }

  const catchSvg = body => svg(100,80,body,4)
  const smile = line('M6 40Q12 49 19 41',ink,3.4)
  const profile = eye(22,31)+blush(26,43)+smile
  function fish(red) {
    const body=red?'#ff7865':'#54baff', fin=red?'#f14e51':'#377ae2'
    return catchSvg(
      p(fin,red?'M28 22Q34 3 46 7Q61 8 67 27L52 59Q47 79 34 69L26 54Z':
        'M28 22Q36 5 63 6L56 23L67 58L48 73L30 56Z')+
      p(fin,red?'M65 40C82 16 99 14 95 31L91 40C104 64 87 69 65 40Z':
        'M64 40L92 17Q98 14 96 23L91 40L96 57Q98 66 91 62Z')+
      p(body,'M5 40C5 14 40 5 62 24Q70 31 76 40C57 79 6 72 5 40Z')+
      flat(cream,'M11 51Q31 60 68 48Q53 67 30 62Q17 60 11 51Z')+
      (red?line('M38 18l-2 9M51 22l-4 8M62 28l-4 6','#ffbf78',5):
        line('M35 21Q40 32 36 42M53 25l-2 7M63 33l-2 5','#b0f6ff',5))+
      p(red?'#ffbc55':'#8cefff','M40 41Q62 31 54 47Q48 55 40 48',ink,3)+
      line('M17 24l6-3','white',3)+profile)
  }
  const fugu = catchSvg(
    p('#ffad32','M67 40Q94 16 96 35Q92 41 96 47Q94 64 67 40Z')+
    p('#ffda4d','M6 40Q6 30 14 22L12 12L24 15L33 11L39 3L46 10L58 13L68 9L69 20Q79 28 79 40Q79 51 70 59L69 70L57 67Q43 74 29 68L20 71L19 62Q6 54 6 40Z')+
    flat('#fff7d5','M9 46Q43 55 76 41Q73 59 57 64Q24 77 9 46Z')+
    o(39,21,4,4,'#d88339')+o(54,27,5,5,'#d88339')+o(66,35,3,3,'#d88339')+
    p('#ffac39','M41 40Q58 32 57 43Q54 54 42 48',ink,3)+profile)
  const octopus = catchSvg(
    p('#ff686c','M14 44C5 20 25 3 48 4C77 4 90 27 78 48Q85 56 88 45C91 38 101 44 96 55Q90 68 75 62C83 75 65 80 57 64C57 81 37 80 39 64C28 82 12 72 21 61C4 69 0 53 9 51Q18 52 14 44Z')+
    line('M26 17q6-5 14-5','#ffb4ae',5)+
    o(71,23,4,4,'#ffada1')+o(76,32,2.5,2.5,'#ffada1')+
    eye(23,30)+eye(49,30)+blush(55,42)+
    p('#ffac83','M23 38C17 28 3 30 4 41C5 52 19 52 23 45',ink,3)+smile)
  const crab = catchSvg(
    pair(line('M30 47L13 54L6 62M31 52L18 62L15 69M38 57L31 72',ink,5),100)+
    p('#ff5944','M19 36C4 32 0 18 6 8L15 18L20 5Q33 14 25 28L32 37Z')+
    p('#ff5944','M68 40L77 31Q67 17 78 6L84 20L95 9Q102 33 82 39L76 49Z')+
    p('#ff8648','M5 41Q7 29 31 29H60Q82 31 82 45Q81 65 45 65Q8 65 5 41Z')+
    o(32,24,9,11,cream,ink,3)+eye(30,24)+o(55,24,9,11,cream,ink,3)+eye(53,24)+
    blush(32,44)+blush(60,44)+smile)
  const turtle = catchSvg(
    p('#7cd673','M76 48L97 41L85 55Q94 67 83 69L62 56L45 54Q38 74 25 69Q19 65 30 50Z')+
    p('#28b990','M28 49C30 1 83 0 89 48Z')+
    line('M38 24L53 29L68 21L79 24M53 29L55 44M68 21L65 15','#196861',3)+
    p('#ffe17c','M26 44Q52 48 89 43Q95 46 87 53Q58 65 28 54Z')+
    p('#a6e56d','M5 39C4 15 38 12 42 34Q43 43 48 48C41 59 7 61 5 39Z')+
    profile+line('M49 55Q66 48 68 65Q65 77 50 62','#293953',4)+
    flat('#7cd673','M50 56Q64 51 66 65Q63 73 50 60Z'))
  const squid = catchSvg(
    p('#b88af2','M28 39Q19 35 27 27L55 5Q61 2 68 8L90 30Q97 40 84 42Z')+
    p('#fff5ff','M14 40Q22 21 56 15Q79 17 82 39Q85 53 92 48C99 44 101 60 87 61L77 58C87 73 70 78 63 61C65 80 46 80 47 62C38 79 24 71 31 60C14 72 6 58 15 53L9 51Q1 45 6 38Z')+
    line('M47 23l9-2M66 24l4 3','#d6aff6',4)+eye(26,34)+eye(51,34)+blush(53,46)+smile)
  const boot = catchSvg(
    p('#ffcb35','M41 12H86V66Q85 74 76 74H15Q2 74 5 59Q7 40 39 43Z')+
    flat('#ffa32a','M73 18H84V65H11Q52 60 70 51Z')+
    p('#34bfbd','M6 62H86V71Q86 75 80 75H57L54 71H44L40 75H13Q3 75 6 62Z')+
    p('#ff7b4e','M40 6H86Q91 6 91 12V19Q91 22 85 22H40Q35 22 35 16V11Q35 6 40 6Z')+
    line('M15 54q4-5 13-5M49 31v6M44 13h19','#fff7bc',4)+
    o(65,39,9,9,cream)+o(65,39,5,5,'#ff8052'))
  window.ART = Object.assign(window.ART || {}, {
    'tsuri/bg':bg(lake), 'tsuri/bg_goal':bg(pier), 'tsuri/nami':wave,
    'tsuri/fune':boat, 'tsuri/oke':bucket, 'tsuri/sao':rod,
    'tsuri/neko':angler('neko',false), 'tsuri/neko_a':angler('neko',true),
    'tsuri/kuma':angler('kuma',false), 'tsuri/kuma_a':angler('kuma',true),
    'tsuri/penguin':angler('penguin',false), 'tsuri/penguin_a':angler('penguin',true),
    'tsuri/m_aka':fish(true), 'tsuri/m_ao':fish(false), 'tsuri/m_fugu':fugu,
    'tsuri/m_tako':octopus, 'tsuri/m_kani':crab, 'tsuri/m_kame':turtle,
    'tsuri/m_ika':squid, 'tsuri/m_naga':boot
  })
})()


;(() => {
  const ink = '#293953'
  const path = (fill,d,w=3.6) => `<path fill="${fill}" d="${d}" stroke="${w?ink:'none'}" stroke-width="${w}"/>`
  const shine = (d,c='#fff7df',w=3.5) => `<path fill="none" d="${d}" stroke="${c}" stroke-width="${w}"/>`
  const oval = (x,y,a,b,c,w=0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${w?ink:'none'}" stroke-width="${w}"/>`
  const item = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80"><g stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`

  // 元絵のほおと帽子の間だけを差し替え、さおを握る前脚もそのまま残す。
  const wideEye = x => oval(x,51,8,8,'white',2.6)+oval(x+1,52,3,3,ink)+oval(x,51,1,1,'white')
  function startled(id) {
    const base = window.ART['tsuri/'+id]
    const eyes = base.indexOf('<ellipse cx="56" cy="51"')
    const hat = base.indexOf('<path fill="#ffda72"')
    const mouth = id==='penguin'
      ? path('#ffb537','M59 62Q70 51 81 62Q80 75 70 76Q60 75 59 62Z',2.7)+oval(70,66,6,5,'#932f43')
      : oval(70,59,id==='neko'?4:6,3,ink)+oval(70,69,7,6.5,'#932f43',2.6)
    return base.slice(0,eyes)+wideEye(56)+wideEye(84)+
      shine('M47 42Q53 42 58 37M82 37Q87 42 93 42',ink,3.3)+
      mouth+oval(70,id==='penguin'?68:71,4,2.4,'#ff8881')+
      path('#60d6ff','M32 35C30 40 24 46 24 51C24 61 40 61 40 51Q40 45 32 35Z',2.6)+
      shine('M29 48l-1 4','white',2.6)+base.slice(hat)
  }

  const can = item(`<g transform="rotate(24 50 40)">`+
    path('#ff6656','M24 15L76 15L77 28L65 38L76 48L75 64Q52 76 25 64L23 53L34 43L24 34Z')+
    path('#d9434b','M74 23L62 38L72 49L71 63Q59 68 46 67L58 51L43 42L62 30Z',0)+
    path('#ffcf48','M25 29Q42 37 58 32L46 41L62 49Q47 54 30 47L34 43L25 34Z',0)+
    shine('M25 35L35 43L48 43M76 28L64 38L55 40M64 38L75 48',ink,3)+
    path('#acc7d7','M24 61Q50 70 76 61Q80 65 74 69Q50 78 26 69Q20 66 24 61Z')+
    oval(50,15,28,10,'#d7edf3',3.6)+oval(60,15,10,4.8,ink)+oval(42,15,7,3.5,'#f5ffff',2.4)+
    shine('M31 26l1 5M31 54l3-3M32 13l3-1')+'</g>')

  const tire = item(`<g transform="rotate(-18 50 40)">`+
    `<path fill="#455670" fill-rule="evenodd" d="M10 40C10 18 24 5 43 5H57C76 5 90 19 90 40S76 75 57 75H43C24 75 10 61 10 40Z M40 40C40 28 48 21 57 21S74 28 74 40S66 59 57 59S40 52 40 40Z"/>`+
    shine('M33 8l15 3M21 17l16 4M13 28l15 4M11 41l15 3M15 55l15 2M23 66l15 1',ink,3.4)+
    `<path fill="#657894" fill-rule="evenodd" d="M26 40a31 35 0 1 0 62 0a31 35 0 1 0-62 0 M42 40a15 18 0 1 0 30 0a15 18 0 1 0-30 0"/>`+
    path('#394861','M52 23C66 29 66 51 52 57C78 65 79 15 52 23Z',3)+
    shine('M34 31Q38 18 50 14M56 13h3','#b3c7d9',4)+
    shine('M77 49Q73 61 62 65','#435570',3)+shine('M83 32l-6 3 3 5-4 2',ink,2.5)+'</g>')

  const kettle = item(
    path('none','M35 38C26-2 85-7 79 40',11)+
    shine('M35 38C26-2 85-7 79 40','#a56042',4)+
    shine('M39 19Q44 9 58 9',ink,12)+shine('M39 19Q44 9 58 9','#ff8654',5)+
    path('#ffc145','M42 46Q25 47 20 29L7 35Q13 64 39 66Z')+
    path('#e8972b','M15 41Q21 55 34 55L36 63Q21 61 15 41Z',0)+
    oval(13,31,10,4.5,'#854b39',3)+
    path('#ffca47','M39 35Q27 43 27 57Q27 73 43 74H73Q91 74 90 57L79 51L87 46Q84 39 75 35Z')+
    path('#f49a30','M77 39L72 52L84 59Q76 70 32 65Q35 73 48 72H73Q88 72 88 58L77 51L85 46Z',0)+
    shine('M86 46L77 51L68 50M77 51L89 57',ink,3)+
    oval(57,25,7,6,'#ff7852',3)+
    path('#ffad31','M34 36Q37 27 57 27Q77 27 80 36Q57 41 34 36Z')+
    shine('M37 55Q38 48 44 45M45 32l7-1M18 40l3 5'))

  window.ART = Object.assign(window.ART || {}, {
    'tsuri/neko_b':startled('neko'), 'tsuri/kuma_b':startled('kuma'),
    'tsuri/penguin_b':startled('penguin'),
    'tsuri/m_kan':can, 'tsuri/m_taiya':tire, 'tsuri/m_yakan':kettle
  })
})()
