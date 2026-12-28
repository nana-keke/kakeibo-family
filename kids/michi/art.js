(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3.4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const dot = (x,y,r,c,s) => oval(x,y,r,r,c,s)
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const both = b => b+`<g transform="translate(80 0) scale(-1 1)">${b}</g>`
  const flower = (x,y,k,c) => at(x,y,k,[0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${dot(0,-4,3.4,c)}</g>`).join('')+dot(0,0,2.7,'#ffb942'))
  const tree = (x,y,k) => at(x,y,k,oval(0,15,28,10,'#acd98d')+
    path('M-5 14V-12H5V14Z','#cf9766','#ab885e')+
    path('M-24 -16C-32 -32 -15 -51 1 -49C24 -49 34 -17 19 -9Q0 1 -18 -9Z','#75c78a','#60ae78')+
    oval(-9,-34,9,6,'#a3e598')+dot(10,-22,4,'#ffcb64'))
  const field = [[15,172,1],[362,314,.86],[9,477,.82],[343,605,1],[87,67,.65]].map(t=>tree(...t)).join('')+
    [[44,196],[314,372],[69,438],[282,614],[209,129],[122,220],[33,596],[316,94],[235,324]].map(([x,y],i)=>
      at(x,y,1,path('M-6 -4L-2 1M3 1L6 -6','none','#93cf80')+flower(12,5,.68,i%2?'#fffdf0':'#ffb3a3'))).join('')
  const pond = oval(187,400,68,42,'#f7e5b6')+oval(187,400,62,36,'#8dddeb','#66c5d9')+
    path('M144 389q9 -9 25 -9M203 420q11 0 17 -5','none','#d8fafa')+
    oval(153,416,11,5,'#77c987')+flower(154,413,.7,'#fff6fb')+
    oval(232,371,9,5,'#b9bcaa')+oval(243,376,6,4,'#ded9bf')+
    path('M126 390l-6 -12M127 390l2 -15M130 390l7 -10','none','#74bb77')
  const park = path('M0 0H375V667H0Z','#bceaf7','none')+
    oval(176,123,61,13,'#fff')+dot(157,115,24,'#fff')+dot(192,117,17,'#fff')+
    path('M0 242Q77 145 200 228Q306 153 375 208V667H0Z','#a2da90','none')+
    path('M0 272Q175 226 375 264V667H0Z','#cef0a7','none')+
    path('M0 347Q186 314 375 347V667H0Z','#ffe7b9','none')+
    tree(61,277,1.65)+tree(316,261,1.85)+tree(363,287,1.2)+
    path('M120 261V194H161V261M128 209H153M128 228H153M128 245H153','none','#a57960')+
    path('M109 195L140 165L172 195Z','#ff926f','#c97560')+
    path('M161 202C201 202 191 249 242 249V262C177 262 190 216 161 216Z','#ffc94e','#dc9946')+
    [26,83,259,294,351].map(x=>flower(x,298,1,'#fffaf0')).join('')+oval(187,419,138,12,'#ebca97')
  const art = {
    'michi/bg':svg(375,667,path('M0 0H375V667H0Z','#cef0aa','none')+field+pond,2.5),
    'michi/bg_goal':svg(375,667,park,3),
    'michi/wa':svg(90,30,oval(45,15,39,10,'#acd783','#77b967')+
      Array.from({length:12},(_,i)=>flower(45+38*Math.cos(i*Math.PI/6),15+9*Math.sin(i*Math.PI/6),.76,['#fffdf2','#ff9892','#ffde59'][i%3])).join(''))
  }
  const face = both(dot(29,40,4,ink)+dot(28,39,1.25,'white')+oval(20,49,5,3,'#ff9289'))
  const smile = path('M34 49Q40 57 46 49')
  const animals = {
    usagi:['#fffaf1',both(oval(27,22,9,19,'#fffaf1',ink)+oval(27,21,4,13,'#ffb6bd')),smile],
    buta:['#ffafba',both(path('M13 33Q5 1 32 19Z','#ff879d')),oval(40,50,10,7,'#ff859a',ink)+both(dot(36,50,1.7,ink))],
    zou:['#9dcaf6',both(oval(17,39,14,21,'#90b8ed',ink)+oval(15,39,8,13,'#c7dcff')),path('M34 47V57C34 73 55 69 53 56Q50 51 46 56V47','#9dcaf6')],
    hiyoko:['#ffdf57',path('M31 20Q20 5 39 13Q50 1 48 21','#ffdf57'),path('M30 48Q40 41 50 48Q40 62 30 48Z','#ff9b39')],
    neko:['#ffba64',both(path('M12 36L14 10Q16 5 33 22Z','#ffba64')),both(path('M40 51Q35 56 32 51'))+dot(40,48,3,ink)+both(path('M15 48L7 46M15 53L8 55'))]
  }
  for(const [name,[fur,ears,mouth]] of Object.entries(animals)){
    for(const happy of [false,true]){
      const feet = both(oval(28,79,10,6,name==='hiyoko'?'#ff9837':fur,ink))
      const arms = both(path(happy?'M23 60C10 43 -4 54 8 66Q15 74 24 71':'M23 58C3 63 10 85 24 71',fur))
      art['michi/'+name+(happy?'_a':'')] = svg(80,90,feet+arms+oval(40,65,21,16,fur,ink)+
        oval(40,70,12,8,'#fff4d9')+ears+oval(40,40,30,24,fur,ink)+face+mouth)
    }
  }
  const bear = at(0,0,1,both(dot(17,21,11,'#cb834b',ink)+dot(17,21,6,'#ffca94'))+
    oval(40,40,31,27,'#e7a260',ink)+face+oval(40,51,11,9,'#ffe3b4')+oval(40,47,4,3,ink)+smile)
  const wheel = (x,y,r) => dot(x,y,r,ink)+dot(x,y,r*.58,'#fff7df')+dot(x,y,r*.26,'#9eb2c8')
  for(const [id,color] of Object.entries({aka:'#ff6259',ao:'#419ff4',ki:'#ffcf38'})){
    art['michi/'+id] = svg(84,64,path('M9 37L14 16Q17 5 29 5H43Q55 5 58 17L64 35Z',color)+
      path('M17 34L21 17Q22 12 30 12H43Q49 12 51 18L56 34Z','#d7f8ff')+
      at(18,9,.46,bear)+path('M5 47V36Q5 31 13 31H61Q81 31 81 46Q81 52 74 52H12Q5 52 5 47Z',color)+
      path('M13 37H34','none','#ffffff')+oval(74,41,4,5,'#fff8b0',ink)+wheel(21,51,10)+wheel(62,51,10),3)
  }
  art['michi/bus'] = svg(250,120,
    path('M8 67Q9 24 25 23H54V74Z','#bcefff')+at(6,3,.86,bear)+
    path('M4 79Q4 56 29 56H65Q70 56 73 64H238Q246 64 246 73V89Q246 100 232 100H19Q4 100 4 88Z','#ff715a')+
    path('M11 81H240V89H11Z','#ffcd52','none')+path('M84 71H221','none','#ffb59c')+
    oval(15,72,7,8,'#fff9b8',ink)+wheel(47,97,19)+wheel(205,97,19)+
    [102,132,162].map(x=>flower(x,84,1.45,'#fffdf2')).join(''),4)
  window.ART = Object.assign(window.ART || {}, art)
})()
