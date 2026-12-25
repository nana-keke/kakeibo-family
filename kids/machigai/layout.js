window.LAYOUT = {
  // 上下2枚の絵。中の座標は 315x300。縦長の画面では x=34〜341 しか見えないので、その内側に収める
  e:[{x:40,y:72},{x:40,y:366}], eW:295, eH:281, nW:315, nH:300,
  shirushi:{y:37,w:34,aida:44}, // 見つけた数の丸（中心の y・幅・間隔）
  dan:[1,2,3],                  // 1問目・2問目・3問目の違いの数
  fuda:[{x:187.5,y:112},{x:187.5,y:288},{x:187.5,y:464}], fudaW:290, fudaH:162, fudaY:-84,
  goal:[{x:84,y:420,w:92},{x:187,y:420,w:120},{x:290,y:420,w:92}],
  // 場面。増やす時は1行足す。bgX・bgY は背景（375x667）の置き場所、waku は [物の組, x, 底のy, 幅]
  basho:[
    {id:'heya', bg:'souji/bg', bgX:-30, bgY:-95, waku:[['neko',50,206,80],['mono',130,208,58],['mono',205,208,58],['mono',275,208,58],['mono',45,288,58],['mono',120,288,58],['mono',195,288,58],['mono',270,288,58]],
     kumi:{neko:['nekojara/mike','nekojara/kuro','nekojara/tora'], mono:['katazuke/aka_kuruma','katazuke/aka_tsumiki','katazuke/aka_ringo','katazuke/ki_ahiru','katazuke/ki_hoshi','katazuke/ki_bus','katazuke/ki_banana','katazuke/ao_ball','katazuke/ao_densha','katazuke/ao_robot','present/nuigurumi','present/hikouki']}},
    {id:'hara', bg:'ice/bg', bgX:-30, bgY:-150, waku:[['sora',185,92,58],['ko',105,198,68],['ko',185,198,68],['mono',268,198,64],['mono',42,288,62],['ko',118,292,68],['kudamono',194,288,46],['ko',268,292,68]],
     kumi:{sora:['fusen/f_hoshi','fusen/f_hana','fusen/f_usagi','fusen/f_kuma','fusen/f_kuruma','fusen/f_sakana'], ko:['kakurenbo/usagi','kakurenbo/kitsune','kakurenbo/kuma','kakurenbo/risu','kakurenbo/neko','kakurenbo/tanuki','kakurenbo/buta','kakurenbo/hiyoko'], mono:['kakurenbo/m_kinoko','kakurenbo/m_hana','kakurenbo/m_shigemi','kakurenbo/m_iwa'], kudamono:['kudamono/ringo','kudamono/mikan','kudamono/momo']}},
    {id:'umi', bg:'tsuri/bg', bgX:-30, bgY:-355, waku:[['uo',55,92,78],['uo',157,80,78],['uo',258,96,78],['uo',62,182,78],['uo',160,178,78],['uo',256,186,78],['soko',95,282,58],['soko',175,284,54],['soko',255,280,54]],
     kumi:{uo:['tsuri/m_kame','tsuri/m_aka','tsuri/m_ao','tsuri/m_fugu','tsuri/m_tako','tsuri/m_ika','tsuri/m_naga'], soko:['tsuri/m_kani','jishaku/x_kai','jishaku/x_hitode','jishaku/hako']}},
  ],
  // check_chigai.py で測って、はっきり違って見えた物だけ
  iro:{"nekojara/tora": 180, "katazuke/aka_kuruma": 140, "katazuke/aka_tsumiki": 180, "katazuke/aka_ringo": 180, "katazuke/ki_ahiru": 180, "katazuke/ki_hoshi": 180, "katazuke/ki_bus": 140, "katazuke/ki_banana": 140, "katazuke/ao_ball": 180, "katazuke/ao_densha": 180, "katazuke/ao_robot": 180, "present/nuigurumi": 180, "fusen/f_hoshi": 140, "fusen/f_hana": 180, "fusen/f_usagi": 180, "fusen/f_kuma": 140, "fusen/f_kuruma": 180, "fusen/f_sakana": 180, "kakurenbo/kitsune": 140, "kakurenbo/kuma": 180, "kakurenbo/risu": 180, "kakurenbo/neko": 180, "kakurenbo/tanuki": 180, "kakurenbo/buta": 180, "kakurenbo/hiyoko": 180, "kakurenbo/m_kinoko": 140, "kakurenbo/m_hana": 180, "kakurenbo/m_shigemi": 180, "kudamono/ringo": 180, "kudamono/mikan": 180, "kudamono/momo": 180, "tsuri/m_kame": 180, "tsuri/m_aka": 180, "tsuri/m_ao": 180, "tsuri/m_fugu": 140, "tsuri/m_tako": 180, "tsuri/m_naga": 140, "tsuri/m_kani": 140, "jishaku/x_kai": 180, "jishaku/x_hitode": 180, "jishaku/hako": 180},
  muki:["nekojara/mike", "nekojara/kuro", "nekojara/tora", "katazuke/ki_ahiru", "katazuke/ki_banana", "present/hikouki", "fusen/f_sakana", "kakurenbo/m_hana", "tsuri/m_kame", "tsuri/m_aka", "tsuri/m_ao", "tsuri/m_fugu", "tsuri/m_tako", "tsuri/m_ika", "tsuri/m_naga", "tsuri/m_kani"],
  niteru:["kakurenbo/kitsune,kakurenbo/risu", "kakurenbo/kitsune,kakurenbo/neko", "kakurenbo/kuma,kakurenbo/risu", "kakurenbo/kuma,kakurenbo/tanuki", "kakurenbo/risu,kakurenbo/tanuki", "kakurenbo/neko,kakurenbo/risu", "kakurenbo/buta,kakurenbo/neko", "kakurenbo/hiyoko,kakurenbo/kitsune", "kakurenbo/hiyoko,kakurenbo/neko"]
}
// 種から1問作る。mono は上の絵の物、chigai は下の絵だけの違い {i:物の番号, do:'kesu'|'kaeru'|'iro'|'muki', id, deg}
window.MONDAI = (seed, b, n) => {
  const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
  const {waku,kumi} = LAYOUT.basho[b], {iro,muki,niteru} = LAYOUT, pick = a => a.splice(Math.floor(rnd()*a.length),1)[0]
  const nokori = Object.fromEntries(Object.entries(kumi).map(([k,v]) => [k,[...v]]))
  const mono = waku.map(([k,x,y,w]) => ({id:pick(nokori[k]),x,y,w})), ban = mono.map((_,i) => i), kinds = ['kesu','kaeru','iro','muki']
  const chigai = []
  while (chigai.length < n) {
    const i = pick(ban), {id} = mono[i], kae = nokori[waku[i][0]].filter(j => !niteru.includes([id,j].sort().join()))
    // 同じ種類の違いが続かないよう、まだ使っていない種類から選ぶ
    const ok = kinds.filter(d => d==='kesu' || d==='kaeru' && kae.length || d==='iro' && iro[id] || d==='muki' && muki.includes(id))
    if (!ok.length) continue
    const d = pick(ok); kinds.splice(kinds.indexOf(d),1)
    chigai.push(d==='kaeru' ? {i,do:d,id:pick(kae)} : d==='iro' ? {i,do:d,deg:iro[id]} : {i,do:d})
  }
  return {mono,chigai}
}
