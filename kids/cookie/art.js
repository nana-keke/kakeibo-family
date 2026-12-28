(() => {
  const art = {}
  const ink = '#293953'
  const add = (name, body, w=88, h=88) => {
    art['cookie/'+name] = `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  }
  const path = (d,c='none',s=ink,t=3.4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const box = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const pair = body => body+`<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')
  const wood = y => box(0,y,375,667-y,0,'#ffd39a')+box(0,y,375,10,0,'#ffeac2')+
    repeat(5,i=>path(`M0 ${y+68+i*96}h375m-320 -9h34m182 18h48`,'none','#efb878',2))
  const sky = box(0,0,375,667,0,'#a4e5f6')+repeat(2,i=>oval(45+i*250,110+i*60,64,17,'#fffef5')+oval(32+i*250,99+i*60,26,25,'#fffef5'))
  const garden = sky+oval(40,340,218,137,'#bce78e')+oval(325,364,207,164,'#92d693')+
    repeat(10,i=>oval(11+39*i,255+23*Math.sin(i),7,7,i%2?'#fffbd6':'#ffd2cb'))
  add('bg_goal',garden+wood(363)+repeat(3,i=>oval([90,187,285][i],410,46,9,'#edb780')),375,667)
  add('bg',box(0,0,375,225,0,'#fff6da')+repeat(10,i=>box(i*42,0,2,220,0,'#f4dfbe'))+
    repeat(5,i=>box(0,42*i,375,2,0,'#f4dfbe'))+
    box(53,-35,269,216,15,'#ffcb91')+box(62,-30,251,201,10,'#aaebfa')+
    oval(103,100,35,11,'#fff')+oval(109,92,16,15,'#fff')+oval(273,62,22,22,'#fff498')+
    box(182,0,11,175,0,'#fffbea')+box(45,171,285,14,7,'#ffdaaa')+wood(220),375,667)
  const dough='M66 5 Q145 0 233 5 Q294 6 297 58 L297 154 Q296 208 241 211 Q155 215 57 211 Q3 209 3 159 L3 60 Q4 8 66 5Z'
  add('kiji',path(dough,'#efbd74','#cb9056',3)+`<g transform="translate(0 -3)">${path(dough,'#ffe8aa','#d79f59',2)}</g>`+
    repeat(14,i=>oval(134+i%4*10,22+i*13,2+i%3,2,'#fff8da'))+path('M19 48Q24 20 54 18','none','#fff6d4',6),300,215)
  const shapes = {
    hoshi:'M38 10Q44 -2 50 10L60 30L79 33Q89 35 80 44L65 57L69 77Q70 87 60 81L44 72L26 82Q17 86 19 76L23 57L8 43Q0 34 11 33L29 30Z',
    heart:'M44 82C37 77 5 53 5 30C5 7 29 0 44 20C59 0 83 7 83 30C83 53 51 77 44 82Z',
    kumasan:'M10 39C-6 16 23 -4 34 17Q44 14 54 17C65 -4 94 16 78 39C94 94 -6 94 10 39Z',
    kuruma:'M6 59V45Q6 36 17 35L27 17Q30 12 39 12H53Q60 12 64 19L72 35Q83 37 83 47V59Q83 65 73 65C72 81 50 81 49 65H38C37 81 15 81 14 65Q6 65 6 59Z',
    hana:'M29 26C22 -3 66 -3 59 26C86 11 95 52 67 53C90 75 51 96 44 68C37 96 -2 75 21 53C-7 52 2 11 29 26Z'
  }
  for(const [name,d] of Object.entries(shapes)){
    add(name+'_k',path(d,'none','#995320',9)+path(d,'none','#ffca39',6)+path(d,'none','#fff0a3',2))
    add(name,path(d,'#ffda89','#b67839',3))
    const icing = name==='kuruma'?path('M29 33L36 21H53L60 33Z','#fff8da','none') :
      name==='kumasan'?oval(21,24,7,7,'#ffaca1')+oval(67,24,7,7,'#ffaca1'):
      path('M39 26l5 3 5 -3','none','#fff9dc',4)
    add(name+'_a',path(d,'#efa449','#954a27',3)+`<g transform="translate(5.28 5.28) scale(.88)">${path(d,'#ffc76b','#fff2ca',3)}</g>`+icing+
      oval(35,44,3,4,ink)+oval(53,44,3,4,ink)+oval(29,51,5,3,'#ff9183')+oval(59,51,5,3,'#ff9183')+path('M39 51Q44 58 49 51','none',ink,2.7))
  }
  for(const [name,fur,apron] of [['risu','#dc884c','#46bfae'],['usagi','#fff9ed','#ff7787'],['koala','#acbddd','#ffaf40'],['neko','#ffbe58','#65bdef']]){
    const ears = {
      risu:oval(27,36,15,19,fur,ink)+oval(27,36,8,12,'#ffba99'),
      usagi:oval(40,30,12,27,fur,ink)+oval(40,28,5,18,'#ffa9af'),
      koala:oval(24,53,21,22,fur,ink)+oval(23,53,13,14,'#ffd4c6'),
      neko:path('M15 60L18 21Q19 14 25 18L52 39Z',fur)+path('M24 44L25 28L39 39Z','#ff9981','none')
    }
    const tail = name==='risu'?path('M34 124C-20 105 9 51 32 78Q42 90 26 97Q22 108 42 108Z',fur):''
    const face = pair(ears[name])+oval(60,68,47,38,fur,ink)+
      (name==='risu'?pair(path('M43 35Q44 50 49 49L52 31','#fff1ca','none'))+oval(60,82,34,21,'#fff1ca'):
       name==='neko'?pair(path('M17 69l13 4 -15 4M19 82l11 1 -8 5','#dc793a','none')):'')+
      pair(oval(40,68,6,7,ink)+oval(38,66,2,2,'white')+oval(29,81,8,5,'#ff9797'))+
      oval(60,76,name==='koala'?8:4,name==='koala'?10:3,ink)+path('M52 87Q60 97 68 87')
    const body = pair(oval(40,128,14,8,fur,ink))+oval(60,108,35,24,fur,ink)+
      path('M40 96H80L89 126Q60 133 31 126Z',apron)+oval(60,115,8,6,'#fff9de')
    for(const up of [false,true]){
      const arms = up?'M33 113Q17 113 6 94C-1 80 14 74 22 85L40 98':'M28 99Q14 120 38 121C55 119 51 102 38 102'
      add(name+(up?'_a':''),tail+body+(up?pair(path(arms,fur)):'')+face+(up?'':pair(path(arms,fur))),120,140)
    }
  }
  add('oven',box(0,254,310,16,8,'#efbb84')+box(1.8,2,306,262,28,'#ff7965',ink)+
    box(10,10,290,40,17,'#ffac89')+pair(oval(31,30,13,13,'#fff5ce',ink)+path('M31 21v7'),310)+
    box(103,18,104,24,12,'#853f43')+repeat(3,i=>oval(133+i*22,30,6,6,'#ffdf65'))+
    box(20,51,270,190,20,'#69404a',ink)+box(35,60,240,155,14,'#ff9638',ink)+
    box(42,67,226,140,10,'#ffbd55')+path('M37 137H273M37 205H273','none','#c35c2d',5)+
    box(63,225,184,12,6,'#fff3cb',ink),310,270)
  window.ART = Object.assign(window.ART || {},art)
})()
