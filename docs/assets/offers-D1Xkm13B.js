import{P as E,u as I,h as l,d as z,$ as o,e as A,D as C,g as N,i as g,j as S}from"./index-CE9wJYgA.js";import{I as T,e as n,b as x}from"./cutil-D7X7okZB.js";function j({state:d,onJoin:w,onBack:L}){const i=d.me,O=E.find(s=>s.id===i.pos),m=I();m.innerHTML="";const b=l(`<section class="cv" aria-label="入団オファー">
    <header class="cv-head"><div><p class="when">入団オファー</p><p class="sub">${n(z(i))}・${O.id}・${i.age}歳・総合 ${i.ovr}</p></div>
      <button class="icon-btn" id="back" aria-label="選手作成にもどる">${T.back}</button></header>
    <div class="cv-body"><p class="muted" style="font-size:13px;line-height:1.6">3つのクラブからオファーが届きました。<wbr>入るクラブと背番号を選んでください。<wbr>いちばん下から、好きなクラブも選べます。</p></div>
  </section>`);m.append(b),o("#back",b).addEventListener("click",L);const f=o(".cv-body",b),$=(s,p)=>{const a=S(s.club);let t=s.nums[0];const e=l(`<article class="card offer${p?" own":""}">
      <div class="band" style="${x(s.club)}"><p class="nm">${n(a.name)}</p><div class="str"><p class="l">戦力</p><p class="v">${s.strength.toFixed(1)}</p></div></div>
      <div class="body">
        ${p?'<p class="tag lime" style="align-self:flex-start">自分で選んだクラブ</p>':""}
        <div class="line"><span class="k">出場の見込み</span><span class="v ${s.outlook==="start"?"lime":s.outlook==="hard"?"muted":""}">${g[s.outlook]}</span></div>
        <div class="line"><span class="k">戦い方</span><span class="v">${n(a.style)}・${n(a.formation)}</span></div>
        <div class="line"><span class="k">ホームタウン</span><span class="v">${n(a.hometown)}</span></div>
        <p class="muted" style="font-size:12px;margin-top:4px">空いている背番号</p>
        <div class="nums" role="radiogroup" aria-label="${n(a.short)}の背番号"></div>
        <button class="btn primary">${n(a.short)}に入団する<span>背番号 <b class="pick">${t}</b></span></button>
      </div></article>`),h=o(".nums",e);for(const c of s.nums){const k=l(`<button role="radio" aria-checked="${c===t}" aria-pressed="${c===t}">${c}</button>`);k.addEventListener("click",()=>{t=c,h.querySelectorAll("button").forEach(v=>{const y=+v.textContent===c;v.setAttribute("aria-pressed",y),v.setAttribute("aria-checked",y)}),o(".pick",e).textContent=c}),h.append(k)}return o(".btn.primary",e).addEventListener("click",()=>w(s.club,t)),e};for(const s of d.offers)f.append($(s));const u=l(`<article class="card pad any-club"><p style="font-size:15px;font-weight:900">ほかのクラブを選ぶ</p>
    <p class="muted" style="font-size:12.5px;line-height:1.6;margin-top:4px">オファーのないクラブにも入れます。<wbr>入団テストに合格した、という扱いです。<wbr>出場の見込みは、そのクラブの同じポジションの選手しだい。</p>
    <button class="btn" style="margin-top:10px">J1 の20クラブから選ぶ</button></article>`);let r=null;o(".btn",u).addEventListener("click",()=>{const s=l('<div class="club-list"></div>'),p=A("クラブを選ぶ",s);for(const a of[...C.clubs].sort((t,e)=>e.strength-t.strength)){const t=N(d,a.id),e=l(`<button class="club-pick"><span class="sw" style="${x(a.id)}"></span><span class="nm">${n(a.name)}</span><span class="ol ${t.outlook==="start"?"lime":t.outlook==="hard"?"muted":""}">${g[t.outlook]}</span><span class="st">${t.strength.toFixed(1)}</span></button>`);e.addEventListener("click",()=>{p(),r?.remove(),r=$(t,!0),u.before(r),r.scrollIntoView({behavior:"smooth",block:"start"})}),s.append(e)}}),f.append(u)}export{j as showOffers};
