(() => {
  const art = {}, ink='#293953', white='#fffef5'
  function add(key,w,h,body,line=3){
    art['gyoza/'+key]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  }
  const p=(d,f='none',s=ink)=>`<path d="${d}" fill="${f}" stroke="${s}"/>`
  const e=(x,y,r,h,f,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke="${s}"/>`
  const rect=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="none"/>`
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const mirror=b=>b+'<g transform="translate(120 0) scale(-1 1)">'+b+'</g>'
  for(const goal of [false,true]){
    const wall=rect(0,0,375,667,goal?'#fff0ce':'#dcf6ef')+
      rect(114,30,147,111,'#fffdf1',14)+rect(121,37,133,96,'#9de1fa',9)+
      e(154,66,17,17,'#ffdc6a')+e(226,88,28,10,white)+e(218,81,13,12,white)+
      p('M121 112Q155 91 191 112T254 104V133H121Z','#a3d991','none')+
      rect(184,34,7,101,white)+rect(108,131,159,9,'#efbc83',4)
    const shelf=mirror('')+rect(0,124,94,10,'#e4ac79',5)+rect(282,124,93,10,'#e4ac79',5)+
      rect(42,86,31,38,'#ffab93',7)+rect(40,82,35,8,'#d68968',4)+e(57,105,9,7,white)+
      p('M310 100Q278 98 288 78Q307 77 310 100Q308 69 331 72Q334 92 310 100','#72c695','none')+
      p('M289 97H331L325 124H295Z','#ffbd64','none')
    const flags=repeat(9,i=>p(`M${i*43} 0h40l-20 34Z`,['#ff9584','#ffd45b','#76d5c1'][i%3],'none'))
    const top=goal?378:290
    add(goal?'bg_goal':'bg',375,667,wall+(goal?flags:shelf)+
      rect(0,top,375,400,'#ffd59d')+rect(0,top,375,6,'#edb57d')+
      repeat(4,i=>rect(0,top+75+i*91,375,2,'#f6c48a'))+
      (goal?e(187,481,237,118,'#ffab8f')+e(187,425,106,10,'#e68d75'):
      e(106,296,58,6,'#e5af78')+e(255,296,65,6,'#e5af78')+e(288,645,44,8,'#edb981')))
  }
  for(const [name,fur,ear,patch] of [['panda',white,ink,ink],['tora','#ffb634','#ffb634','#ffda87'],['saru','#ba7550','#ba7550','#ffcd99']]){
    const tiger=name==='tora', panda=name==='panda'
    const head=mirror(e(23,43,17,17,ear,ink)+(panda?'':e(23,43,9,9,'#ff9986')))+
      e(60,66,49,40,fur,ink)+
      (tiger?mirror(p('M14 56l16 7-18 2M13 72l16 1-13 6',ink)+p('M42 32l6 15 4-17',ink))+p('M55 29l5 21 5-21',ink)+e(60,82,28,18,white):
      mirror(e(41,66,panda?14:24,panda?16:25,patch))+(panda?'':e(60,82,31,18,patch)))+
      mirror(e(41,66,7,9,panda?white:ink)+e(41,67,5.5,7,ink)+e(39,64,2,2,'white')+e(29,82,9,5,'#ff9389'))+
      e(60,75,5,3.5,ink)+p('M49 82Q60 89 71 82Q68 101 56 96Q51 94 49 82','#ff7875')+
      p('M43 29L42 22C25 14 41 -1 51 7Q60 -3 69 7C83 0 94 18 78 22L77 29Z','white')+
      p('M44 22H76M54 22L53 17M66 22L67 16','none','#b8d5df')
    for(const happy of [false,true]){
      const arms=happy?'M33 106C14 113 1 90 4 79Q10 64 22 80L37 91Z':'M33 99Q9 104 17 119Q27 130 41 109Z'
      add(name+(happy?'_a':''),120,140,mirror(e(43,127,13,9,ear,ink))+
        p('M37 86Q10 136 60 131Q110 136 83 86Z',white)+
        p('M42 98Q60 128 78 98Z','#ff6859')+mirror(e(48,120,2,2,ink))+head+mirror(p(arms,ear)),3.6)
    }
  }
  add('pan',150,90,p('M108 26L137 4Q148 1 147 14L119 42Z','#ed8252')+
    p('M3 40Q6 86 70 86Q134 86 137 40Z','#647696')+e(70,40,67,35,'#adbdd0',ink)+e(70,40,61,30,'#445474',ink)+
    p('M22 36Q30 22 53 20','none','#7286a4'))
  add('ozara',200,50,p('M2 21Q5 46 100 46T198 21Z','#84cfe8')+e(100,21,98,19,white,ink)+e(100,22,86,13,'#dff6fa','#66bed8'))
  add('kawa',210,210,e(105,105,103,103,'#fff3d2',ink)+e(104,102,99,98,white)+
    [[31,91],[46,68],[53,157],[142,44],[164,134],[115,180],[82,36]].map(([x,y])=>e(x,y,2,2,'#ecd6ae')).join(''))
  const filling=p('M5 48Q1 33 16 29Q13 16 30 16Q39 0 53 11Q69 6 73 23Q91 27 84 43Q92 61 62 63Q8 71 5 48Z','#ffa38d')+
    repeat(13,i=>rect(12+i*17%62,31+Math.sin(i*4)*12+i%3*6,9,7,['#68ac57','#ffdad0','#eb746b'][i%3],3))
  add('an',90,70,filling)
  add('bowl',104,80,p('M3 30Q8 76 52 76T101 30Z','#68cddd')+e(52,30,49,20,white,ink)+
    '<g transform="translate(8 0) scale(.98 .72)">'+filling+'</g>'+p('M4 32Q52 72 100 32L96 46Q52 81 8 46Z','#ddfaf5','none')+p('M4 32Q52 72 100 32'))
  add('ori',210,105,p('M2 103A103 101 0 0 1 208 103Z','#fff5d7')+p('M18 96Q27 31 105 26Q182 30 192 96Z','#ffe7bb','none')+p('M39 70Q53 49 75 45','none',white))
  add('hida',44,44,p('M5 21Q14 18 16 8Q24 -3 31 13L39 32Q23 40 5 21','#fff5d7','none')+p('M4 23Q14 18 16 8Q24 -3 31 13L39 32M16 15Q16 27 25 34'))
  for(const baked of [false,true]){
    add(baked?'gyoza_a':'gyoza',80,50,p('M3 37Q13 8 40 10Q68 9 77 37Q79 47 40 47T3 37Z',baked?'#ffcb65':'#fff1cb')+
      repeat(5,i=>`<g transform="rotate(${(i-2)*27} 40 43)">`+p('M32 13Q37 -3 44 7L48 17',baked?'#ffac44':'#fffaea')+'</g>')+
      (baked?p('M8 39Q40 46 72 39Q66 45 40 45T8 39','#e68132','none')+
      mirror('').concat(e(28,28,3,4,ink),e(52,28,3,4,ink),e(20,34,5,3,'#ff8868'),e(60,34,5,3,'#ff8868'),p('M35 32Q40 40 45 32')):''),2.7)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()
