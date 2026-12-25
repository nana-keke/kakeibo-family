(() => {
  const ink='#293953', milk='#fff9e8', gold='#ffca39', red='#ff5155', blue='#47baf4', mint='#41ce9c', pink='#ff87b3';
  const svg=(body,w=100,h=w,line=3.6)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p=(d,f='none',s=ink,w='inherit')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const flat=(d,c)=>p(d,c,'none');
  const e=(x,y,r,c,b=r,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${b}" stroke="${s}" fill="${c}"/>`;
  const ball=(x,y,r,c,b=r)=>e(x,y,r,c,b,ink);
  const rect=(x,y,w,h,r,c,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at=(x,y,a,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${a}</g>`;
  const pair=(a,w=100)=>a+`<g transform="translate(${w} 0) scale(-1 1)">${a}</g>`;
  const star=(x,y,k,c)=>at(x,y,flat('M0-13Q2-2 11 0Q2 2 0 13Q-2 2-11 0Q-2-2 0-13Z',c),k);
  const eye=(x,y,r)=>e(x,y,r,ink,r*1.22)+e(x-r*.27,y-r*.46,r*.35,'white');
  const smile=pair(eye(36,50,4)+e(27,59,6,'#ff968a',3.5))+p('M44 57Q50 64 56 57','none',ink,3);
  const colors=[red,blue,gold,mint,pink];
  const top=c=>p('M6 60A54 54 0 0 1 114 60Z',c)
    +flat('M10 58Q87 56 96 23Q110 38 112 58Z','#29395326')
    +p('M21 39Q27 25 43 20','none','#ffffffcf',8)+e(56,17,4,'white');
  const bottom=p('M6 60H114A54 54 0 0 1 6 60Z','#ffffffa3')
    +flat('M11 76Q60 133 110 74Q99 112 60 112Q23 112 11 76Z','#98cee397')
    +p('M19 72Q21 83 30 89','none','white',6);
  const pile=[
    [152,114,2,-25],[209,111,4,33],[259,133,3,-42],[105,145,0,37],
    [181,156,1,69],[232,171,0,14],[136,184,3,-31],[86,199,2,-57],[286,186,1,28],
    [188,211,4,-19],[252,217,2,48],[116,233,1,44],[286,239,4,-29],
    [163,253,0,22],[218,261,3,-53],[100,275,3,29],[270,281,0,61],
    [127,302,4,-58],[186,310,2,-22],[239,312,1,27]
  ].map(([x,y,i,r])=>at(x,y,at(-60,-60,e(60,60,53,'#e3f7ff')+bottom+top(colors[i])),.54,r)).join('');
  const flags=Array.from({length:9},(_,i)=>at(7+i*45,18+42*(1-((i-4)/4)**2),
    flat('M-19 0H19L2 36Q0 40-2 36Z',colors[(i*2)%5])+e(0,11,4,milk),1,(4-i)*6)).join('');
  const shop=rect(0,0,375,667,0,'#fff2c9','none')
    +Array.from({length:10},(_,i)=>rect(i*42,0,19,525,0,'#ffe6ae','none')).join('')
    +p('M-10 10Q187 110 385 10','none','#b67c68',3)+flags
    +rect(-5,472,385,200,0,'#a8e4df','none')+rect(-5,451,385,24,5,'#64bdbd','none')
    +p('M0 522H375M0 599H375M21 475L-68 667M133 475L99 667M242 475L276 667M354 475L443 667','none','#caf4e8',3)
    +e(192,537,151,'#65bab6',14);
  const globe=p('M99 327C68 304 52 269 52 210C52 132 106 78 187 78C268 78 322 132 322 210C322 269 306 304 275 327Z','#91d9ee')
    +e(185,201,126,'#d7f8fa',116)+pile
    +p('M69 176Q81 129 123 109','none','#ffffffd9',12)+e(140,102,7,'white',5)
    +p('M303 219Q303 258 284 281','none','#ffffffb8',8)
    +rect(139,73,96,17,9,red)+p('M155 79H187','none','#ffa79a',4);
  const machine=rect(62,325,250,215,27,'#ce3450')
    +rect(64,327,236,200,24,red,'none')
    +rect(57,312,260,26,13,'#ffbb36')+p('M72 320H295','none','#ffe996',5)
    +p('M75 380V366Q75 351 89 351H115','none','#ffada1',6)
    +ball(187,405,63,'#bb3349')+e(187,409,59,'#f88876')
    +pair(star(97,412,1.3,'#ffe779')+star(112,384,.6,milk)+e(99,445,4,'#ffbbb0'),374)
    +rect(139,476,96,54,15,'#873449')+rect(145,481,84,43,11,ink,'none')
    +flat('M146 516Q187 503 228 516Q227 523 217 523H157Q147 523 146 516Z','#52617a')
    +p('M152 529H222','none','#ff9c80',4);
  const knob=ball(58,58,56,'#dfa134')+ball(58,58,50,'#fff2ba')
    +e(58,58,42,'#ffcf50')+e(58,58,35,'#f3ab36')
    +rect(7,43,102,36,17,'#ffac25')+rect(7,37,102,36,17,gold)
    +p('M18 51Q19 45 28 45H87','none','#fff89a',6)
    +pair(p('M26 56V63M36 56V63','none','#d78624',4),116);

  // 子ども部屋。じゅうたんの奥側を三つの足もとで共有する。
  const room=rect(0,0,375,667,0,'#ffe8da','none')
    +rect(59,33,257,246,27,'#fffdf1','#e5a791')+rect(70,44,235,224,19,'#9ee4fa','none')
    +e(124,104,32,'#ffe071')+flat('M70 180V154Q83 129 105 143C116 108 166 118 166 152Q190 148 201 180ZM209 115Q217 91 235 96Q250 61 279 89Q299 83 305 100V115Z','white')
    +flat('M70 227Q131 163 220 225Q268 194 305 208V248Q305 268 286 268H89Q70 268 70 248Z','#9bdca7')
    +p('M187 42V269M69 171H306','none',milk,10)
    +rect(42,266,291,17,8,milk,'#e5a791')
    +pair(p('M-8 19H105Q99 105 42 168Q64 212 65 291Q35 302-8 285Z','#66cfc3','#429f9e')
      +p('M70 44Q65 104 27 150M28 193Q42 221 39 270','none','#9ce7d5',8)
      +rect(-8,158,57,19,9,gold,'#cb8852'),375)
    +rect(-5,349,385,325,0,'#ffcb94','none')+rect(-5,331,385,21,2,milk,'#edb184')
    +e(187,540,296,'#c36777',169)+e(187,533,296,'#ff8891',169)+e(187,533,276,'#ffe7a7',158)+e(187,533,264,'#ffb6a5',151)
    +[78,187,297].map(x=>e(x,424,x===187?51:35,'#e88e83',7)).join('')
    +pair(star(101,219,1.25,'#fffde2')+star(119,189,.7,'white')+star(74,308,.8,'white'),375);

  const wheel=(x,y,r)=>ball(x,y,r,'#4a5871')+e(x,y,r*.52,milk)+e(x,y,r*.23,'#86baca');
  const car=p('M7 64Q7 51 17 48L25 31Q29 22 41 22H55Q66 22 72 34L80 49Q96 52 96 67V74Q96 83 85 83H15Q4 83 4 73Z',red)
    +p('M24 49L31 34Q33 30 39 30H55Q62 30 66 38L72 49ZM47 31V49','#c7f6ff')
    +rect(80,57,14,11,5,gold)+p('M37 58H44','none',milk,4)+wheel(25,82,14)+wheel(75,82,14);
  const train=wheel(24,85,11)+wheel(53,81,15)+wheel(82,85,11)
    +rect(9,20,42,55,6,blue)+rect(18,30,23,23,5,'#e1faff')
    +rect(4,13,51,12,6,red)+p('M67 48L62 23H85L81 48Z',gold)+rect(59,18,29,10,5,red)
    +rect(45,44,45,32,11,mint)+rect(78,43,14,34,7,gold)
    +rect(5,68,90,11,5,red)+wheel(49,81,15)+star(29,46,.6,'white');
  const robot=p('M50 25V12')+ball(50,11,7,red)
    +pair(rect(10,31,12,19,5,gold)+rect(22,80,23,16,5,blue)+ball(14,68,10,red))
    +rect(24,52,52,35,9,blue)+rect(17,21,66,38,12,'#b9f4f3')
    +rect(25,28,50,23,9,ink)+pair(e(38,39,4,'#fff69f',6))
    +ball(44,73,7,gold)+p('M59 70H65M59 77H65','none',milk,3);
  const monster=p('M53 23L65 8L72 30L87 23L82 45L95 44L84 63L96 68L77 81Z',gold)
    +p('M25 57C-2 58 1 26 24 29C30 9 68 11 74 38C78 60 70 78 95 76Q92 94 58 93H32Q11 89 25 57Z',mint)
    +e(42,74,18,'#fff1ae',16)+eye(41,34,5)+e(17,39,2.5,ink)+e(55,44,7,'#ffa68e',4)
    +p('M10 49Q23 55 34 46')+p('M62 61Q42 56 47 68Q50 75 63 71',mint)
    +pair(ball(32,88,13,mint,8));
  const cat=p('M67 85Q94 88 90 60Q86 53 80 61Q82 73 67 72Z',gold)
    +ball(49,70,27,gold,25)+e(49,76,16,milk,15)
    +p('M15 31L17 8Q19 3 38 18Q50 15 62 18Q81 3 83 8L85 31C96 75 4 75 15 31Z',gold)
    +pair(flat('M22 15L31 22L21 27Z','#ff9785')+ball(34,88,13,milk,8))
    +at(9,-3,smile,.82)+p('M46 20V27M55 20V25','none','#ce763a',4)
    +p('M23 63Q49 72 75 63','none',red,6)+ball(50,69,6,gold);
  const rocket=pair(p('M32 48Q8 57 12 92L36 78Z',red))
    +p('M36 72Q35 88 50 96Q65 88 64 72Z',gold)
    +p('M32 78C18 46 30 17 50 5C70 17 82 46 68 78Z',milk)
    +p('M31 27Q36 14 50 5Q64 14 69 27Z',red)+ball(50,48,13,blue)+e(46,44,4,'white')
    +rect(31,71,38,10,4,'#6186cb');
  const duck=p('M40 53C30 42 37 17 54 16Q50 5 64 10Q72 12 71 18Q89 25 82 50C81 84 75 96 47 96C19 96 8 81 5 54Q23 65 40 53Z',gold)
    +p('M73 43Q79 38 95 43Q94 56 75 54Q67 50 73 43Z','#ff8544')
    +eye(62,34,4.5)+e(53,45,7,'#ff9481',4)
    +p('M57 68Q55 89 33 82Q24 79 20 67Q32 71 41 65Q50 59 57 68Z','#ffed87','#ce802a',3);
  const panda=pair(ball(22,22,15,ink)+ball(23,70,11,ink,14))
    +ball(50,72,29,milk,23)+ball(50,41,39,milk,30)
    +pair(e(32,40,11,ink,13)+e(35,37,3,'white')+e(24,53,6,pink,3)+ball(28,86,13,ink,10))
    +e(50,49,5,ink,3.5)+p('M44 55Q50 61 56 55','none',ink,2.6)
    +p('M50 70Q29 59 33 78Q38 84 50 76Q70 87 67 67Q64 61 50 70Z',red);
  const princess=ball(50,44,34,'#84463a',32)+pair(ball(21,63,12,'#84463a',14)+ball(23,69,8,'#e89d72'))
    +p('M36 56H64Q67 68 85 86Q84 96 71 96H29Q16 96 15 86Q33 68 36 56Z',pink)
    +flat('M50 66L33 94H67Z','#ffdaed')+ball(50,65,6,gold)
    +p('M24 37Q42 34 49 22Q58 34 76 37C80 69 20 69 24 37Z','#ffc293')
    +at(13,5,smile,.74)+p('M34 21L29 7L42 12L50 3L58 12L71 7L66 21Z',gold)+e(50,14,3,red);

  const animals={
    kitsune:['#ff9e3f','#298dc4'],koala:['#abc0d5','#ee6d61'],inu:['#ffdc99','#38b696'],
    neko:['#fff4dd','#ec7795'],risu:['#d98951','#5697db']
  };
  function animal(id,happy) {
    const [fur,shirt]=animals[id], both=a=>pair(a,120);
    const fox=id==='kitsune', catFace=id==='neko', bear=id==='koala', pup=id==='inu', squirrel=id==='risu';
    const ears=both(bear?ball(23,38,20,fur)+e(22,37,13,'#fbd9d2')
      :pup?p('M42 26Q28 6 13 28C-3 53 6 80 25 66Z','#a26443')
      :squirrel?ball(28,22,16,fur,18)+e(28,21,9,'#834737',10)
      :p('M16 48Q10 28 13 7Q15-1 43 23Z',catFace?'#eeaa60':fur)
        +flat('M20 32L19 14L34 26Z','#fd9285'));
    const tail=squirrel?p('M75 124C124 128 128 61 95 69Q75 77 94 91Q104 94 103 83Q108 99 77 99Z',fur)
      :fox?p('M78 125Q119 126 116 80Q87 86 78 125Z',fur)+flat('M114 83Q111 95 110 99L104 96L100 101L98 92Z',milk):'';
    const body=both(ball(41,126,15,fur,12))
      +p('M34 83Q22 105 29 122Q60 130 91 122Q98 105 86 83Z',shirt)
      +p('M30 113Q60 119 90 113','none','#ffffffab',5)
      +both(p('M36 86Q40 109 60 93Q49 86 36 86Z',milk));
    const arms=both(happy?p('M35 103Q16 105 5 81C-1 65 16 59 23 73L40 87',fur)
      +e(14,77,5,'#ffac97',6):p('M31 93C11 105 28 119 46 109C62 101 51 84 39 91L34 94',fur));
    const head=p(fox?'M60 17Q96 16 102 53L111 64Q91 92 60 92Q29 92 9 64L18 53Q24 16 60 17Z'
      :'M60 17C90 17 105 35 105 61C105 83 85 92 60 92C35 92 15 83 15 61C15 35 30 17 60 17Z',fur);
    const marking=fox?flat('M12 64Q34 52 60 70Q86 52 108 64Q90 90 60 90Q30 90 12 64Z',milk)
      :squirrel?both(flat('M18 67Q20 43 40 43Q60 44 60 66V90Q25 90 18 67Z',milk))
        +p('M54 21V32M66 21V32','none','#874933',5)
      :catFace?p('M51 23L52 32M62 22V34M73 24L71 31','none','#e79b4d',5)
        +both(p('M23 67L9 64M24 73L12 77','none',ink,2.8))
      :(pup?e(38,52,17,'#c1814d',20):'')+e(60,72,22,milk,15);
    const face=both((happy?p('M30 58Q37 45 44 58','none',ink,4.5):eye(37,55,5.6))
      +e(29,68,8,'#ff9b91',4.5))
      +(bear?e(60,60,8,ink,11)+e(58,55,2.5,'#778498'):e(60,63,6,ink,4))
      +(happy?p('M49 72Q60 76 71 72Q69 85 60 85Q51 85 49 72Z','#fa7381',ink,2.8)
        :p('M49 72Q54 79 60 71Q66 79 71 72','none',ink,3));
    return svg(tail+body+(happy?arms:'')+ears+head+marking+face+(happy?'':arms),120,140,3.8);
  }

  const art={
    'gacha/bg':svg(shop+globe+machine,375,667,4),
    'gacha/bg_goal':svg(room,375,667,3),
    'gacha/tsumami':svg(knob,116,116,4),
    'gacha/cap_shita':svg(bottom,120,120,4)
  };
  ['aka','ao','ki','midori','momo'].forEach((name,i)=>{
    art['gacha/cap_'+name]=svg(top(colors[i]),120,120,4);
  });
  const toys={kuruma:car,densha:train,robot,kaiju:monster,neko:cat,rocket,ahiru:duck,panda,hime:princess};
  for(const [name,picture] of Object.entries(toys)) art['gacha/o_'+name]=svg(picture,100,100,4);
  for(const id of Object.keys(animals)){
    art['gacha/'+id]=animal(id,false);
    art['gacha/'+id+'_a']=animal(id,true);
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
