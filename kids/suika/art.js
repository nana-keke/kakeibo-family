(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = b => b+`<g transform="translate(100 0) scale(-1 1)">${b}</g>`
  const white='#fffdf0', red='#ff5962', green='#60cb79'
  function beach(evening) {
    const sky=evening?'#ffad93':'#93e3ff', sea=evening?'#88cbd1':'#48cbdc'
    const cloud=p('M0 24Q0 10 17 12C22 -8 50 -6 54 13Q76 9 76 24Z',white,'none')
    return svg(375,667,`<rect width="375" height="667" fill="${sky}" stroke="none"/>`+
      e(112,evening?179:90,39,39,'#ffdc68')+at(23,120,1.25,cloud)+at(202,67,.83,cloud)+
      p('M0 198H375V360H0Z',sea,'none')+
      p('M0 198H375M20 222h42m8 0h10m81 15h40m-83 -24h20m161 45h64M7 263h27', 'none',white)+
      p('M0 283Q53 294 112 285T233 286T375 282V667H0Z',evening?'#ffcf98':'#ffe4a4','none')+
      p('M0 282Q53 293 112 284T233 285T375 281','none',white)+
      at(274,168,.82,p('M0 0L-25 166','none','#ad7453')+
        p('M-76 27Q-49 -29 0 -14Q51 -9 70 48Q52 36 34 42Q16 29 -5 36Q-23 24 -42 31Q-59 21 -76 27Z','#ff806d')+
        p('M-42 31Q-22 -10 0 -14Q-7 6 -5 36Q-23 24 -42 31M0 -14Q33 0 34 42Q52 36 70 48Q51 -9 0 -14',white,'none')+e(0,-16,5,5,'#ffc74e',ink))+
      [78,187,296].map(x=>e(x,evening?421:332,41,7,'#cb9260')).join('')+
      p('M29 399l7 -4m7 9h5m270 39l7 -3m8 7h5M66 640h9m236 -7h6','none','#e6ae69')+
      (evening?'':e(187,544,151,72,'#dcad73')+e(187,540,150,71,'#72cefa','#397ca9')+e(187,540,139,63,'none','#c2f3ff')+e(187,534,95,18,'#50aedb')),2.8)
  }
  const rind=p('M95 21C154 21 185 52 185 94C185 138 148 164 95 164S5 138 5 94C5 52 36 21 95 21Z',green)+
    pair(p('M85 24Q52 43 57 71L51 80Q47 129 79 160Q42 145 39 95L44 86C39 55 62 31 85 24M55 30Q24 54 26 82L21 90Q21 121 38 142Q8 122 8 94Q9 53 55 30','#218763','none')).replace('translate(100 0)','translate(190 0)')+
    p('M94 23L86 62L91 71L85 109L96 161L103 111L100 98L105 67Z','#218763','none')+
    p('M94 25Q91 8 78 11Q70 10 75 4Q97 0 101 24Z','#97c84f')+e(39,57,8,5,'#ccffad')+e(28,69,4,3,'#ccffad')
  const seeds = points => points.map(([x,y])=>p(`M${x} ${y}q-8 11 0 11q8 0 0 -11`,ink,'none')).join('')
  const half=p('M5 75Q6 27 50 20Q84 19 84 79Q84 137 44 145Q1 139 5 75Z',green)+
    e(49,82,38,63,'#ebffa6',ink)+e(49,82,32,56,red)+seeds([[39,46],[57,58],[32,76],[62,88],[44,107]])+
    p('M34 40l5 -5','none','#ffb8a2')
  const slice=p('M2 2H58Q55 34 30 34Q5 34 2 2Z',green)+p('M5 4H55Q51 29 30 29Q9 29 5 4','#eaffa5','none')+
    p('M5 4H55Q48 24 30 24Q12 24 5 4',red,'none')+seeds([[18,6],[30,10],[42,6]])
  const art={
    bg:beach(false),bg_goal:beach(true),
    s0:svg(190,170,rind,4),
    s1:svg(190,170,rind+p('M94 40L82 61L100 68L88 88'),4),
    s2:svg(190,170,rind+p('M94 40L76 63L92 72L75 103L99 111L91 145L113 104L91 96L109 65L89 58Z',red),4),
    s3:svg(190,170,`<g transform="rotate(-13 45 82) translate(0 18)">${half}</g><g transform="translate(190 0) scale(-1 1) rotate(-13 45 82) translate(0 18)">${half}</g>`,4),
    sara:svg(110,80,e(55,55,52,19,white,ink)+e(55,55,43,12,'#bdebf3')+at(25,5,1,slice)+at(5,28,.87,slice)+at(53,28,.87,slice)),
    bou:svg(40,190,p('M11 179L10 88C10 65 2 48 3 24C3 -3 37 -3 37 24C38 48 30 65 30 88L29 179C29 191 11 191 11 179Z','#edaa60')+p('M11 37Q8 15 18 12M17 98V155','none','#ffdf98')+p('M12 163H28M12 173H28','none','#bd7545'))
  }
  const shell=e(50,51,47,46,'#b5e678',ink)+e(50,51,42,41,'#339b70',ink)+
    pair(p('M40 26L50 32V44L40 50L30 44V32ZM30 44L20 50V62L30 68L40 62V50M20 50L9 44M20 62L12 68M40 26V12','none','#165948'))
  const tail=p('M61 80Q79 82 94 63C102 54 99 88 79 93Q68 96 57 91Z','#653c2c')
  for(const [id,color] of [['kame','#8edd82'],['rakko','#653c2c'],['kani','#ff795d']]){
    const crab=id==='kani', otter=id==='rakko'
    const back=crab?pair(p('M24 69L9 66L4 73M25 76L12 79L9 86M28 83L21 94')+
      p('M21 57Q-3 51 5 28L15 38L20 24Q36 40 21 57Z',color)):
      otter?tail+pair(e(13,34,6,7,color,ink)):shell
    const body=back+pair(e(30,91,12,7,color,ink))+e(50,75,30,22,color,ink)+e(50,77,21,17,'#ffedaf')+
      (otter?e(50,40,37,29,color,ink)+e(50,41,33,25,'#fff0ce'):
        crab?e(50,51,37,28,color,ink):e(50,45,31,25,color,ink))
    for(const happy of [false,true]){
      const y=crab?47:otter?36:43
      const face=pair(e(33,y,5,6,ink)+e(32,y-2,1.8,1.8,'white')+e(25,y+10,6,4,'#ff9894'))+
        (otter?pair(p('M34 45L5 40M34 49L4 51M35 52L10 61','none','#51352a')):'')+
        at(50,y+6,1,otter?e(0,-1,6,4,ink)+(happy?p('M-9 5Q0 8 9 5Q8 18 0 18Q-8 18 -9 5Z','#e95266'):p('M0 1Q-3 8 -8 5M0 1Q3 8 8 5')):
          happy?p('M-8 0Q0 4 8 0Q6 17 -5 10Z','#e95266'):p('M-7 1Q0 10 7 1'))
      art[id+(happy?'_a':'')]=svg(100,happy?120:104,at(0,happy?16:0,1,body+face+
        (happy?at(24,66,.87,slice):'')+pair(e(happy?26:22,happy?76:69,8,9,color,ink))))
    }
  }
  window.ART = Object.assign(window.ART || {},Object.fromEntries(Object.entries(art).map(([key,value])=>['suika/'+key,value])))
})()

