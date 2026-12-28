(() => {
  const ink='#293953', cream='#fff8df', white='#fffefa'
  const svg=(w,h,body,line=4)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p=(d,f='none',s=ink)=>`<path d="${d}" fill="${f}" stroke="${s}"/>`
  const e=(x,y,a,b,f,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}"/>`
  const mirror=body=>body+`<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const room=(y,shadow)=>svg(375,667,`
    <g stroke="none" fill="#fff2cf">
    <rect width="375" height="667"/>
    <rect x="32" y="22" width="311" height="232" rx="23" fill="#ffdcaa"/>
    <rect x="41" y="31" width="293" height="212" rx="16" fill="#ceeff6"/>
    ${e(256,102,55,55,'#fff7be')}${e(256,102,41,41,'#ffe18a')}
    ${p('M54 109Q53 91 77 92C85 59 127 66 130 93Q159 91 159 109Z',white,'none')}
    ${p('M41 195Q120 121 222 203Q285 149 334 173V230Q334 243 320 243H55Q41 243 41 230Z','#cce6bc','none')}
    <rect x="180" y="30" width="12" height="215" fill="#fff9e8"/>
    <rect y="${y}" width="375" height="380" fill="#ffd49a"/>
    <rect y="${y}" width="375" height="10" fill="#ffb978"/>
    ${[46,143,270].map(d=>`<rect y="${y+d}" width="375" height="3" fill="#fac58c"/>`).join('')}
    ${e(187,shadow,shadow===585?103:48,shadow===585?16:7,'#edb67e')}
    </g>`)
  function child(id,happy){
    const fur={inu:'#ffce85',tora:'#ffbb4e',neko:'#ffe6cc',panda:white}[id]
    const dark={inu:'#ad6042',tora:'#884435',neko:'#ee9064',panda:ink}[id]
    const ear=id==='inu'?p('M39 25Q22 4 12 26C-6 64 13 83 30 62Z',dark):
      id==='neko'?p('M13 49L14 12Q15 4 22 9L48 28Z',fur)+p('M21 34L21 18L36 30Z','#ffa59a','none'):
      e(26,26,18,18,dark,ink)+e(26,26,10,10,'#ffafa0')
    const marks=id==='tora'?p('M45 18Q48 42 53 17L57 16Q60 51 64 16L69 17Q72 42 76 18Z',dark,'none'):
      id==='neko'?p('M17 40Q30 51 48 17Q28 20 17 40',dark,'none'):''
    const eye=(id==='panda'?e(39,58,14,17,ink)+e(40,57,8,10,white):'')+
      e(40,58,6,7,ink)+e(38,55,2.2,2.2,white)+e(28,73,9,5,'#ff9391')
    return svg(120,140,mirror(ear)+
      p('M25 85Q8 131 60 131Q112 131 95 85Z','#69ced1')+
      mirror(e(36,126,14,8,fur,ink))+
      e(60,60,50,44,fur,ink)+marks+
      e(60,80,24,19,cream)+mirror(eye)+e(60,70,5,3.5,ink)+
      (happy?p('M47 78Q60 81 73 78C72 101 48 101 47 78Z','#ff7980'):
      p('M50 80Q60 90 70 80'))+
      mirror(happy?p('M30 111C18 123 -6 83 8 78Q17 73 30 94',fur):
      e(29,108,12,12,fur,ink)),4)
  }
  const front='M16 60A104 50 0 0 0 224 60Q212 146 120 146Q28 146 16 60Z'
  const bowl=p(front,'#66cbd1')+p('M41 106Q120 155 199 106','none','#c0f4e9')
  function beans(cx,cy,rows,dx,dy){
    return rows.map((count,j)=>Array.from({length:count},(_,i)=>{
      const x=cx+(i-(count-1)/2)*dx, y=cy+(j-(rows.length-1)/2)*dy+(i%2?2:-1)
      return `<g transform="translate(${x} ${y}) rotate(${(i*31+j*17)%70-35})" stroke-width="2.4">
        ${p('M-12 1C-12 -12 10 -12 12 -3S4 11 -5 9Q-12 8 -12 1Z',['#f7ac43','#dc7933','#ee9037'][(i+j)%3],'#914821')}
        ${p('M-7 -2Q-5 -6 1 -5','none','#ffe6a0')}</g>`
    }).join('')).join('')
  }
  const foam='#fff9e7'
  const bubbles=(x,y)=>e(x,y,7,7,foam)+e(x+10,y-6,4,4,foam)+e(x-9,y+4,3,3,foam)+e(x-2,y-2,3,2,white)
  const rice=n=>svg(190,140,
    p('M62 33C49 23 71 19 61 7M96 26C84 15 103 14 97 4M128 32Q119 25 131 13','none',white)+
    e(95,77,87,33,'#f4ba98',ink)+
    p('M14 78Q10 65 26 62Q28 51 43 53Q48 41 62 45Q70 35 83 40Q95 33 105 40Q120 35 129 46Q145 41 151 55Q165 52 167 64Q181 65 176 82L154 113H36Z',white)+
    p('M35 72l5 -4M55 84l7 2M80 59l6 2M115 83l6 -3M145 70l5 3M91 93l6 -2','none','#e5dcc7')+
    (n?beans(95,52,[3,5,4],21,13)+bubbles(75,51)+bubbles(119,60):'')+
    p('M63 118V131Q95 141 127 131V118Z','#ea7454')+
    p('M8 77A87 33 0 0 0 182 77Q170 128 95 129Q20 128 8 77Z','#ff906a')+
    p('M36 107Q95 129 154 107','none',cream))
  const art={
    bg:room(300,585),bg_goal:room(390,427),
    hachi:svg(240,150,bowl),
    hachi_oku:svg(240,150,e(120,60,104,50,'#b3ece6',ink)+e(120,60,96,44,'#b76a31')),
    mame:svg(200,90,beans(100,45,[4,7,9,8,5],21,15)),
    awa:svg(200,90,p('M25 39Q57 5 122 22T165 61Q139 84 71 69T52 32Q91 11 143 42Q151 64 91 56T101 35','none',foam)+
      [[32,48],[62,26],[82,63],[123,24],[151,54],[110,46],[54,51]].map(a=>bubbles(...a)).join('')),
    katamari:svg(90,60,beans(45,30,[2,4,3],19,14)+bubbles(34,28)+bubbles(60,38)),
    hashi:svg(60,220,[false,true].map(right=>`<g transform="${right?'translate(60 0) scale(-1 1)':'translate(0 0)'}">
      ${p('M5 11Q5 2 18 6L27 211Q24 217 20 212Z','#ffcb70')}
      ${p('M5 11Q5 2 18 6L21 68L10 69Z','#fa6250')}
      ${p('M11 45L18 44M12 54L18 53','none',cream)}</g>`).join(''),3.4),
    gohan:rice(false),gohan_n:rice(true)
  }
  for(const id of ['inu','tora','neko','panda']){
    art[id]=child(id,false)
    art[id+'_a']=child(id,true)
  }
  window.ART = Object.assign(window.ART || {},Object.fromEntries(
    Object.entries(art).map(([id,value])=>['natto/'+id,value])))
})()
