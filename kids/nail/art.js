(() => {
  const ink='#293953', white='#fffaf3', pink='#ff8fb3', blue='#7fcff0', gold='#ffd257', lilac='#b393e6'
  const colors=[pink,blue,gold,lilac]
  const svg=(body,w,h,line=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path=(d,c='none',stroke=ink)=>`<path d="${d}" fill="${c}" stroke="${stroke}"/>`
  const oval=(x,y,a,b,c,stroke='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${stroke}"/>`
  const at=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
  const both=body=>body+`<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const glint=(x,y,s)=>at(x,y,s,path('M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10','#fff','none'))
  const flower=(c,edge)=>Array.from({length:5},(_,i)=>`<g transform="rotate(${i*72})">${oval(0,-9,7,9,c,edge)}</g>`).join('')+oval(0,0,6,6,gold,edge)
  function room(goal){
    const y=goal?411:270
    let body=`<g stroke="none"><rect width="375" height="667" fill="#ffe6e7"/>`
    for(let x=0;x<375;x+=50) body+=`<rect x="${x}" width="24" height="420" fill="#fff0ea"/>`
    body+='</g>'+oval(187,goal?228:166,goal?179:117,goal?206:148,'#fff5cf','#efc3ac')+
      oval(187,goal?228:166,goal?168:108,goal?195:139,'#d6f2f4','#ecd1b7')+
      path('M130 119L189 42H214L155 119ZM165 119L223 43L230 48L176 119Z','#effcfc','none')
    for(const x of [62,312]) body+=at(x,136,1.22,flower('#ffced6','none'))+at(x+(x<100?-23:23),179,.64,flower('#fffaf1','none'))
    body+=`<rect y="${y}" width="375" height="400" fill="#ffe2bd" stroke="none"/>`+
      path('M-5 '+y+'h385','none','#f3c8c6')
    if(goal) body+=oval(187,421,154,8,'#f0c897')
    else body+=oval(187,272,55,6,'#f0c897')+oval(187,577,104,6,'#f3cf9f')+
      [70,148,226,304].map(x=>oval(x,652,29,5,'#f0c897')).join('')
    return svg(body,375,667,3)
  }
  const art={'nail/bg':room(false),'nail/bg_goal':room(true)}
  function customer(id,fur,happy){
    const dark='#44445b', inner='#ffb1ba'
    let ears
    if(id==='usagi') ears=oval(39,34,13,31,fur,ink)+oval(39,32,6,21,inner)
    else if(id==='neko') ears=path('M13 63L16 28Q17 21 23 25L47 42',fur)+path('M21 48L22 33L34 42Z',inner,'none')
    else ears=oval(27,43,17,17,id==='panda'?dark:fur,ink)+oval(27,43,9,9,id==='panda'?'#82798c':inner)
    const foot=id==='panda'?dark:fur
    let body=both(ears)+oval(60,105,35,29,fur,ink)+oval(60,112,22,17,white)+both(oval(37,126,15,9,foot,ink))+
      path('M10 74C10 45 32 36 60 36S110 45 110 74Q110 104 60 104T10 74Z',fur)
    if(id==='neko') body+=path('M48 38Q51 56 57 38M63 38Q68 54 72 39','#e89851','none')+both(path('M20 79l-13 -2M21 85L9 89'))
    if(id==='panda') body+=both(oval(38,70,13,15,'#72677b'))
    body+=both(oval(29,84,9,5,'#ff9ca9')+oval(40,70,6.6,8,ink)+oval(38,67,2.6,2.8,'white')+oval(42,73,1,1,'white'))
    body+=oval(60,78,4,2.8,id==='usagi'?'#d96b81':ink)+
      (happy?path('M49 84Q60 87 71 84Q69 98 60 98T49 84Z','#ff8192'):path('M50 84Q54 91 60 84Q66 91 70 84'))
    const paw=oval(17,100,14,16,fur,ink)+oval(17,105,6,5,'#ffc4ba')+
      colors.map((c,i)=>oval(7+i*6.6,[97,91,91,97][i],2.9,4,c,'#594e70')).join('')
    body+=happy?both(`<g stroke-width="1.2">${paw}</g>`+glint(9,80,.75)+glint(27,94,.55)):both(oval(34,106,12,11,fur,ink)+path('M29 110v4M36 110v5'))
    return svg(body,120,140)
  }
  for(const [name,fur] of Object.entries({usagi:'#ffe3ed',neko:'#ffce91',kuma:'#e7ae7f',panda:'#fff9ec'})){
    art['nail/'+name]=customer(name,fur,false)
    art['nail/'+name+'_a']=customer(name,fur,true)
    art['nail/'+name+'_t']=svg(path('M70 282C70 248 13 250 15 165L21 56C22 6 84 6 85 55L87 111L89 40C90 -10 151 -10 153 39L155 100L157 39C159 -10 220 -10 221 40L223 111L225 55C226 6 288 6 289 56L295 165C297 250 240 248 240 282Q155 284 70 282Z',fur)+
      path('M76 159Q155 125 234 159','none','#ffffff')+oval(155,206,49,32,'#fff4ed')+
      [112,141,169,198].map((x,i)=>oval(x,i===0||i===3?183:168,11,13,'#fff4ed')).join(''),310,285,4)
  }
  art['nail/tsume']=svg(path('M8 40Q8 6 30 6T52 40V54Q52 70 30 70T8 54Z','#ffdee4')+
    '<path d="M18 30Q20 16 30 15" fill="none" stroke="#fff" stroke-width="5"/>',60,76)
  ;['p','b','k','m'].forEach((key,i)=>{
    art['nail/bin_'+key]=svg(path('M18 25H40V32Q55 35 55 49V60Q55 72 42 72H16Q3 72 3 60V49Q3 35 18 32Z','#fffafa')+
      path('M7 47Q16 42 29 46T51 46V60Q51 68 42 68H16Q7 68 7 60Z',colors[i],'none')+
      '<rect x="14" y="3" width="30" height="25" rx="6" fill="#605479"/>'+path('M21 9V21M13 51V58','none','white')+glint(36,55,.9),58,76)
  })
  art['nail/hake']=svg(path('M16 53H24V80H16Z','#ddd5ee')+path('M10 75Q20 70 30 75L33 94Q20 98 7 94Z','#ff8fb3')+
    '<rect x="3" y="3" width="34" height="55" rx="9" fill="#605479"/>'+path('M11 13V36','none','white'),40,100)
  const charms={
    hoshi:path('M20 2L26 13L38 15L29 24L31 37L20 31L9 37L11 24L2 15L14 13Z',gold),
    hana:at(20,20,1,flower('#ff9ecb','#884576')),
    heart:path('M20 37C-16 15 10 -7 20 10C30 -7 56 15 20 37Z','#ff587f'),
    ribon:path('M20 17Q1 -5 2 15V27Q2 39 20 24Q38 39 38 27V15Q39 -5 20 17Z',lilac)+oval(20,20,6,7,gold,ink)
  }
  for(const [name,body] of Object.entries(charms)) art['nail/'+name]=svg(body+glint(13,15,.67)+glint(31,8,.7),40,40,2.5)
  window.ART = Object.assign(window.ART || {},art)
})()

