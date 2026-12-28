(() => {
  const ink='#293953', white='#fffdf6', pink='#ff98ac'
  const svg=(w,h,body,line=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p=(fill,d)=>`<path fill="${fill}" d="${d}"/>`
  const e=(x,y,r,s,c)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${s}" fill="${c}"/>`
  const at=(x,y,a,b)=>`<g transform="translate(${x} ${y}) rotate(${a})">${b}</g>`
  const pair=f=>f(1)+`<g transform="translate(120 0) scale(-1 1)">${f(-1)}</g>`
  const soft=b=>`<g stroke="none">${b}</g>`
  const art={}
  const flower=(x,y,c)=>at(x,y,0,Array.from({length:6},(_,i)=>at(0,0,i*60,e(0,-11,7,10,c))).join('')+e(0,0,7,7,'#ffcd58'))
  const room=goal=>svg(375,667,soft(
    `<rect width="375" height="667" fill="${goal?'#fff0df':'#fff4d9'}"/>`+
    (goal?Array.from({length:10},(_,i)=>`<rect x="${40*i}" width="19" height="395" fill="#ffe4dd"/>`).join('')+
    p('#ff939c','M-5 35 Q187 176 380 35 V45 Q187 190 -5 45Z')+
    [61,124,187,250,313].map((x,i)=>flower(x,114-(x-187)**2/570,['#ff9eb2','#84dccc','#ffc55e'][i%3])).join('')+
    [72,303].map(x=>at(x,175,0,p('#f77e96','M0 0 Q-45 -34 -31 9 Q-26 20 0 5 Q37 29 32 -9 Q29 -24 0 0 M-6 4 L-25 44 L-10 39 L-4 48 L3 8 L17 46 L22 35 L34 38 L7 2Z')+e(0,2,10,10,'#ffbdac'))).join('')+
    p('#ffc9b7','M0 370H375V667H0Z')+e(187,423,153,14,'#efafa1')+
    [flower(56,506,'#fff6df'),flower(318,457,'#fff6df'),flower(298,542,'#ff94aa')].join('')
    :[58,104,269,315].map((x,i)=>at(x,108,0,p('#ffffff','M-17 0V-38Q-17 -46 -10 -46H10Q17 -46 17 -38V0Z')+p(['#ffd9ac','#ffced1','#bde9de','#ffdc96'][i],'M-14 -4V-26H14V-4Z M-19 -42V-51H19V-42Z')+e(-7,-17,3,6,white))).join('')+
    p('#edc599','M0 107H375V121H0Z')+p('#ffe1b6','M0 107H375V114H0Z')+
    p('#ffdbad','M0 250H375V667H0Z')+p('#f7bf87','M0 250H375V257H0Z')+
    e(187,509,139,36,'#f2bb89'))))
  art['cake/bg']=room(false)
  art['cake/bg_goal']=room(true)
  for(const [id,fur,patch] of [['usagi','#fff6f2',pink],['kuma','#e7a364','#ffce92'],['neko','#ffca71','#ed9050'],['panda',white,ink]]){
    const rabbit=id==='usagi', cat=id==='neko', panda=id==='panda'
    const ear=rabbit?e(39,32,13,29,fur)+soft(e(39,29,6,19,patch)):
      cat?p(fur,'M13 52 Q9 4 20 10 L48 31Z')+soft(p('#ffa598','M20 37L19 19L35 32Z')):
      e(26,30,18,17,panda?ink:fur)+soft(e(26,30,10,9,patch))
    const paw=panda?ink:fur
    for(const happy of [false,true]){
      art['cake/'+id+(happy?'_a':'')]=svg(120,140,
        pair(()=>ear)+e(60,106,36,26,fur)+soft(e(60,110,23,19,white))+
        pair(()=>e(37,126,15,8,paw))+
        e(60,65,48,42,fur)+
        soft(pair(()=>e(30,78,10,6,pink)+(panda?at(39,63,25,e(0,0,14,17,ink)):'')+
          e(40,63,7,8,panda?white:ink)+e(38,60,2.5,2.5,panda?ink:white)))+
        (cat?pair(()=>p('none','M18 71L7 68 M19 77L8 80')):'')+
        (rabbit?'':soft(e(60,78,17,13,'#fff1dc')))+
        e(60,72,3,1.8,ink)+
        (happy?p('#f96c7d','M49 79Q60 81 71 79C70 98 50 98 49 79Z'):
          p('none','M51 79Q60 89 69 79'))+
        pair(()=>happy?at(17,94,-32,e(0,0,10,19,paw)):at(29,106,-38,e(0,0,10,15,paw))),4)
    }
  }
  art['cake/dai']=svg(280,224,
    e(140,129,137,89,'#8cdad9')+e(140,124,137,87,'#dcfaf5')+
    p('#ffe1af','M15 92H265V119A125 82 0 0 1 15 119Z')+
    p('#ff9da7','M15 111A125 82 0 0 0 265 111V119A125 82 0 0 1 15 119Z')+
    p('#fff4ef','M15 92H265V105A125 82 0 0 1 15 105Z')+
    e(140,92,125,82,white),4)
  art['cake/cream']=svg(50,50,p('#ffc0d2','M9 26Q5 19 15 13Q26 9 26 3Q40 8 40 21C59 40 32 51 13 44Q-4 37 9 26Z')+
    p('none','M9 26Q29 24 31 14 M15 37Q35 36 40 21')+soft(e(15,31,4,2,white)),2.8)
  art['cake/fukuro']=svg(70,110,p('#ffc2d3','M26 25L14 6Q20 1 31 8Q42 -1 55 7L44 26Z')+
    p('#b1dce5','M25 77L31 104H39L45 77Z')+
    p(white,'M26 22Q-6 33 10 60L26 86H44L60 60Q76 33 44 22Z')+
    soft(p('#ffd6e1','M14 60Q35 72 56 60L44 81H26Z'))+e(35,22,12,5,'#ff7895'))
  const fruit=(name,b)=>art['cake/'+name]=svg(60,60,b,3)
  fruit('ichigo',p('#ff485e','M6 29C1 2 58 2 54 29Q49 50 30 57Q11 52 6 29Z')+p('#72ca73','M25 12L13 6L26 7L31 2L35 8L48 7L39 14L44 20L31 16L20 21Z')+
    soft([[16,27],[29,30],[43,26],[22,39],[36,42]].map(([x,y])=>e(x,y,2,3,'#ffe398')).join('')))
  fruit('budou',p('#75cc85','M28 18Q29 1 48 4Q47 19 28 18Z')+[[30,45],[20,32],[41,32],[15,19],[36,18],[29,28]].map(([x,y])=>e(x,y,11,11,'#9962cc')+soft(e(x-3,y-4,3,2,'#eddcff'))).join(''))
  fruit('kiwi',e(30,30,27,27,'#87cb4c')+soft(e(30,30,20,20,'#c4ed70')+e(30,30,10,10,'#fff6ce')+Array.from({length:12},(_,i)=>at(30,30,i*30,e(0,15,1.5,3,ink))).join('')))
  fruit('choco',p('#874635','M30 56C-22 22 15 -13 30 14C48 -13 79 24 30 56Z')+soft(p('#bc7250','M9 28Q5 6 22 11Q28 13 30 22Q47 1 51 22Q32 17 23 38Z')+e(16,19,4,5,'#ffe1ba')))
  window.ART=Object.assign(window.ART||{},art)
})()
