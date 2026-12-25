(() => {
  const ink='#293953', white='#fffefa', aqua='#69e2de', gold='#ffce42';
  const svg=(w,h,b,line=4)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
  const p=(d,c='none',s=ink,l=3)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`;
  const e=(x,y,r,h,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}"/>`;
  const rect=(x,y,w,h,r,c,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const g=(t,b)=>`<g transform="${t}">${b}</g>`;
  const at=(x,y,k,b)=>g(`translate(${x} ${y}) scale(${k})`,b);
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const pair=b=>b+g('translate(120 0) scale(-1 1)',b);
  const star=(x,y,k,c=white)=>at(x,y,k,p('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12Z',c,'none'));
  const cloud=p('M0 0C-22 0-19-23 0-21C6-53 48-51 51-24Q72-30 77-13C98-14 98 0 83 0Z',white,'none');
  const sunflower=(x,y,k)=>at(x,y,k,
    p('M0 0Q-8 51 4 124','none','#639d68',7)+
    p('M-3 66Q-43 66-44 34Q-8 35-3 66M-3 82Q1 44 37 47Q30 79-3 82','#76bd65','none')+
    repeat(12,i=>g('rotate('+i*30+')',e(0,-23,9,19,i%2?gold:'#ffe76c','#f7b43c')))+
    e(0,0,21,21,'#bb703a')+e(-2,-3,17,16,'#dc9144')+
    repeat(8,i=>g('rotate('+45*i+')',e(0,-12,2,2,'#ad6538'))));
  const bg=goal=>svg(375,667,
    rect(0,0,375,667,0,'#91e1ff','none')+at(11,156,1.25,cloud)+at(252,195,1.6,cloud)+
    at(171,115,.5,cloud)+
    p('M0 257Q70 214 159 262Q275 208 375 249V530H0Z','#84d6ab','none')+
    p('M0 281Q41 250 88 286Q136 258 196 291Q300 238 375 280V536H0Z','#bce79c','none')+
    sunflower(18,213,.91)+sunflower(330,148,1.05)+sunflower(369,229,.74)+
    (goal?sunflower(95,210,.78)+sunflower(263,219,.65):
      rect(-6,299,387,225,0,'#ffeab8','none')+
      repeat(8,i=>p('M'+(15+i*50)+' 304v220','none','#f7dba1',3))+
      rect(-8,290,391,17,5,'#efa360','#ab6342')+rect(-8,292,391,6,3,'#ffda8b','none')+
      sunflower(18,445,1.2)+sunflower(356,426,1.4))+
    at(0,goal?405:520,1,rect(-6,0,387,270,0,'#ffd291','#b87243')+
      repeat(5,i=>at(0,52*i,1,p('M0 4H375','none','#ffe6b2',5)+p('M0 51H375','none','#eaab69',2)+
        p(i%2?'M18 21q44 5 78 0M243 35h94':'M45 34h64m12 0h8M269 17q40-4 87 0','none','#f4ba76',4))))+
    (goal?[83,187,292].map(x=>e(x,420,43,8,'#da955f')).join(''):
      e(197,525,104,10,'#d99359'))+
    rect(0,0,375,65,0,'#387eb8','none')+
    repeat(9,i=>at(-15+i*45,0,1,p('M0-3H45V54C45 80 0 80 0 54Z',i%2?white:'#268fcc','#396692',2.5)+
      p('M2 46H43V53H2Z',i%2?'#c4f0fc':'#65cef1','none')))+
    (goal?star(135,272,1.3)+star(242,291,.85)+star(49,275,.8)+star(321,261,1.2):''),2);

  const machine=svg(200,300,
    rect(12,138,25,147,10,'#26adba')+rect(150,138,25,147,10,'#26adba')+
    p('M20 174V267M158 174V267','none','#95f8ef',5)+
    rect(4,270,179,24,10,'#2698ad')+rect(4,265,179,18,9,aqua)+
    e(93,282,49,6,'#319ca9')+
    rect(138,60,45,34,13,gold)+
    rect(37,18,109,111,21,'#b5efff')+
    p('M44 103L48 66L69 52L93 63L117 40L138 54V112Z','#ecfeff','#6dc8eb')+
    p('M48 66L72 76L93 63M72 76L75 104M98 60L118 69L138 54M118 69L122 97','none','#92dafa',4)+
    p('M48 53V42Q48 34 55 34M59 89L84 43M88 86L100 64','none',white,6)+
    rect(32,5,119,22,11,aqua)+p('M46 12H93','none',white,4)+
    rect(65,146,56,31,10,'#43869f')+rect(60,161,66,15,7,'#b2e4ee')+
    rect(8,103,171,58,19,'#21a8b5')+rect(8,99,171,51,18,aqua)+
    p('M19 117Q20 108 31 108H60','none','#dcfffa',5)+
    e(92,125,23,23,'#fff9db',ink)+
    repeat(6,i=>g('translate(92 125) rotate('+i*60+')',p('M0 0V-15M-5-10L0-6L5-10','none','#2e98cc',3)))+
    e(32,128,5,5,gold,ink)+e(151,128,5,5,gold,ink));
  const wheel=svg(140,140,
    repeat(4,i=>g('rotate('+90*i+' 70 70)',rect(62,16,16,55,7,'#ffb12a')))+
    [ [ink,21],['#ffac29',13],[gold,8] ].map(([c,l])=>`<circle cx="70" cy="70" r="52" fill="none" stroke="${c}" stroke-width="${l}"/>`).join('')+
    p('M26 49Q35 27 60 22','none','#fff7ac',5)+
    e(70,70,18,18,'#fff3b0',ink)+e(70,70,8,8,'#ef8731',ink)+
    e(122,70,15.5,15.5,'#cc304d',ink)+e(120,67,12.5,12,'#ff5260')+e(117,63,5,4,'#ffded2'));

  const bowl= p('M37 42L31 53Q50 59 69 53L63 42Z','#35a4ca',ink,4)+
    p('M5 10Q9 47 50 48Q91 47 95 10Q50 23 5 10Z','#83e5fa',ink,4)+
    p('M16 24Q49 35 84 24Q69 44 50 44Q28 43 16 24','#49bfdf','none')+
    p('M6 9Q50 20 94 9','none',ink,10)+p('M6 9Q50 20 94 9','none',white,4)+
    p('M19 23L24 28','none',white,4)+star(50,32,.85);
  const colors={aka:['#ff5068','#ff9c97'],ao:['#279fef','#75dcff'],ki:['#ffbc1a','#ffe865']};
  const ice=(level,flavor)=>{
    const [dark,light]=colors[flavor]||[];
    const crown='M9 66Q4 55 15 49Q12 37 25 34Q26 23 39 25Q49 13 60 24Q72 20 78 35Q90 37 87 50Q98 56 91 66';
    const tops=['M9 66Q16 57 30 61Q43 49 56 57Q68 53 75 61Q86 58 91 66',
      'M9 66Q7 54 21 54Q24 42 39 45Q49 35 61 44Q76 41 80 54Q93 54 91 66',
      'M9 66Q4 54 17 50Q16 39 30 39Q37 27 49 34Q63 25 71 39Q84 38 84 51Q97 56 91 66',crown];
    return p(tops[level-1]+'Q102 75 89 82Q50 91 11 82Q-2 75 9 66Z',white,ink,4)+
      p('M9 73Q18 80 26 72Q36 82 48 74Q64 82 73 73Q82 78 92 71Q94 79 84 80Q48 88 14 80Z','#b3eafa','none')+
      p('M24 67l4-2M55 69l3-3M76 68l2-2','none','#97d7ee',3)+
      (flavor?p(crown+'Q83 57 76 68C72 76 64 72 65 61Q65 53 57 57Q52 60 50 55C46 47 38 51 38 63C38 75 27 74 27 62Q26 52 19 60Z',dark,'none')+
        p('M19 48Q19 38 30 38Q31 27 40 29Q49 18 60 28Q71 25 74 39Q84 40 83 50Q72 40 63 46Q51 36 44 42Q33 38 19 48',light,'none')+
        p(crown,'none',ink,4)+p('M54 20Q55 9 68 3','none','#547538',3)+
        e(53,21,10,10,'#ff3d51',ink)+e(50,18,3,3,white)+star(31,43,.6):
        (level>1?star(40,54, .57,'#abe7ff'):''));
  };
  const fruit={
    aka:p('M-15-5C-16-18 16-18 15-5Q13 10 0 16Q-13 10-15-5Z','#ff5365')+
      p('M0-10Q-12-6-12-14L-4-15L0-20L4-15L13-14Q12-6 0-10','#60c756')+
      e(-6,-3,2,2,gold)+e(6,-3,2,2,gold)+e(0,5,2,2,gold),
    ao:e(6,-7,10,10,gold)+at(-13,11,.3,cloud.replace('stroke="none" stroke-width="3"','stroke="#293953" stroke-width="9"')),
    ki:g('rotate(-30)',p('M-17 0Q-14-3-13-6C-7-14 9-13 13-5L17 0L13 5C7 14-9 13-13 6Z','#ffe133')+p('M-8-4Q-5-7 1-7','none',white))+
      p('M3-12Q6-23 17-19Q14-9 3-12','#75c74f')
  };
  const bottle=f=>{
    const [c,l]=colors[f];
    return svg(70,110,p('M25 23V33C25 41 6 38 6 58V93Q6 105 19 105H51Q64 105 64 93V58C64 38 45 41 45 33V23Z',l,ink,4)+
      rect(8,51,54,52,11,c,'none')+p('M29 18L31 6Q35 1 39 6L41 18Z',white)+
      rect(18,16,34,13,4,c)+p('M25 21v3M31 21v3M37 21v3','none',l,3)+
      e(35,73,22,22,'#fff9e6',ink)+at(35,74,1,fruit[f])+p('M15 51L21 46M15 94L18 97','none',white,4),3);
  };

  function guest(id,happy){
    const bear=id==='shirokuma', bunny=id==='usagi', cat=id==='neko', bird=id==='penguin', dog=id==='inu';
    const [fur,shirt,f]={
      shirokuma:[white,'#31bbb3','aka'],usagi:['#fff0ef','#ff7187','ao'],
      neko:['#ffbd69','#549ee8','ki'],penguin:['#426590','#ffc73e','aka'],inu:['#f4ae63','#8ac855','ao']
    }[id];
    const ears=bird?'':pair(
      bunny?p('M29 48C21 31 21 5 34 5C47 5 47 30 46 42Z',fur,ink,4)+e(35,26,5,14,'#ffabb2'):
      cat?p('M15 55L19 20Q21 13 28 18L50 37Z',fur,ink,4)+p('M24 39L25 26L37 35Z','#ff8f84','none'):
      dog?p('M30 34C11 23-2 70 10 78Q23 88 32 58Z','#b66b42',ink,4):
      e(25,38,16,16,fur,ink)+e(25,38,9,9,'#ffb6ad'));
    const face=p('M14 68C14 44 31 30 60 30C89 30 106 44 106 68C111 94 88 102 60 102C32 102 9 94 14 68Z',fur,ink,4)+
      (bird?p('M60 55C40 28 16 56 20 78Q24 99 60 99Q96 99 100 78C104 56 80 28 60 55Z',white,'none'):
       cat?p('M42 36L47 46L50 34M56 33Q60 66 64 33M70 34L73 46L78 36','#d77a39','none')+
         pair(p('M21 73L6 70M21 81L8 85','none',ink,3)):
       dog?e(39,60,18,22,'#c77b44'):'')+
      pair(e(30,78,9,5,'#ff968f')+(happy?p('M33 67Q40 54 47 67','none',ink,4.6):
        e(41,64,6,8,ink)+e(43,61,2.3,2.3,white)))+
      (bird?p('M46 75Q60 61 74 75Q60 92 46 75Z',gold):
        ((bear||dog)?e(60,79,17,13,'#ffefd4'):'')+
        (happy?p('M50 77Q60 81 70 77Q69 91 60 91Q51 91 50 77Z','#a74551')+e(60,86,5,3,'#ff9792'):
          p('M60 73V78Q54 85 50 78M60 78Q66 85 70 78'))+
        e(60,72,bunny?4:6,4,bunny?'#cf6277':ink));
    return svg(120,140,
      p('M24 128Q20 86 60 86Q100 86 96 128Q60 139 24 128Z',shirt,ink,4)+
      pair(e(35,129,14,7,fur,ink))+ears+face+
      (happy?g('translate(37 88) scale(.46 .35)',ice(4,f))+at(38,112,.44,bowl):
        p('M46 103L60 116L74 103',gold)+star(60,124,.5))+
      pair(g(happy?'rotate(-30 34 118)':'rotate(30 34 111)',e(34,happy?118:111,12,14,fur,ink)))+
      (happy?pair(star(10,101,.76,'#ffbc24')):''),4);
  }
  const art={
    'kakigori/bg':bg(false),'kakigori/bg_goal':bg(true),
    'kakigori/kikai':machine,'kakigori/totte':wheel,'kakigori/utsuwa':svg(100,60,bowl),
    'kakigori/yuki':svg(30,30,p('M4 17Q1 10 9 9Q12 0 20 7Q29 6 26 16Q30 24 20 24Q12 30 9 23Q2 24 4 17Z',white,'#6ebae2')+e(14,18,4,3,'#bcefff'))
  };
  for(const id of ['shirokuma','usagi','neko','penguin','inu']){
    art['kakigori/'+id]=guest(id,false);
    art['kakigori/'+id+'_a']=guest(id,true);
  }
  for(let i=1;i<=4;i++) art['kakigori/k_'+i]=svg(100,90,ice(i));
  for(const f of Object.keys(colors)){
    art['kakigori/k_'+f]=svg(100,90,ice(4,f));
    art['kakigori/s_'+f]=bottle(f);
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
