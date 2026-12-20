(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const k="AEFYNCT";function j(t){let e=0;const n=()=>{let a=0,f=1;for(;;){const d=t[e++];if(a+=(d&127)*f,d<128)return a;f*=128}},s=()=>{const a=n();return a%2?-(a+1)/2:a/2};if(String.fromCharCode(t[0],t[1],t[2],t[3])!=="BBJ1")throw new Error("データの形が違う");e=4;const r=()=>{const a=e;let f=1,d=0,$=n();for(;$>0;){n(),n();const D=t[e++];for(let E=0;E<k.length;E++)D&1<<E&&(n(),d++);$+=n()-1,f++}return e=a,[f,d]},[o,c]=r(),i={g:new Uint16Array(o),med:new Int16Array(o),child:new Uint32Array(o+1),mask:new Uint8Array(o),cntOff:new Uint32Array(o+1),cnt:new Uint32Array(c)};let l=1,u=0;i.child[0]=l,l+=n();for(let a=1;a<o;a++){i.g[a]=n(),i.med[a]=s();const f=t[e++];i.mask[a]=f,i.cntOff[a]=u;for(let d=0;d<k.length;d++)f&1<<d&&(i.cnt[u++]=n());i.child[a]=l,l+=n()}return i.cntOff[o]=u,i.child[o]=l,i}function P(t,e){if(!e.length)return null;let n=0;for(const o of e){let c=t.child[n],i=t.child[n+1],l=-1;for(;c<i;){const u=c+i>>1,a=t.g[u]-o.g||t.med[u]-o.med;if(a===0){l=u;break}a<0?c=u+1:i=u}if(l<0)return null;n=l}const s={A:0,E:0,F:0,Y:0,N:0,C:0,T:0};let r=t.cntOff[n];for(let o=0;o<k.length;o++)t.mask[n]&1<<o&&(s[k[o]]=t.cnt[r++]);return s}const F="bancho_banzuke_mishouri_checker_unlock_v1";function J(t){return t.trim().toUpperCase()}function G(){try{localStorage.removeItem(F)}catch{}}const V="jisho-6a8a010ae32f.bin",Q="bancho-banzuke-mishouri-jisho-v1",X=21e4,_="bancho_banzuke_mishouri_checker_jisho_key_v1";function Z(t){let e="";for(const n of t)e+=String.fromCharCode(n);return btoa(e)}function tt(t){return Uint8Array.from(atob(t),e=>e.charCodeAt(0))}async function et(t){const e=new TextEncoder,n=await crypto.subtle.importKey("raw",e.encode(J(t)),"PBKDF2",!1,["deriveBits"]),s=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:e.encode(Q),iterations:X},n,256);return new Uint8Array(s)}function I(){try{const t=localStorage.getItem(_);return t?tt(t):null}catch{return null}}function nt(t){try{return localStorage.setItem(_,Z(t)),!0}catch{return!1}}function rt(){try{localStorage.removeItem(_)}catch{}}async function ot(t,e){if(String.fromCharCode(t[0],t[1],t[2],t[3])!=="BBE1")throw new Error("データの形が違う");const n=await crypto.subtle.importKey("raw",Uint8Array.from(e),"AES-GCM",!1,["decrypt"]),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(4,16)},n,t.slice(16)),r=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(r).arrayBuffer())}let g=null;function st(){return g||(g=fetch(`./${V}`).then(async t=>{if(!t.ok)throw new Error("データを読めない");return new Uint8Array(await t.arrayBuffer())}),g.catch(()=>g=null)),g}async function L(t){const e=await st();let n;try{n=await ot(e,t)}catch{return null}return j(n)}const at=/assets\/(index-[\w-]+\.js)/,C="bancho_banzuke_mishouri_checker_reload",it=6e4;function T(t){return t.match(at)?.[1]??null}function ct(t){const e=T([...document.scripts].map(r=>r.src).join(`
`));if(!e)return;let n=!1;const s=async()=>{if(!(n||document.visibilityState!=="visible")){n=!0;try{const r=await fetch("./index.html",{cache:"no-store"}),o=r.ok?T(await r.text()):null;o&&o!==e&&!t()&&sessionStorage.getItem(C)!==o&&(sessionStorage.setItem(C,o),location.reload())}catch{}finally{n=!1}}};s(),document.addEventListener("visibilitychange",()=>void s()),window.addEventListener("pageshow",()=>void s()),window.setInterval(()=>void s(),it)}const K="bancho_banzuke_mishouri_checker_input_v3",lt="bancho_banzuke_mishouri_checker_input_v2",ut=8,U=5,dt=33810,ft="95.2",z=()=>({g:"",med:""});function H(t){for(;t.length<ut;)t.push(z());return t}function R(){return{rows:H([])}}function mt(){try{const t=JSON.parse(localStorage.getItem(K)??localStorage.getItem(lt)??"null");if(t&&Array.isArray(t.rows))return{rows:H(t.rows.map(e=>({g:e.g??"",med:e.med??""})))}}catch{}return R()}let h=mt(),S=null;const m=document.getElementById("app");let v=null;G();let x=!!I(),A=null,y=null,b=!1;function N(){try{localStorage.setItem(K,JSON.stringify(h))}catch{S=`ブラウザに保存できない状態
画面を閉じると入力内容が消える`}}function p(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function O(t){const e=t.trim().replace(/[０-９]/g,n=>String.fromCharCode(n.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-").replace(/[,，枚Gg]/g,"");return/^-?\d+$/.test(e)?parseInt(e,10):NaN}const B=t=>t.g.trim()!==""||t.med.trim()!=="";function ht(){const t=[],e=h.rows.map((r,o)=>({e:r,no:o+1})).filter(r=>B(r.e));if(!e.length)return{ok:!1,errs:["当選履歴が未入力"],rows:[]};e[e.length-1].no!==e.length&&t.push("当選履歴は上から詰めて入力");const n=e.slice().reverse().map(r=>({g:O(r.e.g),med:O(r.e.med),where:`${r.no}番目`}));for(const r of n)(Number.isNaN(r.g)||r.g<0)&&t.push(`${r.where}のスタートが読み取れない`),Number.isNaN(r.med)&&t.push(`${r.where}の出玉が読み取れない`);const s=t.length===0;return{ok:s,errs:t,rows:s?n.map(r=>({g:r.g,med:r.med})):[]}}function q(){if(!v)return`<section class="panel status st-empty"><div class="status-main">${p(A??"データを読み込み中")}</div></section>`;const t=ht();if(!t.ok)return`<section class="panel status st-empty"><div class="status-main">未判定</div>
      <ul class="errs">${t.errs.map(r=>`<li>${p(r)}</li>`).join("")}</ul></section>`;const e=P(v,t.rows),n=e?Object.values(e).reduce((r,o)=>r+o,0):0;return!e||n===0?`<section class="panel status st-empty"><div class="status-main">判定できない履歴</div>
      <ul class="facts"><li>入力の誤りがないか確認</li></ul></section>`:(e.E+e.Y)*2>n?'<section class="panel status st-ok"><div class="status-main">対決未勝利後の可能性大</div></section>':'<section class="panel status st-ng"><div class="status-main">対決未勝利後ではない可能性大</div></section>'}function M(){const t=h.rows.reduce((e,n,s)=>B(n)?s:e,-1);return h.rows.map((e,n)=>`<div class="bb-row ${n===t?"is-at":""}">
      <span class="bb-no">${n+1}</span>
      <input class="cell" data-idx="${n}" data-f="g" inputmode="numeric" placeholder="${n===0?"例：120":""}" aria-label="${n+1}番目のスタート" value="${p(e.g)}" />
      <input class="cell" data-idx="${n}" data-f="med" inputmode="numeric" placeholder="${n===0?"例：3":""}" aria-label="${n+1}番目の出玉" value="${p(e.med)}" />
      <span class="bb-kind">${n===t?"AT当選":""}</span>
    </div>`).join("")}function pt(){return`
  <section class="panel">
    <h2>当選履歴の入力</h2>
    <p class="hint">データカウンターの当選履歴を、新しい順に1番目の欄から入力<br>入力するのは、一番新しい当選から<strong>AT当選の行</strong>まで<br><strong>スタート</strong>：その当選までに回したゲーム数<br><strong>出玉</strong>：その当選で獲得した枚数</p>
    <div class="bb-head" aria-hidden="true"><span></span><span>スタート</span><span>出玉</span><span></span></div>
    <div class="entries">${M()}</div>
    <div class="actions">
      <button type="button" class="btn" data-action="add">欄を${U}個増やす</button>
      <button type="button" class="btn btn-danger" data-action="clear">入力を全て消す</button>
    </div>
  </section>`}const W=`
  <footer class="foot">
    <h2>注意事項</h2>
    <ul>
      <li><strong>対決未勝利後ではない可能性大と表示されても対決未勝利後の可能性あり</strong></li>
      <li>サンプル件数：${dt.toLocaleString("ja-JP")}件</li>
      <li>判別率：${ft}%（対決未勝利終了後と判定されたAT後で、次のATが690G未満だった割合）</li>
      <li>判別率は現在のもので今後低下する可能性あり</li>
      <li>入力漏れや入力ミスがあると正しく判定できないので注意</li>
      <li>当選や出玉を保証するものではない</li>
      <li>本ツールの使用は自己責任</li>
      <li>損失や不利益について作成者は一切の責任を負わない</li>
    </ul>
  </footer>`,Y='<header class="top"><div class="top-in"><span class="top-kishu">押忍！番長番付</span><h1>対決未勝利終了判定</h1></div></header>';function gt(){m.innerHTML=`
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
    ${W}`;const t=m.querySelector("#unlock-form"),e=m.querySelector("#unlock-input");e.focus(),t.addEventListener("submit",async n=>{if(n.preventDefault(),b)return;const s=e.value;b=!0,w();try{const r=await et(s),o=await L(r);o?(v=o,y=null,nt(r)||(S=`ブラウザに保存できない状態
次回もパスワードの入力が必要`)):y="パスワードが違います"}catch{y="データを読み込めませんでした"}finally{b=!1}w()})}async function yt(){const t=I();if(t)try{const e=await L(t);e?v=e:rt()}catch{A="データを読み込めない（通信を確認して画面を読み直す）"}finally{x=!1,w()}}function bt(){const t=m.querySelector("section.status");t&&(t.outerHTML=q())}function vt(){const t=m.querySelector(".entries");if(!t)return;const e=document.createElement("div");e.innerHTML=M();const n=e.querySelectorAll(".bb-row");t.querySelectorAll(".bb-row").forEach((s,r)=>{const o=n[r];o&&(s.className=o.className,s.querySelector(".bb-kind").textContent=o.querySelector(".bb-kind").textContent)})}function w(){if(!v&&!x&&!A){gt();return}m.innerHTML=`
    ${Y}
    ${S?`<div class="notice">${p(S)}</div>`:""}
    <main class="layout">
      ${q()}
      ${pt()}
    </main>
    ${W}`,wt()}function wt(){m.querySelectorAll("input.cell[data-f]").forEach(t=>{t.addEventListener("input",()=>{const e=h.rows[Number(t.dataset.idx)];e&&(e[t.dataset.f]=t.value),N(),bt(),vt()})}),m.querySelectorAll("button[data-action]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.action;e==="add"?h.rows.push(...Array.from({length:U},z)):e==="clear"&&(h=R()),N(),w()})})}"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(()=>{});w();yt();ct(()=>!!document.activeElement?.matches("input, textarea, select"));
