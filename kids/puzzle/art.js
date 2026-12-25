(() => {
  const ink='#293953', white='#fffef3', red='#ff5147', gold='#ffca39', glass='#91e2f4';
  const svg=(w,h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
  const pen=(f,c,t)=>`fill="${f}" stroke="${c}" stroke-width="${t}"`;
  const p=(d,f='none',c=ink,t=6)=>`<path d="${d}" ${pen(f,c,t)}/>`;
  const line=(d,c,t=5)=>p(d,'none',c,t);
  const rect=(x,y,w,h,r,f,c=ink,t=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${pen(f,c,t)}/>`;
  const dot=(x,y,r,f,c='none',t=6)=>`<circle cx="${x}" cy="${y}" r="${r}" ${pen(f,c,t)}/>`;
  const at=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const art={};
  // 完成車と棚で同じ輪郭・模様を共有する。位置は部品の左上。
  const vehicle=(id,body,...pieces)=>{
    const parts=pieces.map(([x,y,w,h,s],i)=>{
      art['puzzle/'+id+'_'+(i+1)]=svg(w,h,s);
      return at(x,y,s);
    });
    art['puzzle/'+id]=svg(290,232,body+parts.join(''));
  };
  const tire=(d,color)=>{
    const r=d/2;
    return dot(r,r,r-3,'#45536c',ink)+
      line(`M10 ${r} A${r-10} ${r-10} 0 0 1 ${r} 10`,'#75839a',4)+
      dot(r,r,r*.56,'#e4eef5',ink,4)+dot(r,r,r*.27,color,ink,3)+
      dot(r-3,r-3,2.5,white);
  };
  const wheel=(x,d,c)=>[x,232-d,d,d,tire(d,c)];
  const windowPane=(w,h)=>rect(3,3,w-6,h-6,11,glass)+
    line(`M10 ${h-15}V15Q10 10 15 10H${w-15}`,'#d6faff',6)+
    line('M22 35L34 20M35 40L43 30',white,5);
  const cab=(w,h)=>p(`M14 3H${w-30}Q${w-20} 3 ${w-17} 15L${w-3} ${h-15}Q${w} ${h-3} ${w-13} ${h-3}H13Q3 ${h-3} 3 ${h-13}V14Q3 3 14 3Z`,glass)+
    line(`M10 ${h-15}V15Q10 10 16 10H${w-32}`,'#d6faff',6)+
    line('M21 36L34 20M34 41L43 30',white,5);
  const lamp=(x,y)=>at(x,y,rect(0,0,21,17,7,'#ffe577',ink,4)+dot(7,6,3,white));
  const beacon=(x,y)=>at(x,y,rect(5,0,39,31,14,red)+line('M14 14Q14 8 23 8','#ffccc1')+rect(0,24,49,10,5,'#bacad9',ink,4));
  const bumper=rect(257,174,30,18,7,'#c6d7e4',ink,5);
  const ladder=rect(5,14,167,34,7,'#c3d4df')+
    repeat(7,i=>rect(14+i*22,23,13,16,3,'#fff8df',ink,3));
  vehicle('shobosha',
    rect(28,38,106,31,9,'#ce3744')+ladder+beacon(197,8)+
    rect(6,56,172,133,14,red)+
    p('M170 188V52Q170 39 184 39H236Q252 39 257 58L282 131V181Q282 191 270 191Z',red)+
    line('M12 148H166M177 148H276',white,10)+
    rect(11,172,269,22,7,'#bd3540')+bumper+lamp(257,135)+
    dot(144,98,21,'#fff1cc',ink,4)+dot(144,98,12,'#ffae47',ink,4)+dot(144,98,5,ink)+
    line('M181 139H194',ink,5)+at(179,152,tire(80,red)),
    wheel(30,80,red),
    [24,66,94,68,rect(3,3,88,62,7,'#deebee')+line('M11 12H83',white)+
      line('M12 23H82M12 34H82M12 45H82','#94aabe',4)+line('M37 55H57',ink)],
    [181,56,86,72,cab(86,72)]);

  vehicle('bus',
    rect(65,5,120,30,12,'#fdfcef')+line('M85 15H163','#a5bac8')+
    p('M5 177V50Q5 21 34 21H229Q264 21 272 57Q285 112 284 174Q284 193 265 193H23Q5 193 5 177Z',gold)+
    line('M31 31H227','#ffed96',7)+
    rect(9,132,271,26,3,'#ff7942','none')+line('M9 132H279',white,7)+
    at(112,41,windowPane(64,78))+line('M182 127V179',ink,4)+
    rect(2.5,165,29,19,6,'#bccad8',ink,5)+bumper+lamp(256,145)+
    rect(9,144,13,16,4,red,ink,4)+at(184,156,tire(76,'#ff9146')),
    wheel(27,76,'#ff9146'),
    [23,41,82,78,windowPane(82,78)+line('M41 5V73',ink,5)],
    [188,41,84,82,cab(84,82)]);

  vehicle('densha',
    p('M76 48L116 13L156 48M89 9H146','none',ink,7)+
    rect(31,37,180,28,10,'#a7bed1')+rect(21,171,247,33,9,'#566782')+
    p('M4 68Q4 49 24 49H223Q255 49 267 78L285 132Q293 185 259 185H23Q4 185 4 166Z',white)+
    p('M7 68Q7 52 24 52H222Q240 52 250 62H26Q12 62 7 68Z','#37c9ae','none')+
    line('M8 146H282','#22baa4',16)+line('M9 161H282','#68d8c1',5)+
    rect(116,65,54,111,6,'#b1eee2',ink,5)+rect(124,75,38,52,6,glass,ink,4)+
    line('M143 67V174',ink,4)+lamp(258,140)+at(189,168,tire(64,'#31c6aa')),
    wheel(30,64,'#31c6aa'),
    [28,66,76,66,windowPane(76,66)],
    [181,60,92,72,p('M3 13Q3 3 15 3H38Q67 3 76 30L89 62Q91 69 82 69H12Q3 69 3 60Z','#4cb5db')+
      line('M11 47V16Q11 11 18 11H37Q57 11 64 28','#a5f2fc',6)+line('M25 42L42 22M41 46L50 35',white)]);

  vehicle('dump',
    rect(25,134,253,56,10,'#566982')+
    p('M178 163V64Q178 45 194 45H242Q258 45 264 67L283 139V181H178Z','#439af4')+
    lamp(258,135)+bumper+line('M184 140H199',ink)+
    p('M4 23H154L163 9H200V30H175L159 138H32Z',gold)+
    line('M12 32H151L166 18H191','#ffeb88',7)+line('M29 126H151L162 46','#e99026',8)+
    at(175,144,tire(88,gold)),
    wheel(29,88,gold),[190,62,78,68,cab(78,68)],
    [37,35,96,82,p('M3 3H93L83 79H19Z','#ff9e27')+
      line('M14 12H83','#ffe58a',6)+line('M28 23L34 65M50 23L52 65M73 23L70 65','#bd681e',7)+
      line('M25 23L31 65M47 23L49 65M70 23L67 65',gold,5)]);

  vehicle('patcar',
    beacon(107,3)+
    p('M6 169V126Q6 111 25 105L45 99L77 46Q86 31 107 31H180Q204 31 216 53L246 103Q283 110 283 142V181Q283 192 264 192H25Q6 192 6 169Z',white)+
    p('M60 102L89 53Q94 44 106 44H131V102Z',glass)+line('M87 85L104 59',white,6)+
    p('M6 145H283V180Q283 193 266 193H23Q6 193 6 175Z','#394863')+
    line('M13 125H28',red,12)+lamp(254,124)+bumper+
    at(195,154,tire(78,'#91a9bd')),
    wheel(25,78,'#91a9bd'),
    [115,117,68,66,p('M34 3Q47 11 65 11Q65 49 34 63Q3 49 3 11Q21 11 34 3Z',gold)+
      p('M34 14L40 25L53 27L43 36L45 49L34 43L23 49L25 36L15 27L28 25Z',white,'#bd7723',3)],
    [143,41,94,64,p('M3 3H37Q54 3 63 17L91 61H3Z',glass)+line('M11 51V11H37','#d9faff',6)+line('M23 40L38 21M38 43L47 32',white)]);

  vehicle('hikouki',
    line('M149 147L179 201L212 146',ink,15)+line('M149 147L179 201L212 146','#a5bdce',6)+
    p('M264 111C229 74 252 14 265 14C281 14 282 73 264 111C300 143 280 203 267 203C251 203 248 151 264 111Z','#ffb82e')+
    dot(269,109,18,red,ink)+
    p('M6 103Q6 86 29 85L218 82Q256 82 256 112Q256 157 196 160Q75 160 14 116Q6 111 6 103Z','#38b6e9')+
    p('M12 100Q115 124 249 106L247 120Q104 136 12 108Z',white,'none')+
    p('M220 82Q256 81 256 112Q256 148 218 157Q233 117 220 82Z',red)+
    p('M147 128Q165 128 159 141L102 202Q93 211 68 205Q57 201 65 189L99 131Z',gold)+
    line('M80 180L103 139H131','#fff1a7',6)+
    p('M10 99H65L41 116H10Q-3 113 10 99Z',gold,ink,5),
    wheel(148,62,red),
    [127,27,94,74,p('M3 57Q3 3 43 3Q80 3 91 60Q93 71 81 71H14Q3 71 3 57Z',glass)+
      line('M13 48Q16 14 42 13','#e7ffff',7)+line('M49 5Q68 32 64 69',ink,6)+line('M25 52L40 33',white)],
    [14,18,88,94,p('M19 91L3 17Q1 3 15 3H29Q39 3 45 14L85 91Z',red)+
      p('M11 31H50L59 48H15Z',white,'none')+line('M13 20L12 13H27','#ffc6ae',5)]);

  // 工場の奥壁と作業台。中央には車体の接地影だけを置く。
  const oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  art['puzzle/bg']=svg(375,667,
    rect(0,0,375,667,0,'#fff7dd','none')+
    rect(0,0,375,88,0,'#a6dedc','none')+
    repeat(10,i=>line(`M${i*42} 0v86`,'#88ccce',3))+
    rect(-8,78,391,15,5,'#6bb7bd','#54949f',3)+
    [18,357].map(x=>rect(x-10,94,20,291,2,'#f4deb5','#e9ce9f',3)).join('')+
    line('M187 0V36','#496787',6)+
    oval(187,68,33,16,'#fffbd9')+
    p('M139 65Q148 27 187 27Q226 27 235 65Z','#38b4b6','#40667b',4)+
    line('M160 46Q167 39 178 38','#99e5d8',5)+
    rect(133,61,108,11,5,'#68d3ca','#40667b',4)+
    line('M143 91L136 101M187 98V110M231 91L238 101','#ffcd65',5)+
    rect(0,385,375,70,0,'#c4e4e1','none')+line('M0 385H375','#99cccc',4)+
    oval(187,400,146,10,'#93c5c6')+
    rect(-5,440,385,235,8,'#ffdb9c','#bb7948',5)+
    line('M0 448H375','#fff0be',7)+
    line('M0 491H375M0 559H375M0 631H375','#edb778',3)+
    line('M0 495H375M0 563H375M0 635H375','#ffe9b5',3)+
    line('M3 465Q42 470 71 464M265 477Q300 470 370 475M26 584Q74 578 105 585T134 586M254 611Q281 607 323 611T379 607M53 651H108','#efb977',3)+
    oval(310,583,15,4,'#efb977')+oval(310,582,9,2,'#ffeac0'));

  const cloud=(x,y)=>at(x,y,p('M0 0Q-6-20 16-21C20-54 70-53 74-23Q103-27 104 0Z',white,'none'));
  const tree=(x,y)=>at(x,y,line('M0 0V-37','#98684c',8)+
    p('M0-18C-42-18-18-85 0-85S42-18 0-18Z','#66c989','#379e79',4)+line('M-10-47Q-9-58-3-64','#ace694',5));
  art['puzzle/bg_goal']=svg(375,667,
    rect(0,0,375,667,0,'#89dcff','none')+
    dot(231,65,36,'#ffe069','#ffbc46',4)+
    cloud(33,117)+cloud(243,100)+
    p('M0 165Q63 105 160 165Q270 96 375 142V280H0Z','#99dfaa','none')+
    p('M0 175Q82 145 205 182Q295 146 375 165V667H0Z','#bcdf79','none')+
    tree(39,195)+tree(333,188)+
    p('M0 194H375V667H0Z','#a1b8cc','none')+
    line('M0 195H375','#fff7d0',7)+
    repeat(6,i=>rect(i*75-12,260,45,7,3,white,'none'))+
    repeat(5,i=>rect(i*100-30,450,62,10,4,white,'none'))+
    oval(187,234,79,6,'#7f9bb5')+oval(107,419,71,6,'#7f9bb5')+oval(268,419,71,6,'#7f9bb5'));
  window.ART = Object.assign(window.ART || {}, art);
})();
