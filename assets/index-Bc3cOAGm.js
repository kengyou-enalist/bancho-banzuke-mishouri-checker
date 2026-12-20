(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const W="jisho-6a8a010ae32f.bin",P="bancho-banzuke-mishouri-jisho-v1",J=21e4,G=20,k="AEFYNCT";function V(t){let e=0;const n=()=>{let a=0,d=1;for(;;){const f=t[e++];if(a+=(f&127)*d,f<128)return a;d*=128}},s=()=>{const a=n();return a%2?-(a+1)/2:a/2};if(String.fromCharCode(t[0],t[1],t[2],t[3])!=="BBJ1")throw new Error("データの形が違う");e=4;const r=()=>{const a=e;let d=1,f=0,$=n();for(;$>0;){n(),n();const j=t[e++];for(let A=0;A<k.length;A++)j&1<<A&&(n(),f++);$+=n()-1,d++}return e=a,[d,f]},[o,l]=r(),i={g:new Uint16Array(o),med:new Int16Array(o),child:new Uint32Array(o+1),mask:new Uint8Array(o),cntOff:new Uint32Array(o+1),cnt:new Uint32Array(l)};let c=1,u=0;i.child[0]=c,c+=n();for(let a=1;a<o;a++){i.g[a]=n(),i.med[a]=s();const d=t[e++];i.mask[a]=d,i.cntOff[a]=u;for(let f=0;f<k.length;f++)d&1<<f&&(i.cnt[u++]=n());i.child[a]=c,c+=n()}return i.cntOff[o]=u,i.child[o]=c,i}function Z(t,e){if(!e.length)return null;let n=0;for(const o of e){let l=t.child[n],i=t.child[n+1],c=-1;for(;l<i;){const u=l+i>>1,a=t.g[u]-o.g||t.med[u]-o.med;if(a===0){c=u;break}a<0?l=u+1:i=u}if(c<0)return null;n=c}const s={A:0,E:0,F:0,Y:0,N:0,C:0,T:0};let r=t.cntOff[n];for(let o=0;o<k.length;o++)t.mask[n]&1<<o&&(s[k[o]]=t.cnt[r++]);return s}const Q="bancho_banzuke_mishouri_checker_unlock_v1";function X(t){return t.trim().toUpperCase()}function tt(){try{localStorage.removeItem(Q)}catch{}}const E="bancho_banzuke_mishouri_checker_jisho_key_v1";function et(t){let e="";for(const n of t)e+=String.fromCharCode(n);return btoa(e)}function nt(t){return Uint8Array.from(atob(t),e=>e.charCodeAt(0))}async function rt(t){const e=new TextEncoder,n=await crypto.subtle.importKey("raw",e.encode(X(t)),"PBKDF2",!1,["deriveBits"]),s=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:e.encode(P),iterations:J},n,256);return new Uint8Array(s)}function L(){try{const t=localStorage.getItem(E);return t?nt(t):null}catch{return null}}function ot(t){try{return localStorage.setItem(E,et(t)),!0}catch{return!1}}function st(){try{localStorage.removeItem(E)}catch{}}async function it(t,e){if(String.fromCharCode(t[0],t[1],t[2],t[3])!=="BBE1")throw new Error("データの形が違う");const n=await crypto.subtle.importKey("raw",Uint8Array.from(e),"AES-GCM",!1,["decrypt"]),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(4,16)},n,t.slice(16)),r=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(r).arrayBuffer())}let g=null;function at(){return g||(g=fetch(`./${W}`).then(async t=>{if(!t.ok)throw new Error("データを読めない");return new Uint8Array(await t.arrayBuffer())}),g.catch(()=>g=null)),g}async function K(t){const e=await at();let n;try{n=await it(e,t)}catch{return null}return V(n)}const ct=/assets\/(index-[\w-]+\.js)/,T="bancho_banzuke_mishouri_checker_reload",lt=6e4;function C(t){return t.match(ct)?.[1]??null}function ut(t){const e=C([...document.scripts].map(r=>r.src).join(`
`));if(!e)return;let n=!1;const s=async()=>{if(!(n||document.visibilityState!=="visible")){n=!0;try{const r=await fetch("./index.html",{cache:"no-store"}),o=r.ok?C(await r.text()):null;o&&o!==e&&!t()&&sessionStorage.getItem(T)!==o&&(sessionStorage.setItem(T,o),location.reload())}catch{}finally{n=!1}}};s(),document.addEventListener("visibilitychange",()=>void s()),window.addEventListener("pageshow",()=>void s()),window.setInterval(()=>void s(),lt)}const U="bancho_banzuke_mishouri_checker_input_v3",ft="bancho_banzuke_mishouri_checker_input_v2",dt=8,x=5,mt=33810,ht="95.2",H=()=>({g:"",med:""});function z(t){for(;t.length<dt;)t.push(H());return t}function R(){return{rows:z([])}}function pt(){try{const t=JSON.parse(localStorage.getItem(U)??localStorage.getItem(ft)??"null");if(t&&Array.isArray(t.rows))return{rows:z(t.rows.map(e=>({g:e.g??"",med:e.med??""})))}}catch{}return R()}let h=pt(),S=null;const m=document.getElementById("app");let w=null;tt();let B=!!L(),_=null,y=null,b=!1;function N(){try{localStorage.setItem(U,JSON.stringify(h))}catch{S=`ブラウザに保存できない状態
画面を閉じると入力内容が消える`}}function p(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function O(t){const e=t.trim().replace(/[０-９]/g,n=>String.fromCharCode(n.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-").replace(/[,，枚Gg]/g,"");return/^-?\d+$/.test(e)?parseInt(e,10):NaN}const M=t=>t.g.trim()!==""||t.med.trim()!=="";function gt(){const t=[],e=h.rows.map((r,o)=>({e:r,no:o+1})).filter(r=>M(r.e));if(!e.length)return{ok:!1,errs:["当選履歴が未入力"],rows:[]};e[e.length-1].no!==e.length&&t.push("当選履歴は上から詰めて入力");const n=e.slice().reverse().map(r=>({g:O(r.e.g),med:O(r.e.med),where:`${r.no}番目`}));for(const r of n)(Number.isNaN(r.g)||r.g<0)&&t.push(`${r.where}のスタートが読み取れない`),Number.isNaN(r.med)&&t.push(`${r.where}の出玉が読み取れない`);const s=t.length===0;return{ok:s,errs:t,rows:s?n.map(r=>({g:r.g,med:r.med})):[]}}const yt=[["E","この行でATが終わり、対決未勝利終了"],["Y","対決未勝利終了後"],["F","この行でATが終わり、対決未勝利終了ではない"],["N","対決未勝利終了後ではない"],["A","ATの途中（ATがまだ続く）"],["C","この後35G以内に当選（CZの続き）"],["T","この行は次のAT当選"]];function q(){if(!w)return`<section class="panel status st-empty"><div class="status-main">${p(_??"統合表のデータを読み込み中")}</div></section>`;const t=gt();if(!t.ok)return`<section class="panel status st-empty"><div class="status-main">未判定</div>
      <ul class="errs">${t.errs.map(i=>`<li>${p(i)}</li>`).join("")}</ul></section>`;const e=Z(w,t.rows),n=e?Object.values(e).reduce((i,c)=>i+c,0):0;if(!e||n===0)return`<section class="panel status st-ng"><div class="status-main">統合表に無い履歴</div>
      <ul class="facts"><li>この履歴は判定できない</li><li>入力の誤りがないか確認</li></ul></section>`;const s=e.E+e.Y,r=s===n?"st-ok":s===0?"st-ng":"st-mix",o=s===n?"対決未勝利終了後":s===0?e.A===n?"ATの途中":"対決未勝利終了後ではない":"統合表の記録で分かれる",l=yt.filter(([i])=>e[i]>0).map(([i,c])=>`<li>${p(c)}：${I(e[i])}件（${(e[i]/n*100).toFixed(1)}%）</li>`).join("");return`<section class="panel status ${r}"><div class="status-main">${o}</div>
    <ul class="facts"><li>統合表の同じ履歴：${I(n)}件</li>${l}</ul></section>`}function I(t){return(t/G).toLocaleString("ja-JP",{minimumFractionDigits:1,maximumFractionDigits:1})}function D(){const t=h.rows.reduce((e,n,s)=>M(n)?s:e,-1);return h.rows.map((e,n)=>`<div class="bb-row ${n===t?"is-at":""}">
      <span class="bb-no">${n+1}</span>
      <input class="cell" data-idx="${n}" data-f="g" inputmode="numeric" placeholder="${n===0?"例：120":""}" aria-label="${n+1}番目のスタート" value="${p(e.g)}" />
      <input class="cell" data-idx="${n}" data-f="med" inputmode="numeric" placeholder="${n===0?"例：3":""}" aria-label="${n+1}番目の出玉" value="${p(e.med)}" />
      <span class="bb-kind">${n===t?"AT当選":""}</span>
    </div>`).join("")}function bt(){return`
  <section class="panel">
    <h2>当選履歴の入力</h2>
    <p class="hint">データカウンターの当選履歴を、新しい順に1番目の欄から入力<br>入力するのは、一番新しい当選から<strong>AT当選の行</strong>まで<br><strong>スタート</strong>：その当選までに回したゲーム数<br><strong>出玉</strong>：その当選で獲得した枚数</p>
    <div class="bb-head" aria-hidden="true"><span></span><span>スタート</span><span>出玉</span><span></span></div>
    <div class="entries">${D()}</div>
    <div class="actions">
      <button type="button" class="btn" data-action="add">欄を${x}個増やす</button>
      <button type="button" class="btn btn-danger" data-action="clear">入力を全て消す</button>
    </div>
  </section>`}const F=`
  <footer class="foot">
    <h2>注意事項</h2>
    <ul>
      <li><strong>対決未勝利終了後ではないと表示されても対決未勝利終了後の可能性あり</strong></li>
      <li>実戦データの統合表の記録から、入力と同じ履歴を引いて表示</li>
      <li>サンプル件数：${mt.toLocaleString("ja-JP")}件</li>
      <li>判別率：${ht}%（対決未勝利終了後と判定されたAT後で、次のATが690G未満だった割合）</li>
      <li>判別率は現在のもので今後低下する可能性あり</li>
      <li>入力漏れや入力ミスがあると正しく判定できないので注意</li>
      <li>当選や出玉を保証するものではない</li>
      <li>本ツールの使用は自己責任</li>
      <li>損失や不利益について作成者は一切の責任を負わない</li>
    </ul>
  </footer>`,Y='<header class="top"><h1>押忍！番長番付 対決未勝利終了判定</h1></header>';function wt(){m.innerHTML=`
    ${Y}
    <main class="layout">
      <section class="panel">
        <h2>パスワードの入力</h2>
        <p class="hint">noteの記事に書かれたパスワードを入力<br>同じブラウザなら2回目からは入力不要</p>
        <form id="unlock-form" class="unlock-form" autocomplete="off">
          <input id="unlock-input" class="cell unlock-input" type="text" inputmode="latin" autocapitalize="characters" spellcheck="false" placeholder="パスワード" aria-label="パスワード" ${b?"disabled":""} />
          <button type="submit" class="btn btn-primary" ${b?"disabled":""}>使い始める</button>
        </form>
        ${y?`<div class="err" role="alert">${p(y)}</div>`:""}
      </section>
    </main>
    ${F}`;const t=m.querySelector("#unlock-form"),e=m.querySelector("#unlock-input");e.focus(),t.addEventListener("submit",async n=>{if(n.preventDefault(),b)return;const s=e.value;b=!0,v();try{const r=await rt(s),o=await K(r);o?(w=o,y=null,ot(r)||(S=`ブラウザに保存できない状態
次回もパスワードの入力が必要`)):y="パスワードが違います"}catch{y="統合表のデータを読み込めませんでした"}finally{b=!1}v()})}async function vt(){const t=L();if(t)try{const e=await K(t);e?w=e:st()}catch{_="統合表のデータを読み込めない（通信を確認して画面を読み直す）"}finally{B=!1,v()}}function kt(){const t=m.querySelector("section.status");t&&(t.outerHTML=q())}function St(){const t=m.querySelector(".entries");if(!t)return;const e=document.createElement("div");e.innerHTML=D();const n=e.querySelectorAll(".bb-row");t.querySelectorAll(".bb-row").forEach((s,r)=>{const o=n[r];o&&(s.className=o.className,s.querySelector(".bb-kind").textContent=o.querySelector(".bb-kind").textContent)})}function v(){if(!w&&!B&&!_){wt();return}m.innerHTML=`
    ${Y}
    ${S?`<div class="notice">${p(S)}</div>`:""}
    <main class="layout">
      ${q()}
      ${bt()}
    </main>
    ${F}`,At()}function At(){m.querySelectorAll("input.cell[data-f]").forEach(t=>{t.addEventListener("input",()=>{const e=h.rows[Number(t.dataset.idx)];e&&(e[t.dataset.f]=t.value),N(),kt(),St()})}),m.querySelectorAll("button[data-action]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.action;e==="add"?h.rows.push(...Array.from({length:x},H)):e==="clear"&&(h=R()),N(),v()})})}"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(()=>{});v();vt();ut(()=>!!document.activeElement?.matches("input, textarea, select"));
