(() => {
  const ink='#293953', milk='#fffdf1', pink='#ff9994'
  const svg=(w,h,b,l=4)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`
  const p=(d,f='none',s=ink,l=4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${l}"/>`
  const e=(x,y,r,h,f,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke="${s}"/>`
  const g=(x,y,b,a=0,k=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${b}</g>`
  const twice=b=>b+'<g transform="scale(-1 1)">'+b+'</g>'
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const star=p('M0-9Q1-1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9','#fff6ac','none')
  const grass=many(5,i=>g(15+i*7,396,
    p('M0 0Q-8-53 1-93M0-3Q5-38 22-54M-2-7Q-8-35-24-48','none','#dbac64',2.4)+
    p('M0-79Q-4-106 17-123Q19-101 0-79','#ffe4a2','none')+
    p('M2-89l-2-11M5-94l8-7M9-104l-1-8','none','#fff0c0',2),i*9-22,.78+i%3*.11))
  const side=p('M-5 269L93 296V386H-5Z','#fff1da','#73517a',3)+
    many(3,i=>g(i*36,271+i*10,p('M0 0L18 5V116H0Z','#ed6873','none')))+
    p('M-5 268L93 295','none','#ffd083',6)+p('M93 388V281','none','#834e59',6)+e(93,280,5,5,'#ffcf70')+grass
  const sky=many(85,i=>{
    const c=[57+Math.round(i*.96),69+Math.round(i*.44),131+Math.round(i*.68)]
    return p('M0 '+i*5+'h375v6H0Z','rgb('+c.join(',')+')','none')
  })+many(38,i=>e((i*137+17)%375,12+(i*73)%259,1+i%2,1+i%2,'#e9dafa'))+
    [[79,114],[131,53],[297,171],[61,225],[246,244],[274,80],[162,268]].map(([x,y])=>g(x,y,star)).join('')+
    '<g fill-opacity=".09">'+many(4,i=>e(187,150,86+i*11,86+i*11,'#fff8b0'))+'</g>'+
    e(187,150,75,75,'#ffdb73')+e(184,146,71,70,'#fff2a4')+
    e(145,119,12,11,'#ffe28a')+e(159,102,6,6,'#ffe28a')+e(229,171,16,15,'#ffe28a')+e(211,190,7,7,'#ffe28a')+
    p('M49 198h29q3-11 17-10q13-25 35 0q14-2 19 10h18q6 6-4 7H49q-9-3 0-7M232 132h21q11-18 25-8q21-24 39 8h14q8 6 0 7h-99q-6-3 0-7','#fff1dc','none')+
    p('M0 318Q56 255 130 313Q156 331 207 302T304 297Q348 275 375 289V430H0Z','#7162a5','none')+
    p('M0 328Q62 301 106 345Q144 321 190 354Q223 319 277 334Q322 299 375 326V415H0Z','#495889','none')+
    side+'<g transform="translate(375 0) scale(-1 1)">'+side+'</g>'+
    p('M0 390Q179 363 375 390V667H0Z','#f4ba85','none')+
    p('M0 401Q176 371 375 401V667H0Z','#ffdaa4','none')+
    many(29,i=>e((i*83)%375,410+i*47%255,3+i%6,2,i%2?'#f6bf88':'#ffedbc'))
  const confetti=many(40,i=>g(13+i*127%350,65+i*89%316,p('M-3-6h6v12h-6Z',['#ff797c','#ffda50','#7ef1ce','#fff4da','#ffa3db'][i%5],'none'),i*53))
  const shadow=(x,y,w)=>e(x,y,w,9,'#eaa678')
  const art={
    'mochi/bg':svg(375,667,sky+shadow(187,464,83)+shadow(84,465,42)+shadow(295,465,42)),
    'mochi/bg_goal':svg(375,667,sky+confetti+shadow(187,421,61)+shadow(74,421,33)+shadow(302,421,34))
  }

  const wood='#ed9952', light='#ffca75'
  art['mochi/usu']=svg(160,120,
    p('M6 29Q6 59 29 78L21 103Q22 116 80 114Q138 116 139 103L131 78Q154 59 154 29Z',wood)+
    p('M13 41Q20 68 37 77L30 104Q51 110 94 109L100 82Q125 73 131 49Z',light,'none')+
    p('M29 78Q77 94 131 78M44 91l-2 9M57 62q5 5 14 6M116 93l2 10M23 53l6 8','none','#ba653d',3)+
    e(80,27,74,23,'#ffdc93',ink)+e(80,26,60,15,'#9a5139',ink)+e(80,30,51,9,'#c67640'))
  const glint=p('M29 36q5-9 15-11M52 23h3','none','#fff',5)
  const rice=(x,y,a)=>g(x,y,e(0,0,6,4,milk,'#cfb8ab'),a)
  const grains=many(4,j=>many(5+j,i=>rice(55+(i-(4+j)/2)*10,31+j*9+(i%2)*2,i*61+j*27)))
  const lump=(d,extra)=>svg(110,70,p(d,'#fff8df')+extra,1.6)
  art['mochi/m_0']=lump('M14 54Q15 42 26 39Q26 27 38 28Q55 17 71 28Q89 27 90 42Q98 44 96 55Q95 65 55 64Q14 65 14 54Z',grains)
  art['mochi/m_1']=lump('M10 51Q10 38 22 34Q30 16 46 20Q63 9 76 24Q94 24 94 40Q107 56 89 60Q56 69 21 60Q10 58 10 51Z',glint+rice(25,47,31)+rice(40,51,-25)+rice(79,36,40)+rice(68,45,-20))
  art['mochi/m_2']=lump('M8 49C12 30 24 17 39 17Q52 7 70 15Q96 20 102 48Q105 65 55 64Q6 65 8 49Z',glint)
  art['mochi/m_3']=lump('M4 47C6 22 28 6 55 6S104 22 106 47Q108 66 55 64Q2 66 4 47Z',e(51,32,39,22,'#fffef8')+p('M20 34q7-12 19-15M47 17h4','none','#ffedc5',4)+g(88,26,star))
  art['mochi/m_h']=lump('M11 49Q11 33 29 32C44 26 54 5 77 10Q96 13 88 31Q106 40 97 55Q89 66 48 64Q9 64 11 49Z',p('M23 40C49 43 77 48 88 31')+p('M53 27l12-7','none','#fff',6))
  // 杵の中心を原点にして、柄と頭を一緒に回す
  const handle=len=>p('M-6 0v'+len+'q6 6 12 0V0Z',light)
  const kineHead=
    p('M-32-14Q-7-11 26-16Q35-15 35 0Q35 16 26 16Q-7 11-32 14Z',wood)+
    p('M-24-7H18','none','#ffda8a',5)+e(-30,0,6,14,light,ink)+p('M24-14Q18 0 24 14')
  const kine=len=>handle(len)+kineHead
  const coats={
    usagi:[milk,pink,'#ed5365'],kuma:['#c67c4e','#824839','#3586c9'],neko:['#ffb855','#ff917c','#149e97'],
    risu:['#ea893f','#a34b34','#25a696'],tanuki:['#af7961','#754640','#ec586c'],hiyoko:['#ffde56','#ff9837','#4899ce']
  }
  function friend(id,pose){
    const [fur,dark,coat]=coats[id], small=['risu','tanuki','hiyoko'].includes(id)
    const eat=pose==='_a', action=pose==='_t', dir=eat?0:small?-1:1
    const bird=id==='hiyoko', cat=id==='neko', rac=id==='tanuki', squirrel=id==='risu'
    const cx=small?76:50, cy=small?60:90
    let ears
    if(id==='usagi') ears=twice(g(-16,-47,e(0,0,12,35,fur,ink)+e(0,-4,5.5,24,pink),-10))
    else if(cat) ears=twice(p('M-40-5L-37-46Q-35-51-29-47L-5-28Z',fur)+p('M-33-21L-31-38L-16-26Z',dark,'none'))
    else if(bird) ears=p('M-10-29Q-23-54-4-45Q3-62 8-44Q27-49 11-29',fur)
    else ears=twice(e(-25,-28,14,15,fur,ink)+e(-25,-28,7,8,dark))
    const head=p('M-41 3C-41-22-25-35 0-35S41-22 41 3C45 24 26 34 0 34S-45 24-41 3Z',fur)
    const markings=cat?twice(p('M-15-30l4 9M-33 0l6 3M-34 10l7-1','none','#c56738',4))+p('M0-32v13','none','#c56738',5):
      squirrel?twice(p('M-10-31l4 12','none',dark,4)):
      bird?'':id==='usagi'?'':e(0,13,23,16,'#ffe4bc')
    const mask=rac?twice(g(-16,0,e(0,0,16,13,dark),-23)):''
    const cheek=twice(e(-23,11,eat?10:7,eat?7:4.8,pink))
    const eyes=twice(eat?p('M-21 0Q-15-11-9 0'):
      e(-15,-2,5,7.5,ink)+e(-16.4,-4.8,1.8,2.3,'white'))
    const mouth=bird?p('M-11 9Q0-3 11 9Q0 22-11 9Z','#ff9634'):
      e(0,6,4.4,3,ink)+p('M0 8Q-2 16-8 12M0 8Q2 16 8 12','none',ink,2.8)
    const face=ears+head+markings+g(dir*7,0,mask+cheek+eyes+mouth)
    const feet=twice(e(-17,76,14,8,bird?dark:fur,ink))
    const body=p('M-22 25Q-32 48-29 67Q0 78 29 67Q32 48 22 25Z',coat)+
      p('M-19 30L3 58L19 30M-27 60Q0 66 27 60','none',milk,5)+e(1,61,6,6,'#ffcd45',ink)
    const hand=(x,y)=>e(x,y,10,10,fur,ink)
    let arms='',tool='',back=''
    if(small){
      if(squirrel)back=p('M14 69C45 79 44 33 30 31Q15 24 10 40L8 60Z',fur)+p('M24 59q13-7 4-16','none',dark,4)
      if(rac)back=g(27,53,e(0,0,11,21,dark,ink)+p('M-9 0h18','none',fur,7),18)
      if(action){
        back+=p('M-17 40Q-42 36-54-11Q-63-25-72-13Q-76-5-66 6Q-52 48-23 56Z',fur)
        arms=p('M9 42Q-20 52-51 5C-58-6-76 1-67 17Q-35 71 10 61',fur)
      }else arms=hand(-29,37)+hand(-10,45)
    }else if(!eat){
      const torso=action?g(0,68,g(0,-68,body+face),9):body+face
      if(action){
        back=p('M18 28Q36 29 53 22L56 36Q44 48 21 47Z',fur)
        arms=p('M-12 39Q-3 61 34 51L37 33Q9 41 3 33',fur)
        tool=g(139,101,handle(94),60,.86)+
          '<g transform="translate(139 101) scale(.52 .8)">'+kineHead+'</g>'+
          hand(105,121)+hand(84,133)
      }else{
        back=p('M21 25Q42 19 45-5L62-2Q60 33 24 45Z',fur)
        arms=p('M-13 39Q16 64 54 26L42 13Q16 38 0 30',fur)
        tool=g(116,26,kine(116),11,.86)+hand(104,87)+hand(100,110)
      }
      return svg(160,180,g(cx,cy,back+feet+torso+arms)+tool)
    }
    if(eat){
      tool=''
      arms=e(0,33,24,17,milk,ink)+e(-8,27,7,4,'white')+twice(hand(-21,43))+
        g(-32,-49,star,0,.8)+g(33,-43,star)
    }
    return svg(small?120:160,small?150:180,g(cx,cy,back+feet+body+face)+tool+g(cx,cy,arms))
  }
  for(const id of Object.keys(coats))for(const pose of ['','_t','_a'])art['mochi/'+id+pose]=friend(id,pose)

  const bun=(x,y)=>g(x,y,p('M-20 3Q-19-14 0-14Q19-14 20 3Q20 12 0 12Q-20 12-20 3Z',milk)+p('M-12-2l5-5','none','#ffdfad',3))
  art['mochi/yama']=svg(130,130,
    p('M27 81V121Q65 127 103 121V81Z',wood)+
    p('M34 89V117H88V89Z',light,'none')+
    p('M53 106Q46 97 58 97Q65 85 72 97Q84 97 77 106Q65 117 53 106Z','#884937')+
    p('M6 69L20 62H110L124 69V84Q67 93 6 84Z',light)+
    p('M6 70Q65 79 124 70M97 95v16','none','#bb653b',3)+
    p('M11 65L31 83L49 69L92 83L120 66Z','#f35255')+
    bun(65,22)+bun(46,42)+bun(84,42)+bun(26,61)+bun(104,61)+bun(65,63)+
    g(22,24,star)+g(109,19,star),3.5)
  const button=b=>svg(110,110,e(55,56,51,51,'#e99844',ink)+e(55,52,50,49,'#fff3cf',ink)+
    p('M18 42Q25 20 47 15','none','white',6)+b)
  art['mochi/b_kine']=button(g(66,34,kine(72),38,.89))
  art['mochi/b_te']=button(p('M37 83C36 71 21 64 19 51Q18 40 28 44L36 53L31 30C29 19 41 18 44 27L49 44L47 21C47 11 60 11 60 21L61 42L65 26C68 16 79 20 77 30L73 47L79 37Q86 30 90 39Q91 42 85 56Q82 67 73 75L72 83Q55 91 37 83Z','#ffbc8b')+
    p('M40 55Q53 55 54 66','none','#dc7855',3))
  window.ART = Object.assign(window.ART || {}, art)
})();
