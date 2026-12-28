(() => {
  const ink='#293953', cream='#fff5d8'
  const svg=(w,h,body,line=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p=(d,c='none',s=ink,w=3.5)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const pair=b=>b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const art={}
  function field(goal){
    return svg(375,667,
      p('M0 0H375V320H0Z','#a4e3fa','none')+
      e(259,83,32,32,'#fff2af')+
      repeat(2,i=>{
        const x=58+i*249,y=89+i*36
        return e(x,y,48,11,'#fffdf0')+e(x,y-7,21,17,'#fffdf0')
      })+
      p('M0 198Q30 180 60 201L159 104Q173 89 188 106L259 181Q302 133 375 167V302H0Z','#91c9ce','none')+
      p('M132 131L159 104Q173 89 188 106L211 132L186 126L171 138L156 125Z','#e3f6ef','none')+
      p('M0 211Q69 185 172 233Q303 177 375 202V300H0Z','#94d5ac','none')+
      [19,49,321,355].map((x,i)=>`<g transform="translate(${x} 274) scale(${i%2?0.72:1})">`+
        p('M-4 0V-42H4V0Z','#bcaa84','none')+
        p('M0 -126L-23 -78H-14L-31 -32Q0 -25 31 -32L14 -78H23Z','#6abb99','none')+'</g>').join('')+
      p('M0 270Q188 260 375 270V667H0Z','#cef197','none')+
      p('M135 273L177 212L216 217L251 273Z','#f4bf76','none')+
      p('M135 273L177 212L216 273Z','#ffe398','none')+
      p('M157 273L177 232L194 273Z','#c99971','none')+
      repeat(16,i=>`<g transform="translate(${12+i*79%352} ${297+i*47%342})">`+p('M-6 -4L0 1L5 -6','none','#a7d775',3)+
        (i%3?'':e(10,-5,5,4,'#fffde0')+e(10,-5,2,2,'#ffbf53'))+'</g>')+
      (goal?pair(e(110,420,55,8,'#aedb80')).replace('translate(120','translate(375'):
        e(100,266,42,6,'#aedb80')+e(275,266,42,6,'#aedb80')+e(187,472,147,13,'#aedb80')+
        p('M0 490H375V667H0Z','#ffd699','none')+
        repeat(3,i=>p('M0 '+(499+i*72)+'h375','none','#efb575',3))+
        p('M17 532q40 -6 79 0M268 551q32 -5 85 0M115 654q54 -6 95 0','none','#f3be82',3)))
  }
  art.bg=field(false)
  art.bg_goal=field(true)
  const coats={kuma:'#cb8552',kitsune:'#ff993b',inu:'#fff3d5',buta:'#ffa8ad'}
  function animal(id,happy){
    const c=coats[id]
    const ear={
      kuma:e(24,28,18,18,c,ink)+e(24,28,10,10,'#f7bc91'),
      kitsune:p('M12 54Q4 4 12 4Q22 4 47 28Z',c)+p('M17 36L16 15L33 31Z',cream,'none'),
      inu:p('M41 25Q14 2 6 37Q-3 82 24 72L40 47Z','#a76342'),
      buta:p('M16 48Q-4 9 16 12Q38 13 42 32Z',c)+p('M17 34L13 20Q26 21 30 30Z','#e57586','none')
    }[id]
    const arm=happy?'M37 108Q13 82 5 98Q0 112 34 120':'M32 94Q6 100 18 115Q28 123 39 107'
    return svg(120,140,
      pair(e(42,126,14,8,c,ink))+e(60,99,34,31,c,ink)+e(60,110,21,15,cream)+
      pair(p(arm,c))+pair(ear)+
      p('M9 61C9 31 30 17 60 17S111 31 111 61C111 88 87 96 60 96S9 88 9 61Z',c)+
      (id==='kitsune'?p('M12 60Q35 56 60 75Q85 56 108 60Q109 94 60 94Q11 94 12 60',cream,'none'):'')+
      (id==='inu'?e(39,48,18,19,'#e9a365'):'')+
      (id==='kuma'||id==='inu'?e(60,71,21,17,cream):'')+
      pair(e(26,69,10,6,'#ff8283')+(happy?p('M30 55Q37 42 44 55','none',ink,5):e(37,53,7,8,ink)+e(35,50,2.5,2.5,'white')))+
      (id==='buta'?e(60,65,15,10,'#ff8595',ink)+pair(e(55,65,2,4,ink)):e(60,63,7,5,ink))+
      (happy?p('M49 77Q60 80 71 77C70 94 50 94 49 77Z','#f66a70'):p('M51 77Q60 87 69 77')))
  }
  for(const id of Object.keys(coats)){
    art[id]=animal(id,false)
    art[id+'_a']=animal(id,true)
  }
  art.konro=svg(300,190,
    p('M29 121L22 176Q22 184 30 184H52L65 130M271 121L278 176Q278 184 270 184H248L235 130','#69819a')+
    p('M4 117L17 148Q21 163 44 164H256Q279 163 283 148L296 117Z','#dc5351')+
    p('M4 117L25 27Q29 10 48 10H252Q271 10 275 27L296 117Q300 140 278 140H22Q0 140 4 117Z','#ff8062')+
    p('M16 124L39 23H261L284 124Z','#744556')+
    repeat(4,j=>repeat(9,i=>{
      const x=52+i*24+(i-4)*j*1.4,y=37+j*24
      return e(x,y,13,11,['#ff6041','#e54539','#ff9041'][(i+j)%3])+e(x-3,y-2,7,5,'#ffcc55')
    }))+
    repeat(13,i=>p('M'+(42+i*18)+' 22L'+(18+i*22)+' 125','none','#524457',5))+
    repeat(7,i=>p('M'+(38-i*4)+' '+(24+i*16.5)+'h'+(224+i*8),'none','#dce5e9',4))+
    p('M16 124L39 23H261L284 124Z','none',ink,5)+
    repeat(5,i=>e(110+i*20,152,5,5,ink)),4)
  art.kushi=svg(270,20,p('M31 7H250L268 10L250 13H31C-7 30 -7 -10 31 7Z M23 10Q9 4 9 10Q9 16 23 10Z','#ffcf75',ink,2.5))
  art.sara=svg(96,44,p('M2 19Q4 40 48 40T94 19Z','#c77940')+e(48,18,46,16,'#ffc67a',ink)+e(48,18,37,11,'#e89a51','#b96738'),2.6)
  function food(id,cooked){
    const marks=p('M19 32L29 22M23 46L45 24M39 48L52 35','none','#87382a',4)
    let body=''
    if(id==='niku'){
      body=p('M5 37Q11 6 38 6C61 5 73 32 61 51Q52 68 34 59C14 69 0 58 5 37Z',cooked?'#bc5a33':'#ff7571')+
        p('M10 40Q20 52 34 46T60 43M32 47Q28 34 17 29','none',cooked?'#f8ae62':'#ffe0bd',5)
    }else if(id==='piman'){
      body=p('M32 16Q30 6 38 3L44 8L39 18Z','#71b532')+
        p('M35 16C10 2 -2 29 11 53Q16 65 27 59Q36 69 45 59Q58 65 63 43C71 16 51 6 35 16Z',cooked?'#73982c':'#63ce42')+
        p('M27 59Q18 41 26 26M45 59Q52 39 45 26','none','#367535',3)+p('M13 34Q13 26 18 23','none','#d9ff91',4)
    }else if(id==='corn'){
      body=e(35,38,30,27,cooked?'#e99620':'#ffcc25',ink)+e(35,30,29,25,cooked?'#ffbc26':'#ffe552',ink)+e(35,30,16,13,'#fff3ae','#ed9a26')+
        repeat(12,i=>`<g transform="translate(35 30) scale(1 .85) rotate(${30*i})">`+p('M0 17V28','none','#de8822',2.4)+'</g>')
    }else if(id==='tomato'){
      body=e(35,37,30,28,cooked?'#db3924':'#ff4946',ink)+
        p('M35 12L46 5L44 13L57 17L41 20L35 28L29 20L14 17L27 13L24 5Z','#71bd38',ink,2.5)+e(17,31,4,6,'#ffe1b8')
    }else{
      body=p('M43 48Q57 33 66 38L61 49L67 57Q58 62 43 55Z','#fa5439')+
        p('M53 20C44 0 9 4 5 32C1 57 27 72 48 58Q56 49 44 43C25 46 27 31 43 35Q61 37 53 20Z',cooked?'#ff7636':'#ffaf97')+
        p('M31 11Q22 21 27 32M10 32Q20 28 27 36M19 54Q19 44 31 41M37 60L39 47','none','#fff3d8',5)
    }
    return svg(70,70,body+(cooked?marks:''))
  }
  for(const id of ['niku','piman','corn','tomato','ebi']){
    art[id]=food(id,false)
    art[id+'_y']=food(id,true)
  }
  window.ART=Object.assign(window.ART||{},Object.fromEntries(Object.entries(art).map(([name,value])=>['bbq/'+name,value])))
})()
