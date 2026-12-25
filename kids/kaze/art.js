(() => {
  const ink='#293953', white='#fffefa'
  const svg=(w,h,b,t=3.6)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round" fill="none">${b}</g></svg>`
  const p=(d,c='none',s=ink,t)=>`<path d="${d}" fill="${c}" stroke="${s}"${t?' stroke-width="'+t+'"':''}/>`
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at=(x,y,b,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const pair=(b,w=120)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const eye=(x,y)=>e(x,y,4,5.6,ink)+e(x-1,y-2,1.5,1.6,white)
  const cheek=(x,y)=>e(x,y,7,4.5,'#ff9385')
  const laugh=p('M-10 0Q0 3 10 0C9 17-9 17-10 0Z','#923f46',ink,2.8)+e(0,8,5,2.6,'#ff9689')
  const sun=happy=>at(75,75,repeat(12,i=>at(0,0,p('M-8-55L-3-70Q0-75 4-70L9-55Z',i%2?'#ffb32e':'#ff923c'),1,i*30))+
    e(0,0,52,52,'#ffb12e',ink)+e(0,-4,49,46,'#ffdf52')+p('M-35-22Q-28-34-14-37','none','#fff69d',6)+
    cheek(-31,10)+cheek(31,10)+(happy?p('M-27-4q8-14 16 0M11-4q8-14 16 0')+at(0,7,laugh,1.25):
    p('M-27-5q8 10 16 0M11-5q8 10 16 0')+e(0,12,4,5,ink)))
  const cloud=(d,light)=>svg(170,100,p(d,'#d3ecfa')+p(light,white,'none')+p(d),4)
  const house=p('M27 66L123 66L144 199Q75 215 6 199Z','#ffd18a')+
    p('M29 78L107 78L119 201Q62 209 9 197Z','#fff1bd','none')+
    p('M21 96h14m64 26h13m-7 8h15M22 172h13m-6 8h11M111 183h14','none','#eeae71',6)+
    p('M49 205V161a26 26 0 0 1 52 0V205Q75 208 49 205Z','#37acae')+
    p('M61 197v-40m14 40v-51m14 51v-40','none','#208089',3)+e(88,174,5,5,'#ffde56',ink)+
    e(75,103,20,20,white,ink)+e(75,103,14,14,'#88dbf1',ink)+p('M61 103h28M75 89v28')+
    p('M5 65Q23 30 64 7Q75 0 86 7Q127 30 145 65Q150 80 129 76Q75 70 21 76Q0 80 5 65Z','#ef6050')+
    p('M22 59Q35 37 59 23','none','#ffab76',8)+p('M10 68Q75 59 140 68','none','#b93e42',4)
  const blades=repeat(4,i=>at(115,115,
    p('M0 0V-105','none',ink,10)+p('M0 0V-105','none','#ffda88',4)+
    p('M0-106L29-106Q38-106 38-97L31-50Q30-42 22-38L0-27Z',['#ff7161','#ffcc3f','#4cc8ba','#689ded'][i])+
    p('M9-95h18M9-79h15M9-63h12','none','#fff7de',5),1,90*i))+
    e(115,115,18,18,'#fff3c0',ink)+e(115,115,9,9,'#fc9854',ink)
  const stem=p('M52 202C69 143 37 112 52 53','none',ink,11)+p('M52 202C69 143 37 112 52 53','none','#9fd34c',5)+
    pair(p('M52 202Q22 203 6 172L20 174L6 148L20 151L15 128Q44 139 52 184Z','#6dc95c')+
    p('M51 198Q39 174 26 158','none','#398350',3),104)+
    p('M28 204Q51 192 76 204Q57 209 28 204Z','#84cc4d')+e(52,54,12,9,'#efb74d',ink)
  const fluff=at(52,50,repeat(16,i=>at(0,0,e(0,-37,11,10,white,ink),1,22.5*i))+
    e(0,0,41,41,white)+repeat(16,i=>at(0,0,p('M0-8V-35M-5-35Q0-30 5-35','none','#9bcbd8',2.3),i%2?.82:1,22.5*i))+
    e(0,0,11,11,'#ffda67','#bf823d')+e(-3,-3,3,3,'#fff8ba'))
  const seed=p('M12 26V10','none',ink,2.6)+p('M12 13C-4 14 1 3 6 6Q12-2 18 6C24 4 24 14 12 13Z',white,ink,2)+e(12,28,2.6,4,'#cd8241',ink)
  const spirit=mode=>{
    const joy=mode===2, blow=mode===1
    const outline='M23 72C4 74-3 52 12 42Q9 23 30 23C39-3 76-2 83 24Q105 24 102 45C117 64 98 82 82 76Q69 90 53 81Q35 91 23 72Z'
    return svg(110,90,p(outline,'#bceafa')+
      p('M12 42Q9 23 30 23C39-3 76-2 83 24Q105 24 102 45Q105 70 82 66Q68 80 53 71Q34 80 25 62Q4 64 12 42Z',white,'none')+p(outline)+
      p('M30 23c-2 13 16 15 17 4q0-7-7-4','none','#70bfda',3)+
      (joy?pair(p('M28 47q7-13 14 0')+cheek(29,57),110)+at(55,52,laugh,1.18):
      blow?p('M49 38l7 5-8 3M81 38l6 5-7 3')+e(54,58,12,10,'#ffad9f')+e(94,55,6,6,'#ffad9f')+
        p('M43 51q-6 7 1 13','none','#e67571',2.5)+e(80,55,5,4,ink):
      eye(51,43)+eye(84,43)+cheek(45,55)+cheek(91,55)+p('M61 53q8 12 16 0')))
  }
  const animal=i=>{
    const fur=['#fffaf1','#bf8053','#ffbc62','#dc7643','#ffdc51'][i]
    const ears=[
      p('M26 52C0-9 44-13 46 44Z',fur)+p('M32 38Q21 8 32 14Q37 16 39 37Z','#ffaaa8','none'),
      e(27,45,18,18,fur,ink)+e(27,45,10,10,'#ffbd91'),
      p('M12 64L15 24Q16 17 23 21L49 42Z',fur)+p('M21 48L22 30L37 43Z','#ff9786','none'),
      p('M21 55Q4 23 18 17Q32 15 43 42Z',fur)+e(25,35,6,10,'#ffba8b'),
      ''
    ][i]
    const tail=i===3?p('M71 126C126 130 125 74 100 78Q78 82 95 99L66 107Z',fur)+p('M88 116q26-2 19-21','none','#ffcb88',6):''
    const paws=pair(p('M39 91C20 93 18 68 7 76Q-6 91 33 114Z',fur)+e(39,130,15,8,i===4?'#ff9940':fur,ink))
    const head='M13 68C13 19 107 19 107 68C117 118 3 118 13 68Z'
    const marks=['',e(60,85,21,15,'#ffe7be'),p('M48 36l3 12m9-14v17m12-15-3 12','none','#d67936',5)+pair(p('M8 79l15 2M10 91l14-4','none',ink,2.7)),
      p('M16 81Q22 61 42 79Q60 100 78 79Q98 61 104 81C97 109 23 109 16 81Z','#fff1cc','none')+p('M60 37v15','none','#98442b',6),
      p('M49 35Q36 15 55 25Q69 6 71 35',fur)][i]
    return svg(120,140,tail+paws+e(60,105,33,30,fur,ink)+e(60,114,20,16,'#fff2d3')+
      pair(ears)+p(head,fur)+marks+pair(p('M32 69q7-13 14 0')+cheek(30,81))+
      (i===4?p('M46 79Q60 65 74 79Q60 100 46 79Z','#ff9532'):e(60,75,4.5,3.3,ink)+at(60,82,laugh,.9)))
  }
  const flower=(x,y,k,c)=>at(x,y,p('M0 0v17','none','#439460',2.5)+
    p('M0 15Q-13 14-12 6Q-3 5 0 15Q5 4 12 7Q10 16 0 15','#439460','none')+
    repeat(5,i=>at(0,0,e(0,-6,4.6,5.5,c),1,i*72))+e(0,0,4,4,'#ffb535'),k)
  const tree=(x,y,k)=>at(x,y,e(0,0,23,5,'#76b970')+p('M0-4V-43','none','#96704d',8)+
    e(0,-52,24,36,'#4eb88a')+e(-5,-59,18,25,'#78d38b')+e(-10,-69,5,8,'#a2e89a'),k)
  const scene=n=>{
    const goal=n===4, horizon=[0,418,399,446,350][n]
    const colors=['#fffdf3','#ff8479','#fffdf3','#ffe052','#ffabc1']
    const meadow=at(0,horizon,
      p('M0 8Q78-75 205-6T390-30V360H0Z','#92d9bb','none')+
      p('M0 12Q104 58 231-5Q323-52 380-28V360H0Z','#6fc69b','none')+
      tree(30,10,.87)+tree(63,13,.52)+tree(348,1,1.05)+tree(314,8,.68)+
      p('M0 13Q168-25 375 22V355H0Z','#c4e97d','none')+
      p('M0 59Q80 93 225 50T380 55V350H0Z','#a4dc70','none')+
      p('M0 147Q98 84 217 133T380 129V350H0Z','#85d577','none')+
      repeat(45,i=>at((i*73+17)%375,21+(i*47)%267,p('M-4-4L0 1L4-6','none','#64bb69',2.8),.65+i%4*.15)))
    const spots=n===2?[
      [28,422],[83,442],[299,429],[350,453],[46,474],[94,502],
      [285,484],[333,512],[22,530],[69,551],[125,574],[190,549],
      [248,584],[307,561],[353,605],[166,620],[227,640],[298,628]
    ]:goal?[
      [19,377],[356,398],[36,444],[108,457],[253,449],[321,465],
      [70,489],[23,521],[287,503],[352,526],[116,546],[59,559],
      [242,551],[31,603],[343,579],[18,647],[354,635],[108,510]
    ]:null
    const flowers=repeat(18,i=>{
      const [x,y]=spots?spots[i]:[(i*83+26)%375,horizon+20+((i*53)% (635-horizon))]
      if(n===3&&y<570&&x>43&&x<330)return ''
      return flower(x,y,.44+(y-horizon)/340,colors[i%5])
    })
    const finish=at(110,135,at(-75,-75,sun(true)),.91)+p('M140 351Q252 223 375 301V368Q260 337 140 357Z','#c4e97d','none')+e(275,292,49,6,'#90c668')+
      at(233,177,house,.56)+at(275,188,at(-115,-115,blades),.51,16)+
      [[203,65,24],[279,89,39],[193,183,32],[48,248,-26],[131,231,15],[348,247,46]].map(([x,y,r])=>at(x,y,seed,.88,r)).join('')+
      e(84,423,39,6,'#78bb60')+e(290,423,39,6,'#78bb60')
    return svg(375,667,p('M0 0H375V667H0Z','#88daf9','none')+
      e(190,515,480,371,'#a2e6fc')+e(184,548,455,286,'#bef1fc')+
      p('M-20 235Q17 205 55 214T101 206M298 104Q335 110 391 78','none','#def8ff',5)+
      meadow+flowers+(goal?finish:n===2?e(187,519,84,11,'#70ba65'):n===3?
        [[88,538],[187,558],[287,538]].map(([x,y])=>e(x,y,39,6,'#69b85e')).join(''):''))
  }
  window.ART=Object.assign(window.ART||{},{
    'kaze/bg_1':scene(1),'kaze/bg_2':scene(2),'kaze/bg_3':scene(3),'kaze/bg_goal':scene(4),
    'kaze/hi':svg(150,150,sun(false)),'kaze/hi_a':svg(150,150,sun(true)),
    'kaze/kumo_1':cloud('M34 91C-8 91-4 40 26 39Q32 11 67 21C85-9 139 0 139 37C177 40 176 92 137 92Z',
      'M30 80C0 78 1 44 28 41Q37 13 68 24C89-6 136 4 137 40C172 41 170 79 139 81Z'),
    'kaze/kumo_2':cloud('M31 92C-6 90-4 38 30 38C31-1 87-8 103 24Q134 13 142 44C176 46 174 93 139 93Z',
      'M30 80C2 80 0 44 32 40C36 1 85-4 102 27Q131 16 141 47C171 49 169 80 139 80Z'),
    'kaze/kumo_3':cloud('M32 93C-7 92-5 44 26 42Q29 18 55 24C71-5 112 0 120 28Q148 24 149 49C177 58 171 93 139 93Z',
      'M30 80C0 79 0 47 28 44Q33 21 56 27C74-1 110 4 119 31Q145 27 147 51C171 58 165 81 139 81Z'),
    'kaze/ie':svg(150,210,house,4),'kaze/hane':svg(230,230,blades,4),
    'kaze/wata':svg(104,210,stem+fluff,3),'kaze/kuki':svg(104,210,stem,3),'kaze/tane':svg(24,34,seed,2),
    'kaze/ko':spirit(0),'kaze/ko_f':spirit(1),'kaze/ko_a':spirit(2),
    'kaze/usagi_a':animal(0),'kaze/kuma_a':animal(1),'kaze/neko_a':animal(2),'kaze/risu_a':animal(3),'kaze/hiyoko_a':animal(4)
  })
})()
