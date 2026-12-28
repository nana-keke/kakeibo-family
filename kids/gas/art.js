(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,c='none',s=ink,w=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const box = (x,y,w,h,r,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const dot = (x,y,r,c,s='none',ry=r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b) => `<g transform="translate(${x} ${y})">${b}</g>`
  const white = '#fffef6', glass = '#b9edfa'
  const cloud = dot(0,0,33,white,'none',9)+dot(-9,-7,13,white)+dot(9,-4,10,white)
  const tree = box(-5,-55,10,55,4,'#ceac83','none')+dot(0,-58,27,'#90d99a','none',39)+dot(-9,-69,14,'#b4eaa0','none',19)
  const sky = box(0,0,375,667,0,'#91defa','none')+at(92,47,cloud)+at(290,69,cloud)
  const ground = box(0,330,375,337,0,'#ffebbf','none')+path('M0 364H375M0 532H375','none','#f4d9a7',3)
  const road = y => at(0,y,box(0,0,375,60,0,'#a7b9cb','none')+`<path d="M0 30H375" stroke="white" stroke-width="6" stroke-dasharray="36 24"/>`)
  const shop = box(63,253,249,77,4,'#fff6dc','none')+
    [79,137,195,253].map(x=>box(x,280,43,50,3,'#b7e5ee','none')).join('')+
    box(54,252,267,19,8,'#f7b397','none')+at(34,332,tree)+at(340,332,tree)
  const roof = [46,305].map(x=>box(x,117,24,213,2,'#ccdce0','none')+box(x,117,15,213,2,white,'none')).join('')+
    box(-9,79,393,51,12,'#ff896f','none')+box(-9,92,393,10,0,'#ffdf75','none')+box(-9,118,393,12,0,'#d97062','none')
  const coast = box(0,250,375,120,0,'#57cddd','none')+
    path('M0 260Q50 191 101 260M280 260Q336 179 375 241V260Z','#85cea5','none')+
    path('M42 290h52m15 15h24m112-22h51m-22 29h56','none','#aff5f4',5)+
    box(0,337,375,330,0,'#aeeb99','none')+box(0,352,375,142,0,'#a7b9cb','none')+road(441)
  const art = {
    'gas/bg':svg(375,667,sky+shop+roof+ground+road(560)),
    'gas/bg_goal':svg(375,667,sky+dot(188,126,44,'#ffed88')+at(162,157,cloud)+coast)
  }
  const star = path('M0 -10Q2 -2 8 0Q2 2 0 10Q-2 2 -8 0Q-2 -2 0 -10','#fff082','#e69432',2)
  function face(state) {
    const eye = state===0 ? path('M-6 1Q0 5 6 0') :
      state===1 ? path('M-6 1Q0 -8 6 1') : dot(0,0,6,ink,'none',7)+dot(-2,-2,2,white)
    const mouth = [
      path('M-5 11Q0 8 5 11','none',ink,3),
      dot(0,10,4,'#a84448',ink,5),
      path('M-9 7Q0 9 9 7Q7 24 0 21Q-7 21 -9 7Z','#943d51',ink,3)+dot(0,16,5,'#ff9290','none',2.6)
    ][state]
    return dot(-19,10,7,'#ff958b','none',4)+dot(19,10,7,'#ff958b','none',4)+at(-13,0,eye)+at(13,0,eye)+mouth
  }
  const wheel = dot(0,0,23,'#46546b',ink)+dot(0,0,12,white,ink)+dot(0,0,5,'#a8bed1')
  const pane = (x,y,w,h) => box(x,y,w,h,7,glass)+path(`M${x+7} ${y+h-9}l${h-17} -${h-17}`,'none','#eaffff',4)
  const cars = {
    aka:['#ff615d',path('M22 68Q35 8 78 8H102Q137 8 153 68Z','#ff615d')+
      path('M40 58Q51 21 77 21H82V58Z M94 21H103Q125 21 135 58H94Z',glass)],
    ao:['#419ff5',box(5,9,92,88,12,'#80cdfa')+box(14,18,74,58,7,'#ccefff','none')+
      path('M30 31V63M51 31V63M72 31V63','none','#91d6fc',5)+
      path('M101 78V21Q101 10 113 10H140Q155 10 162 29L172 78Z','#419ff5')+pane(112,22,36,35)],
    kiiro:['#ffc735',box(5,5,169,92,19,'#ffc735')+box(68,3,50,13,6,'#fff3ad')+
      [14,51,88,125].map(x=>pane(x,22,31,35)).join('')],
    midori:['#59c884',box(3,42,25,59,10,'#48586d')+
      path('M27 75L34 25Q35 14 48 14H126L148 68Z','#59c884')+
      pane(44,25,34,32)+path('M89 25H119L132 57H89Z',glass)+box(26,7,109,14,7,'#ffdb88')]
  }
  for (const [name,[color,top]] of Object.entries(cars)) {
    const body = top+path('M7 86Q7 66 29 66H151Q195 66 196 93Q198 115 174 115H24Q5 115 7 86Z',color)+
      box(11,90,175,18,8,'#fff1c5','none')+box(5,79,13,15,5,'#ff9577')+
      box(57,74,18,5,2.5,white,'none')+at(44,111,wheel)+at(151,111,wheel)+
      dot(165,60,10,white,ink)+dot(165,60,5,'#798ba3')
    for (const [state,suffix] of ['', '_n', '_a'].entries()) {
      const sparkles = state===2 ? at(18,23,star)+at(181,29,star) : ''
      art['gas/'+name+suffix] = svg(200,140,body+at(111,81,face(state))+sparkles)
    }
  }
  art['gas/ki'] = svg(96,200,
    box(14,60,74,129,12,'#ee6355')+box(5,5,87,97,19,'#ff7964')+
    box(12,12,73,80,14,'#fff6de','none')+at(55,40,face(2))+
    box(39,110,42,37,7,ink)+box(44,115,32,20,3,'#91eddf','none')+
    path('M50 128l6 -6','none',white,3)+dot(50,141,2,'#ffde71')+dot(58,141,2,'#71e4b1')+
    box(6,178,87,16,6,'#8395ad')+dot(10,60,7,'#73869b',ink)+box(5,104,23,43,7,'#485972'))
  art['gas/nozzle'] = svg(70,60,
    path('M4 29L19 15H38V26H23L10 37Z','#cadce8')+
    path('M31 23L38 51Q40 57 48 55L61 49L53 22Z','#ffcb42')+
    path('M39 29L44 46L52 43L47 29Z',white,ink,3)+
    path('M27 12Q27 5 35 5H50Q61 5 63 16L67 29Q68 35 60 36L32 30Q25 29 26 22Z','#ffba32')+
    path('M34 13H48','none','#fff6b3',5)+path('M52 36L62 32L67 48L56 54Z','#637892'))
  window.ART = Object.assign(window.ART || {}, art)
})()
