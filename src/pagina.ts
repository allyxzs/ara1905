export const pageHTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1905 — Knife Skills Notebook</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 12% -10%,#34d39933,transparent),radial-gradient(820px 520px at 112% 112%,#a3e6352b,transparent),#070b14;color:#eef4fb}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#dbe7f3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#34d399,#a3e635);color:#0a0e16}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px;line-height:1.08}.sub{color:#a9bccd;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:32px;display:block;overflow-wrap:anywhere}.kpi span{color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #34d399}
.row.warn{border-left-color:#f87171}.row.best{border-left-color:#a3e635;background:rgba(255,255,255,.1)}
textarea{width:100%;min-height:150px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#050a12;color:#eef4fb;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#34d399,#a3e635);color:#0a0e16;cursor:pointer;margin-top:12px}
.note{color:#93a7ba;font-size:14px;line-height:1.55;margin-top:18px}
.big{font-size:clamp(44px,7vw,72px);font-weight:800;line-height:1}
.board-card{margin-top:20px;background:linear-gradient(160deg,rgba(122,84,50,.55),rgba(255,255,255,.05))}
.board{position:relative;border-radius:22px;padding:26px 22px;background:repeating-linear-gradient(0deg,#7a5432 0 44px,#6d4a2b 44px 46px);border:2px solid #34d39988;overflow:hidden}
.knife{height:34px;width:min(430px,80%);background:linear-gradient(90deg,#e2e8f0,#94a3b8);clip-path:polygon(0 18%,78% 0,100% 55%,70% 100%,0 82%);transform-origin:0 50%;animation:rock 2.6s ease-in-out infinite}
@keyframes rock{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(3deg)}}
.anglebar{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.anglebar span{padding:7px 14px;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid #a3e63588;font-weight:700}
.sticks{display:flex;align-items:flex-end;gap:7px;margin-top:18px;min-height:74px}
.stick{background:linear-gradient(180deg,#a3e635,#34d399);border-radius:5px 5px 2px 2px;min-width:10px}

</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1905</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card board-card"><h2 data-i18n="hero"></h2>
<div class="board"><div class="knife"></div><div class="anglebar" id="angles"></div><div class="sticks" id="sticks"></div></div>
<h2 data-i18n="cuts"></h2><div id="cutrows"></div></section>
<div class="kpis"><div class="kpi"><span data-i18n="angle"></span><b id="k-angle">–</b></div><div class="kpi"><span data-i18n="weekly"></span><b id="k-weekly">–</b></div><div class="kpi"><span data-i18n="grits"></span><b id="k-grits">–</b></div><div class="kpi"><span data-i18n="strokes"></span><b id="k-strokes">–</b></div></div>
<section class="card" style="margin-top:18px"><h2 data-i18n="sessions"></h2><div id="sess"></div><div id="weeks"></div></section>
<section class="card" style="margin-top:18px"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button>
<p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p>
</div>
<script>
const I18N={"en": {"title": "Knife Skills Notebook", "subtitle": "Cuts, grip and sharpening practice on one cutting board — private and offline.", "hero": "Cutting board · sharpening angle", "cuts": "Focus cuts", "sessions": "Practice sessions", "angle": "Angle / side", "weekly": "Minutes / week", "grits": "Grit progression", "strokes": "Strokes / side", "day": "Day", "target": "target", "reps": "reps", "produce": "g produce", "week": "Week", "tolerance": "tolerance", "catalog": "Cut catalog", "try": "Build your practice plan", "tryhint": "Paste JSON like the example (level, sessions_per_week, minutes_per_session, focus_cuts, steel, condition) and plan locally.", "run": "Build plan", "ok": "Plan updated.", "err": "Invalid JSON or unknown cut/steel/condition.", "limits": "Honest limits: angles and grits are common starting points, not a substitute for your knife maker's guidance. A sharp knife still cuts — slow down, claw grip, dry hands."}, "pt": {"title": "Caderno de Técnica de Faca", "subtitle": "Cortes, pegada e prática de afiação numa tábua só — privado e offline.", "hero": "Tábua de corte · ângulo de afiação", "cuts": "Cortes em foco", "sessions": "Sessões de prática", "angle": "Ângulo / lado", "weekly": "Minutos / semana", "grits": "Progressão de grãos", "strokes": "Passadas / lado", "day": "Dia", "target": "meta", "reps": "repetições", "produce": "g de alimento", "week": "Semana", "tolerance": "tolerância", "catalog": "Catálogo de cortes", "try": "Monte seu plano de prática", "tryhint": "Cole JSON como o exemplo (level, sessions_per_week, minutes_per_session, focus_cuts, steel, condition) e planeje localmente.", "run": "Montar plano", "ok": "Plano atualizado.", "err": "JSON inválido ou corte/aço/condição desconhecidos.", "limits": "Limites honestos: ângulos e grãos são pontos de partida comuns, não substituem a orientação do fabricante da sua faca. Faca afiada ainda corta — devagar, garra nos dedos, mãos secas."}, "es": {"title": "Cuaderno de Técnica de Cuchillo", "subtitle": "Cortes, agarre y práctica de afilado en una sola tabla — privado y sin conexión.", "hero": "Tabla de cortar · ángulo de afilado", "cuts": "Cortes en foco", "sessions": "Sesiones de práctica", "angle": "Ángulo / lado", "weekly": "Minutos / semana", "grits": "Progresión de granos", "strokes": "Pasadas / lado", "day": "Día", "target": "meta", "reps": "repeticiones", "produce": "g de alimento", "week": "Semana", "tolerance": "tolerancia", "catalog": "Catálogo de cortes", "try": "Construye tu plan de práctica", "tryhint": "Pega JSON como el ejemplo (level, sessions_per_week, minutes_per_session, focus_cuts, steel, condition) y planifica localmente.", "run": "Construir plan", "ok": "Plan actualizado.", "err": "JSON no válido o corte/acero/condición desconocidos.", "limits": "Límites honestos: ángulos y granos son puntos de partida comunes, no sustituyen la guía del fabricante de tu cuchillo. Un cuchillo afilado aún corta — despacio, garra en los dedos, manos secas."}};
let lang=localStorage.getItem("ara1905-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]||"");
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function el(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function render(){const d=data,t=I18N[lang];
el("k-angle").textContent=d.angle_deg+"°"; el("k-weekly").textContent=d.weekly_minutes;
 el("k-grits").textContent=d.grits.join("→"); el("k-strokes").textContent="~"+d.strokes_per_side;
 el("angles").innerHTML=[12,15,20].map(a=>'<span'+(a===d.angle_deg?' style="background:#a3e635;color:#0a0e16"':"")+">"+a+"°</span>").join("");
 el("sticks").innerHTML=d.catalog.map(c=>'<div class="stick" title="'+esc(c.name)+'" style="height:'+Math.max(12,c.thickness_mm*3.4)+'px;width:'+Math.max(10,c.thickness_mm*2.2)+'px"></div>').join("");
 el("cutrows").innerHTML=d.cuts.map(c=>'<div class="row"><strong>'+esc(c.name)+'</strong><span>'+c.thickness_mm+"×"+c.width_mm+"×"+c.length_mm+" mm · "+esc(c.family)+" · "+esc(c.use)+"</span></div>").join("");
 el("sess").innerHTML=d.sessions.map(s=>'<div class="row best"><strong>'+t.day+" "+s.day+" · "+esc(s.cut)+'</strong><span>'+t.target+" "+s.target_mm+" mm · "+esc(s.drill)+" · "+s.minutes+" min · ~"+s.reps+" "+t.reps+" (~"+s.produce_g+" "+t.produce+")</span></div>").join("");
 el("weeks").innerHTML=d.weeks.map(wk=>'<div class="row"><strong>'+t.week+" "+wk.week+'</strong><span>'+t.tolerance+" ±"+wk.tolerance_mm+" mm · "+esc(wk.goal)+"</span></div>").join("");
}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1905-lang",lang);apply();});
el("run").onclick=async()=>{try{const r=await fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:el("input").value});
 if(!r.ok)throw 0; data=await r.json(); render(); el("msg").textContent=I18N[lang].ok;}
 catch(e){el("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
el("input").value=JSON.stringify({"level": "intermediate", "sessions_per_week": 3, "minutes_per_session": 25, "focus_cuts": ["julienne", "brunoise", "chiffonade"], "steel": "japanese", "condition": "dull"},null,2);
apply();
</script></body></html>
`;
