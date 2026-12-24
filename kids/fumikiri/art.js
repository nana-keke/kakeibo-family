(() => {
  const ink='#293953', sun='#ffda43', white='#fffdf3', glass='#8ce1ef';
  const svg=(w,h,b,l=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${l}" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
  const p=(d,c='none',s='inherit')=>`<path d="${d}" fill="${c}" stroke="${s}"/>`;
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const r=(x,y,w,h,a,c,s='inherit')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${c}" stroke="${s}"/>`;
  const at=(x,y,b,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const mirror=b=>b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const cloud=p('M0 0C-15-2-10-22 7-19C9-44 44-47 49-21C66-31 84-2 66 0Z',white);
  const tree=at(0,0,r(-4,-43,8,43,4,'#be8954')+p('M0-19C-43-14-24-78-2-80C22-84 41-14 0-19Z','#55bd86')+
    p('M-15-49Q-12-65-3-67','none','#9de391')+p('M0-6V-36M0-24L9-32','none','#608668'));
  const house=(x,y,c)=>at(x,y,r(-21,-35,42,35,3,'#fff3cf')+p('M-27-32L-3-54Q0-57 4-54L27-32Z',c)+
    r(-14,-25,11,12,2,glass)+r(5,-23,10,23,2,'#dca179'));
  const sky=`<g stroke="none">${r(0,0,375,667,0,'#a6e6fc')}${e(247,70,31,31,'#fff6ac')}${e(247,70,25,25,sun)}
    ${at(66,100,cloud,1.15)}${at(195,107,cloud,.72)}${at(316,132,cloud,.95)}
    ${p('M0 168Q66 93 157 173Q222 98 296 163Q348 125 375 145V260H0Z','#80cfbb')}
    ${p('M0 153Q69 132 195 195Q290 139 375 172V256H0Z','#b6e48b')}</g>
    <g stroke="#59878c">${house(30,213,'#fa9174')}${house(129,208,'#729ad5')}${house(264,207,'#f79376')}${house(344,215,'#fcbb54')}
    ${[75,101,175,306,370].map((x,i)=>at(x,221,tree,.63+i%2*.3)).join('')}</g>`;
  const flower=(x,y,c,k=1)=>at(x,y,`<g stroke="none">${many(5,i=>e(4*Math.sin(i*1.257),4*Math.cos(i*1.257),3,3,c))}${e(0,0,2.7,2.7,'#ffa236')}</g>`,k);
  const grass=r(0,218,375,449,0,'#bfea87','none')+many(24,i=>at(i%2?310+i*13%66:i*37%80,232+i*59%427,
    p('M-6-4L0 0L5-7','none','#86ca72'),.6+i%3*.2));
  const rail=y=>r(-4,y,383,8,1,'#8c9fb2','#485b75')+r(-4,y+1,383,3,0,'#deeff3','none');
  const road=p('M162 218H211L351 667H14Z','#ffe9b7','none')+p('M162 218L14 667M211 218L351 667','none','#fffbdb');
  const bg=svg(375,667,sky+grass+road+
    r(0,287,375,112,0,'#b8b4ae','none')+
    many(13,i=>r(i*32-14,292,18,102,4,'#b68262','#765f59'))+
    p('M139 288H234L269 400H102Z','#edc98e','#9e795c')+
    many(6,i=>p(`M${137-i*6} ${296+i*18}h${99+i*12}`,'none','#d6a970'))+rail(302)+rail(381)+
    e(65,405,26,5,'#8fc170')+
    flower(32,257,white,.7)+flower(107,273,sun,.65)+flower(336,270,white,.75)+
    flower(310,436,white)+flower(328,429,'#ff8876',.75)+flower(57,552,sun)+flower(40,566,white,.8)+
    many(6,i=>r(102+i*29,412,21,5,2,white,'none')),2.5);
  const station=r(105,143,165,85,5,'#fff1c6')+r(172,170,31,58,3,'#5995a7')+
    [119,217].map(x=>r(x,170,38,33,4,glass)+p(`M${x+19} 171v31`)).join('')+
    p('M88 154L109 119H156L187 93L219 119H267L287 154Z','#f87959')+
    r(86,151,203,9,4,'#ffb454')+e(187,132,20,20,white,ink)+p('M187 120V132L196 136')+
    r(-5,222,385,25,2,'#e2b88a')+r(-5,219,385,8,2,white);
  const goal=svg(375,667,sky+grass+station+r(0,242,375,71,0,'#adaba6','none')+rail(301)+
    r(-5,311,385,356,0,'#ffe8bd','none')+r(-5,311,385,11,1,'#fff9da','#c49469')+
    many(7,i=>p(`M0 ${338+i*53}h375m-340 0l-15 52m${i%2?90:145}-52l-5 52m162-52l12 52`,'none','#f6d6a7'))+
    [80,187,295].map(x=>e(x,424,32,6,'#e7be90')).join('')+
    [0,375].map(x=>at(x,526,e(0,0,61,44,'#89d68a')+e(0,85,74,72,'#66c593')+
      flower(x?-43:43,548,white)+flower(x?-30:30,526,sun))).join(''),2.6);

  const signal=svg(58,188,
    r(22,24,14,155,4,sun)+many(4,i=>r(23,94+i*22,12,10,0,ink,'none'))+
    [-45,45].map(a=>`<g transform="rotate(${a} 29 30)">${r(22,1.7,14,57,2,sun)}${r(22,11,14,9,0,ink,'none')}${r(22,40,14,9,0,ink,'none')}</g>`).join('')+
    e(29,30,4,4,white,ink)+r(2,65,54,26,12,'#43516a')+
    [15,43].map(x=>e(x,78,9,9,'#a32e44',ink)+e(x-3,75,3,2,'#ec796c')).join('')+
    r(11,163,38,23,6,'#ffb833')+r(6,179,46,7,3,'#758595')+e(38,177,8,8,sun,ink),3);
  const bar=svg(262,18,r(1.5,1.5,259,15,6,sun)+many(10,i=>p(`M${18+i*24} 2h12l-7 14h-12Z`,ink,'none'))+
    e(8,9,4,4,'#c6d7df',ink),3);
  const base=svg(76,170,r(3,3,70,164,20,'#4679aa')+r(3,2,70,160,20,'#85dcf2')+
    r(9,8,58,147,15,'#cff6fc','none')+r(26,24,24,116,12,'#425677')+r(31,29,6,105,3,'#263750','none')+
    p('M28 19L38 8L48 19ZM28 145H48L38 156Z',ink,'none'));
  const handle=svg(76,48,r(18,5,40,41,12,'#b9354d')+r(2,3,72,38,15,'#ff5045')+
    r(10,9,54,8,4,'#ffafa0','none')+many(3,i=>r(26+i*10,23,5,11,2.5,'#cd3043','none')));
  const wheel=(x,y=97,a=11)=>e(x,y,a,a,'#52647a',ink)+e(x,y,a*.48,a*.48,'#c5d9e5');
  const under=r(18,76,481,17,6,'#40516b')+[33,62,192,221,294,323,444,473].map(x=>wheel(x)).join('');
  const win=(x,y,w,h)=>r(x,y,w,h,6,glass)+p(`M${x+6} ${y+h-10}l${w-15} -${h-17}`,'none','#dbf9ff');
  const redCar=front=>r(57,5,127,16,6,'#b5cdd4')+
    r(0,14,250,73,front?19:11,'#f84749')+r(3,58,244,10,0,white,'none')+
    many(4,i=>win(12+i*40,25,32,26))+r(174,19,32,66,4,'#ffc15b')+win(179,25,22,27)+
    win(214,25,29,29)+e(235,69,7,7,'#fff697',ink)+r(11,75,37,5,2,'#b82d45','none');
  const aka=svg(520,110,under+at(3,0,redCar(false))+at(267,0,redCar(true)));
  const shin=svg(520,110,under+
    p('M4 82V31Q4 17 21 17H353C407 17 409 43 465 53Q510 60 517 78Q519 89 489 89H14Q4 89 4 82Z','#fffefa')+
    p('M6 63H352Q423 63 488 74Q428 77 350 77H6Z','#008bbf','none')+
    p('M6 55H349Q395 55 432 63L346 60H6Z','#23cfbb','none')+
    many(9,i=>win(16+i*35,28,25,19))+
    p('M348 26H370Q389 26 428 49H356Q348 49 348 42Z','#36628a')+
    p('M366 32L358 42M377 32L369 42','none',glass)+p('M184 19V87')+e(489,67,10,4,sun,ink));
  const kisha=svg(520,110,
    r(17,76,471,15,5,ink)+[39,66,192,219,462,492].map(x=>wheel(x)).join('')+
    r(6,24,242,63,7,'#ffad34')+r(3,16,248,13,6,'#773e67')+many(6,i=>win(17+38*i,36,29,31))+
    r(11,73,232,6,2,white,'none')+
    r(269,13,81,72,5,'#13ad9b')+r(262,5,94,14,6,'#275b70')+win(282,27,50,32)+
    r(372,22,32,29,13,sun)+p('M433 47L426 9H466L460 47Z','#425572')+r(421,3,50,14,5,'#eb5651')+
    r(343,39,155,44,16,'#287c92')+r(467,36,26,49,9,'#344966')+
    e(497,48,10,10,sun,ink)+p('M369 41V70M450 41V70','none',sun)+
    r(262,75,254,14,5,'#f25842')+
    [298,357,416].map(x=>wheel(x,86,22)+e(x,86,15,15,'#f95442')).join('')+r(294,82,127,9,4,'#ffdf88'));
  const freight=svg(520,110,under+
    ['#985bc4','#ff8d3c','#45b779'].map((c,i)=>at(4+i*121,0,r(0,21,114,65,5,c)+
      many(6,j=>r(10+j*17,29,7,48,3,'#000','none').replace('<rect','<rect opacity=".15"'))+
      r(9,12,34,9,2,'#8292af')+r(71,12,34,9,2,'#8292af'))).join('')+
    p('M373 86V16H483L501 50H511Q517 50 517 57V86Z','#6a55ba')+r(368,8,121,11,5,'#46547a')+
    win(385,26,37,26)+p('M435 26H477L490 52H435Z',glass)+r(375,61,140,11,0,sun,'none')+e(505,67,7,7,white,ink));

  const animals={
    kuma:['#c98450','#25b5aa','#ffcf43'],
    usagi:['#fffaf3','#fa6b89','#5bcada'],
    buta:['#ffb4ad','#6599ef','#ffcc3e'],
    inu:['#ffda97','#f97d3c','#76d7b5'],
    neko:['#ffb54c','#9973d8','#ff896d']
  };
  function child(id,wave){
    const [fur,shirt,bag]=animals[id], rabbit=id==='usagi', pig=id==='buta', cat=id==='neko', dog=id==='inu';
    const ears={
      kuma:e(28,39,18,18,fur,ink)+e(28,39,10,10,'#fcb390'),
      usagi:p(wave?'M31 50C14-6 49-17 50 42Z':'M31 50C14-7 49-18 50 42Z',fur)+e(38,24,5,15,'#ffa9b9'),
      buta:p('M17 55Q3 11 41 35L29 53Z','#f68d91'),
      inu:p('M32 36Q9 23 6 62C3 92 27 83 29 60Z','#b26d40'),
      neko:p('M17 57Q14 12 26 20L51 39Z',fur)+p('M24 44L24 29L40 41Z','#ff8d81','none')
    };
    const smile=at(60,pig?86:80,p('M-11 0H11C9 17-9 17-11 0Z',ink)+
      p('M-7 6Q0 2 7 6Q0 16-7 6Z','#ff8587','none'),pig?.76:1);
    const face=e(60,65,44,34,fur,ink)+
      (dog?e(39,58,17,19,'#e49b56'):'')+
      (cat?p('M49 35l3 10M60 34v13M71 35l-3 10','none','#da7632'):'')+
      mirror(e(42,63,5,6.6,ink)+e(40.5,60.5,1.7,2,white)+e(30,76,8,5,'#ff8587'))+
      (pig?e(60,75,16,10,'#ff828b',ink)+mirror(e(54,75,2.5,4,ink))+(wave?smile:p('M54 89Q60 94 66 89')):
        (dog||id==='kuma'?e(60,79,21,15,'#ffebc7'):'')+
        p('M55 71Q60 68 65 71Q65 75 60 76Q55 75 55 71Z',rabbit?'#f08086':ink)+
        (wave?p('M60 76V80')+smile:p('M60 76V80Q53 88 48 80M60 80Q67 88 72 80')))+
      (cat?mirror(p('M22 74L9 71M23 80L11 84')):'');
    const cap=id==='kuma'||dog? p('M29 37Q34 11 60 14Q84 14 91 37Z',bag)+
      e(59,14,5,4,shirt,ink)+p('M29 37Q55 29 91 37Q101 47 75 44Q51 39 29 37Z',shirt):'';
    const arm=p('M36 99Q19 102 18 118C18 132 35 132 42 110Z',fur);
    const raised=p('M81 96Q99 84 96 61L89 52C83 43 90 39 95 44C91 20 117 20 117 42Q118 53 113 60Q118 95 91 110Z',fur)+
      e(104,49,7,6,'#ff8587')+[100,106,112].map((x,i)=>e(x,i===1?35:39,2,2.6,'#ff8587')).join('')+
      p('M76 96L89 85Q100 90 102 103L88 112',shirt);
    return svg(120,150,
      mirror(r(36,122,21,25,9,fur))+
      (wave?arm:mirror(arm))+
      p('M39 88H81Q94 111 90 131Q60 139 30 131Q28 113 39 88Z',shirt)+
      p('M40 97L81 124','none',ink)+p('M41 95L82 122','none',bag)+
      r(63,111,29,21,6,bag)+p('M64 116Q78 126 91 116')+e(78,120,3,3,white)+
      mirror(ears[id])+face+cap+(wave?raised:''),4);
  }
  const kids={};
  for(const id of Object.keys(animals)){
    kids['fumikiri/'+id]=child(id,false);
    kids['fumikiri/'+id+'_a']=child(id,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'fumikiri/bg':bg, 'fumikiri/bg_goal':goal,
    'fumikiri/keihou':signal, 'fumikiri/bou':bar,
    'fumikiri/lever_dai':base, 'fumikiri/lever':handle,
    'fumikiri/d_aka':aka, 'fumikiri/d_shin':shin,
    'fumikiri/d_kisha':kisha, 'fumikiri/d_kamotsu':freight,
    ...kids
  });
})();
