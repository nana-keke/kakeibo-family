(() => {
  const ink='#293953', white='#fffefa', cream='#fff2cf', pink='#ff9391'
  const svg=(body,w=100,h=100,line=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p=(d,c='none',s=ink,l=3.5)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at=(x,y,b,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`
  const pair=(b,w=120)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const star=(x,y,k,c=cream)=>at(x,y,p('M0-12L4-4L13-3L6 3L8 12L0 8L-8 12L-6 3L-13-3L-4-4Z',c,'none'),k)
  const art={}
  const add=(key,body,w,h,line)=>{art['janken/'+key]=svg(body,w,h,line)}

  // 手袋の手首を共通にし、指の間には背景が見えるすき間を残す。
  const glove=(shape,detail)=>p(shape,white,ink,4)+
    p('M29 72Q46 84 73 71L66 85H35Z','#dce8f5','none')+detail+
    p('M32 81Q49 84 68 81C76 80 76 94 69 94Q50 97 31 94C24 93 25 80 32 81Z',white,ink,4)
  add('te_gu',glove('M34 84C30 75 11 73 11 52V35Q12 23 27 24C27 10 44 9 47 19C51 7 68 11 68 23C79 17 88 25 88 36V52Q88 68 67 84Z',
    p('M27 24V43M47 19V40Q47 52 58 51Q68 51 68 40V23M68 39Q69 53 80 49Q88 47 88 37')+
    p('M12 55C11 42 19 38 30 38H49C63 38 61 56 49 57L38 58Q49 61 50 71',white)))
  add('te_choki',glove('M34 84C23 77 14 68 15 55Q15 46 28 43L17 19C12 6 29 1 34 12L48 40L60 11C65-1 82 6 77 19L66 44Q75 42 78 49Q90 49 87 64Q84 75 67 84Z',
    p('M78 49L75 59Q72 68 64 65Q57 63 60 54L63 48Q64 45 66 44M75 59Q76 69 86 65')+
    p('M16 58Q13 46 28 43L48 46C61 48 57 64 45 62L34 60Q43 64 44 72',white)))
  add('te_pa',glove('M34 84Q26 78 19 66L5 47C0 37 12 31 19 38L30 49L18 23C13 12 27 6 32 17L43 40L41 12C40 1 56 0 57 11L59 39L65 17C68 6 83 10 80 22L73 46L83 33C90 24 101 33 95 42L86 59Q81 73 67 84Z',
    p('M30 49Q45 48 50 64M59 54Q65 50 72 51','none',ink,3)))
  for(const [id,top,side] of [['gu','#ff7269','#da4053'],['choki','#ffda52','#efa12d'],['pa','#62caff','#3287db']]){
    add('dai_'+id,e(50,50,47.8,48,side,ink)+e(50,46,46,44,top,ink)+
      p('M12 39Q15 21 32 15M39 12l3-1','none','#ffffff',4))
  }

  const eye=(x,y,r)=>e(x,y,r,r*1.18,ink)+e(x-r*.28,y-r*.45,r*.33,r*.33,white)
  const laugh=(x,y,k)=>at(x,y,p('M-11 0Q0 3 11 0C11 19-11 19-11 0Z','#843c50',ink,2.8)+
    p('M-7 8Q0 3 7 8Q0 16-7 8Z','#ff8890','none'),k)
  function animal(id,fur,ear,scarf){
    const bear=id==='kuma', rabbit=id==='usagi', cat=id==='neko', fox=id==='kitsune', monkey=id==='saru', panda=id==='panda'
    const paw=panda?ink:fur
    let ears, marks=''
    if(rabbit) ears=at(40,32,e(0,0,12,29,fur,ink)+e(0,-1,5.5,21,ear),1,-13)
    else if(cat||fox) ears=p(fox?'M15 57Q5 26 12 11Q31 16 48 38Z':'M14 56Q12 26 19 17Q33 20 48 37Z',fur)+
      p('M21 44L20 26L36 38Z',ear,'none')
    else ears=at(monkey?19:28,monkey?64:36,e(0,0,monkey?17:16,17,paw,ink)+e(0,0,9,9,ear))
    const head=pair(ears)+p(fox?'M60 31Q95 30 103 61L114 67Q104 94 60 96Q16 94 6 67L17 61Q25 30 60 31Z':
      'M60 30C90 30 106 47 106 69C106 90 84 97 60 97C36 97 14 90 14 69C14 47 30 30 60 30Z',fur)
    if(monkey) marks=p('M60 50C32 28 18 60 28 78C39 99 81 99 92 78C102 60 88 28 60 50Z',cream,'none')
    if(panda) marks=pair(at(39,63,e(0,0,12,15,ink),1,32))
    if(cat) marks=pair(p('M16 55l12 5-12 3M45 34l5 12 2-14','#bb6641','none')+p('M25 74L8 71M25 79L10 84','none',ink,2.4))+
      p('M56 32L60 49L64 32Z','#bb6641','none')
    if(fox) marks=p('M9 68Q34 62 60 76Q86 62 111 68Q99 94 60 94Q21 94 9 68Z',cream,'none')+pair(e(41,49,5,2.8,cream))
    if(bear||cat) marks+=e(60,78,21,14,cream)
    for(const state of ['','_w','_a']){
      const joy=state==='_a', wow=state==='_w'
      const arm=joy?'M41 103Q25 97 19 83C13 71-2 81 5 96Q15 117 36 120Z':
        'M39 100C20 101 18 124 30 122Q38 121 45 110Z'
      const body=pair(p(arm,paw))+e(60,108,27,26,fur,ink)+e(60,116,16,15,cream)+
        pair(e(41,129,14,9,paw,ink))+
        p('M32 91Q59 99 88 91L85 102L60 115L35 102Z',scarf)+star(60,104,.46)
      const eyes=joy?p('M33 65Q40 53 47 65','none',panda?white:ink,4):
        (wow||panda?e(40,63,9,10,white,panda?'none':ink):'')+eye(40,63,wow?6.4:5.1)
      const face=pair(eyes+e(30,76,7,4,pink))+
        (rabbit?e(60,70,4,3,'#db6575'):p('M55 69Q60 67 65 69Q65 73 60 74Q55 73 55 69Z',ink,'none'))+
        (state?laugh(60,76,joy?1.08:.9):p('M50 77Q54 84 60 77Q66 84 70 77M60 77V73','none',ink,2.7))
      add(id+state,body+head+marks+face,120,140,3.5)
    }
  }
  animal('kuma','#c98750','#ffbc93','#39c4b9')
  animal('usagi','#fff7f2','#ffb4be','#ef6285')
  animal('neko','#ffbe61','#ff978f','#5199eb')
  animal('saru','#ad6849','#f6b084','#ffbe35')
  animal('panda',white,'#576580','#ef6468')
  animal('kitsune','#ff953d','#7c4951','#55bca8')
  for(const joy of [false,true]){
    const wings=pair(p(joy?'M24 54C5 51 2 33 3 30Q8 24 27 39Z':'M22 48Q-2 56 6 71Q13 75 25 64Z','#ffce35'),100)
    add('hiyoko'+(joy?'_a':''),pair(e(35,89,11,5,'#ff942d',ink),100)+wings+
      p('M43 18Q29 2 46 6L53 13Q66-2 66 12L61 19C97 27 105 86 50 87C-3 87 1 27 43 18Z','#ffe34c')+
      e(50,73,22,10,'#fff49e')+pair(e(25,57,7,4,pink)+(joy?p('M26 46Q32 35 38 46'):eye(32,45,4.5)),100)+
      (joy?laugh(50,55,1):'')+p('M39 54Q50 43 61 54Q50 64 39 54Z','#ff942d',ink,2.8))
  }

  const cloud=p('M0 0C-16-2-12-22 3-21C7-51 48-51 52-24C71-33 85-10 70-2Q43 4 0 0Z',white,'none')
  const sky=p('M0 0H375V667H0Z','#a2e4ff','none')+
    at(5,134,cloud,1.2)+at(199,101,cloud,.67)+at(321,122,cloud,.92)
  const flower=(x,y,k,c)=>at(x,y,[0,72,144,216,288].map(r=>at(0,0,e(0,-6,4.7,5,c),1,r)).join('')+e(0,0,4,4,'#ffb62e'),k)
  const flag=(x,y,k)=>at(x,y,p('M0 0V-123','none',ink,8)+p('M0 0V-123','none','#ffe4a2',4)+
    p('M-3-115C-36-133-54-97-91-114L-76-90L-91-66C-57-49-35-84-3-67Z','#ff5967')+
    p('M-8-107Q-22-114-38-106','none','#ffabb0',4)+star(-43,-91,1.32,white)+e(0,-126,7,7,'#ffcf43',ink),k)
  const lawn=y=>at(0,y,p('M-5 0Q165-41 380 0V440H-5Z','#bce989','none')+
    p('M-5 56Q176-27 380 56V440H-5Z','#fff0bd','none')+
    pair(flower(21,27,1,white)+flower(54,12,.68,'#ff92a3')+flower(6,2,.6,'#ffd654')+
      p('M29 5l-5-9M35 5l5-7','none','#62bc79',4),375))
  const shadow=(x,y,w)=>e(x,y,w,7,'#dfbd77')
  // 各段の奥から手前へ。ひよこの足裏は枠の下端より約2px上。
  const step=(x,y,top,front,edge)=>at(x,y,
    p('M0 6H152V53Q152 57 147 57H6Q0 57 0 51Z',front,edge,2.6)+
    p('M1 9L10-9Q11-12 16-12H152V9Z',top,edge,2.6)+
    p('M6 15H140','none',top,4)+star(26,35,.9,top))
  const stairs=flag(294,153,.71)+
    step(287,160,'#a1f5e5','#50c9c0','#368496')+
    step(262,215,'#fff29a','#ffc556','#ce8145')+
    step(234,270,'#ffbeb0','#ff837f','#c35f65')
  const hills=p('M-5 228Q44 114 137 196Q207 251 291 150Q338 105 380 140V335H-5Z','#72c9a6','none')+
    p('M-5 194Q65 185 167 247Q289 270 380 194V335H-5Z','#98dc86','none')
  const tree=at(28,281,p('M-6 0L-4-62H5L8 0Z','#ad7953','#53726b',3)+
    p('M-2-32C-46-29-52-79-30-95C-26-146 27-146 31-93C56-64 32-27-2-32Z','#41b597','#468881',3)+
    p('M-32-66Q-41-82-27-94C-19-141 25-134 26-92Q13-61-6-74Q-21-58-32-66Z','#7ad48c','none')+
    e(-13,-101,6,6,'#fff3a4')+e(16,-66,5,5,'#fff3a4'))
  const border=pair(p('M0 627Q12 611 31 632Q56 613 73 648Q87 643 104 667H0Z','#91d882','none')+
    flower(17,641,.85,'#ff9098')+flower(50,653,1,white),375)
  add('bg',sky+hills+tree+lawn(312)+e(314,327,87,7,'#9dcf74')+stairs+
    shadow(150,343,54)+e(240,330,18,3,'#d1b573')+border,375,667,2.8)
  const confetti=[[64,169,20],[119,109,-35],[178,73,18],[283,138,-28],[320,218,35],
    [58,297,-42],[142,269,34],[227,285,-23],[266,235,26],[97,218,-15],[307,314,28]]
    .map(([x,y,r],i)=>at(x,y,p('M-4-8H4V8H-4Z',['#ff7282','#ffbe31','#2cbca9','#9574dd'][i%4],'none'),1,r)).join('')
  add('bg_goal',sky+at(-17,273,cloud,1.5)+at(248,274,cloud,1.7)+
    at(0,124,hills)+lawn(389)+flag(184,373,1.84)+confetti+
    star(170,249,1,white)+star(252,177,1.35,'#fff48c')+star(83,253,.7,white)+
    shadow(110,424,43)+shadow(250,422,45)+border,375,667,2.8)
  window.ART = Object.assign(window.ART || {},art)
})()
