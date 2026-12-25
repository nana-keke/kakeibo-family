(() => {
  const ink='#293953', white='#fffdf3', gold='#ffce45', pink='#ff8290';
  const svg=(body,w=100,h=100,line=3.8)=>`<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round" fill="none">${body}</g></svg>`;
  const path=(d,c='none',s=ink,l=3.5)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`;
  const flat=(d,c)=>path(d,c,'none');
  const oval=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const box=(x,y,w,h,r,c,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at=(x,y,b,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const pair=(b,w=100)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const glint=(x,y,k,c=white)=>at(x,y,flat('M0-13Q2-2 10 0Q2 2 0 13Q-2 2-10 0Q-2-2 0-13Z',c),k);
  const star='M-5-14Q0-25 5-14L9-7 17-6Q27-5 19 4L13 10 14 18Q15 26 6 21L0 17-7 21Q-16 26-14 17L-13 10-20 3Q-27-5-17-6L-9-7Z';
  const bulb=(x,y)=>oval(x,y,6,6,'#ffb33c')+oval(x,y-1,4.6,4.6,'#fffdd3');
  const bg=svg(
    box(-5,-5,385,680,0,'#65d7d6','none')+
    pair(box(6,62,24,413,12,'#2da9bb')+box(12,93,9,349,5,'#bdfff2','none'),375)+
    box(34,78,307,385,10,'#e0f8fb')+
    flat('M36 110H339V134Q191 111 36 134Z','#c5ebf6')+
    pair(flat('M36 118L51 132V407L36 425Z','#bbebf4')+
      flat('M38 199L86 151H104L38 217ZM38 229L70 197H78L38 237Z','#f6ffff')+
      glint(67,303,.85)+glint(85,285,.42),375)+
    flat('M36 425L51 407H324L339 425V455H36Z','#9cdce8')+
    box(35,425,305,31,3,'#fff5cc','none')+
    oval(76,442,35,10,'#334462')+oval(76,444,31,7,'#536081')+
    box(34,97,307,13,4,'#76a1c5')+box(37,99,301,4,2,'#eeffff','none')+
    box(-6,-6,387,97,19,'#ed5281')+
    box(5,2,365,79,20,'#ff8fa1','none')+
    box(68,10,239,63,31,'#fff1ac')+
    box(80,20,215,43,22,'#43c5d2','none')+
    pair([92,112,132].map((x,i)=>bulb(x,41)).join('')+
      path('M171 35Q132 8 142 33Q148 45 163 45Q142 46 151 55Q160 61 177 49Z',white),375)+
    at(187.5,37,path(star,gold)+path('M-12-2L-6-3-2-11','none',white,3),1.36)+
    pair(glint(53,22,.67)+glint(23,65,.48),375)+
    box(-8,457,391,224,10,'#44bbc7')+
    box(10,465,355,196,24,'#9de9de','#29708b')+
    flat('M12 582Q174 518 363 580V635Q363 659 340 659H35Q12 659 12 635Z','#76d9d2')+
    box(-6,452,387,17,8,'#ffb638')+box(-2,454,379,6,3,'#ffe985','none')+
    box(34,478,84,67,14,'#fff6df')+box(41,485,70,51,10,'#354667')+
    flat('M43 509V495Q43 487 51 487H101Q109 487 109 495V509Z','#596687')+
    box(37,533,78,10,5,gold)+
    pair(glint(148,504,.75)+glint(162,492,.35),375)+
    oval(290,651,43,7,'#42b8bc'),375,667,3.3);
  // 同じだ円の下半分。開口部は透明のままにする。
  const rim=svg(flat('M0 16A35 10 0 0 0 70 16V26H0Z','#fff5cc'),70,26);
  const tree=at(0,0,path('M-7 0L-4-67H5L9 0Z','#995e68','#614964')+
    path('M-28-54C-56-72-36-102-27-108C-21-155 25-151 28-109C59-72 34-41 11-47Q-14-39-28-54Z','#428f8c','#42617a')+
    flat('M-32-72Q-42-86-25-107C-19-144 13-149 23-111Q25-85 5-86Q-11-61-32-72Z','#73bb94')+
    path('M-16-109Q-14-119-8-122','none','#c5df93',5));
  const cloud=flat('M0 0Q-12-12 9-14C14-39 47-36 51-15Q70-20 74-8Q82 0 68 0Z','#ffe2d2');
  const goal=svg(box(0,0,375,667,0,'#9586d8','none')+
    flat('M0 96Q180 40 375 85V360H0Z','#c59be1')+
    flat('M0 134Q180 91 375 135V360H0Z','#ffadbc')+
    flat('M0 178Q170 133 375 170V360H0Z','#ffcd9e')+
    oval(276,203,43,43,'#fff4b6')+at(43,167,cloud,.89)+at(263,126,cloud,.68)+
    glint(156,83,.7)+glint(224,55,.48)+glint(124,111,.34)+
    flat('M0 218Q75 176 179 241Q267 189 375 219V337H0Z','#af90b7')+
    flat('M0 263Q144 209 375 254V667H0Z','#94c77d')+
    flat('M173 247C246 271 30 311-50 474V667H425V464C339 331 237 310 205 247Z','#ffe0ae')+
    pair(at(78,277,tree,.57)+at(20,323,tree,1.13)+
      flat('M0 301Q25 273 44 308Q83 292 86 332L0 371Z','#549c77')+
      flat('M0 450Q53 452 77 531L0 667Z','#66b683')+
      [0,1,2].map(i=>at(13+i*15,478+i*11,oval(0,0,7,4,white)+oval(0,0,4,7,white)+oval(0,0,2,2,gold))).join(''),375)+
    [80,187,295].map(x=>oval(x,423,x===187?54:36,7,'#e9ac86')).join(''),375,667);
  function arm(closed){
    const claw=closed?'M26 34Q-4 57 24 76L30 72Q9 55 34 40Z':'M26 33L5 51Q-2 60 16 75L22 70L13 57L34 40Z';
    return svg(path(closed?'M40 36V52L45 58L50 52V36Z':'M40 36V52L45 59L50 52V36Z','#7396ba')+
      pair(path(claw,'#d6f4ff')+oval(26,36,6,6,gold,ink),90)+
      box(38,3,14,13,4,'#8db8d0')+box(19,10,52,32,15,'#ff7087')+
      box(17,29,56,12,6,'#fff0bc')+path('M27 22Q29 16 36 16','none',white,4)+
      oval(45,34,8,8,'#48cfd3',ink)+oval(43,32,2.5,2.5,white),90,80,3.4);
  }
  function button(on){
    return svg(oval(52,52,50,50,on?'#fff690':'#efab36',ink)+
      oval(52,48,47,44,on?'#fffde1':'#ffe68a')+
      oval(52,53,40,40,'#a62e52',ink)+
      oval(52,on?52:44,39,on?36:38,on?'#ff714e':'#ff405b',ink)+
      oval(52,on?48:37,32,26,on?'#ff9371':'#ff6572')+
      at(0,on?9:0,path('M26 36Q29 23 44 20','none',white,7)+oval(54,19,3,3,white))+
      (on?glint(72,63,1.2)+glint(60,72,.52):''),104,104,3.4);
  }
  const stitch=d=>`<g stroke-dasharray="3 5">${path(d,'none','#855669',2.1)}</g>`;
  const eye=(x,y,r=5,c=ink)=>oval(x,y,r,r*1.21,c)+oval(x-1,y-2,r*.35,r*.35,white);
  const face=(y,lip=path('M44 6Q50 14 56 6'),color=ink)=>at(0,y,
    pair(eye(32,0,5,color)+oval(22,10,7,4,pink))+lip);
  const muzzle=oval(50,8,15,11,white)+oval(50,4,5,3.6,ink)+path('M50 6V10Q46 15 43 11M50 10Q54 15 57 11','none',ink,2.5);
  const bear='#e9a05e', mint='#67dcb1';
  const toys={
    kuma:pair(oval(22,26,17,17,bear,ink)+oval(22,26,10,10,'#ffc9a4'))+
      path('M6 60C6 32 25 19 50 19S94 32 94 60Q94 96 50 96T6 60Z',bear)+
      flat('M12 73Q50 101 88 73Q81 94 50 94T12 73Z','#ce774f')+
      stitch('M50 23V39')+face(54,muzzle),
    usagi:pair(path('M25 48C-5-1 34-15 43 28L46 43Z',white)+
      flat('M30 37C15 10 30 4 36 34Z','#ff9ab0'))+
      path('M8 66C8 42 26 31 50 31S92 42 92 66Q92 96 50 96T8 66Z',white)+
      stitch('M16 75Q20 86 33 87')+face(60,muzzle)+
      path('M64 31Q46 17 51 39Q54 46 65 39Q84 48 81 28Q79 21 64 31Z','#fa6382')+oval(65,35,5,5,gold,ink),
    tako:path('M13 64C-4-12 104-12 87 64C110 79 85 99 75 83C74 97 57 102 50 87C43 102 26 97 25 83C15 99-10 79 13 64Z','#ff796c')+
      pair(oval(17,80,5,3,'#ffbf9c'))+stitch('M22 31Q29 18 45 18')+
      face(48,oval(50,10,11,9,'#ffbd84',ink)+oval(50,10,5,4,ink)),
    kaiju:pair(path('M18 48Q-2 16 26 29Z',gold))+
      path('M28 31Q23 2 43 15Q54-8 63 18Q85 10 74 38Z',gold)+
      path('M10 67Q6 22 50 22T90 67Q96 96 50 96T10 67Z',mint)+
      stitch('M24 38Q30 30 42 30')+face(50,
      path('M17 24Q17 9 50 9T83 24Q83 42 50 42T17 24Z','#ccf4a9')+
      pair(oval(41,17,2.6,3,ink))+path('M30 26Q50 34 70 26')+path('M58 30L63 36L67 28Z',white,ink,2)),
    hoshi:path('M38 19Q50-9 62 19L68 32 84 34Q106 37 88 55L77 66 80 81Q84 106 61 90L50 83 38 91Q16 105 20 81L23 66 11 55Q-6 37 16 34L32 32Z',gold)+
      stitch('M44 24Q50 7 56 24')+face(51)+glint(33,75,.48),
    ichigo:path('M7 44C7 13 93 13 93 44C93 65 68 96 50 96S7 65 7 44Z','#ff526c')+
      path('M45 17Q31-5 24 9L32 17Q2 22 19 32L37 29Q49 52 60 29Q94 41 79 21L65 17Q77-4 55 9Z','#72d58c')+
      pair(oval(20,42,2.5,4,'#ffeb99')+oval(34,74,2.5,4,'#ffeb99'))+
      stitch('M43 85Q51 91 61 82')+face(52),
    kujira:path('M39 27Q41 17 29 17C15 12 31-5 45 15C57-7 76 11 61 16Q50 17 50 28Z','#8ce9f6')+
      path('M5 62C5 15 66 13 74 55Q76 40 94 41Q97 55 86 63Q97 69 94 78Q83 82 75 74Q66 96 41 96Q5 96 5 62Z','#62baff')+
      flat('M10 73Q42 88 72 73Q64 94 41 94Q17 94 10 73Z','#e0fcff')+
      stitch('M17 46Q26 33 40 33')+at(-2,7,face(56),.86)+path('M58 74Q76 87 64 90Q53 90 50 81','#62baff'),
    robot:path('M50 17V30')+oval(50,13,9,9,'#ff736b',ink)+
      pair(box(4,45,14,30,7,gold))+
      box(12,26,76,70,18,'#a4a2ef')+box(19,36,62,40,15,'#364971')+
      face(53,path('M44 8Q50 14 56 8','none',white,3),'#9cffff')+
      stitch('M24 83Q31 90 44 89')+oval(64,85,5,5,gold)
  };

  // 頭頂を y=24、足の下端を y=140 にそろえる。
  const animals={
    kitsune:['#ff9c45','#2fc2bb',
      path('M14 52Q5-7 21 6L49 30Z','#ff9c45')+flat('M19 39L16 14 36 32Z','#a85450'),
      flat('M13 62Q34 60 60 73Q86 60 107 62Q105 94 60 94T13 62Z',white)],
    panda:[white,'#ff7169',oval(25,28,20,20,ink,ink),
      pair(`<ellipse cx="39" cy="57" rx="13" ry="16" transform="rotate(33 39 57)" fill="${ink}"/>`)],
    usagi:['#ffede9','#ab88e2',
      path('M26 48C-15 11 13-22 39 29L44 39Z','#ffede9')+
      flat('M31 36Q7 17 16 11Q22 9 36 32Z','#ff98a3'),''],
    inu:['#ffda94','#61baff',
      path('M39 30C16-3-4 40 6 69Q15 86 32 61Z','#ad6347'),
      flat('M61 26C101 24 104 69 81 73Q60 72 65 53Q69 37 61 26Z','#cd8052')],
    koala:['#a1bbcf','#ff8563',
      oval(24,44,21,24,'#a1bbcf',ink)+oval(24,44,15,17,'#ffe0cf'),'']
  };
  function child(id,happy){
    const [fur,shirt,ear,mask]=animals[id], panda=id==='panda';
    const both=b=>pair(b,120), paw=panda?ink:fur;
    const feet=both(oval(41,128,16,10,paw,ink));
    const body=path('M34 87Q60 74 86 87L91 117Q60 134 29 117Z',shirt)+
      path('M36 91Q60 111 84 91','none',white,4)+at(60,110,flat(star,gold),.36);
    const arms=both(happy?
      path('M34 113Q20 115 6 91C-2 74 16 69 23 82L40 96',paw):
      path('M32 97C9 112 36 128 51 107Q56 93 40 95Z',paw));
    const head=path('M12 65C12 37 32 24 60 24S108 37 108 65Q108 96 60 96T12 65Z',fur)+mask;
    const eyes=both(happy?path('M31 58Q39 44 47 58','none',panda?white:ink,4.5):
      (panda?oval(39,55,8,9,white):'')+eye(37,53,6.2));
    const mouth=happy?path('M47 70Q60 73 73 70C71 92 49 92 47 70Z','#e34c61')+
      flat('M52 79Q60 74 68 79Q60 88 52 79Z','#ff9b9c'):
      oval(60,74,6,6.5,ink)+oval(60,77,3.8,2.4,pink);
    const nose=id==='koala'?oval(60,59,8,11,ink)+oval(58,54,2,2,white):
      oval(60,63,6,4,id==='usagi'?'#c4636c':ink);
    return svg(feet+body+(happy?arms:'')+both(ear)+head+
      both(oval(29,69,9,5,'#ff9995'))+eyes+mouth+nose+(happy?'':arms),120,140,3.6);
  }
  const sprites={bg,bg_goal:goal,ana:rim,arm:arm(false),arm_t:arm(true),
    botan:button(false),botan_on:button(true)};
  for(const [name,body] of Object.entries(toys)) sprites['n_'+name]=svg(body);
  for(const name of Object.keys(animals)){
    sprites[name]=child(name,false);
    sprites[name+'_a']=child(name,true);
  }
  window.ART = Object.assign(window.ART || {},
    Object.fromEntries(Object.entries(sprites).map(([name,data])=>['catcher/'+name,data])));
})();
