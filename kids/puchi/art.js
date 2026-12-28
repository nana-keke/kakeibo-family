(() => {
  const ink='#293953', white='#fffdf5', gold='#ffcf49', red='#ff7575', mint='#61d6c5', tan='#eaa769'
  const e=(x,y,r,h,f,s=ink,w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`
  const p=(d,f='none',s=ink,w=4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`
  const box=(x,y,w,h,r,f,s=ink,b=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`
  const art={}
  function add(name,body,w=160,h=w){
    art['puchi/'+name]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${w===375?'preserveAspectRatio="xMidYMax slice"':''} stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
  }
  const pair=fn=>[-1,1].map(fn).join('')
  const dot=(x,y,r,f)=>e(x,y,r,r,f,'none')
  const face=(x,y,d)=>pair(i=>dot(x+i*d,y,6,ink)+dot(x+i*d-2,y-2,2,white)+e(x+i*d*1.55,y+11,8,5,'#ff9491','none'))+p(`M${x-9} ${y+9}q9 12 18 0`)
  const shadow=(x,y,r)=>e(x,y,r,8,'#bc79542a','none')
  const room=box(0,0,375,210,0,'#fff4d8','none')+box(0,200,375,467,0,'#ffdaaa','none')+
    p('M0 253H375M0 334H375M0 442H375M0 582H375M93 200L6 667M282 200L369 667','#ffffff00','#efbc88',2)+
    box(0,185,375,16,0,'#f4c592','none')+
    pair(i=>`<g transform="translate(${187+i*105} 116)">${p('M-36 0Q-18 8 0 8T36 0','none','#edcca2',2)+[-1,0,1].map(j=>p(`M${j*24-10} ${j?4:8}l10 19 10-19Z`,j?mint:red,'none')).join('')}</g>`)
  add('bg',room+shadow(187,170,48)+shadow(187,544,142),375,667)
  add('bg_goal',room+shadow(187,421,58)+shadow(86,422,46)+shadow(289,422,46)+pair(i=>p(`M${187+i*94} 233l${i*13} -22m${i*8} 42l${i*21} -9`,'none','#ffa65c',8)),375,667)
  for(const [id,f] of [['neko','#ffba69'],['inu',white],['hiyoko',gold]]){
    const chick=id==='hiyoko'
    const ears=chick?p('M44 22Q28 0 54 13Q69 -5 65 23',gold):
      id==='inu'?pair(i=>e(55+i*33,30,17,25,tan)):
      p('M11 44L15 6Q17 2 40 21H70Q94 2 95 7L99 44',f)
    for(const up of [false,true]){
      const feet=pair(i=>e(55+i*20,96,13,8,chick?'#ff9947':f))
      const head=e(55,56,45,41,f)+(id==='inu'?e(36,48,15,17,tan,'none'):chick?p('M46 61Q55 52 64 61L55 69Z','#ff9448','#293953',3):p('M43 20l2 9M55 17v13M67 20l-2 9','none','#cf7739',5))+
        (up?pair(i=>p('M'+(48+i*17)+' 49q7 -12 14 0')+e(55+i*27,61,8,5,'#ff9491','none'))+
          p('M42 62Q55 65 68 62C68 90 42 90 42 62Z','#7e3441',ink,3)+
          p('M46 75Q55 69 64 75Q55 86 46 75','#ff858d','none')+
          (chick?p('M43 62Q55 52 67 62Q55 66 43 62','#ff9947',ink,2):dot(55,56,3,ink)):
          face(55,49,17)+(chick?'':dot(55,57,3,ink)))
      const arms=up?pair(i=>'<g transform="translate(55 0) scale('+i+' 1)">'+p('M31 72Q48 58 52 21C54 5 39 3 37 18Q34 38 22 49Z',f)+'</g>'):pair(i=>e(55+i*28,83,9,13,f))
      add(id+(up?'_a':''),ears+feet+(up?'<g transform="translate(11 8) scale(.8 .9)">'+head+'</g>'+arms:head+arms),110)
    }
  }
  add('sheet',`<g opacity=".45">${box(2,2,302,361,18,'#8ce6ff','#429dcc',3)+box(6,6,294,353,15,'none',white,2)}</g>`,306,365)
  add('puku',e(25,25,23,23,'#bff5ffbc','#459dcd',2)+p('M6 26A19 19 0 0 0 44 26','none','#77cbe9',4)+p('M10 20Q13 11 23 9','none','white',5)+dot(31,10,2,'white')+dot(36,34,3,'white'),50)
  add('pechi',p('M4 24Q1 11 15 10Q25 2 34 11Q48 12 45 26Q49 38 33 39Q21 46 14 38Q3 38 4 24Z M7 19L18 23L13 29M29 10L25 18M43 30L32 27L27 38','#cff7ff66','#70b9d3',2),50)
  const front=p('M12 153Q140 193 268 153V310Q268 334 245 334H35Q12 334 12 310Z',gold)+p('M116 173Q140 175 164 173V332H116Z',red)+p('M32 191V297','none','#ffe996',9)
  add('hako_a',front,280,340)
  add('hako',box(12,104,256,230,20,gold)+box(116,110,48,224,0,red)+box(4,76,272,68,13,'#ffdf77')+box(112,76,56,68,5,red)+pair(i=>p(`M140 74C${140+i*90} -94 ${140+i*172} 111 140 74Z`,red))+e(140,68,24,21,'#ff9891'),280,340)
  const wheels=pair(i=>e(80+i*39,138,16,16,ink)+dot(80+i*39,138,7,'#bdeaff'))
  add('densha',wheels+box(14,26,132,108,22,red)+box(27,10,106,20,10,mint)+box(24,41,112,65,16,'#dcfaff')+face(80,68,24)+pair(i=>e(80+i*44,119,7,7,gold)))
  add('robot',p('M80 33V16')+e(80,13,10,10,red)+pair(i=>box(80+i*29-15,122,30,32,10,mint)+e(80+i*60,110,14,19,gold))+box(35,85,90,52,14,mint)+e(80,117,10,10,red)+box(12,27,136,72,22,'#95e3ff')+face(80,56,26))
  add('kuma',pair(i=>e(80+i*45,32,23,23,tan)+dot(80+i*45,32,12,'#ffcfaa')+e(80+i*48,106,18,19,tan))+e(80,115,43,37,tan)+pair(i=>e(80+i*34,135,21,19,tan)+dot(80+i*34,136,10,'#ffe2bc'))+p('M55 98L105 121V98L55 121Z',mint)+e(80,63,58,46,tan)+e(80,78,22,16,white,'none')+face(80,65,22)+dot(80,72,5,ink))
  add('ahiru',p('M52 82Q104 102 146 70Q166 154 76 154Q9 154 20 101Z',gold)+p('M76 109Q98 116 123 102Q109 146 76 129','#ffe884','#ec9635')+e(62,59,48,47,gold)+e(62,73,21,10,'#ff993e')+face(62,55,20))
  window.ART = Object.assign(window.ART || {},art)
})()
