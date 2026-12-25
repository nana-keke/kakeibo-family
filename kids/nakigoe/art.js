(() => {
  const ink='#293953', cream='#fff6db';
  const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p=(d,c='none',s=ink,w=3.5)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const fill=(d,c)=>p(d,c,'none');
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at=(x,y,b,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const pair=b=>b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const sparkle=(x,y,k)=>at(x,y,fill('M0-12Q2-2 9 0Q2 2 0 12Q-2 2-9 0Q-2-2 0-12Z','#fff9b5'),k);
  const flower=(x,y,c,k)=>at(x,y,many(5,i=>`<g transform="rotate(${72*i})">${e(0,-5,3.7,5,c)}</g>`)+e(0,0,3.6,3.6,'#ffb535'),k);
  const stump=(x,y)=>at(x,y,
    e(1,27,65,13,'#78b668')+
    p('M-58 0L-60 20C-61 41 61 41 60 20L58 0Z','#bb7045','#644551',3)+
    fill('M-53 4L-54 24Q-34 34 4 32L5 10Z','#de9251')+
    p('M-44 13l-1 10M-24 16l-1 14M-17 18v5M14 15l1 11M39 12l2 16M48 11v6','none','#995639',3)+
    e(0,0,58,15,'#ffdb91','#644551')+e(0,0,46,10,'#efb76c')+
    e(0,0,42,8,'#ffda94')+e(0,0,29,5,'#d89757'));
  const barn=at(187,0,
    p('M-60 294V235L-44 208L0 189L44 208L60 235V294Z','#e87b62','#895665',3)+
    many(9,i=>p(`M${i*12-48} 230v60`,'none','#cb6255',2))+
    p('M-66 239L-48 206L0 185L48 206L66 239L57 243L41 214L0 196L-41 214L-57 243Z','#54738a','#484863',3)+
    p('M-23 294V245H23V294Z','#a84f4d',cream,5)+
    p('M-21 247L21 292M21 247L-21 292M0 246V293','none',cream,3)+
    e(0,221,11,11,'#58728a',cream)+p('M0 212v18M-9 221H9','none',cream,3));
  const farm=night=>{
    const grass=night?'#85ac80':'#b6e881', cloud=night?'#ffd7ae':'#fffdf0';
    const puff=fill('M0 0C-12 0-10-16 6-16C8-40 43-37 44-17C57-24 63-14 65-10Q85-6 73 0Z',cloud);
    return fill('M0 0H375V667H0Z',night?'#937bb6':'#9de2f6')+
      (night?fill('M0 142Q180 109 375 155V340H0Z','#f19795')+fill('M0 208Q226 161 375 208V330H0Z','#ffbf86')+e(286,215,41,41,'#ffe29c'):'')+
      at(-14,174,puff,1.12)+at(316,124,puff,.92)+at(78,57,puff,.62)+
      fill('M0 228Q56 170 181 255Q287 160 375 217V335H0Z',night?'#a58499':'#75c5ae')+
      fill('M0 239Q95 220 198 269Q300 210 375 241V350H0Z',night?'#837c94':'#92d78b')+
      many(2,i=>at(i?329:27,292,p('M0 0V-43','none','#895454',9)+e(0,-54,23,40,night?'#576883':'#459e78')+e(-5,-63,17,29,night?'#847697':'#65bb78'),i?1:.85))+
      fill('M0 274Q192 261 375 274V667H0Z',grass)+
      p('M0 271H375M0 286H375','none','#ffe7b7',7)+
      many(10,i=>p(`M${7+i*40} 294v-32`,'none','#fff4d4',10))+barn+
      fill('M0 300Q120 287 222 299T375 292V667H0Z',grass)+
      fill('M0 405Q107 379 229 405T375 388V667H0Z',night?'#6d9481':'#a5df75')+
      fill('M0 570Q150 602 375 549V667H0Z',night?'#557c79':'#91d46f')+
      [[24,335],[188,345],[347,384],[54,402],[319,415],[24,523],[186,548],[350,581],[51,596],[322,644],[119,659]].map(([x,y],i)=>at(x,y,
        fill('M0 0Q-14-1-15-12Q-7-12-2-5Q0-22 5-16L4-5Q12-14 16-9Q13 0 0 0',night?'#476c70':'#60b76a')+
        (i%3===1?'':flower(-4,-12,i%2?'#ff9286':cream,.83)),.72+i%3*.16)).join('');
  };
  const goal= farm(true)+
    p('M-6 78Q187 189 381 78','none','#554964',4)+
    many(11,i=>at(17+34*i,90+44*(1-((i-5)/5)**2),e(0,7,10,12,'#ffdf87')+e(-2,5,5,7,'#fffcca')))+
    [[66,171],[147,67],[258,51],[231,169],[89,312],[298,289],[181,324],[44,473],[329,502]].map(([x,y],i)=>sparkle(x,y,.7+i%3*.27)).join('')+
    at(54,240,p('M0 0V-32L33-40V-8M0-24L33-32','none',cream,5)+e(-7,0,10,7,cream)+e(26,-8,10,7,cream))+
    at(308,323,p('M0 0V-34Q2-25 14-23','none','#ffe298',6)+e(-7,0,11,8,'#ffe298'))+
    e(187,451,179,20,'#537579')+
    p('M14 419H361V444Q187 469 14 444Z','#ac5b54','#58405b')+
    p('M14 419L35 399Q187 389 340 399L361 419Q366 441 187 441T14 419Z','#ffcb83','#58405b')+
    many(5,i=>e(67+60*i,425,20,4,'#db905b'));
  const star=on=>svg(40,40,p('M17 5Q20-1 23 5L27 13L35 14Q41 15 36 20L30 26L31 34Q32 40 26 37L20 33L13 37Q8 39 9 33L10 26L4 20Q-1 15 5 14L13 13Z',on?'#ffdb37':'#daedb6',on?'#88462f':'#558765',2.7)+
    (on?p('M7 17L15 16L19 9','none','#fff9af',3)+fill('M12 34L20 29L28 33L27 25L34 18L29 26L30 36L20 31Z','#ffa329'):''));
  const horn=svg(130,100,
    p('M9 39Q9 31 17 31H35Q53 30 76 10V90Q51 70 35 69H17Q9 69 9 61Z','#c57a42')+
    p('M16 42Q42 43 62 30M25 60Q43 59 58 66','none','#f6bc70',4)+
    p('M25 31V69','none',ink,4)+
    at(82,50,many(8,i=>`<g transform="rotate(${45*i})">${e(0,-28,17,19,'#ffbf4e',ink)}</g>`)+
      e(0,0,34,34,'#ffbf4e')+e(0,0,31,31,'#ffe196',ink)+e(0,0,24,24,'#cc7136')+
      e(-5,1,16,18,'#854332')+e(-8,2,10,12,'#4a3542')+
      p('M-14-15Q0-27 15-14','none','#ffb353',4)+p('M-6-39Q-3-43 3-42','none',cream,4)));
  const art={
    'nakigoe/bg':svg(375,667,farm(false)+stump(105,350)+stump(270,350)+stump(105,535)+stump(270,535)),
    'nakigoe/bg_goal':svg(375,667,goal),
    'nakigoe/rappa':horn, 'nakigoe/hoshi':star(true), 'nakigoe/hoshi_0':star(false)
  };

  const white='#fffdf2', pink='#ff9186', gold='#ffcf38', orange='#ff9939';
  const head=c=>p('M16 57C16 31 33 16 60 16S104 31 104 57C107 82 87 94 60 94S13 82 16 57Z',c);
  const eyes=(happy,x=41,y=53)=>pair(happy?
    p(`M${x-6} ${y+2}q6-11 12 0`,'none',ink,4.5):
    e(x,y,5,6.8,ink)+e(x-1.3,y-2.5,1.8,2,white));
  const cheeks=(x=31,y=66)=>pair(e(x,y,7,4.4,pink));
  const laugh=(x=60,y=72,k=1)=>at(x,y,
    p('M-13-4Q-13-7-9-6Q0-4 9-6Q13-7 13-4C12 15-12 15-13-4Z','#853c4a',ink,3)+
    fill('M-8 3Q0-3 8 3Q1 13-8 3','#ff8992'),k);
  const smile=p('M51 71Q60 80 69 71','none',ink,3);
  const nose=(a,y=61)=>at(60,y,
    (a?laugh(0,13,.97):p('M0 2V8Q-6 16-12 9M0 8Q6 16 12 9','none',ink,3))+
    p('M-6-2Q0-5 6-2Q8 1 0 5Q-8 1-6-2Z',ink,ink,2)+e(-2,-1,2,1,white));
  const muzzle=e(60,70,22,17,cream);
  const bib=c=>p('M36 88Q60 96 84 88L60 113Z',c,ink,3)+e(56,101,3,2,white);
  const wool='M22 72C6 70 6 48 17 44C9 31 22 17 34 21C36 6 52 5 60 12C72 1 87 11 87 22C102 17 112 33 103 44C118 53 111 71 99 72C105 90 85 98 76 90Q60 105 44 90C30 101 14 87 22 72Z';
  const animals={
    inu:{coat:'#f6b65d',foot:cream,scarf:'#f35555',
      tail:p('M78 110Q97 111 96 93C96 80 111 84 110 98Q108 124 80 124Z','#bd6940'),
      face:(a,c)=>head(c)+
        pair(p('M33 19C17 12 6 36 6 57C6 70 20 72 25 58L36 27Q38 21 33 19Z','#b96840'))+
        fill('M52 19Q60 16 66 19L69 53L77 62H43L52 50Z',cream)+
        e(41,41,6,3,'#9f5335')+e(79,41,6,3,'#9f5335')+muzzle+cheeks()+eyes(a)+nose(a)},
    neko:{coat:'#ffac45',foot:white,scarf:'#33c8ac',
      tail:p('M81 111Q101 111 95 95C86 78 111 76 111 99Q112 124 81 124Z','#ffac45')+p('M99 102l10-3M96 111l9 4','none','#b95b38',4),
      face:(a,c)=>p('M17 50L18 12Q19 4 26 9L45 23Q60 19 75 23L94 9Q101 4 102 12L103 50C118 108 2 108 17 50Z',c)+
        pair(fill('M24 36V16L39 27Z','#fa8079'))+
        fill('M45 25L51 24L52 37ZM56 23H64L60 41ZM69 24L75 25L68 37Z','#b85e38')+
        muzzle+eyes(a)+cheeks()+nose(a)+pair(p('M27 65L9 61M28 72L11 77','none',ink,2.7))},
    ushi:{coat:white,foot:'#536076',scarf:'#ff635a',
      face:(a,c)=>pair(p('M38 28Q19 27 23 7Q34 18 43 14Z','#ffcd6b')+
        p('M30 33Q17 22 5 32Q9 54 30 46Z','#4a5265')+e(16,38,6,3,'#ec968d'))+
        head(c)+fill('M64 18Q93 19 100 43Q100 62 80 62C67 62 61 52 66 40Q72 31 64 18','#526078')+
        e(79,50,10,11,white)+eyes(a,41,50)+cheeks(30,63)+
        e(60,75,27,18,'#ffb5ad',ink)+pair(e(51,69,3,3.5,'#914d54'))+
        (a?laugh(60,81,.8):p('M52 79Q60 86 68 79','none',ink,3))},
    buta:{coat:'#ffafbb',foot:'#a75562',scarf:'#58b6ec',
      tail:p('M83 117Q105 117 103 103C100 90 87 103 99 107Q112 110 113 96','none',ink,6)+
        p('M83 117Q105 117 103 103C100 90 87 103 99 107Q112 110 113 96','none','#ffafbb',3),
      face:(a,c)=>head(c)+pair(p('M39 22Q15 1 10 21L15 45Q17 50 22 44Z',c)+fill('M30 23Q16 13 17 25L19 38Z','#ee7085'))+
        eyes(a,40,49)+cheeks(31,63)+
        (a?laugh(60,79,.97):p('M52 76Q60 84 68 76','none',ink,3))+
        e(60,62,16,11,'#ff7f96',ink)+pair(e(54,62,2.6,4,'#7c414f'))},
    hitsuji:{coat:white,foot:'#705565',hand:'#705565',
      face:a=>p(wool,white)+pair(p('M34 46Q12 33 6 57Q18 70 34 56Z','#ad7b63'))+
        e(60,58,33,31,'#edbf90',ink)+
        p('M26 38Q19 26 35 24Q42 11 55 19Q69 7 80 22Q99 22 92 39Q84 48 74 39Q65 50 54 40Q45 49 37 40Q30 45 26 38Z',white,ink,3)+
        eyes(a,44,56)+cheeks(38,67)+nose(a,63)},
    niwatori:{coat:white,bird:true,foot:orange,
      face:(a,c)=>head(c)+
        p('M48 25C25 13 45 1 52 13C54-2 71 2 68 14C84 3 91 23 71 26Z','#ff4e4e')+
        e(60,81,10,14,'#ff5357',ink)+eyes(a,41,51)+cheeks(30,65)+beak(a)},
    kaeru:{coat:'#75d969',foot:'#75d969',
      face:(a,c)=>p('M16 52Q5 72 27 86Q60 102 93 86Q115 72 104 52L99 43C110 10 70 1 62 28H58C50 1 10 10 21 43Z',c)+
        pair(e(40,34,15,15,white))+eyes(a,40,34)+cheeks(27,58)+
        pair(e(55,50,1.7,2,ink))+
        (a?laugh(60,69,1.68):p('M34 63Q60 80 86 63'))},
    zou:{coat:'#8ac9f0',foot:'#abdff8',scarf:'#ffcd40',
      face:(a,c)=>pair(e(26,48,22,32,c,ink)+e(24,49,14,22,'#dfaac4'))+
        p('M26 47C26 3 94 3 94 47V64C94 103 26 103 26 64Z',c)+
        eyes(a,43,48)+cheeks(37,61)+
        (a?laugh(55,76,1.16):p('M46 73Q54 81 61 74'))+
        p('M53 58Q53 69 70 69Q88 69 89 56C89 48 103 48 104 57Q105 85 77 85L70 84Q71 73 62 67L66 58',c)+
        e(96,55,7,4,'#6099c8',ink)+p('M77 70l2 5M86 66l4 5','none','#45769e',2.7)},
    raion:{coat:'#ffc554',foot:'#ffdc79',
      tail:p('M79 117Q103 122 103 95','none',ink,7)+p('M79 117Q103 122 103 95','none','#ffbd44',3)+
        p('M104 101Q87 92 107 81Q117 96 104 101Z','#cb5936'),
      face:(a,c)=>p(wool,'#d96637')+pair(e(32,32,11,11,c,ink)+e(32,32,6,6,'#b85836'))+
        e(60,57,34,32,c,ink)+e(60,69,19,16,cream)+eyes(a,44,51)+cheeks(37,63)+nose(a,59)},
    hiyoko:{coat:'#ffe052',bird:true,foot:orange,
      face:(a,c)=>p('M49 22Q29 1 57 13Q76-1 69 21C113 28 122 96 60 96S7 28 49 22Z',c)+
        eyes(a,41,53)+cheeks(31,66)+beak(a)}
  };
  function beak(a){
    return (a?laugh(60,73,1.12):p('M46 67Q60 88 74 67Z',orange,ink,3))+
      p('M44 66Q60 49 76 66Q60 72 44 66Z','#ffac31',ink,3);
  }
  function animal({coat,foot,hand,tail='',face,bird,scarf},a){
    const paws=pair(bird?
      p('M44 117V128Q27 126 30 136Q42 140 54 136V117Z',foot):
      p('M35 111Q31 119 33 128C23 140 44 139 54 136L55 115Z',foot));
    const arm=a?'M37 98L22 80C10 66-2 81 11 95L31 115':
      'M34 93C26 95 17 111 26 116Q35 121 41 105';
    return svg(120,140,tail+paws+
      p('M34 85C22 111 28 129 60 129S98 111 86 85Z',coat)+
      e(60,109,18,16,bird?'#fff6c9':cream)+
      (scarf?bib(scarf):'')+face(a,coat)+
      pair(p(arm,coat)+(hand?e(a?15:29,a?83:109,7,7,hand):'')));
  }
  for(const [id,data] of Object.entries(animals)){
    art['nakigoe/'+id]=animal(data,false);
    art['nakigoe/'+id+'_a']=animal(data,true);
  }
  window.ART=Object.assign(window.ART||{},art);
})();
