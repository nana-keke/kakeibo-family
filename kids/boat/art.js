(() => {
  const ink = '#293953', cream = '#fff9e3', water = '#86e1eb';
  const svg = (w,h,b,l=3.6,attrs='') => `<svg${attrs} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`;
  const p = (d,f='none',s=ink,l=3.5) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${l}"/>`;
  const fill = (d,c) => p(d,c,'none');
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const flower = (x,y,k,c='#fffef1') => at(x,y,[0,72,144,216,288].map(r=>at(0,0,e(0,-5,3.6,5,c),1,r)).join('')+e(0,0,3.6,3.6,'#ffad37'),k);
  const grass = fill('M-10 0Q-14-12-3-5Q0-20 3-5Q15-14 10 0Z','#65ba67');
  const ripple = p('M-17 0Q-10 4-2 0T14 0','none','#cbf8f4',3);
  const edge = 'M0-2V0C0 77-11 79-7 156S10 264 3 334S-12 440-4 501C-1 550 0 604 0 667V669';
  const river = fill('M0-2H375V669H0Z',water)
    + pair([[68,'#59c8d4'],[62,'#caf5d9'],[58,'#b2e680']].map(([x,c])=>
      at(x,0,(x===58?p(edge,'none','#649f65',4):'')+fill(edge+`H${-x}V-2Z`,c))).join(''),375)
    + [[40,45],[14,136],[36,240],[20,349],[37,492],[15,592],[341,90],[362,172],[336,264],[354,385],[340,523],[359,639]].map(([x,y],i)=>at(x,y,grass,.7)+flower(x-4,y-8,.48,i%3?'#fffdea':'#ff9894')).join('')
    + [[112,48],[244,113],[86,167],[179,280],[282,344],[100,410],[242,511],[80,583],[294,635]].map(([x,y],i)=>at(x,y,ripple+e(23,-4,4,2,'#cff9ef'),i%2?.7:1)).join('');
  const tree = e(50,99,34,10,'#52986077')+
    p('M36 104Q45 87 41 64H59Q55 91 65 104Q51 110 36 104Z','#bf7a46')+
    p('M22 78C-2 73 0 42 13 33C15 5 47-3 62 10C88 7 103 40 91 54C99 78 68 95 51 84Q33 93 22 78Z','#3aa56d')+
    fill('M13 52C4 31 29 4 47 9C71 6 92 30 78 48Q69 65 49 58Q28 73 13 52','#79d662')+
    p('M22 34Q26 22 40 20M55 34L60 30','none','#cbf384',6);
  const bush = p('M5 39Q-1 19 18 24C15 5 38 3 42 19Q59 7 60 29Q74 31 63 44Q31 51 5 39Z','#54bc70')+
    flower(17,30,.88)+flower(34,15,1.15,'#ff8a8d')+flower(51,30,1,'#ffe16b');
  const lily = e(40,39,37,9,'#4ebcc6')+
    p('M34 33L13 43C-12 28 14 13 42 17C85 16 91 46 44 46Z','#6bd376',ink,2.8)+
    p('M44 34Q20 35 20 14Q30 13 35 19Q35 9 44 3Q53 9 53 19Q61 12 68 14Q67 35 44 34Z','#fff5f2',ink,2.7)+
    fill('M30 21Q41 22 44 30Q48 21 59 21Q55 33 44 33Q33 33 30 21','#ff9db1')+e(44,27,6,4,'#ffcb45');
  const rock = e(40,49,38,9,'#4ebcc6')+
    p('M33 35Q13 29 12 11Q24 12 29 20Q27 10 36 3Q45 13 42 24Q51 12 62 15L54 38Z','#83d46b',ink,3)+
    p('M5 44Q10 19 33 22Q61 11 70 44Q64 56 22 53Q4 52 5 44Z','#8498ae')+
    fill('M12 39Q22 19 48 23Q61 25 59 34Q37 44 12 39','#b5c8ce')+e(29,30,8,3,'#e4edeb')+at(57,52,ripple);
  // 船尾は同じ輪郭を再利用して腰の前に重ねる。
  const front = p('M9 150Q80 176 151 150L143 186Q140 202 122 207Q80 221 38 207Q20 202 17 186Z','#c36a39')+
    p('M18 178Q80 202 142 178M30 194Q58 205 76 203','none','#8d4c35',3)+
    p('M9 150Q80 176 151 150L149 162Q80 190 11 162Z','#ffcf75')+
    p('M23 160Q53 169 81 169','none','#fff0a6',4);
  const hull = p('M9 150C0 84 32 28 80 6C128 28 160 84 151 150L140 184H20Z','#ffcb73')+
    p('M22 148Q11 64 80 21Q149 64 138 148L125 171H35Z','#a25839')+
    p('M32 143Q31 77 80 43Q129 77 128 143L116 166H44Z','#dd8b4a','#854638',3)+
    p('M80 45V151M60 62L55 147M100 62L105 147','none','#a45836',3)+
    p('M35 70Q80 60 125 70L129 85Q80 77 31 85Z M21 132Q80 140 139 132V150Q80 158 21 150Z','#ffbc61')+
    p('M19 96Q23 60 54 33','none','#fff1ac',5)+front;
  const paddle = p('M7 9H14L19 11H72L86 4Q99 1 113 4Q118 5 117 15Q118 25 113 26Q99 29 86 26L72 19H19L14 21H7Q2 21 2 15Q2 9 7 9Z','#ffb449',ink,3.4)+
    fill('M77 18L115 15V23Q105 27 87 24Z','#e78934')+p('M87 9Q99 6 110 9','none','#fff2ae',3);
  const island = fill('M0 0H375V667H0Z',water)+at(82,72,ripple)+at(187,111,ripple)+at(322,48,ripple)+
    p('M-12 250Q14 139 149 149Q319 124 390 233V438Q334 512 171 495Q26 505-12 428Z','#ffda8b','#fff7d4',9)+
    fill('M-12 247Q22 147 155 157Q324 135 390 234V413Q313 480 162 463Q41 476-12 405Z','#bfea87')+
    at(42,75,tree,1.12)+at(94,93,tree,.8)+at(313,105,tree,.92)+
    at(25,167,bush,.85)+at(134,139,bush,.78)+at(286,174,bush,.85)+at(6,332,bush,.85)+at(319,320,bush,.78)+
    [[120,335,49],[250,325,51],[95,421,27],[187,421,27],[280,421,27]].map(([x,y,a])=>e(x,y,a,8,'#79be656e')).join('')+
    [[52,264],[184,345],[323,270],[144,435],[241,444],[86,454],[297,450]].map(([x,y],i)=>at(x,y,grass,.72)+flower(x-5,y-7,.62,i%2?'#ff9395':'#fff')).join('')+
    at(16,502,lily,.85)+at(299,479,lily,.75)+at(65,631,ripple)+at(275,552,ripple);
  const eyes = (happy=false) => pair(happy
    ? p('M38 49Q44 39 50 49','none',ink,4)
    : e(44,46,4.5,6,ink)+e(42.7,44,1.65,1.9,'white'));
  const cheeks = pair(e(32,56,7,4.4,'#ff9189'));
  const beak = p('M46 57Q46 54 53 53Q60 47 67 53Q74 54 74 57Q72 66 60 66Q48 66 46 57Z','#ffac33',ink,2.6)+p('M50 57Q60 61 70 57','none','#c26530',2);
  const fur = {kuma:'#bf7948',usagi:'#fffcf4',kitsune:'#ff983f',penguin:'#416589'};
  const ears = {
    kuma:pair(e(31,21,15,15,fur.kuma,ink)+e(31,21,8,8,'#f4b77d')),
    usagi:pair(p('M39 35C13-4 42-11 50 20L53 31Z',fur.usagi)+p('M37 11L44 26','none','#ffb6b5',6)),
    kitsune:pair(p('M22 42L21 5Q36 7 49 26Z',fur.kitsune)+fill('M27 14L28 31L39 24Z','#874735')),
    penguin:fill('M45 20Q42 7 58 13Q55 6 51 5Q72 2 73 22Z',fur.penguin)
  };
  function face(id,happy) {
    const fox=id==='kitsune', bun=id==='usagi', bird=id==='penguin';
    return ears[id]+p(fox?'M24 35Q60-6 96 35L105 51Q90 73 60 74Q30 73 15 51Z':
      bun?'M23 52Q23 21 60 21Q97 21 97 52Q97 75 60 75Q23 75 23 52Z':
      'M19 47C19 0 101 0 101 47Q102 75 60 75Q18 75 19 47Z',fur[id])+
      (fox?fill('M18 51Q41 43 60 56Q79 43 102 51Q87 71 60 72Q33 71 18 51',cream):
       bird?fill('M25 51C25 27 49 21 60 37C71 21 95 27 95 51Q94 72 60 72Q26 72 25 51',cream):
       bun?'':e(60,58,17,13,'#ffe5b7'))+
      eyes(happy)+cheeks+(bird?beak:
        e(60,54,5,3.6,bun?'#d76d70':ink)+
        (happy?p('M51 59Q60 62 69 59C68 72 52 72 51 59Z','#f87776',ink,2.5):
        p('M51 60Q55 65 60 59Q65 65 69 60','none',ink,2.7)));
  }
  function rower(id,up) {
    const c=fur[id], foot=id==='penguin'?'#ffb43b':c;
    const legs=pair(p('M34 109L31 132C14 142 31 151 50 146L58 119Z',foot));
    const arms=pair(p(up?'M42 85Q24 77 21 61C17 46-2 53 5 74Q11 97 36 105Z':
      'M42 80L24 78C18 66 2 71 4 86Q6 98 20 96L42 104Z',c));
    const vest=p('M30 80Q60 62 90 80L95 113Q60 124 25 113Z','#ff694a')+
      p('M31 81L60 97L89 81L84 69H36Z','#ffcc45')+
      p('M60 97V116M28 104Q60 110 92 104','none',ink,4)+
      p('M53 102H67V111H53Z','#fff5c7',ink,2.5);
    return svg(120,up?150:120,(up?legs:'')+arms+vest+face(id,up));
  }
  const duckFace = (c,up) => p('M20 46Q20 19 48 14Q48 8 42 5Q57 2 63 12Q70 5 78 9L73 15Q100 21 100 46Q100 75 60 75Q20 75 20 46Z',c)+eyes(up)+cheeks+beak;
  const feet=pair(p('M42 107L40 115Q25 114 25 124Q36 131 54 125L55 108Z','#ffa334'));
  const wings=pair(p('M38 81C20 80 10 58 5 69Q1 76 9 84Q2 92 16 98Q16 106 35 104Z',cream));
  const mother=feet+ wings+p('M36 61C19 90 20 117 60 117S101 90 84 61Z',cream)+
    fill('M28 89Q49 126 94 90Q90 115 60 115Q31 115 28 89','#ffdfab')+
    p('M33 69Q60 83 87 69L84 80L59 95L34 80Z','#ef7472')+duckFace(cream,true)+flower(89,22,1.2,'#ff8898');
  const yellow='#ffdf50';
  const chick=at(0,0,feet+pair(p('M42 80Q20 74 14 60C5 48-5 73 15 88Q9 100 40 104Z',yellow))+
    p('M36 61C8 107 29 115 60 115S112 107 84 61Z',yellow)+e(60,94,20,15,'#fff1aa')+duckFace(yellow,true),.625);
  const floating=e(30,42,29,7,'#53bdcc')+at(0,-1,p('M30 56Q-3 53 10 74Q32 97 86 86Q119 81 112 60Q108 54 90 56Z',yellow,ink,5)+duckFace(yellow,false),.5)+p('M5 43Q28 51 55 43','none','#e4ffff',3);
  const icon = p('M10 32L22 26L43 5Q48 0 53 6Q57 11 51 15L30 35L25 48Q15 60 6 50Q-1 43 10 32Z','#ffba43',ink,4)+
    p('M22 26L30 35M43 6L51 14','none',ink,3)+p('M10 43L18 35','none','#fff3aa',4)+
    fill('M35 47Q39 29 47 36Q52 42 35 47M39 52Q56 44 56 52Q55 60 39 52','#32bedf');
  const art = {
    'boat/bg':svg(375,667,river,3.6,' style="overflow:visible"'),'boat/bg_goal':svg(375,667,island),
    'boat/fune':svg(160,220,hull),'boat/fune_mae':svg(160,220,front),
    'boat/kai':svg(120,30,paddle),'boat/kai_icon':svg(60,60,icon),
    'boat/ki':svg(100,110,tree),'boat/hana':svg(70,50,bush),
    'boat/ha':svg(80,50,lily),'boat/iwa':svg(80,60,rock),
    'boat/oya':svg(120,130,mother),'boat/kogamo':svg(60,50,floating,5),
    'boat/kogamo_a':svg(80,80,at(2.5,0,chick),5)
  };
  for (const id of Object.keys(fur)) {
    art['boat/'+id]=rower(id,false);
    art['boat/'+id+'_a']=rower(id,true);
  }
  window.ART = Object.assign(window.ART || {}, art);
})();
