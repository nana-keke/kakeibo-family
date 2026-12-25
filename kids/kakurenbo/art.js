(() => {
  const ink = '#293953', milk = '#fff6db';
  const svg = (body,h=108) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${h===667?'375 667" preserveAspectRatio="xMidYMax slice':'120 '+h}"><g stroke="${h===667?'none':ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,w=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const fill = (d,c) => p(d,c,'none');
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
  const pair = b => b + '<g transform="translate(120 0) scale(-1 1)">'+b+'</g>';
  const flower = (x,y,c,k=1) => at(x,y,Array.from({length:5},(_,i)=>at(0,0,e(0,-7,5.5,6,c),1,72*i)).join('')+e(0,0,4.6,4.6,'#ffb629'),k);
  const sprig = fill('M0 0Q-16 1-15-12Q-2-12 0 0Q1-15 15-16Q15-2 0 0','#b5ea62');
  const cloud = fill('M0 0C-21 0-16-22 2-20C8-46 45-43 48-22C69-31 85 0 63 0Z','#fffef2');
  const tree = (x,y,k) => at(x,y,fill('M-6 0L-4-45H4L7 0Z','#ac8361')+
    fill('M0-24C-45-19-35-59-23-68C-19-112 23-103 25-65Q50-24 0-24','#59ba85')+
    fill('M-27-49Q-30-59-23-68C-20-102 11-104 19-81Q14-57-27-49','#93d970'),k);
  const field = goal => svg(
    fill('M0 0H375V667H0Z','#9de6fa')+at(85,81,cloud,.81)+at(240,112,cloud,.64)+
    fill('M0 143Q81 94 206 156Q308 96 375 128V240H0Z','#83d6ac')+
    tree(12,174,1.16)+tree(46,170,.73)+tree(330,177,.85)+tree(368,173,1.29)+
    fill('M0 173Q167 142 375 177V667H0Z','#c5ed87')+
    fill('M0 311Q111 256 375 277V667H0Z','#b8e77e')+
    fill('M0 492Q202 513 375 431V667H0Z','#a9df77')+
    (goal ? e(192,400,224,43,'#87cc72')+
      p('M115 388Q160 363 152 246L66 162L96 141L160 196L174 96H211L221 210L300 139L322 174L228 259Q219 346 263 389Q219 391 199 377Q170 399 115 388Z','#bd8050','#79563e',5)+
      p('M157 364Q181 325 174 247M175 229L128 183M204 296Q199 330 210 352','none','#e6a45d',10)+
      p('M-22-22H400V173Q368 236 296 214Q256 277 190 245Q114 281 81 218Q8 238-22 180Z','#44ae75','#327867',5)+
      fill('M-20-10H390V142Q366 196 309 171Q261 231 208 190Q151 235 97 182Q20 209-20 136Z','#75cd62')+
      fill('M-10 0H380V76Q350 142 277 112Q245 168 168 130Q103 177 56 122Q10 132-10 99Z','#9cde62')+
      [[62,162],[153,199],[271,145],[342,185],[191,84],[110,104]].map(([x,y])=>at(x,y,sprig,1.2)).join('')+
      [87,187,293].map((x,i)=>at(x,[148,186,138][i],p('M0 1Q-3-11 6-18','none','#72543b',4)+e(0,5,13,14,'#ff6860','#994c42')+e(-5,1,3,4,milk))).join('')+
      [75,131,187,243,299].map(x=>e(x,424,23,5,'#70b965')).join('') : '')+
    [[37,222],[152,358],[307,383],[190,477],[41,501],[329,488],[70,641],[309,630],[217,277],[23,418],[360,563],[135,216]].map(([x,y],i)=>
      at(x,y,p('M-9-5L-4 0M1-9L2-2M10-5L8-1','none','#87ca62',3),.7+i%3*.15)).join('')+
    [[20,264],[161,391],[331,430],[41,614],[353,230],[312,652],[118,636],[25,360]].map(([x,y],i)=>flower(x,y,i%3?'#fffde1':'#ffe66a',.42+i%2*.18)).join(''),667);

  const bush = (a,b) => p('M14 57C3 37 19 19 35 23C45 2 77 5 84 22C104 16 119 37 108 55C127 70 110 98 93 94Q82 106 61 100Q40 107 29 96C5 100-5 69 14 57Z',a)+
    fill('M15 62Q24 80 44 72Q64 90 81 71Q100 77 111 60Q123 76 101 90L92 91Q80 103 61 97Q41 104 30 93Q0 95 15 62',b)+
    p('M23 43Q25 34 34 34M48 24Q54 18 63 19','none','#dbf599',6);
  const leaf = (x,y,r,c,k=1) => at(x,y,p('M0 15Q-23 4 0-18Q22 3 0 15Z',c,'#984e36',2.6)+p('M0 17V-5M0 5L6 0','none','#a65836',2.4),k,r);
  const hoop = y => at(0,y,p('M14 0Q60 12 106 0V12Q60 25 14 12Z','#88aabd')+pair(e(26,9,2.6,2.6,ink)));
  const art = {
    bg:field(false),bg_goal:field(true),
    m_shigemi:svg(bush('#6dce50','#36ae63')+at(40,61,sprig)+at(79,43,sprig,.84,23)+at(76,86,sprig,.72,-12)+
      [[26,72],[35,77],[83,56],[92,51],[64,35]].map(([x,y])=>e(x,y,5,5,'#ff6360','#79464d')).join('')),
    m_hana:svg(bush('#39be90','#239577')+at(59,79,sprig,1.35)+at(33,87,sprig,.8)+
      flower(34,43,'#fffbe9',1.35)+flower(75,32,'#ff99b6',1.28)+flower(89,68,'#fff9de',1.42)+flower(43,75,'#ff94ac',1.12)+flower(58,54,'#ffe550',.82)),
    m_iwa:svg(p('M6 79L16 43Q18 36 26 30L49 14Q54 11 62 12L87 18Q93 20 96 28L114 72Q119 88 103 95Q66 109 19 97Q2 94 6 79Z','#a4b1c5')+
      fill('M9 80L36 57L75 51L98 39L112 75Q117 89 96 95Q54 105 20 95Q5 93 9 80','#8191ab')+
      fill('M20 43L53 16L85 20L65 39L38 49Z','#dce6ef')+fill('M37 58L75 51L91 85L53 96Z','#b4c2d2')+
      p('M25 81L29 77M85 36L88 32M95 72L98 79','none','#61728c',5)),
    m_taru:svg(p('M18 21Q5 61 19 94Q60 111 101 94Q115 61 102 21Z','#dd8c41')+
      pair(p('M39 26Q32 64 40 99M26 51L26 68','none','#99532d',3))+p('M60 29V100','none','#99532d',3)+
      hoop(25)+hoop(74)+e(60,21,44,12,'#ffcc72',ink)+e(60,21,34,6,'#8c4a32')+
      p('M47 51V68M72 57V64','none','#ffbd63',5)),
    m_hako:svg(p('M10 27L32 12H91L110 28V94L92 102H15Q10 102 10 97Z','#ffd180')+
      p('M92 32L110 28V94L92 102Z','#d9974c')+p('M10 27L92 32L110 28M92 32V99')+
      fill('M45 14H65L60 28V52L54 48L49 52L43 48L38 51V28Z','#fff2bf')+
      p('M39 29L59 30','none','#c99455',3)+p('M22 84H39M22 92H33','none','#b57940',4)),
    m_kinoko:svg(p('M32 52C30 69 10 101 58 102C109 102 90 71 88 52Z','#fff1c6')+
      fill('M32 77L36 58H86L90 74Q63 85 32 77','#efbf82')+
      p('M5 53C10 30 29 10 59 10C93 10 108 30 115 53Q122 72 95 71Q60 65 25 71Q0 74 5 53Z','#ff5850')+
      e(34,38,10,12,milk)+e(71,26,12,9,milk)+e(91,50,9,10,milk)+e(55,55,6,6,milk)+p('M43 84L42 90M53 85V89','none','#e6b271',3)),
    m_kareha:svg(p('M8 79L20 55L17 40L35 33L45 16L59 20L77 13L88 30L104 36L103 56L115 79Q119 96 93 96Q54 107 15 96Q1 94 8 79Z','#d87932')+
      [[41,34,-49],[68,27,34],[87,45,65],[23,62,-31],[54,53,-12],[74,64,30],[99,76,35],[20,84,-60],[48,83,39],[76,87,-65]].map(([x,y,r],i)=>leaf(x,y,r,['#ffcf41','#f26838','#ff9931'][i%3],1.12)).join(''))
  };

  // 丸窓の中心付近に目、下の縁より上に口を置く。
  const pink = '#ff999a', brown = '#754338';
  const animals = {
    usagi:['#fffaf1',pink], kitsune:['#ffab36','#774137'], kuma:['#bd794c','#ffcd83'],
    risu:['#ed9651','#ffcd95'], neko:['#ffce78',pink], tanuki:['#bd9076','#674540'],
    buta:['#ffb6b8','#ef788b'], hiyoko:['#ffe251','#ffab38']
  };
  function animal(id,happy) {
    const [fur,inside] = animals[id], chick=id==='hiyoko', pig=id==='buta', cat=id==='neko';
    let ears, marks='', tail='';
    if (id==='usagi') ears=pair(p('M26 46C11-4 42-16 50 34Z',fur)+e(34,23,5,13,inside));
    else if (chick) ears=p('M44 36C22 13 43 6 54 19C53-4 79 0 70 20C93 10 92 32 74 36Z',fur);
    else if (pig) ears=pair(p('M16 46Q-4-8 24 8L49 31Z',fur)+fill('M16 15L35 31L20 38Z',inside));
    else if (cat || id==='kitsune') ears=pair(p('M13 52L16 11Q17 0 27 7L54 31Z',fur)+fill('M23 17L40 33L21 43Z',inside));
    else ears=pair(e(28,24,19,20,fur,ink)+e(28,24,11,12,inside));
    if (id==='kitsune') {
      tail=p('M78 122Q124 125 114 54Q74 69 78 122Z',fur)+fill('M92 70Q102 62 112 58L113 83L104 76L101 83Z',milk);
      marks=fill('M12 62Q39 60 60 79Q81 60 108 62Q109 95 60 95Q11 95 12 62',milk);
    } else if (cat) {
      marks=fill('M47 28Q50 44 55 27L61 27Q65 51 69 28L76 30Q79 42 82 32Q64 22 47 28','#d58642')+
        pair(p('M19 67L5 64M20 74L8 79','none',ink,3));
      tail=p('M81 118Q108 113 98 96C88 79 111 78 114 98Q121 132 78 132Z',fur);
    } else if(id==='tanuki'){
      marks=pair(at(36,59,e(0,0,21,16,'#684843'),1,-22)+e(40,58,9,10,milk));
      tail=p('M75 127Q95 76 111 88Q130 116 84 132Z',fur)+p('M96 101L111 112','none',inside,9);
    } else if(id==='risu'){
      tail=p('M74 128Q119 130 116 80C116 52 81 58 88 78Q103 96 74 107Z','#cb693d')+p('M92 117Q112 100 104 83','none','#ffc778',6);
      marks=pair(fill('M13 66Q36 62 57 84L60 95Q19 96 13 66',milk)+p('M42 32L49 42','none',brown,5))+p('M60 29V42','none',brown,6);
    }
    const feet=pair(e(42,129,15,9,chick?inside:fur,ink));
    const body=e(60,106,33,28,fur,ink)+e(60,111,21,18,pig?'#ffded3':milk);
    const head=p('M10 63C10 39 31 24 60 24C89 24 110 39 110 63C112 87 88 97 60 97C32 97 8 87 10 63Z',fur)+marks;
    const face=pair(e(26,71,9,5.8,pig?'#f5808b':'#ff9385')+
      (happy?p('M33 61Q39 49 46 61','none',ink,5):e(40,58,5.6,7.5,ink)+e(38.5,55,1.9,2,'white')));
    const nose=chick?p('M45 69Q60 55 75 69Q60 86 45 69Z','#ff9a29',ink,3):
      pig?e(60,69,16,11,'#ff8695',ink)+pair(e(54,69,2.7,4,ink)):
      e(60,74,17,13,milk)+p('M54 66Q60 63 66 66Q60 77 54 66Z',cat?pink:ink,ink,2);
    const mouth=chick?'':happy?at(60,pig?82:74,p('M-9 0H9C8 15-8 15-9 0Z','#ef6575',ink,3)):
      pig?'':p('M60 71Q56 79 51 74M60 71Q64 79 69 74','none',ink,3);
    const arms=pair(happy?p('M32 111C18 111 0 90 5 80Q13 67 23 83L38 94',fur):
      p('M29 105Q34 88 50 79C61 73 65 90 56 98L43 111Q33 118 29 105Z',fur));
    return svg(tail+feet+body+ears+head+face+nose+mouth+arms,140);
  }
  for(const id of Object.keys(animals)){
    art[id]=animal(id,false);
    art[id+'_a']=animal(id,true);
  }
  window.ART = Object.assign(window.ART || {},Object.fromEntries(
    Object.entries(art).map(([id,value])=>['kakurenbo/'+id,value])));
})();
