(() => {
  const ink='#293953', white='#fffdf2', red='#ff565d', blue='#348adf', gold='#ffce39'
  const svg=(w,h,body,line=3.7)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path=(d,c='none',s=ink,l='')=>`<path d="${d}" fill="${c}" stroke="${s}"${l?' stroke-width="'+l+'"':''}/>`
  const fill=(d,c)=>path(d,c,'none')
  const oval=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at=(x,y,body,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${body}</g>`
  const pair=body=>body+`<g transform="scale(-1 1)">${body}</g>`
  const star=fill('M0-10L3-3L10-3L5 2L6 9L0 6L-6 9L-5 2L-10-3L-3-3Z',white)
  const shadow=(x,y,w)=>`<g opacity=".23">${oval(x,y,w,5,'#844028')}</g>`
  const colors=[red,gold,'#52cfbf',white,'#ff9aaf','#89cfff']
  function park(win){
    const cloud=fill('M0 0C-19 0-15-21 0-20C5-48 41-47 46-22C64-29 75 0 56 0Z','#fffef2')
    let stands=''
    for(let j=0;j<4;j++) for(let i=-1;i<33;i++){
      const x=i*12+(j%2)*6, y=167+13*j-17*((x-188)/188)**2
      const n=i+37*j+5
      stands+=at(x,y+2*Math.sin(n*5),oval(0,4,6,6,colors[(n*n+3*j)%6])+oval(0,-1,5,5,colors[Math.floor(3+2.9*Math.sin(n*43))])+oval(-1,-2,1.7,1.4,'#fffee9'))
    }
    let flags='',paper=''
    for(let i=0;i<6;i++){
      const x=[18,60,101,274,315,357][i]
      flags+=at(x,153-16*((x-188)/188)**2,path('M0 5V-27','none','#507f9a',2)+fill('M1-27L21-20L1-13Z',colors[i%3]),.83)
    }
    if(win) for(let i=0;i<76;i++){
      const x=(i*149+31)%375,y=12+(i*83+i*i*7)%410
      if(y>261 && x>34 && x<341) continue
      paper+=at(x,y,i%7===0?star:fill('M-3-6H3Q5 0 2 6H-4Q-1 0-3-6',colors[i%6]),.7+i%4*.13,i*67)
    }
    return svg(375,667,
      fill('M0 0H375V667H0Z','#86defa')+
      fill('M0 114Q190 155 375 114V215H0Z','#b5efff')+
      at(-9,102,cloud,1.16)+at(296,94,cloud,1.4)+at(138,54,cloud,.66)+
      flags+path('M-5 137Q188 179 380 137V235H-5Z','#5593b8','#f7f6dc',6)+stands+
      path('M-5 199Q188 234 380 199V249H-5Z','#278b90','#ffdf68',5)+
      fill('M0 225Q188 259 375 225V667H0Z','#80d573')+
      fill('M0 232L92 238L0 316ZM158 240H186L154 370H49ZM249 240L295 235L375 322V389Z','#98df78')+
      fill('M-10 394Q211 174 385 376V680H-10Z','#d88a57')+
      fill('M-10 400Q211 180 385 382V680H-10Z','#f3b578')+
      fill('M-5 380L210 295L380 372V421L209 554L-5 424Z','#83cf68')+
      fill('M37 397L209 316L350 395L209 506Z','#94da73')+
      oval(215,333,64,20,'#ca8953')+oval(215,330,64,20,'#f2b577')+
      fill('M189 332H241L245 337H185Z',white)+
      path('M-8 431L205 602L385 434','none','#fff6dd',5)+
      path('M58 671V539H165V671M265 671V539H374V671','none','#ffdcab',4)+
      path('M173 570H237V594L205 615L173 594Z',white,'#b77449',3)+
      path('M19 492l9-2m263 154h12m14-120l7 1M144 465l10-1m114 45l6-2M13 625l13 1M330 482l7 1','none','#e29a60',4)+paper)
  }

  const fur={usagi:'#fffaf2',neko:'#ffb345',inu:'#efab66',saru:'#ba724d',kuma:'#b97648',panda:white}
  const hats={usagi:red,neko:'#18b79d',inu:blue,saru:'#9866da',kuma:blue,panda:'#15b797'}
  // 顔の原点は両目の中央。耳と帽子を含めて向きをそろえる。
  function face(id,side=false,mood=''){
    const c=fur[id], cap=hats[id], dx=side?12:0
    let ears='',mark=''
    if(id==='usagi') ears=pair(path('M-32-21C-51-61-23-77-14-26Z',c)+fill('M-29-30Q-38-56-29-54Q-24-53-21-30Z','#ffa7ad'))
    if(id==='neko'){
      ears=pair(path('M-41-4L-40-37Q-39-43-33-39L-10-22Z',c)+fill('M-35-14L-35-32L-21-22Z','#ff8e80'))
      mark=pair(fill('M-40-7L-29-4L-40 0M-39 4L-29 7L-36 10','#dc783c'))
    }
    if(id==='inu') ears=pair(path('M-25-25C-48-31-62 14-43 17Q-30 18-25-25Z','#985538'))
    if(['saru','kuma','panda'].includes(id)){
      const monkey=id==='saru'
      ears=pair(oval(monkey?-39:-31,monkey?-4:-25,14,14,id==='panda'?ink:c,ink)+oval(monkey?-39:-31,monkey?-4:-25,7,7,id==='panda'?'#50617a':'#f49b78'))
    }
    if(id==='saru') mark=fill('M0-12C-22-30-41 3-26 17Q0 36 26 17C41 3 22-30 0-12Z','#ffdfa4')
    if(id==='panda') mark=pair(at(-16,0,oval(0,0,11,13,'#45526b'),1,26))
    if(id==='inu') mark=oval(-15,-2,13,15,'#a9653f')
    const eye=mood==='joy'?path('M-22 1Q-16-10-10 1','none',ink,4):
      (mood==='wow'?oval(-16,0,9,10,white,ink):'')+oval(-16,0,4.5,6.3,ink)+oval(-17,-2.6,1.65,1.8,'white')
    const smile=mood?path('M-10 12Q0 15 10 12C9 29-9 29-10 12Z','#963d49',ink,2.5)+fill('M-6 20Q0 16 6 20Q0 27-6 20','#ff8984'):
      path('M0 10Q4 19 11 13M0 10Q-3 18-9 14','none',ink,2.8)
    return ears+path('M-41 0C-41-24-23-33 0-33S41-24 41 0C41 39-41 39-41 0Z',c)+
      (id==='neko'?mark:at(dx,0,mark))+
      at(dx,0,pair(eye+oval(-23,9,6,3.8,'#ff8e8b'))+
        (['kuma','inu','neko'].includes(id)?oval(0,12,15,13,'#fff0cc'):'')+
        oval(0,7,id==='usagi'?3.6:5,3.3,id==='usagi'?'#ed716f':ink)+smile,side?.87:1)+
      path('M-35-18Q-34-43-3-44Q25-45 32-20Q0-13-35-18Z',cap)+
      path('M-22-25Q-19-34-11-36','none','#ffffff',2.6)+
      oval(-3,-44,5,2.5,cap,ink)+at(side?10:0,-31,star,.72)+
      (side?path('M-34-18Q11-27 48-21Q56-15 40-13Q3-16-34-18Z',cap):
        path('M-35-18Q0-26 35-18Q32-10 19-13Q0-16-19-13Q-32-10-35-18Z',cap))
  }
  function uniform(id){
    const c=hats[id]
    return pair(path('M-22-40L-30-11L-12-7L-2-34Z',white)+
      path('M-30-17L-13-14L-14-6H-32Z',c)+
      path('M-31-12Q-43-13-42-3Q-40 0-34 0H-13Q-9-4-14-12Z',c)+
      path('M-38-5H-15','none',white,2.6))+
      path('M-25-32Q-30-58-15-70H15Q30-58 25-32Q0-26-25-32Z',white)+
      path('M0-56V-36M-24-36Q0-31 24-36','none',c,5)+
      oval(13,-47,5,5,c)
  }
  const paw=(id,x,y)=>oval(x,y,10,10,fur[id],ink)
  const bat=path('M-7-6H24Q44-6 70-11C89-14 89 14 70 11Q44 6 24 6H-7Z','#ffbd54')+
    path('M37-3L72-6','none','#ffe69a',3)+path('M-6-6H21V6H-6Z','#e26b49')+
    path('M-8-8V8','none',ink,6)
  function batter(id,swing){
    const c=hats[id]
    return svg(170,170,shadow(81,163,53)+at(81,164,uniform(id),1.14)+
      at(80,68,face(id,true,swing?'joy':''),1.06,swing?5:-3)+
      (swing?
        path('M62 107Q72 106 94 112L115 99L125 112Q96 137 67 126Z',white)+
        at(101,119,bat,.97,-39)+paw(id,102,117)+paw(id,117,105):
        path('M68 105Q46 104 50 124Q59 137 88 122L83 107Z',white)+
        path('M57 110L63 127','none',c,5)+
        at(77,121,bat,1.29,-125)+paw(id,76,120)+paw(id,65,104)))
  }
  const cup=pair(path('M-18 5H-32Q-33 23-14 23','none',ink,8)+
    path('M-18 5H-32Q-33 23-14 23','none',gold,3.5))+
    path('M-23 0H23Q23 24 5 28V35H14V42H-14V35H-5V28Q-23 24-23 0Z',gold)+
    fill('M16 2H21Q20 24 2 26Q15 19 16 2','#f59423')+
    path('M-16 6Q-16 13-12 17','none','#fff9bc',4)+at(1,13,star,.84)
  function winner(id){
    return svg(130,150,shadow(65,144,47)+at(65,144,uniform(id))+
      at(65,59,face(id,false,'joy'),.91)+
      pairArms(id,65,99)+at(65,91,cup)+paw(id,35,110)+paw(id,95,110))
  }
  function pairArms(id,x,y){
    return at(x,y,pair(path('M-15-9Q-34-16-36 6L-20 13L-12 1',hats[id])))
  }
  function friend(id){
    return svg(120,140,shadow(60,134,48)+at(60,135,uniform(id))+
      at(60,95,pair(path('M-13-7L-41-23L-48-8L-25 9Z',hats[id])+paw(id,-47,-20)))+
      at(60,49,face(id,false,'joy'),.91,id==='panda'?-7:7))
  }
  function pitcher(mode){
    const glove=path('M-17 1Q-22-14-12-11Q-8-22-2-14Q5-21 9-12Q18-14 15-2Q24-4 17 8C6 29-15 18-17 1Z','#ce753e')+
      path('M-10-8L-7 1M-2-10L0-2M7-9L6-2M-8 10Q0 3 10 7','none','#844534',3)
    return svg(120,130,shadow(60,124,49)+at(60,124,uniform('kuma'))+
      (mode==='n'?path('M70 73Q91 69 102 81L94 95L72 92Z',blue):
        path('M70 77Q91 72 87 93L68 96Z',blue))+
      at(60,46,face('kuma',false,mode==='w'?'wow':''),.89,mode==='n'?7:0)+
      at(mode==='n'?25:43,mode==='n'?91:85,glove,.94,-16)+
      (mode==='n'?paw('kuma',95,85):paw('kuma',76,88))+
      (mode===''?at(74,85,baseball,.51):''))
  }
  const baseball=oval(0,0,18.5,18.5,'#fff',ink)+
    fill('M-16 6Q1 21 17-4Q15 12 4 16Q-10 20-16 6','#dceafa')+
    pair(path('M-12-13Q0 0-12 13M-12-8L-7-11M-9-3L-4-5M-9 3L-4 5M-12 8L-7 11','none','#ed4857',1.9))
  const players={}
  for(const id of ['usagi','neko','inu','saru']){
    players['batting/'+id]=batter(id,false)
    players['batting/'+id+'_s']=batter(id,true)
    players['batting/'+id+'_g']=winner(id)
  }
  window.ART = Object.assign(window.ART || {}, {
    ...players,
    'batting/bg':park(false),'batting/bg_goal':park(true),
    'batting/kuma':pitcher(''),'batting/kuma_n':pitcher('n'),'batting/kuma_w':pitcher('w'),
    'batting/ball':svg(40,40,at(20,20,baseball),2.5),
    'batting/ball_0':svg(40,40,oval(20,20,18,18,'#c5f2fb','#fffef0'),3),
    'batting/nakama_1':friend('panda'),'batting/nakama_2':friend('neko')
  })
})()
