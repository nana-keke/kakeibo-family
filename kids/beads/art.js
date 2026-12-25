(() => {
  const ink='#293953', white='#fffdf6', pink='#ff9795'
  const svg=(w,h,s,line=3.6)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`
  const at=(x,y,s,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`
  const pair=s=>s+`<g transform="scale(-1 1)">${s}</g>`
  const p=(d,c='none',l=ink)=>`<path d="${d}" fill="${c}" stroke="${l}"/>`
  const e=(x,y,a,b,c,l='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${l}"/>`
  const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="none"/>`
  const spark=(x,y,k,c=white)=>at(x,y,p('M0-16Q2-2 12 0Q2 2 0 16Q-2 2-12 0Q-2-2 0-16',c,'none'),k)
  const shelf=(x,y,c)=>at(x,y,
    box(-51,0,102,12,6,'#ca8973')+box(-51,-3,102,9,4,'#ffcd94')+
    p('M-31-3Q-34-16-20-22Q-9-27-10-46H10Q9-27 20-22Q34-16 31-3Z','#fff6dc','#d59b82')+
    p('M-15-31Q0 3 15-31','none','#d7a14f')+
    [-1,1].map(i=>e(i*10,-22,4,4,c)+e(i*6,-17,4,4,c)).join('')+e(0,-14,5,6,c))
  const shop=box(0,0,375,667,0,'#ffe6d4')+
    Array.from({length:10},(_,i)=>box(i*40,0,15,330,0,'#ffdbcf')).join('')+
    pairWall()+at(187,0,
      box(-106,39,212,284,106,'#d99675')+box(-103,35,206,284,103,'#ffce78')+
      box(-93,46,186,263,93,'#fff5cc')+box(-87,52,174,251,87,'#b7e5e4')+
      p('M-84 137L-6 55Q11 53 26 59L-85 178ZM-85 194L37 64L47 71L-85 214Z','#e3f9f3','none')+
      pair(p('M0 42C-46 58-50 9-24 16Q-8 20 0 42Z','#fc8893','#c96f77'))+e(0,38,12,11,'#ffbd55','#c96f77')+
      spark(49,114,.8)+spark(-51,126,.55))+
    box(0,313,375,354,0,'#b97660')+box(0,318,375,350,0,'#ffd39e')+box(0,319,375,7,0,'#ffebbd')+
    [363,480,572,658].map(y=>at(0,y,p('M0 0Q90-5 189 0T375 0','none','#f4ba83')+p('M14 7H79M274 8H359','none','#ffe6b7'))).join('')+
    e(187,337,93,11,'#eab07b')
  function pairWall(){
    return shelf(38,163,'#e991a5')+shelf(337,163,'#84cbc6')+
      [42,333].map((x,i)=>at(x,277,box(-52,-5,104,13,6,'#ce9076')+box(-52,-8,104,9,4,'#ffd49a')+
        box(-28,-44,56,36,9,'#fff8e5')+[-16,0,16].map((u,j)=>e(u,-24,7,7,['#f4ad83','#a8d7cc','#ebb3d0'][(j+i)%3])).join('')+
        box(-30,-50,60,11,5,'#b993b8')+e(0,-54,7,5,'#ffc65e'))).join('')
  }
  const party=box(0,0,375,667,0,'#ffd5df')+
    at(187,280,Array.from({length:14},(_,i)=>`<g transform="rotate(${i*360/14})">`+p('M0 0L-53-360H53Z','#ffe6d9','none')+'</g>').join('')+e(0,0,145,145,'#fff2cf'))+
    box(0,378,375,300,0,'#f5acc4')+e(187,425,217,48,'#ffdfc2')+
    [[75,32],[187,68],[299,32]].map(([x,r])=>e(x,424,r,7,'#e6a392')).join('')+
    [[64,149,1.2],[111,185,.65],[178,109,1.5],[269,156,1],[315,224,1.3],[52,285,.8],[305,307,.5],[88,242,.45],[279,468,1],[71,497,1.3],[332,531,.7],[133,121,.4],[228,183,.5]].map(([x,y,k],i)=>spark(x,y,k,i%2?white:'#ffb62d')+e(x+13,y-16,3,3,white)).join('')

  const colors={usagi:'#fffaf3',zou:'#98cced',kirin:'#ffcc54',panda:white}
  const dark='#45506a', brown='#b56a39'
  function head(id,happy){
    const c=colors[id], rabbit=id==='usagi', elephant=id==='zou', giraffe=id==='kirin', panda=id==='panda'
    let ears='', detail='', nose=''
    if(rabbit){
      ears=pair(p('M-37 49C-57 10-33-12-21 17Q-16 27-14 44Z',c)+p('M-32 42C-44 14-31 4-26 26L-23 42Z','#ffb6bd','none'))
      nose=e(0,75,4,3,'#b75c66')
    }
    if(elephant){
      ears=pair(p('M-32 40C-65 13-83 48-67 77Q-56 95-33 79Z',c)+e(-53,59,13,19,'#d5bcdf'))
      nose=p('M-10 74C-11 95 1 103 16 91C23 84 16 78 10 83Q6 87 7 74',c)+p('M-8 80L-3 79')
    }
    if(giraffe){
      ears=pair(p('M-32 46Q-68 41-62 17Q-35 14-26 38Z',c)+p('M-52 26Q-40 25-35 39Q-49 37-52 26','#f79966','none')+
        p('M-25 37L-27 12H-17L-13 33Z',c)+e(-22,11,8,8,brown,ink))
      detail=e(-5,42,10,7,brown)+e(10,37,5,4,brown)+e(0,81,32,16,'#ffe7aa')
      nose=pair(e(-9,76,2.6,2.2,brown))
    }
    if(panda){
      ears=pair(e(-38,34,17,17,dark,ink)+e(-39,33,8,8,'#78809a'))
      detail=pair(p('M-12  60C-16 46-38 54-35 70C-33 84-9 73-12 60Z',dark,'none'))
      nose=e(0,74,5,3.5,ink)
    }
    const top=rabbit?34:giraffe?28:23
    const face=p(`M0 ${top}C-33 ${top}-49 45-49 70C-49 109 49 109 49 70C49 45 33 ${top} 0 ${top}Z`,c)
    const eyes=pair(happy?p('M-30 67Q-23 54-16 67','none',panda?white:ink):
      e(-23,64,5.2,6.7,ink,panda?white:'none')+e(-24,62,1.8,2,white))
    const smile=happy?p('M-9 81Q0 83 9 81C8 95-8 95-9 81Z','#f56d79'):p('M-7 81Q0 89 7 81')
    return ears+face+detail+eyes+pair(e(-34,78,7,4,pink))+(elephant?at(-21,8,smile,.9):smile)+nose
  }
  function guest(id,done){
    const c=colors[id], limb=id==='panda'?dark:c
    const torso=p('M-28 81C-48 101-57 141-48 165Q-39 189 0 186Q39 189 48 165C57 141 48 101 28 81Z',c)
    if(!done) return svg(160,170,at(80,9,
      p('M-52 155Q-52 98-27 81H27Q52 98 52 155Q0 163-52 155Z',c)+head(id,false)+
      pair(p('M-61 149Q-63 131-45 130C-26 129-23 156-39 157Q-60 160-61 149Z',limb))))
    return svg(190,220,at(95,0,
      pair(p('M-45 113C-57 113-64 85-80 92C-105 105-71 148-42 148Z',limb)+
        p('M-43 164L-45 190C-67 202-49 219-20 213Q-9 211-10 178Z',limb))+
      torso+e(0,157,30,21,id==='kirin'?'#ffe7a3':id==='zou'?'#c5e6fa':'#f8e7df')+
      (id==='kirin'?pair(e(-41,152,6,9,brown)):'')+head(id,true)))
  }
  function friend(cat){
    const c=cat?'#ffaf69':'#bf805c'
    return svg(120,140,at(60,0,
      pair(e(-19,127,15,9,c,ink)+p('M-25 92Q-53 67-54 86Q-54 102-25 110Z',c))+
      e(0,97,31,30,c,ink)+e(0,103,18,17,'#ffebc9')+
      pair(cat?p('M-46 47L-43 6Q-39 0-12 27Z',c)+p('M-38 32L-37 16L-25 26Z',pink,'none'):
        e(-34,23,17,17,c,ink)+e(-34,23,9,9,'#ffbf98'))+
      e(0,52,47,35,c,ink)+(cat?pair(p('M-14 21L-9 31L-5 19Z','#d87642','none')):e(0,65,20,15,'#ffe3bb'))+
      pair(p('M-28 53Q-22 41-16 53')+e(-33,63,7,4,pink))+e(0,59,5,3,ink)+
      p('M-8 66Q0 69 8 66Q0 84-8 66Z','#f66d75')),4.5)
  }
  const bead=(s,x=15,y=13)=>svg(50,50,s+e(x,y,3.6,2.7,'#fffdf4'),2.8)
  const jewels={
    maru:bead(e(25,25,22,22,'#e53c50',ink)+e(23,22,18,17,'#ff625e')+p('M30 40Q37 38 40 31','none','#ff9c83')),
    hoshi:bead(p('M22 5Q25 0 28 5L33 15L44 17Q50 18 45 23L37 31L39 42Q40 48 34 45L25 40L15 45Q9 48 11 41L13 31L4 22Q0 17 7 16L17 15Z','#ffca28')+p('M25 9L29 21L40 21L29 26L24 34L20 25L10 20L21 20Z','#ffe774','none'),24,15),
    heart:bead(p('M25 46C20 43 3 31 3 18C3 4 18 1 25 12C32 1 47 4 47 18C47 31 30 43 25 46Z','#ff71ad')+p('M25 41Q40 28 41 21','none','#dc4886'),13,14),
    hana:bead(p('M16 15C14-1 36-1 34 15C49 9 53 30 38 31C49 44 28 53 25 38C21 53 2 44 12 31C-3 30 1 9 16 15Z','#50baff')+e(25,25,8,8,'#fff294',ink),23,10),
    shikaku:bead(p('M12 4H38Q46 4 46 12V38Q46 46 38 46H12Q4 46 4 38V12Q4 4 12 4Z','#32bc90')+box(7,7,33,32,7,'#68e2a6')+p('M11 26V16Q11 11 17 11H28','none','#beffcf'),12,14),
    kao:bead(e(25,25,22,22,'#b28aec',ink)+e(24,22,19,17,'#cba4ff')+e(17,23,2.6,3.4,ink)+e(33,23,2.6,3.4,ink)+p('M17 30Q25 40 33 30'),17,12)
  }
  const art={
    'beads/bg':svg(375,667,shop,2.5),
    'beads/bg_goal':svg(375,667,party),
    'beads/tomo_1':friend(true),'beads/tomo_2':friend(false),
    'beads/sara':svg(100,70,e(50,39,46,28,'#8fc9c5',ink)+e(50,32,47,29,'#fffdf5',ink)+e(50,32,38,22,'#d3f1ec')+e(50,35,36,19,'#eefaf4')+e(50,45,23,7,'#c4e3dc'),3)
  }
  for(const id of Object.keys(colors)){
    art['beads/'+id]=guest(id,false)
    art['beads/'+id+'_a']=guest(id,true)
  }
  for(const id of Object.keys(jewels)) art['beads/b_'+id]=jewels[id]
  window.ART = Object.assign(window.ART || {}, art)
})()
