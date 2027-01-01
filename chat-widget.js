(function(){
const ENDPOINT="https://scdchiwjsohjrtgixkrh.supabase.co/functions/v1/customer-service";
const css=`#ae-cs-btn{position:fixed;bottom:20px;inset-inline-start:20px;z-index:99999;width:60px;height:60px;border:0;border-radius:50%;background:linear-gradient(135deg,#0ea5e9,#7c3aed);color:#fff;font-size:28px;cursor:pointer;box-shadow:0 10px 30px #0006}
#ae-cs-box{position:fixed;bottom:92px;inset-inline-start:20px;z-index:99999;width:min(360px,calc(100vw - 40px));height:480px;max-height:70vh;background:#0f172a;color:#fff;border:1px solid #38bdf866;border-radius:20px;display:none;flex-direction:column;overflow:hidden;font-family:system-ui;box-shadow:0 20px 60px #0009}
#ae-cs-head{padding:14px;background:linear-gradient(135deg,#0ea5e9,#7c3aed);font-weight:800}
#ae-cs-msgs{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:8px}
.ae-m{max-width:85%;padding:9px 13px;border-radius:15px;line-height:1.7}.ae-bot{background:#1e293b;align-self:flex-start}.ae-me{background:#0284c7;align-self:flex-end}
.ae-opts{display:flex;flex-wrap:wrap;gap:8px;align-self:flex-start}.ae-opt{border:1px solid #38bdf8;background:#0f172a;color:#7dd3fc;border-radius:999px;padding:8px 14px;cursor:pointer;font-family:inherit;font-weight:700}.ae-opt:hover{background:#0284c7;color:#fff}
#ae-cs-row{display:flex;gap:8px;padding:10px}#ae-cs-in{flex:1;border:0;border-radius:999px;padding:11px 15px;font-size:16px}#ae-cs-send{border:0;border-radius:999px;padding:0 18px;background:#38bdf8;font-weight:800;cursor:pointer}`;
const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
document.body.insertAdjacentHTML('beforeend',`<button id="ae-cs-btn" aria-label="خدمة العملاء">🎧</button><div id="ae-cs-box" dir="rtl"><div id="ae-cs-head">𝔸𝕓𝕦 𝔼𝕝𝕚𝕒𝕤 | خدمة العملاء</div><div id="ae-cs-msgs"><div class="ae-m ae-bot">هلا بك 👋 اسألني عن خدمات أبو إلياس أو كيف تطلب مشروعك.</div><div class="ae-opts" id="ae-cs-quick"><button class="ae-opt ae-quick">بوت واتساب</button><button class="ae-opt ae-quick">بوت تيليغرام</button><button class="ae-opt ae-quick">موقع ويب</button><button class="ae-opt ae-quick">سؤال عن خدمة</button></div></div><div id="ae-cs-row"><input id="ae-cs-in" placeholder="اكتب سؤالك..."><button id="ae-cs-send">إرسال</button></div></div>`);
const box=document.getElementById('ae-cs-box'),msgs=document.getElementById('ae-cs-msgs'),inp=document.getElementById('ae-cs-in');
const history=[];
document.getElementById('ae-cs-btn').onclick=()=>{box.style.display=box.style.display==='flex'?'none':'flex';inp.focus()};
function add(t,c){const d=document.createElement('div');d.className='ae-m '+c;d.textContent=t;msgs.appendChild(d);msgs.scrollTop=1e9;return d}
function showReply(el,reply){const m=reply.match(/\[خيارات:\s*([^\]]+)\]/);el.textContent=reply.replace(/\s*\[خيارات:\s*[^\]]+\]\s*/,' ').trim()||reply;if(!m)return;const opts=m[1].split('|').map(x=>x.trim()).filter(Boolean);if(!opts.length)return;const wrap=document.createElement('div');wrap.className='ae-opts';opts.forEach(o=>{const b=document.createElement('button');b.className='ae-opt';b.textContent=o;b.onclick=()=>{wrap.remove();send(o)};wrap.appendChild(b)});msgs.appendChild(wrap);msgs.scrollTop=1e9}
async function send(preset){const v=(typeof preset==='string'?preset:inp.value).trim();if(!v)return;const quick=document.getElementById('ae-cs-quick');if(quick)quick.remove();add(v,'ae-me');inp.value='';const wait=add('...','ae-bot');
try{const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:v,history})});const j=await r.json();const reply=j.reply||'كلّم رياض بتيليغرام: t.me/D_Y_4l';showReply(wait,reply);history.push({role:'user',text:v},{role:'assistant',text:reply})}catch(e){const reply='تعذّر الرد الحين. كلّم رياض بتيليغرام: t.me/D_Y_4l';wait.textContent=reply;history.push({role:'user',text:v},{role:'assistant',text:reply})}}
document.querySelectorAll('.ae-quick').forEach(b=>b.onclick=()=>send(b.textContent.trim()));
document.getElementById('ae-cs-send').onclick=()=>send();inp.onkeydown=e=>{if(e.key==='Enter')send()};
})();
