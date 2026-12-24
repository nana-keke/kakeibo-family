(() => {
  const ink = '#293953', white = '#fffdf2'
  const svg = (w,h,line,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':w===75?' preserveAspectRatio="none"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,l=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`
  const fill = (d,c) => p(d,c,'none')
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const r = (x,y,w,h,c,t=0,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${t}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')

  // 店内と店先に同じ鯛とのれんを掛ける。
  const tai = p('M-16-11Q-10-30 10-22L7-13M-5 10Q1 23 13 20L10 11','#ffae49')+
    p('M-36 0C-25-21 3-25 25-5Q32-15 41-14Q42-5 37 0Q42 6 41 14Q31 14 25 5C6 24-24 21-36 0Z','#ff6660')+
    fill('M-32 3Q-10 14 22 5Q-9 27-32 3','#ffdca8')+
    p('M-12-10Q-6 0-12 8M-3 0Q10-10 9 1Q8 11-3 0Z','#ffbc54','#a83e46',2.4)+
    e(-22,-3,4,4,ink)+e(-23,-4,1.5,1.5,'white')+p('M-5-12l5-1M15-4q4 3 0 6','none','#fff0b8',2.6)
  const lantern = p('M0-86V-31')+r(-11,-33,22,66,ink,4)+
    r(-20,-27,40,54,'#ed5147',18,ink)+r(-17,-25,30,47,'#ff8060',14)+
    p('M-17-14Q0-19 17-14M-18-5Q0-9 18-5M-18 5Q0 1 18 5M-17 14Q0 10 17 14','none','#d84439',2.4)+
    p('M-10-12Q-12-8-12 0','none','#ffe4a6',4)
  const panel = (half,color) => {
    const edge = half-5
    return p(`M-${half} 0H${half}V86Q0 94 -${half} 86Z`,color,'#294875',2.5)+
      p(`M-${edge} 77Q0 81 ${edge} 77M-${edge} 71Q0 75 ${edge} 71`,'none','#92d9de',2)
  }
  const waves = repeat(3,j=>p(`M${-17+j*5} 54a${17-j*5} ${17-j*5} 0 0 1 ${34-j*10} 0`,'none','#b1e6e6',3))
  const curtain = pair(at(55,0,panel(25,'#3778b0')+waves)+at(107,0,panel(25,'#3366a0')+waves),375)+
    at(187.5,0,panel(53.5,'#3778b0'))
  const shop = y => at(0,y,r(-10,-16,395,22,'#b96c40',0,'#784331')+r(-10,-12,395,5,'#fbb766')+
    curtain+e(187.5,39,48,32,'#ffedbb',ink)+at(185,41,tai)+pair(at(58,91,lantern),375))
  const posts = pair(r(0,0,31,405,'#ce8050',0,'#995333')+r(8,0,7,395,'#f2a85d'),375)
  const bg = svg(375,667,3,r(0,0,375,667,'#ffedc4')+posts+r(31,0,313,162,'#ffda99')+
    r(31,162,313,9,'#e6a460')+r(31,171,313,6,'#ffe0a3')+shop(38))
  const sparkle = fill('M0-11Q2-2 9 0Q2 2 0 11Q-2 2-9 0Q-2-2 0-11','#ffaf28')
  const goal = svg(375,667,3,r(0,0,375,667,'#a6eaff')+
    r(0,106,375,299,'#ffdf9d')+posts+
    r(39,160,297,235,'#a86140',4,ink)+r(48,169,279,215,'#fff1cb')+
    repeat(2,i=>r(137+i*94,174,7,210,'#db965e'))+r(48,280,279,7,'#db965e')+
    shop(133)+repeat(13,i=>at(-8+30*i,0,
      p('M0 63H30L32 120Q15 139-2 120Z','#4188a1',ink,2.6)+
      r(5,70,6,37,'#7dced0',3)+e(15,118,14,9,'#69b4bc',ink)))+
    r(-10,54,395,16,'#37738d',6,ink)+r(-10,57,395,4,'#80d1d2')+
    r(-10,390,395,277,'#ffe3a2')+r(-10,388,395,9,'#d79561')+
    [80,187,295].map(x=>e(x,422,38,7,'#dba561')).join('')+
    pair(at(52,300,sparkle)+at(130,329,sparkle,.7)+at(112,267,sparkle,.78),375)+
    fill('M0 491Q185 455 375 491V667H0Z','#ffd184')+
    pair(r(20,530,46,6,'#efb56c',3)+r(42,542,10,6,'#efb56c',3),375))
  const dai = svg(375,375,3,r(-10,0,395,375,'#ffd38b')+
    r(-10,0,395,110,'#ffe2a5')+r(-10,2,395,6,'#fff2c8')+
    p('M-10 1.5H385M-10 110H385M-10 244H385','none','#945938')+
    r(-10,111,395,132,'#677589')+r(-10,246,395,6,'#fff0b6')+
    r(-10,350,395,25,'#d68b4e')+r(-10,349,395,4,'#a7613c')+
    pair(r(12,280,64,5,'#eeb36a',3)+r(84,280,14,5,'#eeb36a',3)+r(57,329,53,5,'#eeb36a',3),375))
  const rail = svg(75,118,2,r(0,0,75,118,'#dce4e9')+r(0,4,75,6,'#f6f9fb')+r(0,108,75,7,'#bdcbd5')+
    p('M37 1Q53 59 37 117','none','#a3b3c1',2.5)+p('M0 1H75M0 117H75','none','#526073',2))
  const plate = c => svg(84,30,2.4,p('M2 12Q7 29 42 29T82 12Z','#e2edf3',ink,2)+
    e(42,12,40,10,c,ink)+e(42,12,32,7,white)+e(42,13,25,4.5,'#dcebf0')+
    p('M11 9Q16 7 23 6','none','#fff9db',2.3))

  const food = b => svg(70,50,2.6,b)
  const rice = p('M10 32Q8 15 33 16Q60 14 60 32Q64 39 57 43Q54 48 46 46Q40 49 34 47Q25 49 21 46Q9 47 10 40Q6 37 10 32Z',white,ink,2.6)+
    p('M14 35l2 3M24 40l3-2M38 42l2-3M50 37l3 1','none','#c3d6df',2.6)
  const nigiri = salmon => food(rice+
    p('M3 29Q7 11 22 8Q38 4 54 10Q64 15 67 29Q68 37 60 34Q36 25 10 35Q1 38 3 29Z',salmon?'#ff853a':'#ef4254',ink,2.7)+
    fill('M5 29Q22 14 51 20Q60 22 65 30Q65 34 60 32Q34 23 9 33Q4 35 5 29',salmon?'#f46529':'#ca2949')+
    (salmon?p('M20 11Q20 22 12 30M34 9Q33 20 25 27M46 11Q46 21 39 27M57 16Q57 23 53 29','none','#ffe7b8',3.5):
    p('M35 12l-8 10M48 14l-7 9','none','#ff8086',3))+
    p('M11 22Q14 16 21 14','none','#ffd6bd',3.2))
  const ebi = food(rice+p('M47 21Q50 6 65 4Q69 10 61 17Q69 17 68 26Q59 30 48 27Z','#ff6242',ink,2.5)+
    p('M3 31Q6 13 23 10Q43 6 55 21Q58 26 51 29Q33 26 12 36Q2 39 3 31Z','#fff1d3',ink,2.6)+
    fill('M5 30Q7 22 12 19Q17 23 17 32L11 34Q5 36 5 30M17 15Q21 13 26 12Q33 18 31 28L25 30Q25 21 17 15M33 12Q40 12 45 16Q48 19 47 27L41 26Q40 18 33 12','#ff7946')+
    p('M11 25l3-4M21 17l3-1','none','white',2.5))
  const tamago = food(rice+p('M4 17Q4 13 9 12L50 6Q55 5 59 8L66 15V27L55 32L10 36Q4 36 4 31Z','#ffa826',ink,2.6)+
    fill('M6 16L52 8L64 16L53 21L6 25Z','#ffe65a')+p('M9 18L21 16M57 21l5-3','none','#fff7ae')+
    p('M24 10L37 8L46 16V46Q39 48 31 47V19Z','#344959',ink,2.4)+fill('M28 11L36 10L42 16L33 18Z','#56727a'))
  const ikura = food(p('M6 19H64L62 37C60 51 10 51 8 37Z','#344459',ink,2.6)+
    p('M14 28l1 8M20 31v3','none','#618081',3.5)+e(35,19,29,11,'#263344',ink)+
    [[18,14],[29,10],[42,10],[53,15],[29,19],[43,19],[14,20],[24,24],[36,25],[49,23],[57,19]].map(([x,y])=>
      e(x,y,6,5.6,'#ff6528','#aa3424')+e(x-1.5,y-1.5,2,1.6,'#fff1aa')).join(''))
  const roll = p('M-16 0H16V15C16 28-16 28-16 15Z','#364859',ink,2.6)+
    p('M-11 10v5','none','#678489')+e(0,0,16,11,white,ink)+
    p('M-8-2L-1-6L8-2L6 4L-4 5Z','#99de48','#278056',2.5)+e(-2,-1,3,2,'#e3f9a4')
  const kappa = food(at(48,15,roll)+at(20,24,roll))
  const inari = food(p('M4 33Q8 14 18 11Q31 5 54 11Q65 14 66 31Q68 41 56 44Q35 50 13 45Q2 44 4 33Z','#df812c',ink,2.7)+
    fill('M6 33Q10 17 19 13Q40 7 54 14Q62 16 63 29Q53 23 45 30Q24 39 6 33','#ffb84a')+
    p('M10 37Q18 37 21 41M50 40Q57 33 61 34M26 24l3-2M40 19l2 1M39 34l3-1','none','#bb5b21',2.6)+
    p('M14 25Q17 17 26 17M32 15h3','none','#ffe59c',3.3))
  const purin = food(p('M9 37L16 13H54L61 37C63 51 7 51 9 37Z','#ffce44',ink,2.7)+
    fill('M12 35L18 15H46L50 34Q42 46 12 38Z','#ffe978')+
    p('M15 15C14 3 56 3 55 15L56 21Q55 25 50 22Q43 19 41 26Q38 31 34 26Q32 20 25 21Q12 24 15 15Z','#b65428',ink,2.5)+
    p('M23 13Q28 10 36 11','none','#ffb364')+p('M19 28l-1 6','none',white,4))

  // 顔の輪郭と手だけを差し替え、足と胴の位置は共通にする。
  const animal = (id,happy) => {
    const tan = id==='tanuki', seal = id==='azarashi', croc = id==='wani'
    const rac = id==='araiguma', owl = id==='fukurou'
    const [fur,tip,bib] = {
      tanuki:['#d99655','#754638','#ffedbf'],
      azarashi:['#edfaff','#a8ddf0','#ffffff'],
      wani:['#75d874','#46af77','#fff4a7'],
      araiguma:['#a9b6ca','#47516b','#fff9e4'],
      fukurou:['#bf7651','#985245','#ffe6ac']
    }[id]
    const edge = (d,c) => p(d,c,ink,4)
    const feet = owl ? pair(edge('M28 142Q28 130 43 133Q56 134 55 145Q51 151 45 146Q39 150 35 146Q28 149 28 142Z','#ffb535')) :
      pair(e(38,139,17,9,seal?fur:tip,ink))
    const body = edge('M23 119Q22 78 60 77Q98 78 97 119Q97 143 60 143Q23 143 23 119Z',fur)+
      e(60,119,26,21,bib)+(owl?pair(p('M43 110q5 8 10 0M55 122q5 8 10 0','none','#d99453',3.5)):
      croc?p('M44 111H76M44 124H76','none','#ebc868'):seal?pair(e(33,119,4,3,tip)+e(38,128,3,2,tip)):'')+feet
    const ears = tan?pair(e(25,22,17,17,fur,ink)+e(25,22,10,10,tip)):
      rac?pair(edge('M12 38Q4 9 12 5Q21 2 43 21Z',fur)+fill('M17 28L15 12L31 22Z',tip)):''
    const head = croc ? edge('M13 57Q10 35 22 27C21 1 50 1 60 18C70 1 99 1 98 27Q110 35 107 57Z',fur)+
      edge('M60 43C80 34 115 39 115 65C115 88 91 96 60 96C29 96 5 88 5 65C5 39 40 34 60 43Z',fur)+
      fill('M10 69Q18 92 60 93Q102 92 110 69Q86 81 60 78Q34 81 10 69Z',bib)+
      pair(e(51,49,3,3.5,'#328363')+edge('M22 75L29 85L34 77Z',white)) :
      owl ? edge('M11 37Q18 24 9 7Q29 8 39 17Q60 8 81 17Q91 8 111 7Q102 24 109 37C132 108-12 108 11 37Z',fur)+
        fill('M60 39C38 5 0 38 15 68Q25 90 60 92Q95 90 105 68C120 38 82 5 60 39',bib)+
        pair(e(35,45,19,20,white)+p('M43 19l5 5','none','#f3b875',4)):
      edge(happy?'M10 48C13-7 107-7 110 48C132 112-12 112 10 48Z':
        'M9 52C12-9 108-9 111 52C123 111-3 111 9 52Z',fur)+
      (tan?pair(e(35,46,20,19,tip))+e(60,68,42,23,bib):
       rac?fill('M13 50Q13 29 38 26Q54 27 60 42Q66 27 82 26Q107 29 107 50L101 70Q60 112 19 70Z',bib)+
         fill('M10 47Q26 29 47 38L60 47L73 38Q94 29 110 47Q105 68 80 64Q60 55 40 64Q15 68 10 47Z',tip)+e(60,69,30,20,bib):
       e(60,65,34,25,bib)+pair(p('M24 55L8 51M24 62L7 64','none','#628ca9',2.8))+
       p('M39 24Q44 20 49 20','none','white',5))
    const y = croc?30:44, x = croc?38:35
    const eyes = pair(at(x,y,happy ?
      p('M-8 2Q0-10 8 2','none',tan||rac?white:ink,5):
      e(0,0,owl?10:7,owl?12:9,ink,tan||rac?white:'none')+
      e(-2,-3,2.8,3,'white')+e(2,3,1.4,1.4,'#bde5ff')))
    const cheeks = pair(e(croc?24:27,croc?62:happy?62:63,happy?14:9,happy?10:5,'#ff9587'))
    const nose = croc?'':owl?edge('M52 49Q60 43 68 49L60 56Z','#ffba36'):
      e(60,49,8,5.5,ink)+e(58,47,2.5,1.3,'#a6bdd0')
    const mouth = happy ? p('M46 63Q60 80 74 63','none',ink,4.5):
      e(60,66,19,13,'#852f48',ink)+fill('M46 71Q60 61 74 71C70 79 50 79 46 71','#ff7680')
    const hand = happy ?
      edge('M29 110C14 105 3 83 12 74C19 66 31 69 34 80Q39 98 29 110Z',tip)+
      p('M17 82q0-5 5-6','none',fur,3.5):
      edge('M27 91Q9 96 10 118Q13 131 24 124Q34 116 36 102',tip)
    return svg(120,150,4,body+ears+head+eyes+cheeks+nose+mouth+pair(hand))
  }
  const animals = {}
  for (const id of ['tanuki','azarashi','wani','araiguma','fukurou']) {
    animals['sushi/'+id] = animal(id,false)
    animals['sushi/'+id+'_a'] = animal(id,true)
  }
  window.ART = Object.assign(window.ART || {}, {
    'sushi/bg':bg, 'sushi/bg_goal':goal, 'sushi/dai':dai, 'sushi/rail':rail,
    'sushi/s_aka':plate('#ff5455'), 'sushi/s_ao':plate('#4398f5'), 'sushi/s_ki':plate('#ffce27'),
    'sushi/n_maguro':nigiri(false), 'sushi/n_sake':nigiri(true), 'sushi/n_ebi':ebi,
    'sushi/n_tamago':tamago, 'sushi/n_ikura':ikura, 'sushi/n_kappa':kappa,
    'sushi/n_inari':inari, 'sushi/n_purin':purin, ...animals
  })
})()
