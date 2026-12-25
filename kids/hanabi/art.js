(() => {
  const ink = '#293953', cream = '#fff6da', gold = '#ffcb49'
  const svg = (w,h,s,line=3.8) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`
  const g = (s,a='') => `<g ${a}>${s}</g>`
  const at = (x,y,s,k=1) => g(s,`transform="translate(${x} ${y}) scale(${k})"`)
  const pair = s => s+g(s,'transform="translate(120 0) scale(-1 1)"')
  const p = (d,c='none',b=ink,w=3.8) => `<path d="${d}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`
  const fill = (d,c) => p(d,c,'none')
  const o = (x,y,a,b,c,l='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${l}"/>`
  const many = (n,f) => Array.from({length:n},(_,i)=>f(i,i*Math.PI*2/n)).join('')
  const round = n => Math.round(n*10)/10
  const polar = (a,r) => [round(100+Math.sin(a)*r),round(100-Math.cos(a)*r)]
  const A = {}
  const add = (name,s) => { A['hanabi/'+name]=s }

  // 火の粉は色のにじみと白い芯を重ねる。輪郭に沿って等間隔に打つ。
  const spark = (x,y,c,r=3.2) => at(round(x),round(y),
    g(o(0,0,2,2,c),'opacity=".21"')+o(0,0,1,1,c)+o(0,0,.52,.52,'#fffde9'),r)
  function dots(points,c,r=3.2,step=9) {
    let s='', next=0
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1], dx=points[i][0]-x, dy=points[i][1]-y, len=Math.hypot(dx,dy)
      for(;next<len;next+=step) s+=spark(x+dx*next/len,y+dy*next/len,c,r)
      next-=len
    }
    return s
  }
  const ring = (x,y,w,h,c,r,step) => dots(Array.from({length:81},(_,i)=>{
    const a=i*Math.PI/40
    return [x+w*Math.cos(a),y+h*Math.sin(a)]
  }),c,r,step)
  const mirror = a => [...a,...a.slice().reverse().map(([x,y])=>[200-x,y])]
  const scaled = (a,k) => a.map(([x,y])=>[100+(x-100)*k,100+(y-100)*k])
  const pink='#ff548a', ice='#65faff', lime='#afff60', yellow='#ffe452', violet='#d99aff'
  const rays = (n,r,l,c) => many(n,(i,a)=>p('M'+polar(a,r)+'L'+polar(a,r+l),'none',c,3)+spark(...polar(a,r+l+7),c,2.6))
  const bursts={}
  function burst(id,s) {
    bursts[id]=s
    add('h_'+id,svg(200,200,s))
  }
  burst('kiku',many(28,(i,a)=>{
    const r=i%2?81:93, c=i%2?yellow:'#ff8053'
    return p('M'+polar(a,49)+'L'+polar(a,r-22),'none',c,3.5)+spark(...polar(a,r-12),c,2.7)+spark(...polar(a,r),c,3.6)
  })+rays(14,14,16,ice)+spark(100,100,cream,6))
  const heart=mirror([[100,185],[72,162],[39,132],[18,106],[8,82],[8,60],[15,42],[30,28],[48,22],[68,23],[85,31],[100,48]])
  const star=Array.from({length:11},(_,i)=>polar(i*Math.PI/5,i%2?44:94))
  const flower=Array.from({length:151},(_,i)=>{
    const a=i*Math.PI/75
    return polar(a,52+41*Math.pow((1+Math.cos(5*a))/2,.55))
  })
  burst('heart',dots(heart,pink,3.9,10)+dots(scaled(heart,.68),yellow)+rays(8,6,8,'#fff5bf'))
  burst('hoshi',dots(star,yellow,3.8,10)+dots(scaled(star,.59),ice,3,8)+spark(100,100,cream,6))
  burst('hana',dots(flower,'#ff79ce',3.7,10)+dots(scaled(flower,.69),violet,2.8,8)+ring(100,100,21,21,yellow)+spark(100,100,yellow,6))
  const face = y => [68,132].map(x=>spark(x,y,ice,5)).join('')+spark(100,y+10,pink,4)+
    dots([[80,y+19],[86,y+25],[94,y+25],[100,y+18],[106,y+25],[114,y+25],[120,y+19]],cream,2.7,7)
  burst('neko',dots(mirror([[100,178],[64,174],[37,160],[21,139],[16,113],[21,87],[23,25],[66,52],[100,48]]),yellow,3.6,10)+face(104)+
    many(2,i=>g(p('M9 112l27 6M11 139l25-7','none',pink,5)+dots([[35,69],[35,48],[52,61]],pink,3,8),i?'transform="translate(200 0) scale(-1 1)"':'')))
  burst('usagi',dots(mirror([[100,79],[88,79],[82,40],[70,15],[57,8],[45,13],[40,32],[43,58],[53,88],[31,103],[20,126],[22,151],[37,172],[65,186],[100,190]]),'#ff92de',3.7,10)+face(128)+
    p('M60 34l8 29M140 34l-8 29','none',yellow,6)+spark(49,146,pink,5)+spark(151,146,pink,5))
  const wing=[[88,94],[67,69],[41,47],[21,42],[9,53],[9,76],[17,100],[37,117],[22,135],[19,154],[27,173],[47,178],[67,169],[87,143],[88,94]]
  burst('chou',many(2,i=>g(dots(wing,ice,3.5,10)+ring(45,83,15,18,pink,3.2,9)+spark(48,146,violet,7)+dots([[98,70],[90,47],[71,29]],yellow)+spark(70,27,yellow,4),i?'transform="translate(200 0) scale(-1 1)"':''))+spark(100,80,yellow,8)+many(6,i=>spark(100,98+i*11,yellow,4)))
  burst('ringo',dots(mirror([[100,60],[72,51],[44,53],[23,68],[13,94],[16,126],[32,162],[53,184],[72,189],[100,182]]),'#ff535e',4,10)+
    dots([[99,56],[89,29],[78,17]],yellow,3.5)+dots([[103,45],[114,24],[133,14],[159,13],[146,34],[128,44],[103,45]],lime)+dots([[38,108],[42,91],[53,80],[64,77]],cream,4,11))

  const lantern = (x,y,c) => at(x,y,
    g(o(0,0,24,26,'#ffb748'),'opacity=".14"')+
    p('M-7-17H7V17H-7Z',ink)+o(0,0,13,15,c,ink)+o(0,0,7,14,'#ffcf66')+
    p('M-12-5Q0-2 12-5M-12 5Q0 8 12 5','none','#fff1b0',2))
  function riverbank(goal){
    const offset=goal?-55:0
    const sky=fill('M0 0H375V667H0Z','#101a49')+
      fill('M0 185Q185 259 375 166V400H0Z','#17245b')+
      fill('M0 269Q183 214 375 285V400H0Z','#202f71')+
      fill('M0 319Q172 259 375 317V400H0Z','#344186')+
      fill('M0 355Q209 300 375 356V400H0Z','#635697')+
      [[88,82],[151,35],[260,62],[326,140],[18,163],[65,267],[294,303],[123,312],[224,259],[22,337],[345,225],[115,199]].map(([x,y],i)=>o(x,y,i%3?1:1.6,i%3?1:1.6,'#b4cafc')).join('')
    const town=fill('M0 341Q24 326 65 353T152 368Q185 354 219 362Q266 368 312 338T375 334V400H0Z','#2b3669')+
      many(24,i=>{
        const h=10+i*13%21
        return at(16*i,395,fill(`M0 0V-${h}l8-5 8 5V0Z`,i%2?'#1d2854':'#182448')+
          o(5,6-h,2,2.5,i%3?gold:'#ff9381')+o(11,6-h,1.7,2.5,cream))
      })+fill('M0 395H375V450H0Z','#24528a')+fill('M0 420Q85 416 192 424T375 418V450H0Z','#246994')+
      many(16,i=>at(9+24*i,399+i*7%9,g(p('M-4 0h9M-7 5H3M-2 11h8M-8 21h12','none',i%3?'#8fceec':'#ffd486',2),'opacity=".7"')))
    const turf=at(0,offset,fill('M0 440Q90 436 185 441T375 438V730H0Z','#61b498')+
      fill('M0 451Q127 445 244 451T375 447V730H0Z','#348782')+
      fill('M0 513Q96 487 192 510T375 499V730H0Z','#287476')+
      fill('M0 568Q98 553 195 567T375 558V730H0Z','#21636a')+
      many(12,i=>at((i*97)%375,458+i*31%99,p('M-6-4L0 0L4-7','none','#73c497',3)))+
      many(2,i=>g(fill('M0 699V520Q20 540 18 581Q25 560 43 553Q39 577 24 598Q38 592 48 597L18 622Q50 617 68 658L100 690Z','#184f61')+
        p('M5 674Q21 633 36 631M12 665Q23 611 8 596','none','#429484',5)+spark(31,578,yellow,2)+spark(15,553,yellow,1.8),i?'transform="translate(375 0) scale(-1 1)"':'')))
    const shade=(goal?[85,187,289]:[82,187,292]).map(x=>o(x,goal?421:545,32,6,'#205969')).join('')
    const festival=goal?at(111,56,bursts.kiku,.76)+at(36,151,bursts.heart,.62)+at(217,151,bursts.hoshi,.62)+
      p('M-4 234Q187 318 379 234','none',ink,3)+
      [24,64,105,146,187,228,269,310,350].map((x,i)=>lantern(x,293-42*((x-187)/191)**2,i%2?'#ff9960':'#ff5962')).join(''):''
    return svg(375,667,sky+at(0,offset,town)+turf+shade+festival)
  }
  add('bg',riverbank(false))
  add('bg_goal',riverbank(true))
  add('tsutsu',svg(64,64,
    p('M2 47L12 40H52L62 47L56 60Q32 64 8 60Z','#b66340',ink,2.6)+
    p('M2 47L12 40H52L62 47Q32 53 2 47Z','#ffd486',ink,2.6)+
    p('M20 7H44L42 44Q32 49 22 44Z','#ea5051',ink,2.8)+
    fill('M23 10H29V44L25 43Z','#ff8980')+
    p('M20 14Q32 18 44 14M22 38Q32 42 42 38','none',gold,4)+
    o(32,7,14,5,'#ffcb59',ink)+o(32,6.5,10,2.8,ink)+
    fill('M32 19Q34 25 40 27Q34 29 32 35Q30 29 24 27Q30 25 32 19Z',cream)+
    p('M13 54h6M45 54h6','none','#ffbb69',2.5),2.5))
  add('tama',svg(40,40,g(o(20,20,20,20,gold),'opacity=".24"')+o(20,20,16,16,'#ff8b20')+o(20,18.5,13.5,13.5,'#ffdf32')+o(20,18,9,9,'#fff798')+
    fill('M19 6Q20 16 31 18Q21 19 19 30Q17 20 7 18Q17 16 19 6Z','#fff')))
  add('tama_0',svg(40,40,g(o(20,20,14,14,'#14425b','#a6dfce'),'opacity=".52"'),2.5))

  // 顔と足の基準は共通。上げた袖は顔の奥、胸の前の手は手前。
  function friend(id,fur,coat,trim,ears,head,mark,nose){
    const foot=pair(o(43,130,13,8,fur,ink))
    const jacket=p('M39 82Q29 91 28 124Q60 133 92 124Q91 94 81 82Z',coat)+
      fill('M42 87L60 114L78 87Z',cream)+
      p('M41 89L58 114M79 89L60 115','none',ink,8)+
      p('M30 111Q60 116 90 111V119Q60 124 30 119Z',trim,ink,2.6)+
      pair(p('M34 124l6-4 6 5 6-4 6 5','none',cream,2.4))
    const up=pair(o(13,72,10,12,fur,ink)+
      p('M5 86L24 76L44 94L30 116L12 107Z',coat)+
      p('M6 86L24 77L29 83L8 94Z',trim,ink,2.6)+
      o(19,99,3,3,cream))
    const down=pair(p('M36 88Q22 91 17 109L29 123L48 110Z',coat)+
      p('M28 99L41 114L48 109L35 94Z',trim,ink,2.5)+o(43,100,10,10,fur,ink))
    for(const happy of [false,true]){
      const eyes=happy?p('M34 63Q41 50 48 62','none',ink,4.8):
        o(42,58,5.1,7,ink)+o(40.8,55.4,1.9,2.2,'#fff')
      const mouth=happy?p('M48 71Q60 75 72 71C71 92 49 92 48 71Z',ink,ink,2.8)+
        fill('M52 80Q60 75 68 80Q60 91 52 80Z','#ff8191'):
        p('M52 73Q60 82 68 73','none',ink,3.4)
      const face=pair(eyes+o(31,71,7,4.5,'#ff9185'))+mouth+nose
      add(id+(happy?'_a':''),svg(120,140,foot+(happy?up:'')+jacket+ears+head+mark+face+(happy?'':down)))
    }
  }
  const roundHead = c => p('M60 24C88 24 104 40 104 65C104 86 85 95 60 95S16 86 16 65C16 40 32 24 60 24Z',c)
  const snout = o(60,73,18,15,cream)
  const button = p('M55 66Q60 63 65 66Q60 74 55 66Z',ink,ink,2)
  const ears = (c,b) => pair(o(29,32,16,16,c,ink)+o(29,32,9,9,b))
  friend('kuma','#dc904e','#259ae5',gold,ears('#dc904e','#985437'),roundHead('#dc904e'),snout,button)
  friend('usagi','#fff8ed','#fc5771','#ffdb60',
    pair(p('M33 43C14 1 44-17 50 32Z','#fff8ed')+fill('M36 34C25 6 41 2 43 34Z','#ffa5ae')),
    p('M60 30C86 30 102 45 102 67Q102 95 60 95Q18 95 18 67C18 45 34 30 60 30Z','#fff8ed'),
    '',o(60,67,4,3,'#d26569'))
  friend('neko','#ffbb54','#18baa7','#ffe466','',
    p('M20 48L22 17Q23 12 28 15L49 28Q60 26 71 28L92 15Q97 12 98 17L100 48C117 85 88 95 60 95S3 85 20 48Z','#ffbb54'),
    pair(fill('M28 37L29 23L41 31Z','#ff897e')+p('M11 67l13 2M13 78l12-3','none',ink,3))+
    fill('M44 31L49 42Q52 43 52 29H56L59 45Q62 47 64 29H68L69 42Q72 44 76 31Q60 26 44 31Z','#de773d')+snout,button)
  friend('penguin','#4474a2','#ff7549','#ffdc60','',
    p('M60 19C91 19 102 42 102 69Q102 96 60 96Q18 96 18 69C18 42 29 19 60 19Z','#4474a2'),
    fill('M60 49C45 28 25 44 25 69Q25 92 60 92Q95 92 95 69C95 44 75 28 60 49Z','#fffdf1'),
    p('M49 67Q60 56 71 67Q60 77 49 67Z',gold,ink,2.5))
  friend('hitsuji','#ffdcad','#9765d6','#81efe2',
    pair(p('M29 47Q-2 40 9 60Q18 69 34 60Z','#ffdcad')),
    p('M60 18Q77 6 85 23Q104 22 103 41Q118 54 104 68Q109 85 90 88Q81 103 66 94Q49 103 38 93Q18 96 17 78Q1 69 14 53Q6 34 26 31Q28 13 44 20Q50 11 60 18Z','#fffbed'),
    p('M26 64Q26 50 37 43Q49 49 57 39Q67 49 80 42Q94 48 94 64Q94 90 60 90Q26 90 26 64Z','#ffdcad',ink,2.8)+
    p('M47 29q12-11 18-2q3 8-6 6','none','#e8c692',3),button)
  friend('tanuki','#bc7957','#397de0','#ffab41',ears('#bc7957','#624054'),roundHead('#bc7957'),
    o(60,76,36,16,cream)+pair(fill('M23 59C27 39 52 40 56 54Q58 68 40 69Q22 72 23 59Z','#835367')+
    o(42,58,9,10,cream))+o(60,66,7,5,ink))
  window.ART = Object.assign(window.ART || {}, A)
})()
