(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,w=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const fill = (d,c) => p(d,c,'none')
  const line = (d,c,w) => p(d,'none',c,w)
  const flower = (x,y,k,c) => at(x,y,k,fill('M-4-5C-5-13 5-13 4-5C13-8 13 3 6 3C11 11 1 13 0 6C-3 13-11 9-6 3C-14 2-11-9-4-5',c)+e(0,0,3.6,3.6,'#ffb931'))
  const cloud = fill('M0 0C-19-1-12-22 4-19C8-46 47-47 50-21C62-29 76-21 76-12C97-14 97 0 83 0Z','#fffef0')
  const tree = e(0,0,36,7,'#72bd73')+
    p('M-12 0Q-6-21-10-76H9Q6-18 14 0Q1 5-12 0Z','#c88858','#73524a')+
    line('M-3-19L-4-42','#f8c284',4)+
    p('M-39-63C-70-66-69-106-48-115C-52-139-37-151-23-150C-9-179 35-166 36-139C63-132 62-111 56-102C80-69 49-46 27-53Q10-33-10-51Q-31-43-39-63Z','#42ac79','#357265')+
    fill('M-47-113Q-50-147-21-148C-5-177 32-160 35-137Q57-132 56-110Q46-80 20-87Q6-64-17-77Q-50-62-60-88Q-62-103-47-113','#80d96f')+
    line('M-35-122Q-32-136-17-136M-12-143Q-6-151 5-151','#ceef88',7)+
    fill('M-28-103q-15-20 2-11q13-13 10-3Z M19-118q-10-19 3-9q17-11 7 4Z','#4cb774')
  const bg = svg(375,667,
    fill('M0 0H375V667H0Z','#98e2ff')+
    fill('M0 147Q170 92 375 133V352H0Z','#c5f3ff')+
    at(-19,97,1.24,cloud)+at(255,125,1.35,cloud)+at(146,54,.65,cloud)+
    fill('M0 262Q75 203 135 246Q203 172 274 239Q340 201 375 223V340H0Z','#82d6a6')+
    fill('M0 305Q118 281 175 290Q299 232 375 266V667H0Z','#bde97e')+
    at(368,270,.74,tree)+at(64,307,1.04,tree)+
    fill('M0 336Q91 300 185 319T375 310V667H0Z','#d9f294')+
    fill('M0 399Q105 366 217 388T375 365V667H0Z','#b6e678')+
    fill('M0 491Q103 448 241 474T375 459V667H0Z','#a2df76')+
    fill('M0 594Q165 530 375 575V667H0Z','#87d37c')+
    [[38,321,1],[93,314,.7],[226,312,.8],[338,303,.8],[21,448,1],[123,453,.8],[248,459,1],[350,429,1],[57,549,1.4],[317,490,1.2],[25,635,1.7],[350,649,1.6]].map(([x,y,k],i)=>
      at(x,y,k,fill('M0 3Q-12 0-13-7Q-3-7 0 3Q4-8 13-8Q11 2 0 3','#60bb67')+flower(0,-7,.85,['#fffdf0','#ff93aa','#fff179'][i%3]))).join('')+
    [[18,356],[107,339],[239,354],[323,329],[75,467],[209,443],[308,462],[91,497],[278,545],[40,584],[332,591],[157,636]].map(([x,y])=>at(x,y,1,line('M-6-4l4 5m6 0 4-6','#81c962',3))).join(''))
  const kikai = svg(150,455,
    p('M10 77H140V451H10Z','#88d9e7',ink,4)+
    p('M20 96H130V435H20Z','#e2f8ff','#559bb8',2.5)+
    p('M6 450V440Q6 430 16 430H134Q144 430 144 440V450Z','#61c4cf')+
    line('M14 437H136','#b9f8ef',4)+
    p('M54 97H96L86 125V133H64V125Z','#a6c6dd',ink,4)+
    line('M67 108L71 122','#fff',5)+line('M65 125H85',ink,3)+
    p('M45 89H105V103Q105 111 97 111H53Q45 111 45 103Z','#ffce53')+
    p('M3 75V46Q3 2 48 2H102Q147 2 147 46V75Z','#ff859b',ink,4)+
    line('M14 39Q17 16 42 13M51 13H56','#ffd7d7',6)+
    p('M3 67H147V84Q147 99 132 99Q118 99 118 85Q118 99 104 99Q89 99 89 85Q89 99 75 99Q61 99 61 85Q61 99 46 99Q32 99 32 85Q32 99 18 99Q3 99 3 84Z','#fff6dc',ink,4)+
    [32,89].map(x=>at(x,0,1,p('M0 67H29V85C29 104 0 104 0 85Z','#ff637d'))).join('')+
    e(75,36,29,29,'#fff5d7',ink)+
    p('M64 39L75 58L86 39Z','#ffbc52')+
    p('M64 42C55 42 55 32 62 31Q59 24 68 22Q76 20 73 14Q86 15 85 26Q92 27 89 33C97 41 86 43 82 42Z','#fff')+
    line('M62 31Q72 32 78 29M85 26L81 27','#ee917e',2.6)+
    [28,122].map(x=>e(x,45,9,9,'#9ff1de',ink)+e(x-2,42,3,3,'white')).join(''))
  // 筒の口はカウンター上端より33px上にある。
  const counter = body => svg(375,157,body).replace('<svg ', '<svg style="overflow:visible" ')
  const dai = counter(
    fill('M0 0H375V157H0Z','#e99a55')+
    line('M0 96H375M34 49V96M319 96V157','#bf7043',3)+
    line('M0 101H375M0 56H375','#ffc780',4)+
    p('M-5 1.5H380V44H-5Z','#ffd694')+
    fill('M0 30H375V42H0Z','#f7b961')+
    line('M10 9H102M278 9H365M18 72H80M300 123H368M54 136H111','#ffe3a3',5)+
    e(187,11,55,8,'#e8a659')+
    e(187,-33,32,7,'#b6fff2',ink)+e(187,-33,23,4,'#39738a'))
  const dai_mae = counter(
    p('M158-33L165 2H209L216-33H210a23 4 0 0 1-46 0Z','#66d4ce')+
    line('M166-25L170-7','#cffff5',4)+
    p('M155-33a32 7 0 0 0 64 0h-9a23 4 0 0 1-46 0Z','#b6fff2')+
    at(187,0,1,p('M-46 11Q-45 1-33 1H33Q45 1 46 11Q0 19-46 11Z','#66d4ce')+line('M-29 7H26','#dffff5',3)))
  const cone = svg(80,100,
    p('M3 11L37 96Q40 101 43 96L77 11Z','#f7b34e')+
    fill('M54 17L40 94L74 14Z','#e89139')+
    line('M11 24L53 66M25 20L58 53M42 20L63 41M59 20L68 29M21 48L48 75M69 24L27 66M55 20L22 53M38 20L17 41M21 20L12 29M59 48L32 75','#c77932',2.6)+
    p('M2 9V17C2 30 78 30 78 17V9Z','#ffda7d')+
    e(40,9,38,7.3,'#c48043',ink)+line('M10 10Q39 3 69 10','#995933',3))
  const top = b => svg(60,60,b,3.4)
  const cherry = top(line('M30 33Q44 14 31 3',ink,5)+
    p('M36 15Q43 1 57 7Q55 23 36 15Z','#71ce65')+
    p('M30 25C53 15 60 53 31 58C4 57 5 18 30 25Z','#ff4564')+
    line('M18 38Q18 32 24 32','#fff',4))
  const hoshi = top(p('M25 8Q30-3 35 8L41 19L54 21Q62 23 55 31L46 40L48 52Q49 61 39 56L30 52L20 56Q10 60 12 50L14 40L5 31Q-2 23 7 21L19 19Z','#ec9436')+
    fill('M30 6L39 23L55 25L42 37L44 52L30 45L16 52L18 37L5 25L22 23Z','#ffdb63')+
    line('M25 25L30 15M15 28L19 27','#fff8c8',4)+e(28,35,2,2,'#d98933')+e(36,30,2,2,'#d98933'))
  const ichigo = top(p('M30 12C63 9 53 43 36 56Q30 60 24 56C7 43-3 9 30 12Z','#ff5268')+
    p('M29 10Q16 2 10 10L19 16L13 23Q23 24 30 18Q38 26 48 22L41 15L50 9Q41 3 33 10L32 3H27Z','#79d765')+
    line('M18 31v2M30 27v2M42 31v2M25 41v2M35 41v2','#fff4b0',3.4))
  const choco = top(p('M21 53L36 5Q37 1 42 3L51 6Q55 7 53 12L37 58Z','#754132')+
    line('M36 15L48 22M32 28L44 35M28 41L40 48','#ffd8a4',5))
  const art = {'ice/bg':bg,'ice/kikai':kikai,'ice/dai':dai,'ice/dai_mae':dai_mae,'ice/cone':cone,
    'ice/t_cherry':cherry,'ice/t_hoshi':hoshi,'ice/t_ichigo':ichigo,'ice/t_choco':choco}
  const animals = {
    raion:['#ffcb57','#fff0b2','#48c9bd'],
    usagi:['#fff9ed','#ffabb7','#ff8197'],
    penguin:['#426490','#fffdf1','#ffbe45'],
    kuma:['#bd784f','#ffe1a7','#82d674'],
    zou:['#90c9ef','#ffb4bd','#ff9564']
  }
  function animal(id,held,surprised=false) {
    const [fur,light,shirt] = animals[id]
    const bird = id==='penguin', bunny = id==='usagi', big = id==='zou'
    const paw = bird?'#ffb638':fur
    const pair = b => b+`<g transform="translate(100 0) scale(-1 1)">${b}</g>`
    const ears = {
      raion:p('M16 43Q5 20 29 21Q38 1 53 15Q74 1 80 24Q104 23 93 46Q111 61 93 73Q99 96 75 94Q63 111 50 99Q30 111 23 94Q1 96 8 76Q-6 62 9 51Z','#ec773b',ink,4)+
        pair(e(24,40,11,12,fur,ink)+e(24,41,5,6,'#ef9362')),
      usagi:pair(p('M24 54C9 33 13 4 25 3C38 1 43 29 41 51Z',fur,ink,4)+e(29,28,6,17,light)),
      penguin:p('M42 28Q25 9 47 17Q59 1 60 23Z',fur),
      kuma:pair(e(21,34,16,16,fur,ink)+e(21,34,8,8,light)),
      zou:pair(e(21,58,19,28,fur,ink)+e(21,59,12,19,light))
    }[id]
    const head = bunny?'M13 72C13 28 87 28 87 72C87 106 13 106 13 72Z':
      big?'M20 63C13 12 87 12 80 63C80 102 20 102 20 63Z':
      id==='raion'?'M17 66C17 22 83 22 83 66C83 100 17 100 17 66Z':
      'M9 63C9 8 91 8 91 63C91 107 9 107 9 63Z'
    const eyes = pair(surprised?
      line('M29 46Q34 41 39 44',ink,3.2)+e(35,58,9,9,'white',ink)+e(35,58,3.6,3.6,ink):
      held?line('M27 62Q33 51 39 62',ink,4.6):
      e(34,59,5,7,ink)+e(35,56,1.9,2,'white'))
    const smile = p('M41 74Q50 78 59 74Q58 85 50 85Q42 85 41 74Z','#fa7386')
    const gasp = x => e(x,80,5.5,6,ink)+e(x,82,3.6,2.5,'#ff8697')
    const face = surprised?(
      bird?e(50,77,10,10,'#ffba38',ink)+at(0,-3,1,gasp(50)):
      big?gasp(42)+p('M50 69C48 91 65 101 76 82Q78 76 70 75Q66 75 64 80Q61 80 61 69',fur)+
        line('M52 73H56M53 79H57','#527ea5',2.5):
      (bunny?'':pair(e(43,75,12,11,light)))+gasp(50)+
      p('M45 68Q50 65 55 68Q55 71 50 72Q45 71 45 68Z',bunny?'#ff8897':ink)
    ):bird?p('M38 68Q50 60 62 68Q51 86 38 68Z','#ffba38')+line('M42 70H58',ink,2.5):
      big? p('M41 71Q35 80 46 83Q56 83 58 76','#fc8191')+
        p('M44 69C42 92 54 105 72 89Q77 83 69 79Q65 77 62 82Q55 85 57 69',fur)+line('M46 73H52M47 79H52','#527ea5',2.5):
      (bunny?'':pair(e(43,73,12,11,light)))+smile+
      p('M44 67Q50 64 56 67Q56 71 50 73Q44 71 44 67Z',bunny?'#ff8897':ink)
    return svg(120,150,
      e(53,143,46,7,'#54984955')+
      pair(e(33,138,15,10,paw,ink))+
      p('M28 87Q50 76 72 87Q87 111 78 132Q50 142 22 132Q13 111 28 87Z',shirt,ink,4)+
      line('M23 123Q50 132 77 123','#fff6cd',6)+
      (held?p('M70 101Q79 102 93 89Q102 83 109 92Q115 106 77 119Z',fur,ink,4):'')+
      ears+p(head,fur,ink,4)+
      (bird?fill('M15 65Q17 30 50 47Q83 30 85 65C85 100 15 100 15 65Z',light):'')+
      pair(e(big?30:25,70,big?7:8,4.8,'#ff9293'))+eyes+face+
      (held?
        (surprised?
          p('M33 105Q32 95 28 88C36 74 17 69 11 81Q6 90 15 105Q23 116 33 105Z',fur,ink,4)+
          line('M28 88Q24 86 22 88',ink,2.5):
          p('M22 99Q7 106 13 123Q19 134 30 124L34 113',fur,ink,4))+
        e(104,94,13,12,fur,ink)+line('M108 97L115 95',ink,2.5):
        pair(p('M24 99C8 100 13 123 32 121C54 118 47 94 33 99L29 102',fur,ink,4))),4)
  }
  for (const id of Object.keys(animals)) {
    art['ice/'+id] = animal(id,false)
    art['ice/'+id+'_a'] = animal(id,true)
    art['ice/'+id+'_b'] = animal(id,true,true)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()
