(() => {
  const ink = '#293953', cream = '#fff5d9'
  const svg = (w,h,s,line=5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-linejoin="round" stroke-linecap="round" stroke-width="${line}">${s}</g></svg>`
  const p = (d,f='none',c=ink,w=5) => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
  const e = (x,y,a,b,f,c='none',w=4) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
  const box = (x,y,w,h,r,f,c='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}"/>`
  const pair = s => s+`<g transform="translate(300 0) scale(-1 1)">${s}</g>`
  const snow = Array.from({length:48},(_,i)=>e((i*83)%375,(i*137)%400,2+i%3,2+i%3,'white')).join('')
  const door = box(48,75,279,528,18,'#d99b70','#b57454')+box(61,88,253,511,12,'#f5c391')+
    box(78,106,219,244,15,'#a8dbef','#bd815e')+snow.replace(/^/,'<g transform="translate(85 113) scale(.54)">')+'</g>'+
    p('M79 207H296M187 107V347','none',cream,11)+box(302,372,12,51,6,'#b37857')+e(307,384,11,11,'#ffdc73','#af7451')
  const hall = box(0,0,375,667,0,'#fff0ce')+door+box(0,581,375,20,0,'#dda575')+box(0,600,375,67,0,'#f4c997')+
    p('M0 634H375M65 601L40 667M310 601L335 667','none','#e4af80',2)+
    p('M23 565L12 448Q9 431 23 432Q32 432 32 443M44 567L51 470Q53 455 42 458','none','#ac775c',6)+
    p('M11 507Q19 481 38 484L42 559H20Z','#f48c79','#b56758',3)+
    box(6,542,55,70,10,'#80c8bf','#568989')+box(3,537,61,14,6,'#bce6d7','#568989')+
    [0,32].map(x=>`<g transform="translate(${x} 0)">`+p('M290 578H318V604Q339 606 337 623H290Z','#ffcc55','#af7752',3)+box(287,575,33,10,4,'#ffedaa','#af7752')+'</g>').join('')+
    e(187,639,128,12,'#e4ac81')
  const park = box(0,0,375,667,0,'#abe2f6')+e(283,93,33,33,'#fff3b2')+
    [16,76,301,359].map((x,i)=>`<g transform="translate(${x} ${135+i%2*41})">`+box(-6,90,12,130,4,'#a38e83')+p('M0 0L-52 117Q-35 124 -28 119L-67 174Q0 192 67 174L28 119Q35 124 52 117Z','#85cbbc','#6caea8',3)+p('M0 0L-29 65Q-12 75 0 61Q14 74 29 65Z','white','none')+'</g>').join('')+
    p('M0 312Q102 270 236 317T390 312V667H0Z','#f8fdff','none')+snow+e(187,424,73,8,'#d8edf7')+
    e(292,408,45,6,'#d8edf7')+e(292,378,35,32,'white',ink,3)+e(292,332,28,26,'white',ink,3)+
    box(262,345,60,12,6,'#ff8774',ink)+e(281,327,3,4,ink)+e(300,327,3,4,ink)+p('M292 332L274 338L293 339Z','#ff994c',ink,2)+
    p('M268 314L272 293H308L313 314Z','#7acbc6',ink,3)+e(292,373,4,4,ink)+e(292,389,4,4,ink)
  const art = {'botan/bg':svg(375,667,hall,3),'botan/bg_goal':svg(375,667,park,3),
    'botan/botan':svg(50,50,e(25,25,23,23,'#eda252',ink,3)+e(25,23,20,20,'#ffda87')+e(25,25,16,16,'#ffc56a','#ce803d',2)+
      [19,31].map(x=>e(x,19,3.6,3.6,'#593d38')+e(x,31,3.6,3.6,'#593d38')).join('')+p('M10 14Q14 8 21 7','none',cream,3)),
    'botan/ana':svg(50,24,'<rect x="2" y="3" width="46" height="18" rx="9" fill="#fff0cb" stroke-dasharray="3 3"/>'+box(5,7,40,10,5,ink),2)}
  function child(id,coat,shade,hair,skin,trim,closed,party) {
    const curls = id==='ao'
    const locks = id==='ki' ? pair(e(48,79,31,33,hair,ink,5)+e(67,63,11,13,trim,ink)) :
      curls ? '' : box(48,43,204,119,32,hair,ink)
    const face = locks+e(150,81,102,77,hair,ink,5)+
      pair(e(60,110,16,17,skin,ink,5))+e(150,102,89,66,skin,ink,5)+
      (curls ? Array.from({length:7},(_,i)=>e(66+i*28,60-33*Math.sin(i*Math.PI/6),21,21,hair,ink,5)).join('')+e(150,45,82,24,hair) :
      p('M58 92Q46 7 150 7Q249 7 242 92Q207 81 189 47Q180 66 151 71L154 55Q123 78 89 72L93 60Q78 84 58 92Z',hair))+
      pair(e(108,104,10,12,ink)+e(105,100,3,3,'white')+e(89,128,15,9,curls?'#ef806b':'#ff9991')+
      p(closed?'M97 81Q106 75 116 80':'M97 84Q110 83 116 75','none',ink,4))+
      (closed?p('M128 126Q150 132 172 126Q169 149 150 149Q131 149 128 126Z','#ff7978'):p('M135 132Q150 146 165 132'))
    const arm = p('M87 176Q37 178 10 329L58 344L95 253Z',coat)+
      p('M16 331Q0 361 21 372Q42 382 49 357Q67 352 54 336Z',trim)+p('M12 315L62 329L57 349L7 335Z',shade)
    const wave = p('M211 175Q243 171 260 129L295 147Q282 241 222 256Z',coat)+
      p('M259 143Q233 118 249 112L258 115Q264 82 287 95Q305 105 290 149Z',trim)+p('M254 125L296 141L291 162L246 145Z',shade)
    const body = pair(box(78,427,59,64,12,'#526483',ink)+p('M77 470H137V499Q102 509 56 500Q52 475 77 470Z',trim)+p('M58 490Q92 496 136 490','none',ink,4))+
      arm+(party?wave:'<g transform="translate(300 0) scale(-1 1)">'+arm+'</g>')+
      p('M53 449Q55 304 64 215Q68 167 124 159H176Q232 167 236 215Q245 304 247 449Q150 466 53 449Z',coat)+
      p('M57 431Q150 446 243 431','none',shade,9)+
      (closed?p('M150 184V456','none',ink,4):
      p('M101 181V454.8Q150 459.2 199 454.8V181Z',cream)+
      [220,278,336,394,434].map(y=>p(`M130 ${y}q10 -10 20 0t20 0`,'none','#edb77c',5)).join(''))+
      pair(p('M76 167Q95 148 150 161Q140 196 100 201Q81 193 76 167Z',shade))+face
    if(!party) return svg(300,510,body)
    const winter = p('M173 174L214 170L237 242L204 253Z',trim)+box(62,149,176,41,19,trim,ink)+
      p('M88 151L95 187M112 152L119 188M188 151L195 187','none',cream,8)+
      p('M48 64Q57 -12 150 -12Q243 -12 252 64Z',coat)+e(150,-16,22,20,cream,ink,5)+box(40,43,220,35,16,trim,ink)+
      [219,277,335,393].map(y=>e(150,y,20,20,'#ffcf78',ink,5)+pair(e(144,y,4,5,ink))).join('')
    return svg(170,220,'<g transform="translate(26.5 18) scale(.39)">'+body+winter+'</g>')
  }
  for(const palette of [
    ['aka','#fa625d','#ce414c','#34354a','#ffdbb7','#ffabb0'],
    ['ao','#519efa','#306ac6','#493036','#c98357','#7de1d4'],
    ['ki','#ffcf42','#ef932e','#874b34','#ffce9e','#ff9164']
  ]) {
    const key='botan/'+palette[0]
    art[key]=child(...palette,false,false)
    art[key+'_m']=child(...palette,true,false)
    art[key+'_a']=child(...palette,true,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()
