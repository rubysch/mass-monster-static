
const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q + " exercise machine form")}`;
const pair = (mEN,mHE,fEN,fHE)=>[
  { label:"Machine", nameEN:mEN, nameHE:mHE, video: yt(mEN) },
  { label:"Free Weights", nameEN:fEN, nameHE:fHE, video: yt(fEN) },
];
const beginner=[
  { title:"Day 1 — Chest + Biceps",
    warmup:[ { baseEN:"Incline Chest Press warm-up", baseHE:"חימום לחיצת חזה שיפוע", sets:"2", reps:"15" } ],
    blocks:[
      { heading:"Chest", exercises:[
        { baseEN:"Incline Press", baseHE:"לחיצת שיפוע", sets:"4", reps:"10–12", rest:"90–120s",
          variants: pair("Incline Chest Press Machine","מכונת לחיצת חזה בשיפוע","Incline Dumbbell Press","לחיצת חזה שיפוע דאמבלים") },
        { baseEN:"Flat Press", baseHE:"לחיצה שטוחה", sets:"3", reps:"10–12", rest:"90s",
          variants: pair("Flat Chest Press Machine","מכונת לחיצת חזה שטוחה","Flat Barbell Press","לחיצת חזה שטוחה מוט") },
        { baseEN:"Pec Deck / Fly", baseHE:"פאק דק / פליי", sets:"3", reps:"15–20", rest:"60s",
          variants: pair("Pec Deck (Machine Fly)","פאק דק (מכונה)","Dumbbell Fly (Flat/Incline)","פליי דאמבלים (שטוח/שיפוע)") },
      ]},
      { heading:"Biceps / Brachialis", exercises:[
        { baseEN:"Preacher Curl", baseHE:"פריצ׳ר קארל", sets:"3", reps:"10–12", rest:"75s",
          variants: pair("Preacher Curl Machine","מכונת פריצ׳ר","EZ-Bar Preacher (Bench)","פריצ׳ר EZ על ספסל") },
        { baseEN:"Hammer Curl", baseHE:"האמר קארל", sets:"3", reps:"12–15", rest:"60–75s",
          variants: pair("Cable Rope Hammer Curl","האמר חבל","Dumbbell Hammer Curl","האמר דאמבלים") },
      ]},
    ]
  },
  { title:"Day 2 — Back + Triceps",
    warmup:[],
    blocks:[
      { heading:"Back (Width)", exercises:[
        { baseEN:"Lat Pulldown — Wide", baseHE:"משיכת עליון רחבה", sets:"4", reps:"10–12", rest:"90s",
          variants: pair("Lat Pulldown Machine","פולי עליון","Assisted Pull-up","מתח בסיוע") },
        { baseEN:"Seated Row", baseHE:"חתירה בישיבה", sets:"3", reps:"12–15", rest:"90s",
          variants: pair("Seated Row Machine","חתירה מכונה","One-Arm Dumbbell Row","חתירת דאמבל יד אחת") },
      ]},
      { heading:"Triceps", exercises:[
        { baseEN:"Rope Pushdown", baseHE:"פושדאון חבל", sets:"3", reps:"12–15", rest:"75s",
          variants: pair("Cable Rope Pushdown","פושדאון כבל","EZ-Bar Skull Crushers","סקאל קרשרס EZ") },
      ]},
    ]
  }
];
const advanced=beginner, pro=beginner;

const state={ main:"workouts", stage:"beginner" };

function renderDays(){
  const data = state.stage==="beginner"?beginner: state.stage==="advanced"?advanced:pro;
  const holder=document.getElementById("days");
  holder.innerHTML="";
  data.forEach((day)=>{
    const wrap=document.createElement("div"); wrap.className="card day";
    const t=document.createElement("div"); t.className="title"; t.textContent=day.title; wrap.appendChild(t);
    const sec=document.createElement("div");
    if(day.warmup.length){ const b=document.createElement("div"); b.className="badge"; b.textContent="Warm-up"; wrap.appendChild(b); }
    day.warmup.forEach(ex=>wrap.appendChild(exRow(ex)));
    day.blocks.forEach(b=>{
      const badge=document.createElement("div"); badge.className="badge"; badge.textContent=b.heading; wrap.appendChild(badge);
      b.exercises.forEach(ex=>wrap.appendChild(exRow(ex)));
    });
    holder.appendChild(wrap);
  });
}

function exRow(ex){
  const row=document.createElement("div"); row.className="row";
  const left=document.createElement("div");
  const vars=ex.variants||[];
  let choice=vars[0] || {label:"Machine", nameEN:ex.baseEN, nameHE:ex.baseHE, video: yt(ex.baseEN)};
  const title=document.createElement("div"); title.innerHTML=`<b>${choice.nameEN}</b>`; left.appendChild(title);
  const sub=document.createElement("div"); sub.className="small"; sub.textContent=choice.nameHE; left.appendChild(sub);
  const tool=document.createElement("div"); tool.className="small";
  const sel=document.createElement("select"); sel.className="select";
  vars.forEach(v=>{ const o=document.createElement("option"); o.value=v.label; o.textContent=v.label; sel.appendChild(o); });
  sel.value=choice.label;
  sel.onchange=()=>{
    const nx = vars.find(v=>v.label===sel.value) || vars[0];
    choice = nx;
    title.innerHTML=`<b>${choice.nameEN}</b>`;
    sub.textContent=choice.nameHE;
    link.href=choice.video;
  };
  const link=document.createElement("a"); link.className="link"; link.target="_blank"; link.textContent="Video"; link.href=choice.video;
  tool.appendChild(sel); tool.appendChild(document.createTextNode(" ")); tool.appendChild(link);
  left.appendChild(tool);

  const mid=document.createElement("div"); mid.className="small";
  mid.innerHTML = `Sets: <b>${ex.sets}</b><br>Reps: <b>${ex.reps}</b>` + (ex.rest?`<br>Rest: <b>${ex.rest}</b>`:"");

  const right=document.createElement("div");
  const input=document.createElement("input"); input.className="input"; input.placeholder="kg";
  right.appendChild(input);

  row.appendChild(left); row.appendChild(mid); row.appendChild(right);
  return row;
}

function setTab(which){
  state.main=which;
  document.getElementById("workouts").style.display = which==="workouts" ? "" : "none";
  document.getElementById("nutrition").style.display = which==="nutrition" ? "" : "none";
  document.getElementById("tab-workouts").classList.toggle("inactive", which!=="workouts");
  document.getElementById("tab-nutrition").classList.toggle("inactive", which!=="nutrition");
}

document.getElementById("tab-workouts").onclick=()=>setTab("workouts");
document.getElementById("tab-nutrition").onclick=()=>setTab("nutrition");

document.querySelectorAll('[data-stage]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('[data-stage]').forEach(b=>b.classList.add('inactive'));
    btn.classList.remove('inactive');
    state.stage=btn.getAttribute('data-stage');
    renderDays();
  });
});

setTab("workouts");
renderDays();
