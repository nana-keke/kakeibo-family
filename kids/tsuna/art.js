(() => {
  const ink='#293953', red='#ff5968', blue='#3988df', white='#fffdf4', yellow='#ffcd46';
  const svg=(w,h,line,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p=(d,c='none',s=ink,w='')=>`<path d="${d}" fill="${c}" stroke="${s}"${w?` stroke-width="${w}"`:''}/>`;
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const g=(t,b)=>`<g transform="${t}">${b}</g>`;
  const at=(x,y,b,k=1)=>g(`translate(${x} ${y}) scale(${k})`,b);
  const pair=(w,b)=>b+g(`translate(${w} 0) scale(-1 1)`,b);
  const list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const eye=(x,y,k=1)=>at(x,y,e(0,0,4,5.5,ink)+e(-1,-2,1.45,1.45,'white'),k);
  const grin=(x,y,k=1)=>at(x,y,p('M-10 0Q0 3 10 0C9 15-9 15-10 0Z','#9d4052',ink,2.7)+p('M-6 7Q0 3 6 7Q0 14-6 7','#ff9191','none'),k);
  const star=(x,y,k,c)=>at(x,y,p('M0-11L3-4L11-3L5 2L7 10L0 6L-7 10L-5 2L-11-3L-3-4Z',c,'none'),k);
  const colors=[red,yellow,'#38c4a8','#599df1','#ff9565'];
  function field(done){
    const cloud=p('M0 0C-20 0-16-23 2-22C2-46 37-51 44-26C60-35 73-21 71-15C91-18 92 0 77 0Z','#fffef6','none');
    const tent=p('M-67 0V62M67 0V62M0 0V54','none','#698797',4)
      +p('M-82 0L-23-37H23L82 0V11H-82Z',white,'#53738b')
      +list(5,i=>at(i*33-82,0,p('M0 0H33V10Q17 25 0 10Z',i%2?white:'#66b9eb','#53738b',2)))
      +p('M-80-1L-23-36H-13L-48-1M-16-1L-5-36H5L16-1M48-1L13-36H23L80-1','#88d4f6','none');
    const flags=list(11,i=>{
      const x=12+i*35, y=119-0.00165*(x-187)**2;
      return g(`translate(${x} ${y}) rotate(${(187-x)*.18})`,
        p('M-15 0H15V26H-15Z',i%4===0?white:colors[i%5],'#4f6783',2)
        +[e(0,13,7,7,red),p('M-14 9H14V17H-14Z',white,'none'),star(0,13,.86,white),p('M-5 1V25M-14 12H14','none',white,5)][i%4]);
    });
    const podium=p('M55 347V293H138V263H237V307H320V347Z','#efae47','#855f50')
      +p('M55 293H138V263H237V307H320V316H237V274H138V303H55Z','#fff2ac','none')
      +p('M138 294V347M237 307V347','none','#855f50')
      +star(187,305,2.1,white)+star(97,321,1.25,white)+star(278,330,1,white);
    return svg(375,667,2.7,
      p('M0 0H375V667H0Z','#a6e6ff','none')+at(14,193,cloud,.92)+at(273,179,cloud,1.14)
      +e(186,68,32,32,'#fff49b')+e(186,68,25,25,'#ffda5b')
      +p('M-5 58Q187 180 380 58','none','#536984',3)+flags
      +p('M0 276Q92 171 206 245Q307 187 375 223V310H0Z','#a4dda1','none')
      +list(12,i=>at(34*i,287,e(0,-37-i%3*9,26,34,'#60b995')+e(-6,-46-i%3*9,20,23,'#7ece91')))
      +p('M0 272H375V667H0Z','#f9dca6','none')
      +at(58,219,tent)+at(317,219,tent)
      +p('M0 277H375V291H0Z','#8bc986','none')
      +p('M-7 331Q181 285 382 331M-7 358Q181 301 382 358','none','#fff6d9',5)
      +p('M0 411Q188 425 375 411V667H0Z','#f6d39a','none')
      +list(42,i=>e((i*97)%375,335+i*57%325,2+i%4,1.6,i%3?'#eaba81':'#ffebbb'))
      +p('M-15 521Q185 485 390 521M-15 651Q188 609 390 651','none','#ffe9be',5)
      +(done?podium+list(26,i=>g(`translate(${13+i*73%350} ${156+i*47%145}) rotate(${i*43})`,i%4? p('M-3-6H3V6H-3Z',colors[i%5],'none'):star(0,0,.85,yellow))):
        p('M182 415H192L194 470H180Z',white,'none'))
      +e(187,430,169,8,'#dfb57f'));
  }
  function drum(on){
    const dy=on?10:0;
    return svg(130,130,4,e(65,116,55,10,'#d4a66f')
      +p(`M7 ${52+dy}V78C7 138 123 138 123 78V${52+dy}Z`,'#c64250')
      +p('M12 76C15 122 115 122 118 76Z','#ff7053','none')
      +pair(130,p('M25 92L22 107M43 100L41 114','none',yellow,5))
      +at(0,dy,e(65,53,58,48,red,ink)+e(65,53,49,40,'#ffe4aa',ink)
        +e(65,49,46,35,'#fff5d4')
        +list(16,i=>e(65+53.5*Math.cos(i*Math.PI/8),53+44*Math.sin(i*Math.PI/8),2,2,ink))
        +pair(130,e(35,60,8,5,'#ff9990')+(on?p('M35 51Q42 40 49 51'):eye(43,48,1.35)))
        +grin(65,59,1.45)+star(65,29,.87,'#ffb737')));
  }
  const team={kuma:'#c68a58',usagi:'#fff9ef',neko:'#ffb64d',buta:'#ffabae',risu:'#df8246',kaeru:'#81d76c',penguin:'#4a779b'};
  function face(id,happy){
    const c=team[id], pink='#ff8790', cream='#fff3ce';
    const ears={
      kuma:e(-21,-20,10,10,c,ink)+e(-21,-20,5,5,cream),
      usagi:g('rotate(-20 -13 -20)',e(-13,-24,8,17,c,ink)+e(-13,-25,3,11,'#ffb4bd')),
      neko:p('M-30-5L-28-28Q-27-33-10-19Z',c)+p('M-25-14L-24-24L-16-18Z',pink,'none'),
      buta:p('M-13-19Q-36-34-30-10L-24-5Z',c),
      risu:e(-21,-20,8,11,c,ink)+e(-21,-20,4,6,'#944933'),
      kaeru:e(-17,-17,13,13,c,ink),
      penguin:''
    };
    const dx=happy?0:5;
    let fur=e(0,0,31,25,c,ink);
    if(id==='penguin') fur+=p('M0-4C-24-24-36 21 0 23C36 21 24-24 0-4',white,'none');
    if(id==='risu'||id==='neko') fur+=pair(0,p('M-28 7Q-10 3 0 14V23Q-21 23-28 7',cream,'none'));
    if(id==='kuma') fur+=e(dx,11,14,11,cream);
    const mouth={
      buta:e(0,11,12,8,'#ff8590',ink)+pair(0,e(-4,11,1.8,3,ink)),
      penguin:p('M-10 9Q0 1 10 9L0 16Z',yellow,ink,2.8),
      kaeru:p('M-14 9Q0 22 14 9'),
      neko:p('M-9 12Q-5 17 0 11Q5 17 9 12','none',ink,2.7)+e(0,9,3.5,2.5,ink)
    };
    const band=p('M-30-8Q-31-15-25-18Q0-24 25-18Q31-15 30-8Q0-14-30-8Z',red,ink,3);
    return pair(0,ears[id])+fur+band
      +at(dx,0,pair(0,e(-18,9,5,3.5,pink)+(happy?p('M-16 3Q-11-5-6 3'):eye(-11,1,.9)))
      +(happy?grin(0,9,.86):mouth[id]||e(0,8,4.5,3,ink)+p('M-4 15Q0 12 4 15','none',ink,2.6)));
  }
  function small(id,happy){
    const c=team[id];
    const shoe=p('M33 107L47 110L44 123Q55 126 52 135H24Q20 127 27 122Z',white)
      +p('M25 130H51','none',red,4);
    const up=p('M42 77L20 54L10 66L30 93Z',c)+e(14,56,10,11,c,ink)
      +p('M44 69L29 61L20 79L36 92Z',white);
    const legs=happy?pair(120,shoe):at(8,0,shoe)+p('M68 108L84 101L94 119Q108 112 111 128L87 136L79 124Z',white)+p('M87 131L108 124','none',red,4);
    const shirt=p('M34 94H83L89 111L65 119L59 111L54 119L29 112Z',red)
      +p('M32 65Q50 48 72 65Q82 76 85 99Q58 106 32 99Z',white)
      +p('M35 96Q60 101 82 96','none',red,4);
    const pull=p('M64 72L91 59L96 72L70 85Z',c)+e(93,66,9,10,c,ink)
      +p('M38 73Q46 90 72 73L68 60L42 63Z',c)
      +p('M36 61Q23 70 34 83L51 82L48 63Z',white)
      +p('M46 66L49 81','none',red,4)+e(71,66,10,11,c,ink)
      +p('M71 62V66M93 62V66','none',ink,2.4);
    const headY=id==='usagi'?40:34;
    return svg(120,140,4.2,e(61,135,46,4,'#d6ab74')+legs+(happy?pair(120,at(8,0,up)):'')+shirt
      +at(happy?60:51,headY,face(id,happy),id==='usagi' ? .88 : 1)
      +(happy?star(60,81,.95,yellow):pull));
  }
  const rivals={zou:'#8ec9eb',kaba:'#b49cda',sai:'#96b8c5'};
  function big(id,state){
    const c=rivals[id], happy=state==='_a', surprised=state==='_m';
    const ear=id==='zou'?e(-41,0,20,29,c,ink)+e(-43,1,12,20,'#ffa9b2'):
      e(-32,-28,10,12,c,ink)+e(-32,-29,5,7,'#fda5ab');
    const eyes=happy?p('M-23 0Q-16-11-9 0','none',ink,5):
      surprised?e(-16,-1,10,11,'white',ink)+eye(-17,-1):eye(-16,-1,1.3);
    const snout={
      zou:p('M-10 10C-12 30-21 39-32 30Q-39 24-44 33C-48 49 9 63 10 10',c)
        +p('M-10 20L-3 22M-15 29L-9 32','none',ink,2.5),
      kaba:e(0,21,34,18,'#e4c1e3',ink)+pair(0,e(-15,15,3,4,ink))+pair(0,p('M-16 29V38Q-11 42-7 38V30Z',white,ink,2.5)),
      sai:e(0,22,32,16,'#cbe1de',ink)+p('M-12 15Q-5 6-5-8Q0-12 9 15Q1 22-12 15Z','#fff0c6')
    };
    const head=pair(0,ear)+e(0,0,46,39,c,ink)
      +p('M-45-14L-38-26Q0-34 38-26L45-14Q0-22-45-14Z',blue)
      +at(happy?0:-6,0,pair(0,eyes+e(-30,9,8,5,'#ff939a'))+snout[id]
        +at(id==='zou'?19:0,id==='zou'?18:24,surprised?e(0,2,4,5,ink):happy?grin(0,0,.93):p('M-7 0Q0 7 7 0','none',ink,3)));
    const up=p('M50 96L20 58L9 75L33 112Z',c)+e(15,62,12,14,c,ink)
      +p('M53 89L37 77L23 96L40 114Z',white);
    const feet=pair(160,p('M44 133H68V165H26Q22 149 40 148Z',white)+p('M29 159H65','none',blue,5));
    const body=p('M39 119H121L126 145L88 150L80 142L73 150L35 145Z',blue)
      +p('M36 126Q36 68 80 68Q124 68 124 126Q80 135 36 126Z',white)
      +p('M40 121Q80 128 120 121','none',blue,5);
    const arms=p('M58 92L21 99L22 117L62 114Z',c)+e(23,109,12,13,c,ink)
      +p('M106 92Q85 105 53 98L50 118Q99 131 119 107Z',c)
      +p('M114 82Q136 89 123 111L101 118L91 95Z',white)
      +p('M95 95L104 115','none',blue,5)+e(54,109,13,14,c,ink)
      +p('M22 104V109M53 104V109','none',ink,3);
    return svg(160,170,4,e(80,165,65,5,'#d6ab74')+feet+(happy?pair(160,up):'')+body
      +at(happy?80:87,47,head)+(happy?star(80,107,1.1,yellow):arms));
  }
  const art={'tsuna/bg':field(false),'tsuna/bg_goal':field(true),
    'tsuna/taiko':drum(false),'tsuna/taiko_on':drum(true)};
  for(const id of Object.keys(team)){
    art['tsuna/'+id]=small(id,false);
    art['tsuna/'+id+'_a']=small(id,true);
  }
  for(const id of Object.keys(rivals)){
    for(const state of ['','_m','_a']) art['tsuna/'+id+state]=big(id,state);
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
