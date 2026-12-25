(() => {
  const ink='#293953', white='#fffdf5';
  const svg=(w,h,s,line=4)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`;
  const p=(d,c='none',b='none',w=3)=>`<path d="${d}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const r=(x,y,w,h,c,a=0,b='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${c}" stroke="${b}"/>`;
  const at=(x,y,s,k=1,t=0)=>`<g transform="translate(${x} ${y}) rotate(${t}) scale(${k})">${s}</g>`;
  const pair=(s,w=120)=>s+`<g transform="translate(${w} 0) scale(-1 1)">${s}</g>`;
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const star=(x,y,k,c,b='none',t=0)=>at(x,y,p('M-3-9Q0-16 3-9L5-5 10-4Q16-3 11 2L7 5 8 10Q9 16 3 13L0 11 -5 13Q-10 15-8 8L-7 5 -11 1Q-16-4-9-4L-5-5Z',c,b,2),k,t);
  const glint=(x,y,k)=>at(x,y,p('M0-13Q2-2 10 0Q2 2 0 13Q-2 2-10 0Q-2-2 0-13','#fffde3'),k);
  const pin=a=>svg(40,72,
    p('M10 69C-6 51 11 39 11 29C11 24 6 21 6 15C6-3 34-3 34 15C34 21 29 24 29 29C29 39 46 51 30 69Q20 71 10 69Z','#fff',ink,2.6)+
    p('M29 6Q36 15 28 24Q24 31 32 43Q42 58 29 68Q20 70 11 68L9 65Q35 65 26 43Q20 31 26 22Q32 14 29 6','#d4e7f5')+
    p('M11.8 26Q20 28 28.2 26L28 30Q20 32 12 30ZM11.7 32Q20 34 28.3 32L29.6 36Q20 38 10.4 36Z','#fa4258')+
    pair(e(11.5,18,3,2,'#ffac99')+e(14,13,1.85,a?2.9:2.4,ink),40)+
    (a?e(20,19,2.7,3.5,ink):p('M16 18Q20 24 24 18','none',ink,2.2)),2.6);

  function ball(c,d,l,pattern) {
    return e(46,46,44,44,d)+e(43,41,40,38,c)+
      p('M9 43Q14 5 51 7Q20 12 9 43',l)+
      at(46,46,star(-20,8,1.16,pattern,'none',-19)+star(21,19,.66,pattern,'none',14)+
        e(-5,31,5,5,l)+e(32,-3,4,4,l)+e(-30,-12,3,3,white),1,-8)+
      [[41,21],[60,24],[48,39]].map(([x,y])=>e(x,y+2,6,7,l)+e(x,y,6,6.6,ink)+e(x,y+2,4,3.6,d)).join('')+
      at(24,20,e(0,0,9,4,'#fff'),1,-38)+e(14,32,2.5,2.5,white)+e(46,46,44,44,'none',ink);
  }
  const balls={
    t_aka:ball('#ff5764','#c32f59','#ffada0','#ffe16a'),
    t_ao:ball('#338ff4','#3951be','#8be5ff','#fff7bb'),
    t_ki:ball('#ffcf30','#eb841c','#fff39d','#ff7652'),
    t_murasaki:ball('#9968ee','#603cae','#e3afff','#ffdf70')
  };

  // The side decks project over the gutters at the cheering spots.
  const wall=r(0,0,375,200,'#72d9dd')+
    pair(p('M0 0H57L124 153H0Z','#54c4ce')+p('M0 29L108 130H0Z','#42b0c3')+
      p('M0 93Q82 94 127 57','none','#ff7580',28)+p('M0 104Q78 104 134 65','none','#ffe372',10),375)+
    r(0,126,375,68,'#38789e')+r(0,128,375,8,'#264f75')+
    repeat(17,i=>e(11.5+22*i,146,4,4,i%2?'#fffbd0':'#ffcc53'))+
    r(89,155,197,54,'#294669',14)+r(99,163,177,45,'#203451',9)+
    r(91,46,193,61,'#3086a8',31)+r(91,40,193,61,'#fff5bf',31)+r(97,46,181,49,'#42568d',25)+
    pair(star(136,69,.83,'#ff9794','none',-13)+e(111,70,4,4,'#fffbe0')+glint(82,40,.62),375)+
    e(187.5,70,43,43,'#fff4b4')+e(187.5,70,37,37,'#f48648')+star(187.5,67,2.26,'#ffdf47','#fff9cf')+glint(177,61,.45);
  const lane=r(0,190,375,477,'#94e3db')+
    pair(p('M0 190H94L0 600Z','#70d3cf')+p('M0 190H100L0 224Z','#47aabd')+
      p('M82 190H114L35 667H-15Z','#49789c')+p('M91 190H110L30 667H-2Z','#325779')+
      p('M81 190H89L-4 667H-18Z','#fff6ba'),375)+
    p('M110 190H265L345 667H30Z','#ffda91')+
    repeat(9,i=>{
      const x=110+155*i/9, a=30+35*i, y=230+(i*89)%370, u=(y-190)/477;
      return p(`M${x} 190h17.22L${a+35} 667h-35Z`,['#ffdb94','#ffe5aa','#ffd387'][i%3])+
        p(`M${x} 190L${a} 667M${x+(a-x)*u} ${y}h${17.22+17.78*u}`,'none','#edb771',1.4)
    })+
    pair(p('M110 190L30 667','none','#fff2c4',4)+
      p('M0 386H88Q112 386 112 408V440Q112 460 90 460H0','#328da6')+
      p('M0 379H88Q112 379 112 403V427Q112 450 90 450H0','#abefe2','#398fa3',3)+
      e(70,438,32,6,'#60c0bd')+glint(38,306,.9)+glint(54,289,.45),375)+
    repeat(7,i=>e(187.5+27*(i-3),347+4*Math.abs(i-3),3.5,2.8,'#da9758'));
  const prize=r(0,0,375,667,'#fff1b0')+
    repeat(14,i=>at(187.5,245,p('M0 0L-51-400H51Z','#ffe28a'),1,i*360/14))+
    repeat(30,i=>{
      const x=(i*83+21)%375,y=32+(i*59)%263;
      if(x>115&&x<260&&y>121)return '';
      const c=['#ff7371','#36bbb6','#a184ee','#ffac34'][i%4];
      return i%3?at(x,y,r(-4,-8,8,16,c,2),1,i*38):star(x,y,.65,c,'none',i*19);
    })+
    pair(glint(100,188,1.4)+glint(121,163,.6)+
      p('M0 16Q77 117 187.5 33','none','#aa6571',3)+
      p('M32 48L40 84 67 62Z','#f96c72')+p('M72 63L92 97 111 65Z','#32bdb5')+
      p('M117 64L144 89 154 53Z','#9a7ced'),375)+
    r(0,379,375,288,'#6ed4ce')+e(188,490,216,39,'#3bb3b6')+
    r(9,423,357,69,'#ef686b',18,ink)+r(9,408,357,37,'#fff3cf',17,ink)+
    pair(e(87,423,43,8,'#efc38a')+star(84,467,.67,'#ffe780'),375)+
    r(128,408,119,96,'#ef9a33',11,ink)+r(128,396,119,31,'#ffdf63',10,ink)+
    e(187.5,413,47,7,'#d58637')+
    pair(p('M153 271Q122 252 124 276Q125 311 162 317','none',ink,15)+
      p('M153 271Q122 252 124 276Q125 311 162 317','none','#ffbd35',8),375)+
    at(187.5,197,at(-46,-46,balls.t_aka),1.375,-14)+
    p('M143 259H232Q232 322 199 332V354Q199 365 220 372V382H155V372Q176 365 176 354V332Q143 322 143 259Z','#ffbe20',ink,4)+
    p('M148 268H214Q210 320 183 328Q153 320 148 268','#ffe76a')+
    p('M155 277Q157 297 166 304M183 341V356','none','#fffde0',6)+
    r(136,249,103,17,'#ffdb43',8,ink)+r(144,253,49,5,'#fff9bf',2)+
    star(187.5,294,1.24,'#ff9750','#fffadc')+
    r(149,378,77,33,'#735173',7,ink)+r(164,385,47,18,'#ffdc63',4)+
    glint(233,257,1.35)+glint(135,205,.94)+glint(252,144,.68);

  // Ears, markings and tail are local to each animal. Both poses share the same feet.
  function animal(id,happy) {
    const [fur,inside,shirt]={
      kuma:['#d98a50','#ffbd91','#36bdaf'],usagi:['#fff9f3','#ffa8b1','#f56880'],
      inu:['#ffce81','#a86045','#419ded'],neko:['#ffa64b','#ffb6a0','#38bca6'],
      penguin:['#405782','#ffaf30','#fa7059'],risu:['#c67745','#ffb380','#a183e9']
    }[id];
    const peng=id==='penguin', bunny=id==='usagi', cat=id==='neko', squirrel=id==='risu';
    const ear={
      kuma:e(31,40,16,16,fur,ink)+e(31,40,9,9,inside),
      usagi:at(40,28,e(0,0,11,26,fur,ink)+e(0,0,5,19,inside),1,-11),
      inu:p('M44 38Q24 20 14 45Q0 77 19 79Q31 80 44 38Z',inside,ink,4),
      neko:p('M22 61L24 25Q25 18 32 22L54 38Z',fur,ink,4)+p('M29 47L30 29 44 39Z',inside),
      penguin:'',
      risu:p('M24 51Q17 38 24 22Q26 17 34 23L48 38Z',fur,ink,4)+e(32,36,6,9,inside)
    }[id];
    const tail=squirrel?p('M71 123C119 138 126 76 100 79C80 81 88 104 100 97Q94 108 75 102Z',fur,ink,4):'';
    const foot=peng?'#ffad2c':fur;
    const body=tail+pair(e(43,128,16,10,foot,ink))+
      p('M39 80Q20 109 34 123Q60 133 86 123Q100 109 81 80Z',shirt,ink,4)+
      star(60,110,.67,'#fff5bd')+
      pair(happy?p('M36 112Q4 104 4 65C4 50 21 50 23 65L43 91',fur,ink,4):
        p('M35 116Q13 115 17 94L25 83 45 97',fur,ink,4));
    const head=pair(ear)+
      p('M20 64C20 41 37 31 60 31S100 41 100 64C107 85 88 95 60 95S13 85 20 64Z',fur,ink,4)+
      (peng?p('M27 68C24 47 47 36 60 55C73 36 96 47 93 68Q97 90 60 90Q23 90 27 68Z',white):'')+
      (cat||squirrel?pair(p('M42 36Q43 53 50 49L52 34Z','#964934'))+p('M55 33Q60 65 65 33Z','#964934'):'')+
      (id==='inu'?e(42,59,15,17,'#bc764d'):'')+
      (squirrel?pair(e(43,78,19,13,'#ffe2ac')):'')+
      (!peng&&!bunny?e(60,76,18,14,'#fff1d8'):'')+
      pair(e(33,74,8,5,'#ff9791')+
        (happy?p('M36 64Q42 52 48 64','none',ink,4):e(42,62,4.5,6,ink)+e(41,60,1.6,1.8,'white'))+
        (cat?p('M25 69L14 66M25 76L14 79','none',ink,2.8):''))+
      (peng?p(happy?'M47 71Q60 58 73 71Q60 93 47 71Z':'M48 72Q60 59 72 72Q60 84 48 72Z','#ffb531',ink,3):
        e(60,69,5,3.6,bunny?'#e16a7a':ink)+
        (happy?p('M51 75H69C68 91 52 91 51 75Z','#ff7983',ink,3):
          p('M50 76Q55 82 60 75Q65 82 70 76','none',ink,3)));
    const paws=happy?'':pair(e(34,98,11,11,fur,ink)+e(35,100,5,4,peng?'#7792b7':'#ffb596'));
    return svg(120,140,body+head+paws);
  }

  window.ART = Object.assign(window.ART || {}, {
    'bowling/bg':svg(375,667,wall+lane),
    'bowling/bg_goal':svg(375,667,prize),
    'bowling/pin':pin(false),'bowling/pin_a':pin(true),
    ...Object.fromEntries(Object.entries(balls).map(([id,s])=>['bowling/'+id,svg(92,92,s)])),
    ...Object.fromEntries(['kuma','usagi','inu','neko','penguin','risu'].flatMap(id=>
      ['', '_a'].map(a=>['bowling/'+id+a,animal(id,!!a)])))
  });
})();

