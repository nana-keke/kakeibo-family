(() => {
  const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="#293953" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const oval = (x,y,a,b,color) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}"/>`
  const path = (d,color='none') => `<path d="${d}" fill="${color}"/>`
  const rect = (x,y,w,h,r,color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`
  const soft = body => `<g stroke="none">${body}</g>`
  const pair = body => body+`<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const eye = (x,y,r) => soft(oval(x,y,r,r,'#293953')+oval(x-1.5,y-2,r*.32,r*.32,'white'))
  const table = soft(rect(0,290,375,377,0,'#ffda9c')+rect(0,290,375,10,0,'#ffefbf')+
    path('M0 365H375V369H0ZM0 493H375V498H0ZM0 625H375V631H0Z','#f6c486')+
    oval(26,448,39,3,'#facb8c')+oval(345,544,48,3,'#facb8c'))
  const kitchen = soft(rect(0,0,375,300,0,'#fff3d6')+rect(52,23,271,234,20,'#f2dab6')+
    rect(58,28,259,223,16,'#fffefa')+rect(68,38,239,200,11,'#ccf1fa')+
    oval(238,99,35,35,'#fff5ac')+oval(116,114,62,16,'white')+oval(124,102,27,21,'white')+
    path('M68 190Q121 140 190 199Q261 145 307 178V238H68Z','#d3edbd')+
    rect(180,34,14,209,0,'white')+rect(66,130,243,12,0,'white')+
    rect(40,241,295,15,7,'#f4d3ac')+rect(0,164,61,11,5,'#efd2aa')+
    rect(15,123,31,41,7,'#f9c8b1')+rect(12,119,37,9,4,'#edaf93')+
    rect(315,164,60,11,5,'#efd2aa')+rect(329,132,33,32,9,'#b4ded4')+
    oval(338,115,10,19,'#b2dca8')+oval(353,119,10,15,'#c2e6a8'))
  const garden = soft(rect(0,0,375,667,0,'#bdeefa')+oval(189,106,48,48,'#fff39b')+
    oval(65,143,74,20,'white')+oval(75,128,32,31,'white')+oval(335,97,61,19,'white')+
    path('M0 252Q105 172 237 247Q318 195 375 210V667H0Z','#addfa1')+
    rect(0,321,375,346,0,'#ceefa3')+
    [18,78,184,297,358].map(x=>oval(x,256,8,8,'#fffcee')+oval(x,256,4,4,'#ffc951')).join('')+
    path('M0 414Q187 378 375 414V667H0Z','#fff1cd')+
    [12,94,176,258,340].map(x=>rect(x,414,27,253,0,'#ffdfbb')).join('')+
    [450,532,614].map(y=>rect(0,y,375,27,0,'#ffdfbb')).join('')+
    [110,265].map(x=>oval(x,419,61,8,'#edbd90')).join(''))
  const art = {bg:svg(375,667,kitchen+table),bg_goal:svg(375,667,garden)}
  function child(name,color,inner,ears,happy) {
    const chick = name==='hiyoko'
    const arms = happy ? 'M30 99C13 101 4 85 4 75C4 63 15 63 21 74L34 82' :
      'M29 90C10 92 8 119 23 118Q32 117 37 105'
    art[name+(happy?'_a':'')] = svg(120,140,
      pair(oval(40,127,15,7,chick?'#ffa442':color))+
      oval(60,98,38,33,color)+soft(oval(60,108,25,20,inner))+
      pair(path(arms,color))+ears+
      path('M13 65C13 37 33 22 60 22S107 37 107 65C107 89 87 98 60 98S13 89 13 65Z',color)+
      (name==='risu'?soft(path('M17 69Q35 60 48 76Q60 62 72 76Q85 60 103 69Q100 96 60 96T17 69Z',inner)):'')+
      pair(eye(41,60,6)+soft(oval(30,75,8,5,'#ff938a')))+
      (chick?path('M48 73Q60 60 72 73Q60 88 48 73Z','#ff9b35'):
       (name==='koala'?oval(60,69,7,9,'#394960'):soft(oval(60,69,5,3.5,'#293953')))+
       (happy?path('M51 79H69Q60 96 51 79Z','#ff8180'):path('M53 79Q60 87 67 79'))))
  }
  for(const happy of [false,true]){
    child('usagi','#fffaf0','#ffdfd7',pair(oval(39,26,12,23,'#fffaf0')+soft(oval(39,21,5,12,'#ffa8ae'))),happy)
    child('koala','#a5c3da','#ecf8ff',pair(oval(23,38,20,21,'#a5c3da')+soft(oval(22,38,12,12,'#ffd1cb'))),happy)
    child('risu','#ee9952','#fff1ce',pair(path('M20 47Q10 3 44 25L47 34Z','#ee9952')+soft(oval(30,30,6,6,'#ffc497')))+soft(path('M49 25L53 45Q60 52 67 45L71 25Z','#ffda91')),happy)
    child('hiyoko','#ffdf52','#fff3ac',path('M54 26Q35 3 59 15Q78 -3 69 26','#ffdf52'),happy)
  }
  art.ki = svg(230,170,
    rect(4,4,222,154,36,'#ffab86')+rect(26,13,178,13,7,'#654553')+
    oval(31,158,16,6,'#52617b')+oval(198,158,16,6,'#52617b')+
    rect(3,28,224,129,34,'#fa6d5e')+soft(rect(6,31,218,112,30,'#ff8270')+
    rect(19,119,172,16,8,'#eb6055')+rect(25,43,48,7,4,'#ffd4b8'))+
    rect(201,39,10,95,5,'#73455a')+
    eye(67,81,9)+eye(143,81,9)+soft(oval(48,98,14,8,'#ffb393')+oval(162,98,14,8,'#ffb393'))+
    path('M91 91Q105 111 119 91'))
  art.lever = svg(60,44,rect(2,14,30,16,5,'#acc3d4')+rect(16,3,42,38,15,'#ffae22')+
    soft(rect(19,6,36,25,11,'#ffda45')+oval(31,13,7,3,'#fff8b1')))
  const inside='M30 78C20 40 60 26 115 26S210 40 200 78C196 92 192 96 192 110V188Q192 202 178 202H52Q38 202 38 188V110C38 96 34 92 30 78Z'
  function bread(baked){
    return path('M17 99C-19 42 30 5 115 5S249 42 213 99V191Q213 222 183 222H47Q17 222 17 191Z',baked?'#d77931':'#efb46b')+
      soft(path('M23 96C-10 44 39 13 115 13S240 44 207 96V188Q207 213 181 213H49Q23 213 23 188Z',baked?'#ffb747':'#ffda94')+
      path(inside,baked?'#ffe392':'#fff7dc')+
      path('M43 66Q48 42 92 40Q51 50 50 68Z','#fff9d9')+
      [[61,85],[78,159],[158,58],[167,143],[110,180]].map(([x,y])=>oval(x,y,4,3,baked?'#f8c572':'#f6e7bf')).join(''))
  }
  art.oki=svg(230,230,bread(true))
  for(const baked of [false,true]){
    art[baked?'pan_y':'pan']=svg(150,150,`<g transform="scale(.65217)">${bread(baked)}</g>`)
  }
  function jar(key,color,fruit){
    art[key]=svg(72,84,rect(5,16,62,63,15,'#fffaf1')+
      soft(rect(9,27,54,48,11,color)+oval(36,51,21,20,'#fff7da'))+
      fruit+rect(4,5,64,17,6,color)+soft(rect(10,9,43,4,2,'#ffffff')))
  }
  jar('jam_i','#ef5a5f',path('M22 47Q22 35 36 41Q50 35 50 47Q48 57 36 64Q24 57 22 47Z','#ff5054')+
    soft(path('M36 43L25 36L34 37L38 32L39 37L48 36Z','#519c57')+oval(32,49,1.5,2,'#fff59c')+oval(40,53,1.5,2,'#fff59c')))
  jar('jam_b','#8a6fd0',soft(path('M37 45Q36 30 51 35Q50 46 37 45Z','#68b759'))+
    oval(30,48,9,9,'#7061ca')+oval(41,55,9,9,'#9281ed')+soft(oval(28,46,3,2,'white')+oval(39,53,3,2,'white')))
  jar('jam_m','#f7a23c',oval(36,51,15,15,'#ffac27')+
    '<path d="M36 39V63M25 45L47 57M25 57L47 45" stroke="#fff5c1" stroke-width="3"/>')
  art.spoon=svg(60,120,path('M23 74L19 15C18 0 42 0 41 15L37 74C60 84 50 112 30 112S0 84 23 74Z','#a7c9df')+
    soft(oval(30,91,13,15,'#e3f7ff')+rect(25,11,5,49,2.5,'white')))
  window.ART = Object.assign(window.ART || {}, Object.fromEntries(
    Object.entries(art).map(([key,value])=>['toast/'+key,value])))
})()

