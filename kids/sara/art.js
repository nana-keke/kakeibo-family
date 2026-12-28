(() => {
  const ink='#293953', white='#fffaf0', gold='#ffdb68'
  const svg=(body,w,h,line=4)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p=(d,f='none',s=ink)=>`<path d="${d}" fill="${f}" stroke="${s}"/>`
  const e=(x,y,a,b,f,s=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}"/>`
  const dot=(x,y,r,f)=>e(x,y,r,r,f,'none')
  const at=(x,y,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`
  const pair=b=>b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`
  const art={}
  const colors=['#ff6256','#56aeff','#55d7a4','#ffca40']
  const plate=c=>p('M3 14C3 1 87 1 87 14Q84 25 62 27L59 31H31L28 27Q6 25 3 14Z',c)+e(45,13,42,9,white)+e(45,13,33,5,'#ffefd6','none')
  colors.forEach((c,i)=>art['sara/sara'+i]=svg(plate(c),90,34,3.6))
  const eyes=(x,y)=>dot(x,y,4.4,ink)+dot(x-1,y-1.5,1.5,'white')
  const face=y=>dot(15,y+5,4,'#ff9580')+dot(45,y+5,4,'#ff9580')+eyes(21,y)+eyes(39,y)+p(`M26 ${y+5}q4 6 8 0`)
  const foods={
    nikuman:p('M19 13Q26 2 32 8Q42 4 43 15C67 32 60 56 30 56S-6 31 19 13Z','#fff6df')+p('M17 22Q20 16 26 15M31 14L30 20M37 15L42 20','none','#e5b987')+face(33),
    shumai:p('M8 24Q8 8 30 8T52 24L49 48Q46 56 30 56T10 48Z','#efa873')+p('M4 20Q10 13 17 21Q25 28 33 20Q40 15 47 20Q54 15 56 22L51 49Q46 56 30 56T9 49Z','#ffe69b')+e(30,12,8,8,'#83cd53')+face(35),
    harumaki:[0,16].map((y,i)=>at(0,y,p('M4 21Q2 15 8 13L45 3Q51 2 53 8L57 22Q58 28 52 30L15 40Q8 41 7 35Z',i?'#ffca58':'#ed993a')+p('M10 18L29 24L43 9','none','#d8832d'))).join('')+face(36),
    ebi:p('M35 40Q25 35 16 40Q1 49 4 30Q6 10 27 9Q48 6 53 25Q57 40 43 47Q53 44 57 53Q46 59 37 54Q24 58 20 49Q24 42 35 40Z','#ff8361')+p('M13 14Q21 15 22 21M34 10L32 17M51 22L45 24','none','#fff0c5')+face(27),
    goma:e(30,31,25,25,'#eda34c')+[[14,21],[21,14],[31,17],[40,13],[46,21],[10,30],[50,32],[17,46],[27,50],[39,47]].map(([x,y])=>e(x,y,2,3,'#fff0ad','none')).join('')+face(30),
    purin:p('M12 17Q14 10 30 10T48 17L56 46C57 59 3 59 4 46Z',gold)+p('M10 23Q8 9 30 9T50 23Q45 32 40 24Q36 20 30 24Q15 29 10 23Z','#b96337')+face(36)
  }
  for(const [name,b] of Object.entries(foods)) art['sara/'+name]=svg(b,60,60,3)
  const fur=['#fffdf5','#ffb441','#ffb5b9','#fff6ec']
  function child(i,happy){
    const f=fur[i], coat=['#eb4751','#288ecd','#16af99','#ac69d6'][i]
    const ear=[
      e(25,32,17,17,ink),
      e(25,32,16,16,f)+dot(25,31,8,'#f48051'),
      p('M39 27Q15 5 8 22Q5 38 25 46Z','#fa858e'),
      p('M31 40C12 -6 45 -10 50 35Z',f)+p('M37 28L33 15','none','#ffabb7')
    ][i]
    const paw=i===0?ink:f
    const arms=happy?'M35 101Q10 102 5 78Q4 64 17 67L40 84Z':'M28 92Q8 108 19 116Q33 122 43 101Z'
    const marks=[
      e(39,62,13,15,ink,'none'),
      p('M43 31L48 43L52 29M56 28L60 46L64 28M15 56L26 61L15 65',ink,'none'),
      '', ''
    ][i]
    return svg(pair(e(41,126,15,9,paw)+p(arms,paw))+
      p('M24 116Q25 77 60 77T96 116Q96 128 60 128T24 116Z',coat)+
      p('M29 117Q60 125 91 117M60 97V119M51 108H69','none',gold)+dot(60,108,4,gold)+
      pair(ear)+p('M12 66C12 39 31 25 60 25S108 39 108 66Q108 96 60 96T12 66Z',f)+
      pair(marks+e(29,76,8,5,'#ff918b','none')+dot(40,63,7,ink)+dot(38,61,2.5,'white'))+
      (happy?p('M49 76Q60 79 71 76C71 94 49 94 49 76Z','#ff7478'):p('M51 78Q60 88 69 78'))+
      (i===2?e(60,70,12,7,'#ff8895')+pair(dot(55,70,2,ink)):i===3?p('M57 70L60 73L63 70Z','#ef8993'):e(60,71,5,3,ink,'none')),120,140)
  }
  ;['panda','tora','buta','usagi'].forEach((name,i)=>{
    art['sara/'+name]=child(i,false)
    art['sara/'+name+'_a']=child(i,true)
  })
  const lantern=h=>at(0,h,p('M0 -180V40M0 42V62M-5 60V70M5 60V70','none','#ecaa40')+
    e(0,0,29,33,'#ff6153','#da4942')+e(0,0,15,33,'none','#ed4136')+
    p('M-13 -33H13M-13 33H13','none',gold)+e(-19,-9,4,8,'#ffb490','none'))
  const cloud=p('M0 23H83Q103 21 95 10Q90 4 80 10C79 -8 49 -8 46 10Q31 3 26 16H0Z','#ffe4a0','none')
  const stage=p('M0 0H375V667H0Z','#fff2d7','none')+
    at(-12,165,cloud)+at(258,130,cloud,1.3)+at(118,62,cloud,.8)+at(10,373,cloud,.7)+at(290,472,cloud)+
    p('M0 61Q95 10 187 32Q280 10 375 61','none','#efb760')+
    at(57,0,lantern(113),.87)+at(318,0,lantern(113),.87)+at(122,0,lantern(96),.59)+at(253,0,lantern(96),.59)+
    p('M0 560H375V667H0Z','#ffcd91','none')+p('M0 560H375V572H0Z','#ec8962','none')+
    p('M0 611H375M0 655H375M86 572L55 667M289 572L320 667M187 572V667','none','#f3b57e')
  const table=e(187.5,363,159,39,'#d84840','none')+
    p('M29 219V332C29 388 346 388 346 332V219Z','#ed564b')+
    p('M31 314C31 370 344 370 344 314','none',gold)+e(187.5,219,158.5,66,'#ffbf51')+
    e(187.5,218,148,57,'#ffe6a2','#fff3c2')+
    Object.values(foods).map((b,i)=>at([106,187,268,111,187,263][i],i<3?191:241,
      at(-45,-17,plate(colors[i%4]))+at(-30,-61,b),.79)).join('')
  art['sara/bg']=svg(stage+[104,270].map(x=>e(x,660,34,6,'#eaa16c','none')).join(''),375,667,3)
  art['sara/bg_goal']=svg(stage+table,375,667,3)
  window.ART=Object.assign(window.ART||{},art)
})()
