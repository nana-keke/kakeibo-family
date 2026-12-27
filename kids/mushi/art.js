(() => {
  const ink='#293953', white='#fffef4', pink='#ff8890', gold='#ffcb48'
  const art={}
  function add(name,body,w=80,h=80,line=3) {
    art['mushi/'+name]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  }
  const path=(d,c='none',s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}"/>`
  const oval=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at=(x,y,body,r=0,size=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${size})">${body}</g>`
  const pair=(body,w=80)=>body+`<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const face=pair(oval(31,0,3.6,5,ink)+oval(30,-1.6,1.3,1.5,white)+oval(25,5,4,2.5,pink))+path('M36 4Q40 9 44 4')
  const colors={kabuto:'#aa5941',kuwagata:'#525780',chou:'#ffb72e',tento:'#ff4a44',semi:'#ba773a'}
  for(const [kind,c] of Object.entries(colors)){
    const butterfly=kind==='chou', horn=kind==='kabuto', stag=kind==='kuwagata'
    const y=horn||stag?32:24
    const crown=horn?path('M34 24L35 14L27 7L31 3L40 8L49 3L53 7L45 14L46 24Z',c):
      stag?pair(path('M26 25Q13 12 30 3L28 12L35 11L31 23Z',c)):
      pair(path('M33 18Q29 7 21 6')+oval(21,6,3,3,ink))
    const legs=pair(path('M24 38L16 33L12 28M22 47L12 47L9 51M24 58L17 63L16 68'))
    const head=oval(40,y,kind==='semi'?22:19,15,butterfly?'#fff39e':kind==='tento'?'#67718b':c,ink)+at(0,y,face)
    for(const flying of [false,true]){
      const wings=flying?pair(path('M38 43C12 13 -9 38 10 53Q23 60 38 47Z','#dbfaff')+path('M32 44L10 39','#fff','#96cddc')):''
      const spread=flying?'M40 40C14 7 -9 22 9 45C-3 67 25 79 40 51Z':'M40 40C21 13 0 21 12 46C5 66 26 80 40 52Z'
      const shell=butterfly?pair(path(spread,c)+oval(flying?14:19,34,6,7,'#fff4ac')+oval(21,57,7,7,'#ff7390',ink)+oval(21,56,3,3,white)):
        kind==='semi'?pair(path(flying?'M39 39Q4 20 2 41Q4 61 36 53Z':'M39 36Q8 29 16 72Q35 72 39 36Z','#b2ecde',ink)+path(flying?'M33 43L9 40M24 42L14 51':'M34 41L21 64M28 53L20 48','none','#569c99')):
        pair(path(flying?'M39 39Q9 18 3 51Q5 65 15 65Q28 63 39 39Z':'M40 35C9 26 7 76 40 76Z',c)+
          (kind==='tento'?oval(flying?13:26,50,5,5,ink)+oval(flying?22:33,flying?40:65,4,4,ink):oval(flying?15:27,47,3,5,'#ffffff88')))
      add(kind+(flying?'_t':''),legs+wings+oval(40,50,butterfly?9:kind==='tento'?24:19,25,butterfly?'#fff198':c,ink)+path('M30 59Q40 63 50 59M34 68H46')+shell+crown+head)
    }
  }
  const mesh=Array.from({length:9},(_,i)=>{
    const d=(i-4)*12, a=Math.sqrt(54*54-d*d)
    return path(`M${65+d} ${65-a}v${2*a}M${65-a} ${65+d}h${2*a}`,'none',white)
  }).join('')
  add('ami',path('M59 119H71V245Q65 257 59 245Z','#ffb652')+path('M59 209H71V245Q65 257 59 245Z','#37cbb3')+
    oval(65,65,58,58,'#ffffff20',ink)+`<g opacity=".83" stroke-width="2">${mesh}</g>`+
    oval(65,65,54,54,'none',ink)+oval(65,65,56,56,'none','#ff745a')+path('M21 31Q29 20 40 15','none',white),130,260,4)
  add('kago',path('M10 35Q11 4 55 5Q99 4 100 35','none','#296b62')+
    path('M6 31H104L101 87Q101 96 91 96H19Q9 96 9 87Z','#b2fff346')+
    [18,42,68,92].map(x=>path(`M${x} 37v49`,'none','#58ba89')).join('')+
    path('M8 84H102Q103 96 93 96H17Q7 96 8 84Z','#48c28a')+
    path('M4 36V26Q4 19 13 19H97Q106 19 106 26V36Z','#60d876')+path('M17 25H48','none',white)+path('M44 31H66V42H44Z',gold),110,100,3.5)
  function forest(dusk){
    const leaf=dusk?'#92ae79':'#79cc78', light=dusk?'#e4d675':'#b8e96b'
    const sky=dusk?'#ffbb91':'#9de5fa', lawn=dusk?'#e6b678':'#cdea88'
    const blade=(x,y,r,s,c)=>at(x,y,path('M0 0Q-36 -53 0 -106Q35 -57 0 0',c,'none')+path('M0 -5V-77','none','#518755'),r,s)
    const flower=(x,y,s,c)=>at(x,y,Array.from({length:8},(_,i)=>at(0,0,oval(0,-28,16,23,c),45*i)).join('')+oval(0,0,25,25,gold),0,s)
    let scene=path('M0 0H375V667H0Z',sky,'none')+
      oval(255,122,47,47,dusk?'#fff3a3':'#fff7b9')+
      [[140,143],[315,82],[215,251]].map(([x,y])=>at(x,y,path('M-53 0Q-60 -23 -30 -22C-23 -58 22 -52 24 -24Q56 -30 55 0Z',white,'none'))).join('')+
      path('M0 355Q66 271 120 322Q185 246 246 316Q331 238 375 289V500H0Z',dusk?'#c29b94':'#90d7ae','none')+
      path('M0 404Q107 365 203 399T375 376V667H0Z',lawn,'none')+
      path('M-5 476Q147 410 380 452V667H-5Z',dusk?'#ffcf94':'#ffe4a7','none')
    for(const [x,y] of [[13,454],[137,402],[218,391],[317,424],[279,651],[60,534],[157,623],[365,567]]){
      scene+=oval(x,y,49,8,'#93753926')+path(`M${x-9} ${y}l-6 -10m12 10l3 -17m4 17l9 -12`,'none',leaf)
    }
    if(dusk) return scene+blade(6,452,23,1.7,leaf)+blade(345,455,-15,1.3,leaf)+flower(353,362,.55,pink)+oval(187,419,65,8,'#98644138')
    return scene+oval(68,441,94,16,'#749d5355')+
      path('M9 -5H118L113 131Q156 127 195 78L212 98Q176 158 115 169Q106 379 148 431Q113 431 91 410L81 445Q45 447 41 423L-9 442Z','#c98b57','#855239')+
      path('M26 103Q17 300 23 372M53 284Q50 359 67 386M95 127L90 175M42 162Q66 136 61 201T42 162','none','#a96b42')+
      [[0,70,94],[101,26,102],[180,28,69],[365,10,76],[33,111,46]].map(([x,y,r])=>oval(x,y,r,r,leaf)).join('')+
      blade(364,433,-19,2.7,leaf)+blade(347,439,14,2,light)+blade(190,416,44,1.6,leaf)+blade(210,410,-29,1.12,light)+blade(149,419,20,1.26,leaf)+
      path('M350 422Q320 185 222 155M286 445Q315 393 290 326','none','#448b59')+
      at(255,200,path('M-66 8Q-26 -75 65 -13Q21 65 -66 8Z',light,'#499356')+path('M-57 7L52 -11M-19 0L-4 -26M8 -4L30 12','none','#70b851'),-15)+
      flower(290,335,1.14,'#ff9cb0')+flower(365,247,.55,white)+
      oval(102,490,73,12,'#96753436')+path('M51 433L45 484Q99 506 157 484L154 433Z','#bb724a','#83503e')+
      path('M65 454L62 474M129 458L134 483M90 481V466','none','#935031')+
      oval(102,433,52,26,'#ffda8b','#83503e')+oval(102,433,38,17,'none','#dfa15e')+oval(102,433,23,10,'none','#dfa15e')+
      blade(37,500,-27,.54,leaf)+flower(40,488,.31,white)+blade(352,541,-15,.9,leaf)+flower(344,485,.39,gold)
  }
  add('bg',forest(false),375,667,4)
  add('bg_goal',forest(true),375,667,4)
  for(const dark of [false,true]){
    const skin=dark?'#c88157':'#ffcf9c', hair=dark?'#432e3a':'#70412e'
    const shirt=dark?'#ff7260':'#48c6ce'
    const wave=path('M54 111Q26 111 18 83C-1 81 3 58 14 64Q17 50 23 63L24 71Q35 64 31 81L59 94Z',skin)
    const feet=pair(path('M48 137H70V165H48Z',skin)+path('M69 158V174H36Q32 159 49 158Z','#ed5546'),150)
    const curls=dark?pair(oval(31,65,22,23,hair,ink)+oval(23,83,17,17,hair,ink),150):oval(75,65,53,44,hair,ink)
    add(dark?'natsu':'haru',feet+wave+at(150,0,'<g transform="scale(-1 1)">'+wave+'</g>')+
      path('M43 118H107L110 146L78 149L75 141L72 149L40 146Z','#4986c8')+
      path('M48 89Q75 76 102 89L119 97L109 115L101 111L104 133H46L49 111L41 115L31 97Z',shirt)+
      path('M52 94L103 141','none',ink)+path('M52 94L103 141','none','#ffe29c')+
      at(88,112,art['mushi/kago'].split('>')[1] ? art['mushi/kago'].slice(art['mushi/kago'].indexOf('<g'),-6):'',8,.42)+
      curls+pair(oval(29,73,10,11,skin,ink),150)+oval(75,65,47,37,skin,ink)+
      (dark?pair(oval(43,44,15,15,hair)+oval(61,42,16,14,hair),150):path('M29 63Q25 22 76 25Q122 24 122 63Q93 58 83 42Q68 60 29 63Z',hair))+
      pair(oval(55,71,6,8,ink)+oval(53,68,2,2,white)+oval(43,82,9,5,pink),150)+
      path('M63 80Q75 84 87 80C84 98 66 98 63 80Z','#ff6468')+
      path('M30 39Q32 5 75 5Q118 5 120 39Z',gold)+path('M32 26Q75 18 118 26L120 39H30Z',shirt)+
      oval(75,40,69,10,'#ffdb68',ink)+path('M48 17L55 14M62 13L69 12','none',white),150,180,4)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
