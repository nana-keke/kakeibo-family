(() => {
  const ink = '#293953', white = '#fff', cream = '#fff4d9';
  const svg = (w,h,body,line=ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${line}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,c='none',line,alpha=1) => `<path d="${d}" fill="${c}" ${line?'stroke="'+line+'"':''} opacity="${alpha}"/>`;
  const oval = (x,y,a,b,c,line='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${line}"/>`;
  const at = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const pair = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`;
  const spark = (x,y,r,c=white) => at(x,y,r/10,p('M0-11Q1-1 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11',c,'none'));
  const sky = goal => {
    const y = goal ? 395 : 520;
    // 細い帯を重ねて、天頂から丘の向こうへ明るくする。
    let b = '';
    for(let i=0;i<=y+60;i+=2){
      const t=i/y;
      const rgb=[28+69*t*t,42+83*t,103+99*t].map(Math.round);
      b+=`<rect y="${i}" width="375" height="3" fill="rgb(${rgb})"/>`;
    }
    const stars = [[23,119,5],[75,76,3],[128,36,7],[189,81,4],[236,20,3],[284,62,6],[350,150,4],[19,265,3],[357,325,7],[26,403,6],[320,470,4],[126,486,3]];
    if(goal) stars.push([51,238,7],[186,123,9],[322,249,9],[115,283,4],[259,308,6],[148,357,8],[217,373,4],[31,177,4],[337,95,6],[178,31,4]);
    stars.forEach(([x,h,r],i)=>{if(h<y)b+=spark(x,h,r,i%2?'#fff6b0':'#cbfaff')});
    for(let i=1;i<115;i++){
      const x=(i*173+i*i*7)%373,h=(i*97+i*i*3)%y;
      if(goal||h<92||h>448||x<34||x>341)b+=oval(x,h,i%3?1:1.7,i%3?1:1.7,i%2?'#acccff':'#fffade');
    }
    b+=at(0,y,1,
      p('M0 3Q78-8 169 22Q278-6 375 3V300H0Z','#43859e')+
      p('M0 29Q94 2 196 30T375 19V300H0Z','#5bb8ac')+
      p('M0 45Q108 16 204 39T375 31V300H0Z','#388d91')+
      p('M0 94Q148 45 375 92V300H0Z','#307680'));
    const base=goal?428:628;
    for(const x of goal?[78,297]:[81,294]) b+=oval(x,base-2,36,6,'#205574');
    for(const [x,h,s] of [[16,13,1],[129,17,.7],[248,13,1],[359,10,.8],[45,35,.6],[315,30,.7],[10,88,1],[348,105,1]]){
      b+=at(x,base+h,s,p('M0 0Q-13-3-11-10Q-5-11 0-4Q3-16 8-14Q13-10 0 0','#76cdb1')+oval(-12,-16,2.5,2.5,'#ffe593'));
    }
    return svg(375,667,b,'none');
  };

  const eye = (x,y,r) => oval(x,y,r,r*1.17,ink)+oval(x-r*.3,y-r*.45,r*.33,r*.33,white);
  const face = (x,y,s=1) => at(x,y,s,eye(0,0,8)+oval(10,16,11,6,'#ff9eb2')+p('M-27 10q4 11 14 5','none',ink));
  const glass = (d,c,detail) => svg(290,290,
    [22,13,7].map(w=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity=".14"/>`).join('')+
    p(d,c,white,.84)+detail+p(d),white);
  const light = d => p(d,white,'none',.42);
  const sakana = glass('M20 145Q48 69 110 70Q158 70 195 120Q227 78 268 70Q247 145 268 220Q227 211 195 170Q158 220 110 220Q48 219 20 145Z','#54e3ff',
    light('M27 159Q111 222 193 162Q150 218 108 216Q54 215 27 159')+
    p('M93 79Q135 143 93 211M226 125l24-22M226 165l24 22')+
    p('M118 141Q176 105 151 151Q142 167 118 141','#a1faff')+
    p('M48 114Q64 94 83 91')+spark(153,108,10)+face(69,139));
  const kujira = glass('M20 155Q20 66 100 66C172 66 163 145 207 137C209 117 176 93 191 81Q220 75 230 103Q237 70 265 63Q280 104 251 132Q257 146 251 166Q234 209 173 223Q111 238 65 217Q23 202 20 155Z','#87b4ff',
    light('M23 163Q117 233 251 156Q230 217 145 224Q42 230 23 163')+
    p('M24 165Q58 192 104 190M46 117Q54 91 85 87')+
    p('M116 162Q160 159 178 195Q147 214 116 181','#8edcff')+
    spark(130,113,11)+spark(148,127,5)+face(74,143,1.13));
  const tori = glass('M16 139L39 119Q47 91 71 90Q89 88 101 102Q110 50 162 20Q178 26 163 66Q189 53 176 125Q210 147 264 121Q279 126 271 152L239 161Q280 172 258 188Q218 189 200 179Q189 193 165 200Q144 247 97 262Q80 256 100 227Q73 235 84 198Q44 190 36 151Z','#ffcf58',
    p('M39 119L54 136L36 151L16 139Z','#ff9966')+
    light('M42 151Q85 192 185 183Q154 212 86 196Q52 187 42 151')+
    p('M101 102Q112 130 146 139M126 92l23-33M143 108l13-17M84 198Q126 178 165 200M110 213l20-10')+
    spark(182,161,10)+eye(72,126,7)+oval(82,141,10,6,'#ff928d'));
  const usagi = glass('M18 142Q21 99 59 88Q61 26 91 18Q109 17 94 73Q113 30 134 26C165 23 138 83 108 91L114 112Q186 78 216 128Q228 111 244 128Q262 151 231 164Q233 186 259 201Q278 212 271 226Q265 247 222 224L175 184L145 190L67 237Q50 247 38 240Q21 231 39 211L78 178Q22 187 18 142Z','#ff9ac9',
    p('M105 81Q136 33 135 45Q134 61 105 81M75 78Q76 42 89 36Q90 58 75 78',cream,'none')+
    light('M80 179Q138 185 171 152L145 187L57 235Q45 239 41 232Z')+
    p('M216 128Q228 146 218 171M174 184Q150 154 185 141M119 128Q115 161 90 167')+
    spark(150,129,10)+face(66,129)+oval(30,141,6,4,ink));
  const kame = glass('M15 151C15 112 49 97 75 122Q104 60 166 61Q237 60 249 154L271 177L235 183Q258 223 222 235Q207 239 186 196L157 198L119 195Q99 240 84 233Q60 232 80 181Q21 201 15 151Z','#70edbd',
    p('M75 122L68 161Q151 183 249 154M80 181Q147 209 235 183')+
    p('M137 96L183 91L207 125L182 169L139 170L113 133ZM137 96L127 69M183 91L196 67M207 125L238 114M113 133L82 124','#50cbb6')+
    light('M85 118Q117 54 190 67Q123 76 85 118')+
    spark(157,119,12)+spark(173,135,5)+face(47,140,.78));
  const kirin = glass('M19 89Q23 70 53 68Q56 45 79 40L76 31Q74 21 86 23Q95 24 91 38H110Q116 13 127 26Q134 32 123 45L147 54Q150 76 128 78L165 141Q222 122 252 155Q260 168 249 194L246 262Q231 275 216 262L207 204L153 202L151 255Q148 274 126 262L117 183L89 119Q17 143 19 89Z','#ffae74',
    p('M21 88Q62 70 71 123Q18 133 21 88',cream,'none')+
    p('M123 48Q136 68 147 54M91 118Q117 107 110 91')+
    [[122,122,11],[141,155,12],[174,182,10],[207,151,13],[231,181,9],[135,221,8],[232,230,7]].map(([x,y,a])=>oval(x,y,a,a*.91,'#d77568')).join('')+
    spark(175,156,9)+eye(80,71,8)+oval(88,88,11,6,'#ff9191')+oval(37,93,4,4,ink)+p('M41 108q9 8 17-3','none',ink));

  // 顔と足の位置はどちらのポーズでも共通。
  const child = (id,joy) => {
    const bear=id==='kuma', cat=id==='neko', squirrel=id==='risu', bird=id==='penguin', sheep=id==='hitsuji';
    const fur={kuma:'#da935a',neko:'#ffbd64',risu:'#cc7443',penguin:'#4776a4',hitsuji:'#fff9eb'}[id];
    const skin=sheep?'#f6c69f':fur;
    const foot=bird?'#ffb441':skin;
    const tail=squirrel?p('M80 123C114 125 123 82 100 72C80 63 71 89 91 92Q88 103 74 100Z',fur)+p('M96 110Q112 100 104 85','none','#ffcc87'):'';
    const paws=pair(p(joy?'M43 95Q23 91 19 78C14 65-1 76 6 90Q14 112 39 115':'M38 93Q16 96 25 116Q33 127 48 106',skin));
    const body=oval(60,103,32,30,fur,ink)+oval(60,108,21,21,cream)+
      pair(oval(43,130,14,8,foot,ink));
    const ears=bear?pair(oval(28,26,17,17,fur,ink)+oval(28,26,9,9,'#ffbcaa')):
      cat||squirrel?pair(p('M17 45Q10 7 20 6Q30 5 46 23Z',fur)+p('M22 32L22 14L36 25Z','#ff9685','none')):
      sheep?pair(p('M29 39Q3 32 5 54Q10 70 30 58Z',skin)):'';
    const head=sheep?p('M26 29C23 14 39 7 48 13C55 1 73 4 76 14Q100 10 99 33Q119 46 104 62Q106 80 85 81Q75 96 60 88Q43 96 35 82Q13 83 15 64Q-1 48 17 38Q16 31 26 29Z',fur)+
      p('M25 55Q25 36 43 32Q52 41 63 31Q75 40 80 32Q98 37 95 60C92 89 26 89 25 55Z',skin):
      p('M15 54Q15 17 60 17Q105 17 105 54C112 102 8 102 15 54Z',fur)+
      (bird?p('M22 56C22 30 49 23 60 44C77 20 100 38 98 60C93 93 21 93 22 56',white,'none'):
       squirrel?pair(oval(40,64,20,16,cream))+p('M49 21l1 12M61 20v14M72 22l-1 10','none','#82463c'):
       cat?p('M48 21l2 10M60 20v14M72 21l-2 10','none','#dc7943')+pair(p('M25 61l-15-2M26 67l-14 4','none',ink)):
       oval(60,62,21,15,cream));
    const eyes=joy?pair(p('M34 53Q41 40 48 53')):pair(oval(41,50,8,10,white))+
      [43,81].map(x=>eye(x,47,6.5)).join('');
    const mouth=bird?p(joy?'M48 59Q60 48 72 59Q61 83 48 59Z':'M48 59Q60 47 72 59Q60 71 48 59Z','#ffb834'):
      (joy?p('M49 60Q60 64 71 60C70 79 50 79 49 60Z','#fa7580'):p('M52 61Q60 71 68 61'))+
      oval(60,56,6,4,ink);
    const cheeks=pair(oval(37,62,7,4,'#ff9388'));
    const hands=joy?'':pair(oval(44,96,10,11,skin,ink));
    const glints=joy?pair(spark(10,18,7,'#ffea88')):'';
    return svg(120,140,tail+paws+body+ears+head+eyes+cheeks+mouth+hands+glints);
  };
  const animals={sakana,kujira,tori,usagi,kame,kirin};
  for(const id of ['kuma','neko','risu','penguin','hitsuji']){
    animals[id]=child(id,false);
    animals[id+'_a']=child(id,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'seiza/bg':sky(false),'seiza/bg_goal':sky(true),
    ...Object.fromEntries(Object.entries(animals).map(([id,body])=>['seiza/'+id,body]))
  });
})();
