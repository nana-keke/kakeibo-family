(() => {
  const ink = '#293953', cream = '#fff9e6';
  const svg = (w,h,body,line=3.6) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,w=3.6) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,k=1,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
  const pair = b => b+'<g transform="scale(-1 1)">'+b+'</g>';
  const many = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const mark = (d,c,w=3) => p(d,'none',c,w);
  const flat = (d,c) => p(d,c,'none');
  const shade = (x,y,w) => e(x,y,w,w*.135,'#89c66c');
  const leaves = flat('M0 0Q-24-13-15-18Q-9-21-4-10Q-9-30 0-30Q8-30 4-10Q15-26 18-17Q20-10 0 0','#439b64');
  const sprout = leaves+flat('M-14 2Q-11-10 0-8Q13-9 14 2Z','#ff9140')+mark('M-8-3l4-1','#ffdc83',2);
  const flower = many(5,i=>at(0,0,e(0,-5,3.6,4.5,cream),1,72*i))+e(0,0,3.6,3.6,'#ffba39');
  const cloud = flat('M0 0C-17-1-13-25 6-23C11-54 51-53 53-24Q78-31 79-12Q95-7 84 0Z','#f6ffff');
  function field(goal) {
    return svg(375,667,
      flat('M0 0H375V667H0Z','#a2e6fa')+
      at(-24,166,cloud,.94)+at(305,104,cloud,1.1)+at(272,128,cloud,.32)+
      flat('M0 266Q96 205 221 282Q321 221 375 240V415H0Z','#82cdbc')+
      flat('M0 282Q90 241 204 295Q306 257 375 269V410H0Z','#b7e687')+
      flat('M0 303Q105 278 197 317Q301 285 375 300V387H0Z','#eeb47b')+
      many(2,j=>many(11,i=>at(1+i*38+j*15,306+28*j+11*Math.sin(i*.65),sprout,.69+j*.19,i%2?8:-9))+
        mark(j?'M-5 338Q80 356 182 333T380 342':'M-5 310Q80 328 182 305T380 314','#d99867',5))+
      flat('M0 344Q84 361 174 348T375 350V667H0Z','#b9e985')+
      flat('M0 473Q89 449 194 474T375 461V667H0Z','#cfef91')+
      many(16,i=>at(i%2?365-(i*23%63):8+i*19%60,373+i*19,
        i%3?mark('M-6-4l4 5M3 1l5-8','#87c968',3):flower,.7+(i%4)*.1))+
      (goal ? shade(187,422,57)+shade(72,422,37)+shade(302,422,37)+
        [
          [111,68],[226,92],[78,28],[298,149],[48,199],[174,124],[282,41],[92,239],
          [248,139],[63,113],[329,212],[147,35],[307,264],[198,55],[81,168],[261,77],
          [155,156],[353,125],[39,262],[212,22],[298,99],[118,124],[324,299],[22,86],
          [71,294],[254,176],[182,81],[345,176],[98,197],[132,96],[310,193],[54,151]
        ].map(([x,y],i)=>at(x,y,
          i%4?flat('M-4-7H4V7H-4Z',['#ff7584','#428cde','#ffb92c','#9d70cb','#20b994'][i%5]):
          flat('M0-11Q2-2 9 0Q2 2 0 11Q-2 2-9 0Q-2-2 0-11',cream),.75+i%3*.12,i*37)).join('')
        : shade(187,511,115)+shade(187,634,78)));
  }

  // Both halves use the same ellipse. Only the lower arc covers the paws.
  const back = e(120,40,92,20,'#ffcd79',ink)+e(120,41,84,14,'#714434',ink)+
    e(120,44,75,10,'#483342');
  const front = p('M28 40A92 20 0 0 0 212 40Q251 135 215 222C204 254 36 254 25 222Q-11 135 28 40Z','#eda255')+
    flat('M28 49Q-1 141 28 220Q34 231 57 234Q34 155 51 60Z','#ffc873')+
    flat('M185 56Q207 139 181 239Q208 234 213 220Q247 134 211 47Q205 53 185 56','#c9753f')+
    flat('M84 61Q73 146 85 242Q98 244 117 244V62Z','#ffbb66')+
    at(120,0,pair(mark('M-66 55Q-90 147-65 238M-24 60Q-33 149-24 244','#955234',3)+
      mark('M-61 92q-7 27-6 49m1 12 1 7M-17 138q-3 19 0 31M-51 201l2 9','#d88742',3)+
      mark('M-78 92l-3 14m37 39 3 12','#ffda88',4)))+
    mark('M120 62V243','#955234',3)+
    p('M28 40A92 20 0 0 0 212 40L216 52C203 82 37 82 24 52Z','#ffc976')+
    mark('M38 55Q66 66 109 65','#ffedab',4)+
    p('M21 64Q120 90 219 64L223 80Q120 108 17 80Z','#538192')+
    p('M19 201Q120 232 221 201L216 220Q120 250 24 220Z','#538192')+
    mark('M25 69Q96 86 164 79M25 207Q92 225 161 218','#9bd5d5',4)+
    at(120,0,pair(e(-82,77,3,3,cream)+e(-38,85,3,3,cream)+e(-80,216,3,3,cream)+e(-37,224,3,3,cream)));
  const hole = e(20,20,18,18,'#ffda8a')+e(20,19,16.5,16.5,'#754634',ink)+e(20,21,14,12,'#453448');
  const tuft = p('M0 2C-7 1-27-8-21-17Q-17-23-8-13C-12-35 10-35 7-14C18-27 28-13 17-6Q9 0 0 2Z','#5bc952')+
    mark('M0-4L-1-19M-6-5l-8-7M6-5l8-7','#278451',3);
  const plug = e(30,31,18,17,'#ff8629',ink)+mark('M18 31q0-6 6-9','#ffda65',4)+at(30,31,tuft,.89,145);
  const carrot = p('M-19 13Q-20-2 0-2T19 13Q15 34 4 56Q0 63-5 56Q-17 32-19 13Z','#ff892d')+
    mark('M-12 12q0-6 8-7M-11 21l3 10','#ffcd65',4)+mark('M17 16l-9 1M-13 33l8 1M9 42H4','#cf5524',3);
  const whole = at(30,61,carrot+tuft,.95,180);
  const basket = e(80,44,74,15,'#83503b',ink)+
    many(5,i=>at(22+29*i,37+Math.abs(i-2)*3,'<g transform="scale(1 .56)">'+carrot+'</g>'+tuft,.92,(i-2)*13))+
    p('M7 45Q80 57 153 45L139 76Q80 96 21 76Z','#d18a46')+
    many(8,i=>mark(`M${17+18*i} 51l${7-i*2} ${23+Math.min(i,7-i)*2}`,'#ffce71',7))+
    mark('M19 64Q80 78 141 64','#ad6539',3)+
    p('M6 38Q80 51 154 38Q161 44 153 51Q80 65 7 51Q0 44 6 38Z','#ffcf71')+
    mark('M12 44Q46 50 75 50',cream,3);
  // All expressions share the same facial landmarks and silhouette.
  const colors = {usagi:'#fffaf1',buta:'#ffabb1',saru:'#bc734b',penguin:'#426589',kaeru:'#82d95e',neko:'#ffbc55',kuma:'#c28b60'};
  function head(id,happy) {
    const c=colors[id], frog=id==='kaeru', pig=id==='buta', bird=id==='penguin';
    const ear = {
      usagi:p('M-30 49C-53 0-22-15-16 30L-13 43Z',c)+mark('M-26 38Q-34 13-30 13','#ffadb3',7),
      buta:p('M-43 61Q-62 37-47 27Q-31 21-20 42Z',c)+flat('M-44 49Q-53 31-43 33L-33 40Z','#ec7386'),
      saru:e(-45,66,16,17,c,ink)+e(-45,66,9,10,'#ffb489'),
      kuma:e(-36,41,16,15,c,ink)+e(-36,41,9,8,'#754838'),
      neko:p('M-46 58L-42 23Q-40 15-16 39Z',c)+flat('M-39 46L-37 29L-25 39Z','#ff8875')
    }[id] || '';
    const face = frog ? p('M-47 58C-55 24-20 15-9 38Q0 36 9 38C20 15 55 24 47 58C70 98 28 105 0 105S-70 98-47 58Z',c)
      : p('M-49 72C-49 46-30 32 0 32S49 46 49 72C52 96 28 105 0 105S-52 96-49 72Z',c);
    const mask = bird||id==='saru' ? flat('M0 56C-24 32-38 56-36 71C-57 91-19 102 0 101C19 102 57 91 36 71C38 56 24 32 0 56',bird?cream:'#ffda9f')
      : id==='neko'?pair(mark('M-12 35l2 9M-47 78l12 2','#d37637',5))
      : id==='kuma'?e(0,83,21,16,'#ffe3aa'):'';
    const eye = happy ? mark('M-7 1Q0-10 7 1',ink,4.5)
      : e(0,0,5.3,7,ink)+e(-1.4,-2.5,1.9,2,'white');
    const nose = pig ? e(0,74,15,10,'#ff7c93',ink)+pair(e(-5,74,2.5,4,ink))
      : bird?p('M-14 76Q0 64 14 76Q0 95-14 76Z','#ffbf32')
      : frog?'':e(0,74,5,3.5,id==='usagi'?'#e87680':ink);
    const smile = happy ? p('M-11 0Q0 3 11 0C10 17-10 17-11 0Z','#ff7380',ink,3)
      : mark('M-10 0Q0 12 10 0',ink,3.4);
    return pair(ear)+face+mask+pair((frog?e(-28,48,15,15,cream):'')+
      at(frog?-28:-21,frog?48:66,eye)+e(-32,80,8,5,pig?'#f87583':'#ff9c92'))+
      nose+(bird?'':at(0,pig?87:80,smile,pig ? .82:frog?1.22:1));
  }
  const paw = id=>id==='penguin'?'#426589':id==='saru'?'#ffda9f':colors[id];
  const peek = id=>svg(130,110,at(65,0,head(id,false)+pair(
    e(-40,99,13,9,paw(id),ink)+mark('M-44 101v4m7-4v4',ink,2.2))));
  function body(id,clap=false) {
    const c=colors[id], foot=id==='penguin'?'#ffb530':paw(id);
    return pair(clap?e(-20,145,16,10,foot,ink):
      at(-31,141,e(0,0,15,17,foot,ink)+e(0,2,8,9,'#ffbd95'),1,35))+
      (clap?'':pair(p('M-21 105Q-31 100-49 80C-63 65-79 82-66 99Q-54 114-28 123Z',paw(id))))+
      e(0,116,34,32,c,ink)+e(0,124,23,20,cream)+
      p('M-29 96L0 119L29 96Z','#ff605d')+
      mark('M-9 106l9 7 9-7','#ffda64',3)+head(id,true)+
      (clap?pair(at(-14,119,e(0,0,12,19,paw(id),ink),1,33)):'');
  }
  const canopy = pair(mark('M-85 71L-60 181M-32 67L-60 181',ink,3))+
    p('M-85 71C-84-17 84-17 85 71Q59 50 32 71Q0 51-32 71Q-59 50-85 71Z','#ff6469')+
    p('M-32 71Q-31 15 0 5Q31 15 32 71Q0 51-32 71Z','#ffda56')+
    pair(mark('M-72 47Q-66 30-49 23','#ffaea1',6))+
    flat('M0 23L4 32L14 33L7 40L9 50L0 45L-9 50L-7 40L-14 33L-4 32Z',cream);
  const friend = (id,flip)=>svg(120,140,at(60,10,
    `<g transform="scale(${flip} 1)">${body(id,true)}
      ${mark('M45 102l10-8M49 114l12-1M44 126l10 6','#ed8743',5)}</g>`,.82));
  const animals = {};
  for (const id of ['usagi','buta','saru','penguin','kaeru']) {
    animals['taru/'+id]=peek(id);
    animals['taru/'+id+'_t']=svg(150,160,at(75,1,body(id),.99));
    animals['taru/'+id+'_a']=svg(180,260,at(90,0,canopy+at(0,90,body(id),1.05)));
  }
  window.ART = Object.assign(window.ART || {}, {
    'taru/bg':field(false), 'taru/bg_goal':field(true),
    'taru/taru_ura':svg(240,250,back), 'taru/taru':svg(240,250,front),
    'taru/ana':svg(40,40,hole,3), 'taru/ninjin':svg(60,60,plug),
    'taru/ninjin_m':svg(60,90,whole), 'taru/kago':svg(160,90,basket),
    'taru/tomo_1':friend('neko',1), 'taru/tomo_2':friend('kuma',-1),
    ...animals
  });
})();
