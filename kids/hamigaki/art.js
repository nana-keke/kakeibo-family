(() => {
  const ink='#293953', white='#fff', cream='#fff1c7';
  const svg=(w,h,line,b)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'"'+(w===375?' preserveAspectRatio="xMidYMax slice"':'')+'><g stroke="'+ink+'" stroke-width="'+line+'" stroke-linejoin="round" stroke-linecap="round">'+b+'</g></svg>';
  const p=(d,c='none',s=ink,l='inherit')=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+l+'"/>';
  const e=(x,y,a,b,c,s='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'"/>';
  const r=(x,y,w,h,t,c,s='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+t+'" fill="'+c+'" stroke="'+s+'"/>';
  const g=(tr,b)=>'<g transform="'+tr+'">'+b+'</g>';
  const at=(x,y,k,b)=>g('translate('+x+' '+y+') scale('+k+')',b);
  const pair=(b,w=330)=>b+g('translate('+w+' 0) scale(-1 1)',b);
  const star=p('M0 -18Q3 -3 16 0Q3 3 0 18Q-3 3 -16 0Q-3 -3 0 -18Z','#fff977','#f5a72a',2.5);
  const bubble=(x,y,a)=>at(x,y,a/20,e(0,0,19,19,'#bcefff','#55bace')+e(-1,-3,16,15,'#efffff')+p('M-12 -5Q-10 -11 -4 -12','none',white,5)+e(9,7,3,3,white));
  const cup=(c)=>p('M13 0C39 -6 34 26 13 22','none',ink,10)+p('M13 0C39 -6 34 26 13 22','none',c,5)+
    p('M-19 -6L-15 26Q-14 32 0 32T15 26L19 -6Z',c)+e(0,-6,19,5,cream,ink)+p('M-11 3L-9 18','none',white,3);
  function bathroom(done){
    const y=done?203:514;
    let wall=r(0,0,375,667,0,'#e9fffa');
    for(let i=0;i<9;i++) for(let j=0;j<6;j++)
      wall+=r(j*72-27,i*68-22,69,65,8,['#b7ece5','#c5f2eb','#bcefe9'][(i+2*j)%3]);
    wall+=r(64,13,247,y-25,53,'#7dc8cd')+r(64,8,247,y-25,53,white)+r(73,17,229,y-43,44,'#a4dcee','#78c8dd')+
      p('M86 84L146 24H175L86 113ZM100 123L199 24H211L100 135Z','#d9f6ff','none')+
      r(-5,y-15,385,52,12,'#fffced')+r(-5,y+26,385,22,8,'#82cdd1')+
      r(0,y+44,375,630,0,'#ffdfaa')+r(7,y+53,176,126,12,'#fff0cc')+r(192,y+53,176,126,12,'#fff0cc')+
      pair(e(155,y+78,9,9,'#ecac64'),375)+
      p('M0 '+(y+186)+'h375v460H0Z','#a0e2db','none')+
      at(187,y,1,p('M-9 0V-32Q-9 -50 8 -50H27V-34H11V0Z','#c1e1ee','#6daabf')+r(-19,-6,46,10,5,'#8bbfd2')+e(0,10,110,13,'#d2eff1')+e(0,13,98,9,'#9cd9e3'))+
      at(293,y-30,1,cup('#ffac78'))+at(76,y-1,1,r(-18,-46,36,48,10,'#83d9cd','#529da7')+r(-8,-59,16,14,4,'#fff','#529da7')+p('M-19 -59H6','none','#529da7',6)+e(0,-21,10,10,cream));
    if(done){
      wall+=e(187,424,187,28,'#73cec7')+e(187,419,181,26,'#fff5c8')+pair(e(78,422,36,5,'#dec794'),375)+e(187,421,59,7,'#dec794');
      for(let i=0;i<26;i++) wall+=at(46+(i*79)%288,28+(i*47)%216,1,g('rotate('+(i*53)+')',r(-4,-8,8,16,2,['#ff8277','#ffbf24','#549fee','#ae82ee','#24bda3'][i%5])));
      for(const a of [[81,128,22],[106,105,8],[249,84,18],[298,151,10],[57,258,15],[310,274,21],[98,209,11],[67,485,21],[304,510,13],[283,486,6]]) wall+=bubble(...a);
      wall+=at(183,134,1,star)+at(129,186,.65,star)+at(256,235,.82,star);
    }else wall+=e(187,551,132,13,'#eabe89');
    return svg(375,667,3,wall);
  }

  const colors=['#ae9ce4','#80d578','#ffca54','#c7895c'];
  const pale=['#d7c5f5','#d0ee92','#ffe499','#ffe1af'];
  const eye=(x,y)=>e(x,y,15,20,ink)+e(x-4,y-7,5.5,6,white)+e(x+5,y+6,2.5,2.5,white);
  const mane=p('M165 19C196 -9 231 13 233 37C273 22 302 59 286 92Q334 118 299 167Q328 203 298 233H32Q2 203 31 167Q-4 118 44 92C28 59 57 22 97 37C99 13 134 -9 165 19Z','#e97538');
  function portrait(i,small){
    const c=colors[i], a=pale[i], croc=i===1,lion=i===2;
    let b=lion?mane:'';
    if(!croc){
      const x=i===0?78:68, y=i===0?43:54, rad=i===0?28:36;
      b+=pair(e(x,y,rad,rad,c,ink)+e(x,y,rad*.61,rad*.61,'#f69a8e'));
    }
    b+=croc?p('M39 179Q34 139 53 108C43 5 134 -17 165 55C196 -17 287 5 277 108Q296 139 291 179L280 222H50Z',c):
      p('M39 191C33 94 71 32 165 32S297 94 291 191L276 222H54Z',c);
    if(lion) b+=pair(p('M133 40L140 59M151 38L154 53','none','#de8731',8));
    if(croc) b+=pair(e(107,88,39,47,'#efffd7'));
    if(i===0) b+=p('M144 53Q158 42 164 58Q178 41 188 54','none','#7868b5',6);
    const x=croc?110:107;
    b+=pair(small?p('M88 99Q106 69 124 99','none',ink,11):eye(x,94)+p('M91 61Q102 53 113 57','none',ink,5));
    b+=pair(e(70,128,20,11,'#ff938c')+p('M63 128l3 -4M74 130l3 -4','none','#ffd0bb',3));
    return b;
  }
  const nose=i=>i<2?pair(e(118,166,18,15,colors[i])+e(118,168,9,7,ink)+p('M106 155Q113 149 121 151','none',white,3)):
    p('M144 158C144 145 186 145 186 158Q185 169 165 179Q145 169 144 158Z',ink)+e(157,156,6,3,'#8492a4')+p('M165 178V192');
  function face(i){
    const c=colors[i],a=pale[i];
    let b=portrait(i,false);
    if(i===2) b+=pair(p('M38 195Q-1 231 28 272Q2 313 34 346Q20 389 64 405Q77 445 122 427Q144 450 165 442V190Z','#e97538'));
    b+=p('M165 141C119 141 104 124 66 144C19 169 17 247 22 309C27 399 74 444 165 444S303 399 308 309C313 247 311 169 264 144C226 124 211 141 165 141Z',a)+
      p('M39 354Q75 427 165 427T291 354Q269 440 165 440T39 354',c,'none')+
      nose(i)+e(165,300,125,105,'#ff9495',ink)+e(165,300,117,88,'#b14660')+e(165,307,107,74,'#742f50')+
      p('M75 348Q112 310 165 330Q218 310 255 348Q225 388 165 388T75 348Z','#ff7587','none')+
      p('M165 332V342','none','#db516d',5)+p('M116 334Q126 330 138 331','none','#ffb0ae',6)+
      pair(p('M40 285Q48 280 53 287','none','#893f56',5));
    if(i===1) b+=pair(e(63,183,6,5,'#81c55b')+e(79,175,4,4,'#81c55b'));
    if(i===2) b+=pair(e(108,173,4,4,'#ad632e')+e(95,180,4,4,'#ad632e')+e(118,183,4,4,'#ad632e'));
    return svg(330,450,5.5,b);
  }
  function winner(i){
    const c=colors[i],a=pale[i];
    const head=portrait(i,true)+e(165,196,136,72,a,ink)+nose(i)+
      p('M78 187Q165 211 252 187C233 266 97 266 78 187Z',white)+
      pair(p('M125 198L130 235','none','#92cbdb',4))+p('M165 202V245','none','#92cbdb',4);
    return svg(150,180,3.6,
      pair(p('M55 118Q28 124 22 102C14 80 -3 100 9 121Q21 142 48 144Z',c)+
      e(50,163,22,11,c,ink)+e(47,165,12,6,a),150)+
      r(38,86,74,77,32,c,ink)+e(75,132,25,24,a)+
      p('M43 103Q75 114 107 103L83 133Q75 141 67 133Z','#42c9c4')+e(75,119,5,5,white)+
      at(10.65,4,.39,'<g stroke-width="8">'+head+'</g>')+at(122,68,.54,star));
  }
  function tooth(dirty){
    const d='M4 22C4 8 13 4 30 4S56 8 56 22L54 45Q53 60 40 60H20Q7 60 6 45Z';
    return svg(60,64,3.6,p(d,dirty?'#ffce55':'#bde9f3')+
      p('M6 22Q6 6 30 6T54 22L51 40Q50 53 39 53H20Q10 53 9 42Z',dirty?'#ffe984':white,'none')+
      (dirty?p('M7 23Q8 7 27 7Q47 6 52 17Q54 26 44 24Q38 21 34 30Q26 39 20 28Q17 23 7 23Z','#e9a340','none')+
      e(18,40,5,4,'#e6a141')+e(41,34,3,3,'#e6a141')+e(22,17,6,4,'#ffcf60'):
      p('M13 24Q13 14 23 13','none','#d6f6ff',5)+at(41,19,.48,star)));
  }
  function germ(i){
    const c=['#b98afa','#97de61','#65c3fa'][i];
    const feeler=p('M19 17L13 9M9 31L5 28M20 46L14 53','none',ink,4)+e(12,8,4,4,c,ink)+e(13,53,4,4,c,ink);
    return svg(60,60,3.3,pair(feeler,60)+e(30,30,23,21,c,ink)+
      e(19,18,5,3,'#ffffff88')+pair(e(21,28,7,8,white)+e(20+i*2,29,3.7,5,ink),60)+
      [e(30,41,5,5,ink),p('M24 39Q30 45 36 39'),p('M23 42Q29 36 36 42')][i]);
  }
  const brush=svg(150,150,4,
    p('M18 40L68 80Q75 84 83 95L123 139Q134 151 144 138Q150 129 137 119L89 78Q81 71 71 66L30 31Z','#ff8162')+
    p('M86 86L134 130','none','#ffce57',12)+p('M90 84L125 116','none','#fff2b1',3)+
    g('rotate(39 34 34)',r(9,17,50,30,6,'#88ddeb',ink)+r(11,19,46,18,4,white)+
      p('M21 19V33M34 19V33M47 19V33','none','#69c8df',3)+r(8,42,57,14,7,'#ff8061',ink)+p('M15 48H42','none','#ffd5a2',3)));
  function friend(bunny){
    const c=bunny?'#fff9e9':'#ffb665', accent=bunny?'#ff919b':'#38bcb5';
    const ears=bunny?pair(e(43,32,10,27,c,ink)+e(43,31,5,19,'#ffb5b3'),120):
      pair(p('M22 53L24 17Q25 11 31 15L52 33Z',c)+p('M29 38L30 23L43 34Z','#ff9383','none'),120);
    const prop=bunny?g('rotate(4 94 87)',r(90,44,9,75,4,'#43caca',ink)+r(89,39,12,35,5,'#49cacb',ink)+r(98,42,12,28,3,white,ink)+p('M103 50H109M103 61H109','none','#72c7e0',2)):
      at(31,89,.86,cup('#ff8475'));
    return svg(120,140,3.6,
      pair(e(44,128,16,8,c,ink),120)+r(32,69,56,55,21,accent,ink)+pair(e(50,103,3,3,white),120)+
      ears+e(60,60,43,33,c,ink)+
      (bunny?'':p('M51 30L54 39M62 29V40M73 31L70 39','none','#dc7941',4))+
      pair(e(42,59,5,7,ink)+e(41,57,1.8,2,white)+e(32,70,7,4,'#ff9688'),120)+
      e(60,66,4,3,ink)+p('M51 72Q55 79 60 72Q65 79 69 72','none',ink,3)+
      prop+pair(e(33,101,10,9,c,ink),120));
  }
  window.ART = Object.assign(window.ART || {}, {
    'hamigaki/bg':bathroom(false), 'hamigaki/bg_goal':bathroom(true),
    'hamigaki/kaba':face(0), 'hamigaki/kaba_a':winner(0),
    'hamigaki/wani':face(1), 'hamigaki/wani_a':winner(1),
    'hamigaki/raion':face(2), 'hamigaki/raion_a':winner(2),
    'hamigaki/kuma':face(3), 'hamigaki/kuma_a':winner(3),
    'hamigaki/ha':tooth(false), 'hamigaki/ha_y':tooth(true),
    'hamigaki/baikin_1':germ(0), 'hamigaki/baikin_2':germ(1), 'hamigaki/baikin_3':germ(2),
    'hamigaki/brush':brush, 'hamigaki/kira':svg(40,40,2,at(20,20,1,star)),
    'hamigaki/awa':svg(70,60,2,bubble(17,33,15)+bubble(33,20,18)+bubble(54,30,14)+bubble(40,41,17)+bubble(10,10,6)),
    'hamigaki/tomo_1':friend(true), 'hamigaki/tomo_2':friend(false)
  });
})();
