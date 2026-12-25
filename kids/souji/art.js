(() => {
  const ink='#293953', cream='#fff8e5', pink='#ff9186', dust='#acc9dc';
  const svg=(w,h,b,l=3.6)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${l}" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
  const p=(d,f='none',s,l)=>`<path d="${d}" fill="${f}"${s?' stroke="'+s+'"':''}${l?' stroke-width="'+l+'"':''}/>`;
  const paint=(d,f)=>p(d,f,'none');
  const o=(x,y,a,b,f,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}"/>`;
  const r=(x,y,w,h,a,f,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}"${s?' stroke="'+s+'"':''}/>`;
  const at=(x,y,b,k=1,deg=0)=>`<g transform="translate(${x} ${y}) rotate(${deg}) scale(${k})">${b}</g>`;
  const pair=b=>b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`;
  const star=(x,y,k,c='#fff')=>at(x,y,paint('M0-15Q2-2 12 0Q2 2 0 15Q-2 2-12 0Q-2-2 0-15',c),k);
  const eye=(x,y,c=ink)=>o(x,y,5,6.6,c)+o(x-1.3,y-2.5,1.8,1.8,'white');
  const leaves=[[-34,-23,-54],[-22,-43,-30],[0,-50,3],[22,-39,32],[33,-19,62]].map(([x,y,a],i)=>
    p(`M0 0L${x} ${y}`,'none','#548968')+at(x,y,p('M0 11C-23 0-9-25 0-25S22 0 0 11Z',i%2?'#62ba91':'#94d679','#528a76')+p('M0 10V-9','none','#528a76'),.87,a)).join('');
  const wood='#bb7958', trim='#699394';
  const room=goal=>svg(375,667,
    r(0,0,375,272,0,'#fff1cc','none')+
    Array.from({length:16},(_,i)=>r(i*25,0,9,260,0,'#ffeac1','none')).join('')+
    r(0,265,375,402,0,goal?'#ffebbf':'#ffe4b5','none')+
    p('M0 302H375M0 355H375M0 418H375M0 491H375M0 575H375M0 665H375M112 265V302M321 302V355M37 355V418M198 418V491M86 491V575M290 575V665','none','#f4cf9f',1.6)+
    r(-4,247,384,18,3,'#fff9e8','#dca573')+
    r(79,23,192,133,9,'#fffdf4',wood)+r(88,32,174,114,4,'#99def6',trim)+
    o(214,64,20,20,'#ffdb61')+paint('M90 95Q97 82 112 85C115 59 151 60 153 85Q173 84 176 97H90Z M189 113Q191 99 203 101Q217 78 233 99Q246 96 253 113Z','#fffefa')+
    paint('M90 130Q118 103 158 131Q219 109 260 125V144H90Z','#ade4ae')+
    p('M174 33V145M89 91H261','none','white',7)+
    r(68,147,214,12,5,'#ffd295',wood)+
    at(175,0,pairCurtain(),1)+
    o(131,271,114,10,'#efc697')+o(312,267,57,6,'#efc697')+
    r(253,187,124,76,5,'#ffcd8c',wood)+r(262,198,106,53,2,'#cc885f',wood)+
    ['#70cebd','#ff9983','#fff1af','#98c8ef','#f9b966'].map((c,i)=>at(266+i*14,249,r(0,-39+i%2*6,13,39-i%2*6,2,c,'#945f50')+p('M3-25H10','none',cream),1,i===4?-14:0)).join('')+
    r(248,179,135,12,4,'#ffdc9c',wood)+at(321,146,leaves+p('M-26 0H26L21 28Q20 33 13 33H-13Q-20 33-21 28Z','#ff9f80',wood)+r(-29,-5,58,11,4,'#fff3db',wood))+
    r(46,247,17,25,4,wood,'#8d6557')+r(199,247,17,25,4,wood,'#8d6557')+
    r(33,165,196,83,23,'#6ec7bf','#427985')+r(41,172,88,60,17,'#92dfcd','#549c98')+r(132,172,89,60,17,'#92dfcd','#549c98')+
    at(81,204,r(-22,-21,44,42,10,'#ffae93','#b76e66')+star(0,0,.87,cream),1,-14)+
    at(184,202,r(-20,-21,40,42,9,'#ffdf78','#c69356')+o(0,0,6,6,'#fff5c4'),1,15)+
    r(29,230,205,31,11,'#58b6ae','#427985')+r(42,220,177,23,11,'#a1e6cf','#427985')+
    [20,208].map(x=>r(x,202,34,60,14,'#79d3c4','#427985')+p(`M${x+7} 218q0-9 10-9`,'none','#c6f7df',4)).join('')+
    (goal?`<g opacity=".3">${paint('M112 34H157L306 350H214ZM173 34H198L375 305V374Z','white')}</g>`+
    [[73,365,45],[267,452,62],[102,535,69],[314,590,48],[48,625,29]].map(([x,y,w])=>o(x,y,w,3,'#fff8dc')).join('')+
    [[102,65,1],[248,108,.8],[56,319,1.2],[202,295,.8],[319,327,1],[44,520,.65],[276,465,.7],[110,480,.8],[300,540,1.2]].map(a=>star(...a)).join(''):'')
  ,2.5);
  function pairCurtain(){
    const curtain=p('M-104 22Q-85 15-57 23Q-58 61-85 100L-74 140Q-94 151-111 140L-103 102Z','#ffab8f','#bb7462')+
      p('M-86 32Q-86 61-96 91M-94 111L-92 135','none','#ffdfb5',5)+r(-108,94,27,11,5,'#ffda71','#bb7462');
    return curtain+'<g transform="scale(-1 1)">'+curtain+'</g>';
  }

  const fur={kuma:'#d89256',usagi:'#fff9f2',araiguma:'#a79992',penguin:'#496487'};
  const apron={kuma:'#24c4b6',usagi:'#ff7084',araiguma:'#ff9854',penguin:'#63ce9c'};
  function head(id,laugh){
    const c=fur[id], bunny=id==='usagi', rac=id==='araiguma', bird=id==='penguin';
    const ears=bird?'':pair(bunny?
      at(43,29,o(0,-2,11,24,c,ink)+o(0,-4,5,15,'#ffb3b3'),1,-12):
      rac?p('M21 45Q13 12 25 17Q41 21 47 34Z',c)+paint('M26 36L24 24Q34 27 38 34',ink):
      o(30,34,15,15,c,ink)+o(30,34,8,8,'#925539'));
    const mask=bird?paint('M60 47C40 25 20 51 23 70Q26 91 60 92Q94 91 97 70C100 51 80 25 60 47',cream):
      rac?pair(paint('M57 59Q45 43 27 54Q19 58 20 68Q24 82 43 79Q54 78 57 59','#514957')+p('M30 47Q40 40 48 45','none',cream,4)):'';
    const eyes=laugh?p('M35 63Q42 52 49 63M71 63Q78 52 85 63','none',rac?cream:ink,4):
      pair((rac?o(42,61,7.2,8.6,cream):'')+eye(42,61));
    return ears+p('M16 64C16 39 33 25 60 25S104 39 104 64C108 85 88 95 60 95S12 85 16 64Z',c)+mask+
      (bird||bunny?'':o(60,75,20,15,cream))+
      pair(o(31,73,7.5,4.6,pink))+eyes+
      (bird?p('M46 70Q60 56 74 70Q60 91 46 70Z','#ffb337')+p('M49 71Q60 74 71 71','none',ink,2.5):
      p('M50 74Q60 78 70 74Q69 87 60 87Q51 87 50 74Z','#ff7877',ink,2.8)+
      paint('M54 67Q54 62 60 63Q66 62 66 67Q60 76 54 67',bunny?'#cf6863':ink));
  }
  function friend(id,up){
    const c=fur[id],a=apron[id], foot=id==='penguin'?'#ffb338':c;
    const body=pair(o(42,139,16,9,foot,ink))+
      o(60,110,33,31,c,ink)+
      (up?pair(p('M35 105Q13 107 4 78C0 65 16 59 22 72L41 87',c)):'')+
      p('M39 86H81L91 131Q61 144 29 131Z',a)+
      p('M46 95L43 112Q60 117 77 112L74 95','none',cream,4)+
      p('M48 114H72Q72 131 60 131Q48 131 48 114Z',cream,ink,2.5)+
      o(60,121,3,3,a)+at(0,up?0:-11,head(id,up));
    if(up)return svg(120,150,body);
    return svg(170,170,at(59,20,body)+
      p('M95 120Q88 132 70 126Q58 122 64 112Q69 105 85 109',c)+
      p('M35 153L94 104Q102 97 111 105L120 115','none',ink,13)+
      p('M35 153L94 104Q102 97 111 105L120 115','none','#a3e5ef',6)+
      at(70,123,r(-16,-13,34,26,8,'#fc565d')+r(-20,-10,18,20,5,'#73dce9')+
        p('M-14-5V4M5-6H10','none',cream,3),1,-42)+
      p('M143 120Q137 136 112 126C96 120 101 103 113 105L128 111',c)+
      p('M110 114L115 116','none',ink,2.6)+
      r(22,138,24,18,7,'#62c9dc')+
      p('M5 157Q6 146 15 146H53Q62 146 63 157V161Q63 166 56 166H12Q5 166 5 161Z','#ff5964')+
      p('M6 159H62')+p('M15 152H31','none','#ffddd0',3)+o(53,153,3,3,'#fff297'));
  }

  function cat(id,laugh){
    const black=id==='kuro', tri=id==='mike';
    const c=black?'#424962':tri?'#fffaf0':'#ffb052', orange='#ef8939';
    const line=black?cream:ink;
    return svg(120,120,
      p('M76 106Q111 111 108 86','none',ink,19)+p('M76 106Q111 111 108 86','none',tri?orange:c,12)+
      o(57,88,34,26,c,ink)+o(57,94,18,19,cream)+
      at(-3,0,pair(o(44,109,13,9,black?c:cream,ink))+
        p('M16 43L18 13Q18 4 26 9L43 20Q60 15 77 20L94 9Q102 4 102 13L104 43C121 88-1 88 16 43Z',c)+
        (tri?paint('M18 45L20 13Q20 7 26 11L43 22L53 20Q50 49 18 45',orange)+
          paint('M71 21L77 22L95 11Q100 8 100 13L102 43Q81 49 71 21','#454858'):
          black?'':paint('M44 22Q52 43 52 20L57 20Q60 50 64 20L69 20Q69 43 77 22L69 20H52Z M17 44L31 49L16 51M17 56L32 57L21 62M103 44L89 49L104 51M103 56L88 57L99 62','#bc5b29'))+
        pair(paint('M25 18L37 27L24 34Z','#ff9a9c')+o(31,56,7,4,pink)+
          p('M21 53L9 51M22 59L11 62','none',ink,2.5)+
          (laugh?p('M35 47Q42 38 49 47','none',line,4):(black?o(42,45,8,9,'#ffdf81'):'')+eye(42,45)))+
        o(60,54,4,3,black?'#ffa7a4':'#974d4d')+
        p('M60 56Q56 64 50 59M60 56Q64 64 70 59','none',line,2.8))+
      p('M34 74Q57 82 80 74L78 82Q57 89 36 82Z','#ff5e63',ink,2.6)+o(57,86,6,6,'#ffda56',ink)
    );
  }
  const fluff=p('M10 40C0 37 2 21 12 21Q10 9 22 11C25 1 40 2 41 14Q54 11 52 25C61 31 57 43 48 43Q46 56 34 52Q22 61 17 49Q8 50 10 40Z',dust)+
    paint('M6 31Q9 22 17 24Q14 12 25 15Q29 3 38 14Q33 11 30 20Q21 17 21 28Q13 26 6 31','#e4f7ff');
  const art={
    'souji/bg':room(false),'souji/bg_goal':room(true),
    'souji/hokori':svg(60,60,fluff+o(23,31,2.8,3.8,ink)+o(38,31,2.8,3.8,ink),3.2),
    'souji/yama':svg(140,100,
      at(10,0,pair(p('M28 33L30 8Q31 1 37 6L54 24Z','#ffae68')+paint('M35 13L45 23L34 26Z',pink)))+
      p('M16 93Q0 90 9 65Q5 43 28 41Q24 22 46 21Q61 5 79 19Q103 10 110 40Q130 40 129 63Q147 91 119 94Q70 99 16 93Z',dust)+
      at(35,10,fluff,1.12)+at(3,37,fluff,1.05)+at(78,36,fluff,1.06)+at(38,39,fluff,1.06),3.4),
    'souji/kami':svg(60,60,p('M5 29L16 11L33 5L44 13L54 15L52 31L56 39L41 53L19 55L7 45Z','#fffefa')+
      paint('M8 31L25 36L20 53L9 44ZM26 36L44 31L53 39L40 51L21 53L36 44Z','#c2d5eb')+
      p('M16 11L26 23L43 14M26 23L22 35L32 42M52 31L43 27L38 34M8 30L15 28','none','#7387aa',2.8),3.2),
    'souji/happa':svg(60,60,p('M14 44C3 20 22 8 54 5C44 16 59 51 14 44Z','#83c34c')+
      paint('M16 42Q32 32 48 13Q44 45 16 42','#46a96d')+
      p('M5 54L40 21M24 36L24 24M31 30L41 30','none','#365e46',3.2)),
    'souji/keito':svg(60,60,['#293953','#f16592'].map((c,i)=>p('M6 48C23 56 55 14 33 10C12 6 12 39 36 41C64 44 54 15 29 22C4 29 31 58 53 49','none',c,i?5:10)).join('')),
    'souji/boro':svg(60,60,[[21,19,13],[44,34,10],[19,46,8]].map(([x,y,a])=>o(x,y,a,a,'#efa043',ink)+o(x-2,y-3,3,2.5,'#ffe59c')+o(x+3,y+2,1.6,1.6,'#a25127')).join(''),3),
    'souji/kutsushita':svg(70,70,at(35,35,
      p('M-9-25H19V10Q19 28 3 28H-17C-35 28-34 5-18 5H-9Z',cream)+
      paint('M-7-17H17V-9H-7ZM-7-4H17V3H-7ZM17 9Q2 9 2 26Q17 26 17 9M-17 7Q-9 16-17 26C-31 26-31 7-17 7','#ff7188')+
      r(-12,-30,34,11,4,'#61d5cd'),1,17))
  };
  for(const id of Object.keys(fur)){
    art['souji/'+id+'_s']=friend(id,false);
    art['souji/'+id+'_a']=friend(id,true);
  }
  for(const id of ['mike','kuro','tora']){
    art['souji/'+id]=cat(id,false);
    // 山からのぞく耳の色を、隠れている猫にそろえる（左耳, 右耳）
    const ears={mike:['#f79b3f','#454858'],kuro:['#454858','#454858'],tora:['#ffae68','#ffae68']}[id];
    let ear=0;
    art['souji/yama_'+id]=art['souji/yama'].replace(/#ffae68/g,()=>ears[ear++]);
    art['souji/'+id+'_a']=cat(id,true);
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
