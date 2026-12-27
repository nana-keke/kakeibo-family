(() => {
  const ink = '#293953', cream = '#fff1bd', gold = '#ffca50'
  const svg = (w,h,body,line=3) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const dot = (x,y,r,c,s) => oval(x,y,r,r,c,s)
  const mirror = body => body+`<g transform="translate(110 0) scale(-1 1)">${body}</g>`
  const ring = (x,y,r,n,draw) => Array.from({length:n},(_,i)=>{
    const t=i*2*Math.PI/n
    return draw(x+r*Math.sin(t),y-r*Math.cos(t),i)
  }).join('')
  const lanterns = path('M-5 93 Q187 125 380 93') +
    Array.from({length:9},(_,i)=>{
      const x=7+45*i,y=119+6*Math.sin(i*Math.PI/8)
      return `<g transform="translate(${x} ${y})" stroke-width="2.5">`+
        path('M-8 -22H8V22H-8Z','#684052')+oval(0,0,16,19,i%2?gold:'#ff6657',ink)+
        path('M-14 -8Q0 -4 14 -8M-14 8Q0 12 14 8','#ffffff30')+oval(-7,-4,3,7,'#fff5c6')+'</g>'
    }).join('')
  const fire = (x,y,r,c) => ring(x,y,r,16,(a,b,i)=>
    `<path d="M${(a+x)/2} ${(b+y)/2}L${a} ${b}" stroke="${i%2?cream:c}" stroke-width="5"/>`+
    dot(a+(a-x)*.19,b+(b-y)*.19,3,c))+dot(x,y,8,cream)
  function scene(goal){
    const floor=goal?388:560
    const sky=Array.from({length:90},(_,i)=>`<rect y="${i*7}" width="375" height="8" fill="rgb(${Math.min(255,116+i*3)},${100+i},${180-i})" stroke="none"/>`).join('')
    return svg(375,667,sky+
      path(`M-10 ${floor}v-82q28 -43 62 -18q21 -44 70 -8q63 -54 116 0q42 -38 78 1q36 -28 74 6v101Z`,'#628887')+
      path(`M-5 ${floor}H380V680H-5Z`,'#ffda99')+
      [32,71,156,220].map((dy,i)=>oval(i%2?307:60,floor+dy,36,5,'#f5bd82')).join('')+
      (goal?fire(108,202,68,gold)+fire(269,152,61,'#ff9ba2')+fire(215,259,29,'#93ffef')+
        [84,187,290].map(x=>oval(x,420,44,8,'#e9af7c')).join(''):
        path('M87 313H287L308 565H66Z','#aa5545')+
        path('M92 339H282L299 552H75Z','#ff7060')+
        path('M124 339H156L151 552H112ZM218 339H250L262 552H223Z',cream)+
        path('M61 301H313V331H61Z','#ce6842')+path('M54 297H320V311H54Z','#ffbd68')+
        oval(187,304,58,5,'#cb8456')+oval(187,580,122,16,'#edb67d'))+lanterns)
  }
  const art={'taiko/bg':scene(false),'taiko/bg_goal':scene(true)}
  art['taiko/taiko']=svg(250,250,dot(125,125,123,'#983e38',ink)+dot(125,122,118,'#e65c38',ink)+
    dot(125,125,92,cream,ink)+path('M52 94Q72 48 122 47').replace('<path','<path stroke="#fffdf0" stroke-width="10"')+
    ring(125,125,106,24,(x,y)=>dot(x,y,6.6,gold,ink)+dot(x-1.5,y-2,2.3,'#fffbd0')),4)
  art['taiko/ko_taiko']=svg(90,70,path('M4 17L9 53C11 70 79 70 81 53L86 17Z','#dc4936')+
    path('M10 50Q45 67 80 50L81 56Q45 76 9 56Z',gold)+oval(45,17,41,14,cream,ink)+
    [15,29,45,61,75].map(x=>dot(x,41-0.006*(x-45)**2,3.3,gold,ink)).join(''),2.6)
  function child(id,pose){
    const rabbit=id==='usagi', raccoon=id==='tanuki', happy=pose==='_a'
    const fur=rabbit?'#fff8ee':raccoon?'#c78a60':'#edb051'
    const coat=rabbit?'#f45c75':raccoon?'#26bcb2':'#5489ed'
    const hand=happy?37:pose?69:65
    const stick=happy?'M14 37L7 10':pose?'M14 69L35 83':'M14 65L7 36'
    return svg(110,120,mirror(oval(38,108,13,7,fur,ink))+
      path('M32 62Q55 54 78 62L87 102Q55 110 23 102Z',coat)+
      path('M39 65L57 97M71 65L52 101','none').replace('<path','<path stroke="#fff6ce" stroke-width="7"')+
      path('M26 90Q55 95 84 90V99Q55 104 26 99Z',ink)+
      mirror(rabbit?oval(41,20,9,18,fur,ink)+oval(41,17,4,11,'#ffaca1'):
        dot(30,24,12,fur,ink)+dot(30,24,7,raccoon?'#67424a':'#f48b62'))+
      oval(55,rabbit?46:42,37,rabbit?27:31,fur,ink)+
      (raccoon?mirror(oval(40,45,14,11,'#67424a')):'')+
      oval(55,57,18,13,'#fff1d7')+
      mirror(oval(30,55,7,4,'#ff9186')+(happy?path('M34 46Q40 36 46 46'):dot(40,44,5,ink)+dot(39,42,1.7,'white')))+
      oval(55,52,4,3,ink)+path(happy?'M46 57Q55 60 64 57Q55 76 46 57Z':'M48 58Q55 66 62 58',happy?'#ff7368':'none')+
      path('M20 28Q54 16 90 28L87 35Q55 25 23 35Z','#fffdf1')+
      mirror(path('M29 26L35 32M43 23L49 30').replace('<path','<path stroke="#ee5046"'))+
      mirror(path(`M26 73L15 ${hand-10}L5 ${hand+5}L24 86Z`,coat)+
        `<path d="${stick}" stroke-width="10"/><path d="${stick}" stroke="#ffce7c" stroke-width="5"/>`+
        dot(14,hand,7,fur,ink)),2.8)
  }
  for(const id of ['tanuki','usagi','kuma']){
    for(const pose of ['','_d','_a']) art['taiko/'+id+pose]=child(id,pose)
  }
  art['taiko/bachi']=svg(30,130,path('M5 14C5 -1 25 -1 25 14L22 120C22 130 8 130 8 120Z','#ffc371')+
    path('M10 14L11 65').replace('<path','<path stroke="#fff1b4"')+path('M9 95H21L22 120Q15 134 8 120Z','#ed5942'),3)
  for(const rim of [false,true]){
    const color=rim?'#368fee':'#f35040'
    art['taiko/onpu_'+(rim?'k':'d')]=svg(44,44,dot(22,22,20,color,ink)+
      dot(22,22,15,'#fff7de')+dot(22,22,13,rim?color:cream,ink)+
      (rim?dot(22,22,7,cream,ink)+ring(22,22,10,8,(x,y)=>dot(x,y,1.3,gold)):dot(18,17,3,'white')),2)
  }
  window.ART=Object.assign(window.ART||{},art)
})()

