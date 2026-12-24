(() => {
  const ink='#293953', white='#fffdf4', cream='#fff0ca', gold='#ffca38', pink='#ff8b86'
  const svg=(body,h,w=120,line=4)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p=(d,c='none',s=ink,t=4)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`
  const dot=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const rect=(x,y,w,h,r,c,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at=(x,y,b,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair=(b,w=120)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const art={}
  const add=(key,body,h=120)=>{art['koutsu/'+key]=svg(body,h)}
  const flat=(d,c)=>p(d,c,'none')
  const contact=(y,r)=>`<g opacity=".16">${dot(60,y,r,4,ink)}</g>`
  const leaf='#58b780', grass='#a7df82', sky='#a2e4ff'
  const flower=(x,y,c,k)=>at(x,y,p('M-4-4C-5-13 5-13 4-4C14-6 13 5 5 4C7 13-6 13-4 4C-14 6-13-7-4-4Z',c,'none')+dot(0,0,3,3,gold),k)
  const tree=(x,y,k)=>at(x,y,
    dot(0,-2,37,7,'#82bc7d')+p('M-8 0L-5-57H6L9 0Z','#bf815e','#895e54',3)+
    p('M-29-49Q-53-62-32-92C-27-152 29-144 33-94C59-61 30-30 6-41Q-16-33-29-49Z',leaf,'#358e73',3)+
    flat('M-31-66Q-41-79-29-91C-22-147 23-139 25-94Q22-65 2-70Q-14-55-31-66','#88d66f')+
    p('M-16-99q3-11 11-14M-22-87l1-2','none','#c8ee89',6),k)
  const cloud=flat('M0 0C-20-2-15-21 1-20C7-49 44-48 48-22C69-31 88-4 67 0Z','#f6feff')
  const horizon=rect(0,0,375,667,0,sky,'none')+dot(186,61,26,26,'#fff3a5')+
    at(63,85,cloud,.85)+at(232,104,cloud,1.15)+at(138,128,cloud,.46)+
    flat('M0 144Q70 83 155 150Q192 114 229 145Q300 82 375 137V200H0Z','#8ed6ae')+
    rect(0,170,375,500,0,grass,'none')
  const house=(x,y,k,c,r)=>at(x,y,rect(-37,-85,74,85,3,c,'#977469')+
    p('M-44-81L-28-105H28L44-81Z',r,'#835c60',3)+
    row(2,i=>rect(-26+32*i,-68,20,24,3,'#90d9ef',white))+
    rect(-12,-33,24,33,5,'#b1775c','#8e665a')+dot(5,-16,2,2,cream),k)
  const sidewalk=flat('M162 170L104 430L84 545L62 667H0V334Q93 287 162 170Z','#ffe0af')+
    flat('M162 170L104 430L84 545L62 667H49L73 545L95 430Z','#fff1cf')+
    p('M162 170L104 430L84 545L62 667','none','#858798',2.5)+
    p('M0 375L109 364M0 591L65 580M0 647L54 636','none','#efbf91',3)
  const town=horizon+house(136,182,.46,cream,'#ec8571')+house(241,188,.58,'#ffdf93','#708fc9')+
    house(79,218,.99,'#fff0c7','#ec7664')+house(309,220,1.1,'#ffcca4','#df6962')+
    pair(sidewalk,374)+flat('M162 170H212L270 430L290 545L312 667H62L84 545L104 430Z','#96a4b8')+
    pair(tree(119,218,.42)+tree(87,256,.7)+tree(26,305,1.2)+
      flower(53,300,white,.8)+flower(10,320,'#fd8990',.9)+flower(68,277,gold,.55),374)+
    pair(p('M144 291L114 430M87 580L74 667','none','#e0e7ec',4),374)+
    row(7,i=>flat(`M${101+i*25.5} 478h19L${104+i*29} 556h-22Z`,white))
  const gate=rect(85,151,16,144,5,'#bf8052','#83584b')+dot(93,148,12,12,gold,'#83584b')+
    row(4,i=>rect(8+i*21,234,14,65,6,cream,'#c69068'))+rect(-5,248,90,12,4,'#ffd597','#ad7858')
  const park=horizon+flat('M164 170Q174 223 93 295Q45 341-100 410V690H480V410Q327 341 282 295Q201 223 210 170Z','#ffe1ab')+
    pair(tree(125,210,.56)+tree(39,263,1.21)+gate+
      flat('M0 275Q18 256 39 278Q63 265 77 290Q101 284 105 310L0 362Z',leaf)+
      flower(29,300,'#ff949c',1)+flower(58,289,white,.8)+flower(76,309,gold,.75)+
      flat('M0 440Q64 462 80 535Q98 592 127 667H0Z',grass)+
      flower(41,507,white,1.2)+flower(17,484,'#fe929f',1)+flower(74,650,gold,1.2),375)+
    p('M82 172Q187 69 293 172L282 188Q187 101 93 188Z','#4ab3a5','#316b73',4)+
    row(5,i=>flower(109+i*39,134+8*(i-2)**2,i%2?white:'#ffdb54',.82))+
    row(6,i=>dot(48+i*54,329+(i%2)*13,10,3,'#f6c98e'))
  art['koutsu/bg']=svg(town,667,375,2)
  art['koutsu/bg_goal']=svg(park,667,375,2)

  const eye=(x,y)=>dot(x,y,4.6,6.1,ink)+dot(x-1.4,y-2,1.55,1.7,white)
  const blue='#398be5', navy='#334f8d', fur='#eaa357'
  const badge=p('M0-8L3-3L9-2L5 2L6 8L0 5L-6 8L-5 2L-9-2L-3-3Z',gold,ink,2.4)
  const glove=p('M-10 9Q-15-2-12-10Q-10-14-7-11Q-5-18 0-14Q6-17 7-10Q13-12 12-3L11 3Q19-3 18 5Q15 13 8 16H-7Z',white)
  const officer=stop=>{
    const arm=stop ?
      p('M46 104Q9 105 10 40L27 38Q27 76 49 78Z',blue)+rect(8,35,21,12,3,white)+at(17,23,glove,.88) :
      p('M49 103Q27 109 14 94L25 79Q36 85 47 80Z',blue)+
      p('M19 77L29 85L21 100L11 92Z',white)+p('M14 94Q3 89 3 78Q3 72 9 77Q6 66 12 66Q17 64 20 76Q27 71 26 80L22 87Z',white)
    return contact(156,38)+pair(p('M42 118L60 119L57 148H39Z',navy)+p('M56 145Q41 139 33 147Q25 158 38 158H56Z','#455572'))+
      arm+p('M38 84Q60 73 84 84Q92 100 87 126H33Z',blue)+
      p('M41 86L60 103L78 86',white)+p('M60 94L54 104L60 115L66 104Z',navy,ink,2)+
      rect(33,116,55,10,3,navy)+rect(53,116,14,10,2,gold)+at(75,105,badge,.74)+
      p('M82 83Q106 84 103 116L87 119L81 102',blue)+
      (!stop?dot(96,123,11,12,white,ink):'')+
      pair(p('M35 34Q19 40 23 70Q34 84 44 60Z','#99543c'))+
      p('M29 52C29 12 92 12 92 53Q105 87 60 90Q15 87 29 52Z',fur)+
      flat('M31 68Q31 59 46 60Q60 45 74 60Q89 59 89 68Q86 87 60 88Q34 87 31 68',cream)+
      pair(eye(46,54)+dot(37,65,6,4,pink))+dot(60,63,7,5,ink)+
      (stop?pair(p('M40 44L49 47','none',ink,3))+p('M57 73H66L76 79L72 86L57 78Z','#a6dbea',ink,3)+dot(73,81,6,6,gold,ink):
        p('M50 71Q60 76 70 71Q60 90 50 71Z','#fb7977',ink,3))+
      p('M29 34Q16 17 39 13Q60 0 81 13Q104 17 91 34Z',blue)+
      p('M29 30Q60 23 91 30V37Q60 49 29 37Z',navy)+p('M33 32Q60 27 87 32','none',gold,3)+at(60,22,badge)+
      (stop?rect(86,110,22,10,4,white)+at(98,99,glove,1.02):'')
  }
  add('omawari',officer(false),160)
  add('omawari_stop',officer(true),160)

  // フロントガラスの内側。ハンドルの下をダッシュボードで隠す。
  const driver=(i,y)=>{
    const c=[fur,white,'#dba077','#f6ba84','#c3bccd'][i]
    const ear=i===1?dot(50,-23,5,10,c,ink):i===3?p('M45-16L46-29L57-21Z',c):dot(48,-18,6,6,c,ink)
    return at(0,y,'<g stroke-width="2.7">'+pair(ear)+dot(60,-12,18,15,c,ink)+
      pair(dot(53,-13,2.2,3,ink)+dot(48,-8,3,2,pink))+p('M57-9q3 5 6 0','none',ink,2)+
      p('M47 1Q60-11 73 1','none',ink,3)+pair(dot(48,-1,4,4,c,ink))+'</g>')
  }
  const vehicles=[
    ['aka','#ff5653','#c73143',24,67],
    ['bus','#ffcd39','#ef9124',4,68],
    ['truck','#4dcc88','#289875',29,70],
    ['ice','#ff98bf','#e66192',27,71],
    ['taxi','#67d4f9','#388ed0',21,66]
  ]
  vehicles.forEach(([name,c,shade,top,y],i)=>{
    const round=i===0||i===4
    const roof=[
      '', '',
      rect(10,4,100,85,8,'#e1f3de')+row(6,j=>rect(20+15*j,10,5,18,2,'#b1d2cd','none')),
      rect(17,13,86,25,8,cream)+row(7,j=>rect(18+12*j,18,12,16,5,j%2?white:c,'none'))+
        p('M48 16H72L60 33Z','#f6ba5d',ink,3)+dot(60,13,12,10,'#ff749f',ink),
      rect(43,10,34,17,7,gold)+rect(51,14,18,5,2,white,'none')
    ][i]
    const shell=round?p(`M10 94Q4 72 19 62Q23 ${top-3} 60 ${top}Q97 ${top-3} 101 62Q116 72 110 94L103 106H17Z`,c):
      rect(12,top,96,107-top,13,c)
    const glass=round?p(`M28 ${y-3}Q28 ${top+7} 60 ${top+7}Q92 ${top+7} 92 ${y-3}Q60 ${y+1} 28 ${y-3}Z`,'#b7ebfa'):
      rect(21,i===1?25:top+8,78,y-(i===1?25:top+8),7,'#bcf1ff')
    add('c_'+name,pair(rect(16,86,20,32,6,'#46526a'))+roof+
      pair(rect(3,y-16,15,18,6,c))+shell+glass+
      pair(p(`M33 ${y-10}l5-9`,'none',white,3))+driver(i,y-3)+
      (i===1?rect(30,11,60,9,4,white,ink)+pair(dot(21,16,3,3,'#ff7649')):'')+
      p(`M14 ${y+6}Q60 ${y-3} 106 ${y+6}V96H14Z`,c,'none')+
      pair(round?dot(27,84,10,9,'#fff7ad',ink):rect(19,78,18,13,4,'#fff7ad'))+
      pair(dot(25,82,3,3,white))+rect(44,79,32,12,4,'#445875')+
      p('M49 85H71','none','#9fb6cc',3)+rect(10,96,100,12,6,shade)+rect(45,96,30,13,3,white)+
      (i===3?at(0,-2, pair(dot(40,75,3,3,white))):''))
  })

  const orange='#ff9a35', cocoa='#a95435', wool='#fff9e9', slate='#385477'
  const species=['kamo','risu','harinezumi','hitsuji','penguin']
  function animal(i,kid,step){
    const coat=[kid?'#ffda50':'#379f89','#ed9446','#b96847',wool,slate][i]
    const skin=[coat,coat,'#ffdfae','#f8cb98',slate][i]
    const bird=i===0||i===4
    const foot=bird?orange:i===3?'#725345':cocoa
    const feet=step?
      p('M46 104L60 105L54 116Q50 126 37 119Q31 114 46 104Z',foot)+
      p('M64 106L77 105L78 115Q95 115 90 125Q84 129 66 127Z',foot):
      p('M63 105L77 104Q78 111 86 112Q99 114 93 121Q86 126 70 122Z',foot)+
      p('M44 104H58L57 116Q71 118 65 126Q56 129 39 127Z',foot)
    const tail=[
      p('M40 85Q24 89 9 76Q8 104 42 109Z',kid?coat:'#965d42'),
      p('M50 109C-9 118-5 35 25 36C53 36 49 78 25 69Q25 83 51 77Z',coat)+
        p('M23 94C5 76 11 47 25 48Q35 49 31 57','none','#ffcc7c',6),
      p('M44 115Q20 114 23 106L9 102L17 91L5 82L17 72L10 60L25 53L24 40L47 41Z','#96503c'),
      dot(26,88,13,13,wool,ink),
      p('M42 99L17 110Q12 100 33 86Z',slate)
    ][i]
    const body=i===3?
      p('M34 69Q20 67 25 86Q12 101 33 107Q37 122 57 115Q76 124 85 111Q103 109 94 90Q103 71 83 67Z',wool):
      p('M42 63Q17 81 30 103C38 122 91 122 94 96Q95 70 77 63Z',i===0&&!kid?'#b67543':i===2?skin:coat)
    const belly=i===3?'':dot(72,93,19,19,i===4?white:cream)
    const bag=kid?rect(21,73,29,34,10,'#ef5759')+rect(21,87,21,15,5,'#ffb444')+
      p('M38 76Q55 71 61 97','none',ink,9)+p('M38 76Q55 71 61 97','none','#ff695b',4):''
    const arm=p('M48 84Q25 97 41 104Q54 110 66 90',i===0&&!kid?'#a7653e':i===3?skin:coat)
    const ears=[
      p('M51 29Q39 12 58 20Q58 6 72 21Z',coat),
      p('M35 38Q24 1 45 9Q56 15 56 31M76 27Q82 1 96 11Q103 17 95 39',coat)+
        dot(43,23,6,9,'#ffb09a')+dot(88,22,5,8,'#ffb09a'),
      p('M23 68L12 60L23 50L15 37L30 34L28 20L44 23L50 10L62 17L74 9L82 20L97 18L96 32L103 46L62 77Z',coat),
      p('M41 35C5 24 12 67 38 51M92 33C122 25 118 58 96 52',skin),
      ''
    ][i]
    const face=i===2?
      p('M35 54Q39 25 70 29Q93 20 101 47L111 55Q115 81 67 81Q29 81 35 54Z',skin):
      p('M30 54C29 9 102 6 105 49Q116 80 71 82Q26 84 30 54Z',skin)
    const markings=[
      flat('M34 59Q46 69 58 59Q70 49 82 60L102 62Q97 81 65 80Q39 79 34 59',kid?'#fff3af':cream),
      flat('M32 56Q42 47 59 58Q76 48 92 56L105 54Q106 79 69 80Q35 80 32 56',cream)+
        p('M56 24L61 32M69 22L72 30','none',cocoa,5),
      dot(45,37,10,10,skin,ink)+dot(45,37,5,5,pink),
      p('M31 44Q16 31 34 23Q31 9 50 13Q61 0 74 13Q92 6 96 22Q117 29 101 42Q88 48 82 37Q71 47 61 37Q50 51 43 40Z',wool),
      flat('M40 56C40 30 64 24 76 40Q93 20 102 47Q111 79 71 79Q39 79 40 56',white)
    ][i]
    const mouth=i===0?
      p('M72 58Q81 51 91 57L111 59Q115 70 93 72Q70 72 72 58Z',orange)+p('M81 64Q96 67 109 62','none',ink,2.6):
      i===4?p('M71 59Q80 52 92 59Q83 76 71 59Z',orange):
      dot(i===2?107:80,58,6,4.5,ink)+p(i===2?'M76 64Q84 74 92 63':'M73 64Q80 74 88 64','none',ink,3.4)
    const head=ears+face+markings+eye(63,50)+eye(93,49)+dot(50,61,8,5,pink)+dot(99,59,5,4,pink)+mouth
    return contact(126,37)+feet+tail+body+belly+bag+arm+(kid?at(-6,-3,head,1.078):head)
  }
  species.forEach((name,i)=>{
    for(const kid of [false,true]) for(const step of [false,true])
      add(name+(kid?'_k':'_o')+(step?'2':''),animal(i,kid,step),130)
  })
  window.ART = Object.assign(window.ART || {}, art)
})()
