(() => {
  const ink='#293953', white='#fffdf4', red='#ff5158', yellow='#ffda36', blue='#429fff';
  const svg=(body,w=66,h=66,line=3)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p=(d,c='none',s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}"/>`;
  const paint=(d,c)=>p(d,c,'none');
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const r=(x,y,w,h,a,c,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${c}" stroke="${s}"/>`;
  const at=(x,y,body,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
  const pair=(w,b)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const eye=(x,y,a)=>e(x,y,a,a*1.1,ink)+e(x-a*.28,y-a*.38,a*.32,a*.32,white);
  const colors=[
    ['aka',red,'#d9364c','#ff9990','#a63449'],
    ['ki',yellow,'#efa72a','#fff49b','#c38029'],
    ['ao',blue,'#2875d4','#95e1ff','#285599']
  ];
  // 口の下半周を前面の上端にする。
  function bin([,c,shade,light,inside],front=false){
    const arc='M2 19C2 41 96 41 96 19';
    const back=e(49,19,47,16.5,light,ink)+e(49,19,40,10.5,inside,ink)
      +paint('M13 23Q49 12 85 23C74 31 24 31 13 23',shade);
    return (front?'':back)+p(arc+'L90 81Q89 94 49 94Q9 94 8 81Z',c)
      +paint('M9 73Q22 87 62 84Q83 82 90 69L88 81Q87 92 49 92Q12 92 10 81Z',shade)
      +p(arc+'L95 26C94 49 4 49 3 26Z',light)
      +p('M13 42L14 54', 'none',light)
      +pair(98,eye(31,58,6.4)+e(22,69,7,4,c===red?'#ffb2a5':'#ff9184'))
      +p('M39 67Q49 70 59 67C57 83 41 83 39 67Z',ink)
      +paint('M43 73Q49 70 55 73Q49 81 43 73','#ff9291');
  }
  const sparkle=(x,y,k)=>at(x,y,paint('M0-15Q2-2 12 0Q2 2 0 15Q-2 2-12 0Q-2-2 0-15',white),k);
  const windowView=r(92,15,191,125,15,'#edba86','#b88668')
    +r(99,22,177,110,10,'#a3e6f8',white)
    +e(229,52,19,19,'#ffe487')
    +paint('M101 80Q101 65 119 66C123 43 157 43 160 66Q179 65 180 80Z',white)
    +paint('M101 107Q134 77 181 107Q228 72 274 98V129H101Z','#97d6af')
    +paint('M101 119Q139 98 194 117Q241 94 274 110V130H101Z','#70bf9e')
    +r(184,20,7,113,2,white,'none')+r(98,83,179,6,2,white,'none')
    +pair(375,p('M80 10H136Q135 56 111 94L123 132Q114 143 99 136Q82 144 70 134L89 94Q78 55 80 10Z','#79d7cd','#529c9b')
      +p('M99 23Q101 61 97 77M119 26Q117 58 106 78M99 108L96 125','none','#baf4df')
      +r(85,87,30,11,5,'#ffe29a','#ba8a68'))
    +r(68,6,239,9,5,'#edb47c','#b88668')+r(72,137,231,11,5,'#ffd5a0','#b88668');
  const room=r(0,0,375,667,0,'#fff1d6','none')
    +Array.from({length:10},(_,i)=>r(7+40*i,0,17,270,0,'#ffe9ca','none')).join('')
    +windowView
    +r(0,269,375,398,0,'#f8ce99','none')
    +p('M0 355H375M0 463H375M0 605H375M50 269L-60 667M325 269L435 667M173 269L155 667','none','#edb986')
    +r(-5,250,385,22,3,'#ffdda6','#ce996f')
    +e(187,307,184,12,'#dba676')
    +r(16,181,343,110,9,'#ffe1b1','#ac7559')
    +r(22,189,331,84,6,'#ebba88','none')
    +p('M16 260H359L371 297H4Z','#ffda9f','#ac7559')
    +r(4,295,367,15,5,'#f2b478','#ac7559')
    +p('M13 299H362','none','#ffe7b4')
    +[84,187,291].map(x=>e(x,286,47,7,'#d49b70')).join('')
    +r(-19,321,413,363,78,'#90d9ce','#69b9b2')
    +r(-10,332,395,343,70,'#d5f3e5','none')
    +`<rect x="1" y="342" width="373" height="324" rx="62" stroke="#a3ded0" stroke-dasharray="6 9" fill="none"/>`;
  const art={bg:svg(room,375,667,2.6)};
  let done=room;
  colors.forEach((color,i)=>{
    const key='hako_'+color[0];
    art[key]=svg(bin(color),98,96,3.4);
    art[key+'_mae']=svg(bin(color,true),98,96,3.4);
    done+=at([35,138,242][i],196,`<g stroke-width="3.4">${bin(color)}</g>`);
  });
  art.bg_goal=svg(done+sparkle(58,160,1)+sparkle(314,172,.7)+sparkle(190,337,1.3)
    +sparkle(163,365,.6)+sparkle(58,478,1.3)+sparkle(302,521,1.1)+sparkle(322,492,.55),375,667,2.6);

  const glass='#d3f7ff';
  const wheels=pair(66,e(17,49,8,8,ink,ink)+e(17,49,3.7,3.7,white));
  const toys={
    aka_kuruma:p('M4 42Q4 31 12 29L19 17Q22 12 29 12H38Q44 12 47 18L52 29Q63 30 63 41V45Q63 50 56 50H10Q3 50 4 42Z',red)
      +p('M19 29L25 18H39L45 29Z',glass)+p('M32 19V29')+e(57,37,3,4,yellow)+wheels,
    aka_tsumiki:p('M7 18L33 5L59 18V49L33 62L7 49Z',red)
      +p('M7 18L33 5L59 18L33 31Z','#ff8b7e')+p('M33 31L59 18V49L33 62Z','#de3546')
      +p('M13 28V44L25 50','none','#ffaaa0')+e(46,40,6,7,'#ff7167'),
    aka_ringo:p('M33 23Q34 11 26 6')+p('M33 17Q35 3 52 5Q49 18 33 17Z','#78ce74')
      +p('M33 21C7 7-2 35 13 55Q21 66 33 60Q46 66 54 53C68 29 55 9 33 21Z',red)
      +p('M15 35Q15 28 22 27','none','#ffccc3')+paint('M20 55Q46 60 56 35Q53 61 33 57Q24 60 20 55','#dc3549'),
    aka_shouboushou:r(8,10,34,8,2,'#ffb5a2')+p('M16 11V17M25 11V17M34 11V17')
      +r(46,11,9,10,4,red)+p('M4 49V22H37V19H56L63 34V49Z',red)
      +p('M44 25H53L57 34H44Z',glass)+e(22,35,9,9,'#ff9085',ink)+e(22,35,4,4,red,ink)+wheels,
    ki_ahiru:p('M34 31C24 18 36 3 49 8Q60 11 57 25L54 32Q62 52 43 58C23 65 3 54 4 28Q19 39 34 31Z',yellow)
      +p('M53 22L63 24Q64 32 52 30Z','#ff922e')+eye(47,18,3.4)
      +p('M16 39Q30 33 40 42Q33 57 16 39Z','#ffbf23','#cc871d'),
    ki_hoshi:p('M29 7Q33 0 37 7L44 21L59 23Q66 24 61 30L50 41L53 56Q54 63 47 60L33 53L19 60Q12 63 13 56L16 41L5 30Q0 24 7 23L22 21Z',yellow)
      +pair(66,eye(24,33,3)+e(19,39,4,2.5,'#ff9d63'))+p('M29 39Q33 44 37 39'),
    ki_bus:r(3,12,60,38,8,yellow)+[9,26,43].map(x=>r(x,19,14,13,3,glass)).join('')
      +p('M8 38H57','none','#ffa628')+wheels,
    ki_banana:p('M6 43Q39 49 46 14L44 7L52 5L55 14C73 54 23 76 5 49Z',yellow)
      +p('M11 48Q41 57 53 24','none','#eaa322')+p('M45 9L52 7M6 44L9 50')+p('M32 42Q42 38 46 30','none','#fff9ad'),
    ao_ball:e(33,33,29,29,blue,ink)+p('M11 15Q40 19 52 54M15 55Q20 23 54 14','none','#2464ad')
      +p('M6 33Q31 48 60 25','none','#a2e5ff')+e(23,12,6,3,white),
    ao_densha:r(23,4,20,10,4,'#3277d1')+r(10,10,46,46,9,blue)
      +r(16,18,34,17,4,glass)+p('M33 19V34M16 55L10 62M50 55L56 62M15 59H51')
      +pair(66,e(21,44,4,4,'#ffe883',ink))+r(27,49,12,7,2,'#3477c7'),
    ao_sakana:p('M47 29L61 17Q65 32 61 49L47 38Z',blue)
      +p('M18 19Q31 2 43 22M23 48Q33 63 42 46','#357ddc')
      +p('M3 33C9 12 38 10 52 33C40 56 10 55 3 33Z',blue)+eye(16,29,4)
      +p('M10 38Q15 42 19 37')+p('M27 34L39 27Q42 43 27 34Z','#90ddff'),
    ao_robot:p('M33 14V7')+e(33,6,4,4,blue,ink)
      +pair(66,r(4,35,11,17,5,blue)+r(17,50,13,12,3,'#387de6'))
      +r(14,32,38,22,5,blue)+r(9,12,48,24,7,blue)
      +pair(66,e(22,24,5,5,white)+eye(22,24,3))+p('M30 27Q33 30 36 27')
      +r(25,42,16,6,3,'#b7f3ff')
  };
  for(const [key,body] of Object.entries(toys)) art[key]=svg(body);

  function child(kind,fur,shirt){
    const bunny=kind==='usagi', cat=kind==='neko', panda=kind==='panda';
    const paw=panda?ink:fur;
    const ears=bunny ?
      p('M31 48C4-6 42-18 49 40Z',fur)+paint('M33 38C21 7 36 2 41 38','#ffb5b2') :
      cat ? p('M18 58L20 24Q21 17 28 21L52 39Z',fur)+paint('M26 46L27 29L41 39','#ffac94') :
      e(28,40,16,16,paw,ink)+e(28,40,9,9,panda?'#53637a':'#fba883');
    const body=pair(120,
      p('M43 114Q19 125 32 135Q42 142 55 128L57 116Z',paw)
      +p('M43 97L23 76C19 65 3 68 4 80Q4 92 33 110Z',paw)
      +e(13,80,4.5,5,panda?'#8893aa':'#ffaf9c'))
      +p('M42 86L30 94L36 108L40 106L35 123Q60 133 85 123L80 106L84 108L90 94L78 86Z',shirt)
      +paint('M60 101L64 108L72 109L66 115L67 122L60 118L53 122L54 115L48 109L56 108Z',white);
    const face=p('M17 67C17 42 37 33 60 33S103 42 103 67C109 90 85 99 60 99S11 90 17 67Z',fur)
      +(cat?paint('M47 36L51 49L55 35L61 35L65 48L69 35Q59 34 47 36','#df8541')
        +pair(120,p('M25 77L12 74M26 83L14 86')):'')
      +(!cat&&!bunny?e(60,79,23,16,'#fff4dc'):'')
      +pair(120,(panda?e(39,66,13,14,ink):'')
        +p('M34 67Q40 56 46 67','none',panda?white:ink)
        +e(32,78,8,4.5,'#ff9995'))
      +e(60,71,4.5,3,bunny?'#ee8084':ink)
      +p('M50 78Q60 81 70 78C69 95 51 95 50 78Z',ink)
      +paint('M54 85Q60 81 66 85Q60 92 54 85','#ff8a8c');
    return svg(e(60,134,43,6,'#a4d8c7')+body+pair(120,ears)+face,120,140,3.6);
  }
  window.ART = Object.assign(window.ART || {}, {
    ...Object.fromEntries(Object.entries(art).map(([key,value])=>['katazuke/'+key,value])),
    'katazuke/kuma_a':child('kuma','#ca8659','#55c6ba'),
    'katazuke/usagi_a':child('usagi','#fffaf0','#ff7489'),
    'katazuke/neko_a':child('neko','#ffbf70','#629ff4'),
    'katazuke/panda_a':child('panda','#fffdf7','#f99b43')
  });
})();
