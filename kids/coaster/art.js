(() => {
  const ink = '#293953'
  const art = {}
  function svg(w,h,body) {
    return `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  }
  const oval = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`
  const path = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const pair = body => body + `<g transform="translate(56 0) scale(-1 1)">${body}</g>`
  for (const [id,color] of Object.entries({usagi:'#fff6ef',kuma:'#ffbf68',penguin:'#659ace',saru:'#bc7951'})) {
    const rabbit=id==='usagi', bird=id==='penguin', monkey=id==='saru'
    const ears = bird?'':pair(rabbit?
      oval(18,13,6,11,color)+`<g stroke="none">${oval(18,12,2.6,6,'#ffabb1')}</g>`:
      oval(monkey?10:13,monkey?26:15,8,8,color)+`<g stroke="none">${oval(monkey?10:13,monkey?26:15,4,4,'#f59980')}</g>`)
    const head = ears+oval(28,28,monkey?20:22,17,color)+
      `<g stroke="none">`+(bird||monkey?pair(oval(22,29,12,13,monkey?'#ffe0ae':'white')):'')+
      pair(oval(20,26,2.8,3.6,ink)+oval(19,25,0.9,1,'white')+oval(14,32,4,2.6,'#ff928e'))+'</g>'
    const face = wide => head + (wide?path('M22 32Q28 30 34 32C34 43 22 43 22 32Z','#963e48')+
      '<g stroke="none">'+oval(28,37,3,1.6,'#ff9391')+'</g>':path('M23 33Q28 39 33 33'))+
      (bird?oval(28,31,5,2.4,'#ffba36'):rabbit?'':oval(28,30,2,1.3,ink))
    const torso = oval(28,50,14,11,color)
    const raised = pair(path('M18 48Q3 35 3 44Q3 50 17 54',color))
    const bar = path('M6 47H50V52H6Z','#a4c5d9')+pair(oval(14,47,5,5,color))
    art['coaster/'+id]=svg(56,56,path('M15 54V46H41V54Z',color)+face(false)+bar)
    art['coaster/'+id+'_w']=svg(56,56,raised+path('M15 54V46H41V54Z',color)+face(true))
    art['coaster/'+id+'_a']=svg(120,140,`<g transform="translate(4 5) scale(2)" stroke-width="2">${raised+pair(oval(20,61,6,4.5,color))+torso+oval(28,51,9,7,'#fff4da')+face(true)}</g>`)
  }
  ;['#ff6556','#ffcb43','#53baff'].forEach((color,i)=>{
    const wheel=x=>oval(x,31,7,7,ink)+oval(x,31,3,3,'white')
    art['coaster/kuruma'+i]=svg(64,40,wheel(16)+wheel(48)+
      path('M3 5Q3 2 7 2H56Q62 2 62 10L60 20Q59 29 49 29H16Q6 29 5 20Z',color)+
      path('M9 8H30','none').replace('<path','<path stroke="#fff6cf" stroke-width="4"')+
      (i?oval(32,18,5,5,'#fff8cf'):oval(39,13,1.4,2,ink)+oval(54,13,1.4,2,ink)+path('M42 19Q47 25 52 19')))
  })
  function park(goal) {
    let scene='<g stroke="none">'+path('M0 0H375V667H0Z','#abebff')+path('M0 310Q185 390 375 310V667H0Z','#cdf4ff')
    for(const [x,y] of [[53,123],[297,78],[174,210],[335,365],[32,411]]) {
      scene+=oval(x,y,50,11,'white')+oval(x-15,y-9,20,15,'white')+oval(x+9,y-13,18,20,'white')
    }
    scene+=path('M0 563Q78 523 186 566Q304 516 375 554V667H0Z','#99dfb6')+'</g>'
    const floor=goal?377:590
    scene+=`<g transform="translate(0 ${floor})" stroke="#88bdcf" stroke-width="3">`
    scene+=oval(80,-62,54,54,'none')+path('M55 0L80 -62L105 0')
    for(let i=0;i<10;i++){
      const x=80+54*Math.cos(i*Math.PI/5),y=-62+54*Math.sin(i*Math.PI/5)
      scene+=`<g stroke-width="1.5">${path('M80 -62L'+x+' '+y)+oval(x,y,7,6,i%2?'#ffbeb1':'#ffe694')}</g>`
    }
    scene+=oval(80,-62,9,9,'#ffe489')+path('M250 -6H350M300 -80V-6M265 -48V-6M335 -48V-6')+
      path('M241 -46L300 -83L359 -46Z','#ffb6ae')+path('M276 -46L300 -83L324 -46Z','#fff4c7')+oval(300,-85,6,6,'#ffdb80')
    for(const x of [16,158,213,365])scene+=path(`M${x} 4v-29`)+oval(x,-34,19,28,'#7ed6af')
    scene+='</g><g stroke="none">'+path(`M0 ${floor}h375V667H0Z`,'#b5ec91')+
      path(`M143 ${floor}H232L490 667H-115Z`,'#ffe5ad')
    if(goal)for(const x of [83,187,291])scene+=oval(x,421,x===187?51:40,8,'#eac995')
    return svg(375,667,scene+'</g>')
  }
  art['coaster/bg']=park(false)
  art['coaster/bg_goal']=park(true)
  window.ART = Object.assign(window.ART || {},art)
})()
