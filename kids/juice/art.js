;(() => {
  const ink = '#293953', white = '#fff', cream = '#fff8dc'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,w=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const e = (x,y,a,b,c,s='none',w=3) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = b => b + `<g transform="translate(120 0) scale(-1 1)">${b}</g>`
  const flower = (x,y,k,c,s='none') => at(x,y,k,
    p('M-6-7C-6-18 6-18 6-7C17-11 19 3 9 4C16 14 3 18 0 9C-4 18-16 13-9 4C-19 3-17-11-6-7Z',c,s,2)+e(0,0,5,5,'#ffc337',s,1.6))
  const tree = (x,y,k,apple) => at(x,y,k,
    p('M-16 0Q-4-54-16-114H13Q4-46 18 0Z','#c18a59','#715753')+
    p('M-6-24L-5-52M2-74L23-100','none','#94644b',5)+
    p('M-66-101Q-91-132-61-155C-63-190-34-197-20-192Q6-220 33-187Q63-188 61-156C98-126 70-84 45-86Q24-66 0-80Q-41-60-66-101Z','#4db480','#387c65')+
    p('M-66-115Q-83-134-57-154Q-58-191-18-187Q7-214 30-181Q61-184 56-151Q74-143 68-122Q55-100 28-110Q10-88-14-104Q-49-88-66-115','#91d765','none')+
    p('M-44-161Q-40-175-26-175M-13-183l5-3','none','#cfef84',7)+
    [[-30,-132],[8,-163],[44,-126],[5,-105]].map(([a,b])=>at(a,b,1,
      p('M0-9Q2-20 16-17Q13-6 0-9','#318962','#387558',2)+
      (apple?p('M0-10C-19-17-15 13-4 12Q0 10 4 12C16 12 19-16 0-10Z','#ff6760','#a74e48',2):e(0,0,12,12,'#ffb52c','#c87b35',2))+
      e(-5,-4,3,3,cream))).join(''))
  const awning = Array.from({length:7},(_,i)=>{
    const x=54.5+38*i, a=75.5+32*i
    return p(`M${a} 60h32L${x+38} 101v4a19 17 0 0 1-38 0v-4Z`,i%2?cream:'#ff7268',ink,2.6)+
      p(`M${x+2} 101h34v4a17 15 0 0 1-34 0Z`,i%2?'#ffe29c':'#ef525a','none')
  }).join('')
  const garden = goal => svg(375,667,
    p('M0 0H375V667H0Z','#a5e8fa','none')+
    [[-24,86,1],[214,goal?114:47,.83],[131,178,.57]].map(([x,y,k])=>at(x,y,k,
      p('M0 0Q-8-22 23-21C28-55 77-56 82-22Q113-28 113 0Z','#fffef0','none'))).join('')+
    p('M0 253Q96 184 227 245Q311 207 375 218V370H0Z','#92dba2','none')+
    p('M0 284Q199 244 375 282V667H0Z','#c5eb83','none')+
    p('M0 332Q140 281 375 320V667H0Z','#ace07a','none')+
    p('M0 248H375V258H0Z','#ffedbb','#c3ac78',2)+
    Array.from({length:13},(_,i)=>at(i*31,0,1,p('M-9 277V237L0 228L9 237V277Z','#fff7d9','#c7b788',2))).join('')+
    tree(43,297,.95,true)+tree(338,302,1,false)+
    (goal?
      p('M184 165V301H192V165Z','#cc945e')+
      p('M87 179Q124 119 188 120Q252 119 289 179Q264 206 239 179Q213 206 188 179Q162 206 137 179Q112 206 87 179Z','#ff7863')+
      p('M137 179Q150 134 188 120Q226 134 239 179Q213 206 188 179Q162 206 137 179Z',cream)+
      p('M188 121V179')+e(188,118,7,6,'#ffca44',ink)+
      e(188,303,70,9,'#89c867')+e(188,287,27,9,'#c38d60',ink)+
      p('M181 250H195V287Q188 291 181 287Z','#dea568')+
      e(188,249,58,13,'#ffca77',ink)+e(188,245,58,12,'#fff0bb',ink)+
      [81,187,294].map(x=>e(x,422,42,8,'#80bf63')).join('')+
      [[46,468],[102,509],[315,489],[346,575],[24,610],[268,453],[59,300],[312,288]].map(([x,y],i)=>
        at(x,y,1,p('M-13 4l-4-6M-7 2l1-6','none','#69b661',4)+flower(5,0,.64,i%2?white:'#fff19a'))).join('')
      :p('M60 105H70V314H60ZM305 105H315V314H305Z','#d99a61','#715753',2.5)+
       p('M63 121V312M308 121V312','none','#ffca86',2)+awning))
  const art = {
    'juice/bg':garden(false), 'juice/bg_goal':garden(true),
    'juice/dai':svg(375,353,
      p('M0 1.8H375V353H0Z','#ffdca1','none')+
      p('M0 2H375','none',ink,4)+p('M0 9H375','none','#fff2c9',8)+
      p('M0 261H375V353H0Z','#ed9963','none')+
      p('M0 274H375M42 274V353M118 274V353M257 274V353M333 274V353','none','#c57450',3)+
      p('M-10 257H385V273H-10','#ffbf70',ink,3.5)+p('M-10 260H385','none','#ffedac',4)+
      [79,296].map(x=>flower(x,305,1.2,cream,'#a85c45')).join('')),
    'juice/cup':svg(110,140,
      '<path d="M11 14L21 130H89L99 14" fill="#fff" fill-opacity=".13" stroke-width="4"/>'+
      p('M21 130H89L88 135Q55 141 22 135Z','#abdfec',ink,3.5)+
      e(55,14,44,8,'none',ink,4)+p('M22 32L27 93','none',white,6))
  }
  const colors = {ichigo:'#ff5a68',lemon:'#ffd83d',soda:'#4db8f0',milk:'#fff4df',budou:'#9a62d8'}
  const fruit = {
    ichigo:p('M0-12C-24-19-18 8-4 17Q0 20 4 17C18 8 24-19 0-12Z','#ff4855')+
      p('M0-14Q-7-22-14-16L-8-11L-13-6Q-6-5 0-10Q5-5 13-6L8-12L14-17Q6-20 0-14Z','#75cf59',ink,2.3)+
      [[-8,-1],[0,0],[8,-1],[-4,7],[4,7]].map(([x,y])=>e(x,y,1.5,2,cream)).join(''),
    lemon:e(0,0,17,17,'#ffca27',ink)+e(0,0,14,14,'#ffe652',cream,2)+
      p('M0-13V13M-11-7L11 7M-11 7L11-7','none',cream,2.5),
    soda:[[-6,7,10],[8,-9,7],[11,10,4],[-10,-13,3]].map(([x,y,r])=>
      e(x,y,r,r,'#7bddff',ink,2.3)+e(x-r*.3,y-r*.3,r*.31,r*.31,white)).join(''),
    milk:flower(0,0,1.28,white,ink),
    budou:p('M1-9Q-2-21 13-19Q11-9 1-9Z','#7ace55',ink,2.2)+
      [[0,12],[-5,3],[6,3],[-10,-6],[10,-6],[0,-7]].map(([x,y])=>
        e(x,y,6,6,'#995ad6',ink,2)+e(x-2,y-2,1.7,1.7,'#ecd5ff')).join('')
  }
  for(const [name,c] of Object.entries(colors)){
    art['juice/b_'+name]=svg(64,130,
      p('M19 7H45V31C45 42 59 41 59 60V117A10 10 0 0 1 49 127H15A10 10 0 0 1 5 117V60C5 41 19 42 19 31Z',c,ink,4)+
      '<path d="M7 107Q10 120 22 120H43Q54 120 57 105V117Q57 125 49 125H15Q7 125 7 117Z" fill="#512b65" opacity=".15" stroke="none"/>'+
      p('M19 10H45V25Q32 29 19 25Z','#effeff')+
      p('M18 2H46Q51 2 51 7Q51 12 46 12H18Q13 12 13 7Q13 2 18 2Z','#c0ecf6',ink,3.5)+
      p('M20 6H35M13 64V58Q13 51 20 46','none',white,4)+
      e(32,85,23,24,name==='milk'?'#8ddccf':cream)+at(32,85,1,fruit[name]))
  }

  const coat={zou:'#92c8ee',lion:'#ffca55',usagi:'#fffaf3',saru:'#b97650',buta:'#ffa9b6'}
  const head = (id,c) => {
    const face = p('M16 61C16 7 104 7 104 61C111 110 9 110 16 61Z',c,ink,4)
    switch(id){
      case 'zou':return pair(p('M37 36C-2 2-9 85 19 88Q31 90 37 76Z',c,ink,4)+
        e(19,58,10,19,'#f7b6ba'))+p('M24 61C17 1 103 1 96 61Q101 99 60 98Q19 99 24 61Z',c,ink,4)+
        p('M53 71C52 88 43 90 35 85C25 79 23 96 36 100Q62 107 67 73',c,ink,3.5)+
        p('M53 82l6 2M48 88l5 4','none','#497aa2',2.5)
      case 'lion':return p('M16 43Q6 19 32 20Q42-2 60 12Q80-3 89 21Q115 18 105 44Q129 59 108 76Q114 101 88 99Q79 118 60 106Q40 118 32 99Q6 101 12 76Q-9 59 16 43Z','#d86b39',ink,4)+
        pair(e(32,39,12,12,c,ink)+e(32,39,6,6,'#ec8b63'))+
        e(60,63,38,34,c,ink,3.6)+e(60,77,22,15,cream)+
        p('M53 69Q60 65 67 69Q65 75 60 75Q55 75 53 69Z',ink)
      case 'usagi':return pair(p('M32 52C2-3 48-19 51 44Z',c,ink,4)+
        p('M36 41C17 6 40 1 44 42Z','#ffb0ba','none'))+
        p('M17 68C17 20 103 20 103 68C109 112 11 112 17 68Z',c,ink,4)+e(60,71,4,3,'#cf6876')
      case 'saru':return pair(e(20,62,17,18,c,ink,4)+e(20,62,10,11,'#ffbb96'))+
        p('M18 62Q14 29 48 22Q40 13 50 12Q62 11 66 21Q103 23 102 62C106 113 14 113 18 62Z',c,ink,4)+
        p('M60 46C40 26 20 47 30 65C9 103 111 103 90 65C100 47 80 26 60 46Z','#ffdcab','none')+
        pair(e(56,70,1.8,2,ink))
      case 'buta':return face+pair(p('M43 28Q33 15 12 30Q7 35 20 51Q32 48 43 28Z','#f88b9e',ink,4))+
        e(60,68,15,9,'#ff8098',ink,2.8)+pair(e(55,68,2.3,4,ink))
    }
  }
  function guest(id,drink){
    const c=coat[id], y=id==='buta'?55:61
    const feet=pair(e(41,137,16,10,c,ink,4))
    const arms=drink?
      pair(p('M29 100C12 118 26 138 45 123Q54 108 36 109',c,ink,4)):
      pair(p('M30 112C16 113 9 95 18 91Q24 87 30 95L40 103',c,ink,4))
    const eyes=pair(drink?p(`M34 ${y+1}q6-11 13 0`,'none',ink,4.4):
      e(41,y,5.5,7.4,ink)+e(39.5,y-2.6,2.1,2.3,white))
    const mouth=drink?e(68,81,3.4,3,ink):
      at(id==='zou'?73:60,id==='buta'?80:78,id==='zou' ? .75 : 1,
        p('M-8 0Q0 3 8 0Q7 11 0 11Q-7 11-8 0Z','#ff767d',ink,2.8))
    return svg(120,150,
      e(60,114,34,29,c,ink,4)+e(60,117,21,20,id==='usagi'?'#ffe1db':cream)+feet+
      (!drink?arms:'')+head(id,c)+pair(e(33,72,7,4.5,'#ff8990'))+
      eyes+mouth+(drink?arms:''))
  }
  for(const id of Object.keys(coat)){
    art['juice/'+id]=guest(id,false)
    art['juice/'+id+'_a']=guest(id,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()

