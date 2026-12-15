
const burger=document.getElementById('burger'),panel=document.getElementById('panel');
if(burger)burger.addEventListener('click',()=>{const o=panel.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const prog=document.getElementById('progress'),topBtn=document.getElementById('toTop');
addEventListener('scroll',()=>{const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);prog.style.width=(p*100)+'%';topBtn.style.display=h.scrollTop>600?'block':'none'},{passive:true});
topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
function solanaValid(a){return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a.trim())}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const districts=['Neon Row','Chrome Avenue','Static Gardens'];
const verdicts=['Street Punk','Neon Rebel','District Legend','Elysium Icon'];
window.checkWallet=function(){const v=document.getElementById('wallet').value.trim();const out=document.getElementById('checkOut');
 if(!solanaValid(v)){out.innerHTML='Enter a valid Solana address, 32 to 44 base58 characters.';return}
 const h=hash(v);out.innerHTML='District preview: <b>'+districts[h%3]+'</b> · Punk energy <b>'+(h%100)+'</b> · Evolution path <b>'+verdicts[h%4]+'</b><br>Preview only. No seat promised. Holder snapshot decides free WL after $EPUNK launch.'};
window.calcWL=function(){const n=parseFloat(document.getElementById('hold').value||'0');const out=document.getElementById('calcOut');
 if(!(n>0)){out.innerHTML='Enter a $EPUNK amount above zero.';return}
 out.innerHTML='Holding <b>'+n.toLocaleString('en-US')+' $EPUNK</b>. Free WL threshold locks before snapshot. Allocation size locks before mint. No seat promised from preview math.'};
window.pickZone=function(el,name,energy){document.querySelectorAll('.zone').forEach(z=>z.style.outline='');el.style.outline='4px solid #ffe81f';
 const out=document.getElementById('zoneOut');if(out)out.innerHTML='<b>'+name+'</b> · City energy today <b>'+energy+'</b> · Punks assigned here evolve faster on loud days. District seal resets daily at 00:00 UTC.'};
window.filterReg=function(q){q=q.toLowerCase();document.querySelectorAll('#regRows .row').forEach(r=>{r.style.display=r.textContent.toLowerCase().includes(q)?'':'none'})};
window.copySummary=function(){const t='ElysiumPunk: a punk city changes daily. Solana NFT mint on OpenSea. $EPUNK via Orynth, holders mint free WL, public mint follows. elysiumpunk.fun';
 navigator.clipboard&&navigator.clipboard.writeText(t);const o=document.getElementById('copyOut');if(o)o.innerHTML='Summary copied: <b>'+t+'</b>'};
window.checkSwap=function(){const v=document.getElementById('swapAddr').value.trim();const out=document.getElementById('swapOut');
 if(!v){out.innerHTML='Paste a token address to check.';return}
 out.innerHTML='Official $EPUNK contract: <b>Not Launched</b>. Any live token claiming ElysiumPunk today is an imitation. Pool opens after Orynth launch.'};
