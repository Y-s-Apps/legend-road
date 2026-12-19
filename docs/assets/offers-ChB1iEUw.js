import{P as E,u as I,h as c,i as z,$ as o,j as A,D as C,k as N,l as g,n as S}from"./index-gp1SBDqc.js";import{I as T,e,b as x}from"./cutil-DayOvaTs.js";function j({state:d,onJoin:w,onBack:L}){const i=d.me,O=E.find(s=>s.id===i.pos),m=I();m.innerHTML="";const b=c(`<section class="cv" aria-label="入団オファー">
    <header class="cv-head"><div><p class="when">入団オファー</p><p class="sub">${e(z(i))}・${O.id}・${i.age}歳・総合 ${i.ovr}</p></div>
      <button class="icon-btn" id="back" aria-label="選手作成にもどる">${T.back}</button></header>
    <div class="cv-body"><p class="muted" style="font-size:13px;line-height:1.6">3つのクラブからオファーが届きました。<wbr>入るクラブと背番号を選んでください。<wbr>いちばん下から、好きなクラブも選べます。</p></div>
  </section>`);m.append(b),o("#back",b).addEventListener("click",L);const f=o(".cv-body",b),$=(s,p)=>{const a=S(s.club);let t=s.nums[0];const n=c(`<article class="card offer${p?" own":""}">
      <div class="band" style="${x(s.club)}"><p class="nm">${e(a.name)}</p><div class="str"><p class="l">戦力</p><p class="v">${s.strength.toFixed(1)}</p></div></div>
      <div class="body">
        ${p?'<p class="tag lime" style="align-self:flex-start">自分で選んだクラブ</p>':""}
        <div class="line"><span class="k">出場の見込み</span><span class="v ${s.outlook==="start"?"lime":s.outlook==="hard"?"muted":""}">${g[s.outlook]}</span></div>
        <div class="line"><span class="k">戦い方</span><span class="v">${e(a.style)}・${e(a.formation)}</span></div>
        <div class="line"><span class="k">ホームタウン</span><span class="v">${e(a.hometown)}</span></div>
        <p class="muted" style="font-size:12px;margin-top:4px">空いている背番号</p>
        <div class="nums" role="radiogroup" aria-label="${e(a.short)}の背番号"></div>
        <button class="btn primary">${e(a.short)}に入団する<span>背番号 <b class="pick">${t}</b></span></button>
      </div></article>`),h=o(".nums",n);for(const l of s.nums){const k=c(`<button role="radio" aria-checked="${l===t}" aria-pressed="${l===t}">${l}</button>`);k.addEventListener("click",()=>{t=l,h.querySelectorAll("button").forEach(v=>{const y=+v.textContent===l;v.setAttribute("aria-pressed",y),v.setAttribute("aria-checked",y)}),o(".pick",n).textContent=l}),h.append(k)}return o(".btn.primary",n).addEventListener("click",()=>w(s.club,t)),n};for(const s of d.offers)f.append($(s));const u=c(`<article class="card pad any-club"><p style="font-size:15px;font-weight:900">ほかのクラブを選ぶ</p>
    <p class="muted" style="font-size:12.5px;line-height:1.6;margin-top:4px">オファーのないクラブにも入れます。<wbr>入団テストに合格した、という扱いです。<wbr>出場の見込みは、そのクラブの同じポジションの選手しだい。</p>
    <button class="btn" style="margin-top:10px">J1 の20クラブから選ぶ</button></article>`);let r=null;o(".btn",u).addEventListener("click",()=>{const s=c('<div class="club-list"></div>'),p=A("クラブを選ぶ",s);for(const a of[...C.clubs].sort((t,n)=>n.strength-t.strength)){const t=N(d,a.id),n=c(`<button class="club-pick"><span class="sw" style="${x(a.id)}"></span><span class="nm">${e(a.name)}</span><span class="ol ${t.outlook==="start"?"lime":t.outlook==="hard"?"muted":""}">${g[t.outlook]}</span><span class="st">${t.strength.toFixed(1)}</span></button>`);n.addEventListener("click",()=>{p(),r?.remove(),r=$(t,!0),u.before(r),r.scrollIntoView({behavior:"smooth",block:"start"})}),s.append(n)}}),f.append(u)}export{j as showOffers};
