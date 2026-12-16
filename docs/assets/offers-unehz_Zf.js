import{P as y,u as O,h as r,f as g,$ as c,d as x,e as L}from"./index-DzSQnRfM.js";import{I as w,e as a,b as E}from"./cutil-Mp6g5G5X.js";function C({state:p,onJoin:f,onBack:$}){const o=p.me,h=y.find(s=>s.id===o.pos),b=O();b.innerHTML="";const l=r(`<section class="cv" aria-label="入団オファー">
    <header class="cv-head"><div><p class="when">入団オファー</p><p class="sub">${a(g(o))}・${h.id}・${o.age}歳・総合 ${o.ovr}</p></div>
      <button class="icon-btn" id="back" aria-label="選手作成にもどる">${w.back}</button></header>
    <div class="cv-body"><p class="muted" style="font-size:13px;line-height:1.6">3つのクラブからオファーが届きました。<wbr>入るクラブと背番号を選んでください。</p></div>
  </section>`);b.append(l),c("#back",l).addEventListener("click",$);const k=c(".cv-body",l);for(const s of p.offers){const t=x(s.club);let e=s.nums[0];const i=r(`<article class="card offer">
      <div class="band" style="${E(s.club)}"><p class="nm">${a(t.name)}</p><div class="str"><p class="l">戦力</p><p class="v">${s.strength.toFixed(1)}</p></div></div>
      <div class="body">
        <div class="line"><span class="k">出場の見込み</span><span class="v ${s.outlook==="start"?"lime":s.outlook==="hard"?"muted":""}">${L[s.outlook]}</span></div>
        <div class="line"><span class="k">戦い方</span><span class="v">${a(t.style)}・${a(t.formation)}</span></div>
        <div class="line"><span class="k">ホームタウン</span><span class="v">${a(t.hometown)}</span></div>
        <p class="muted" style="font-size:12px;margin-top:4px">空いている背番号</p>
        <div class="nums" role="radiogroup" aria-label="${a(t.short)}の背番号"></div>
        <button class="btn primary">${a(t.short)}に入団する<span>背番号 <b class="pick">${e}</b></span></button>
      </div></article>`),u=c(".nums",i);for(const n of s.nums){const v=r(`<button role="radio" aria-checked="${n===e}" aria-pressed="${n===e}">${n}</button>`);v.addEventListener("click",()=>{e=n,u.querySelectorAll("button").forEach(d=>{const m=+d.textContent===n;d.setAttribute("aria-pressed",m),d.setAttribute("aria-checked",m)}),c(".pick",i).textContent=n}),u.append(v)}c(".btn.primary",i).addEventListener("click",()=>f(s.club,e)),k.append(i)}}export{C as showOffers};
