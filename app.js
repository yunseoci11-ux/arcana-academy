const $ = (id) => document.getElementById(id);
const STORE_KEY = "arcana-academy-save-v1";
const today = () => new Date().toLocaleDateString("en-CA");
const initial = () => ({name:"신입생", xp:0, level:1, attendance:[], logs:[], exams:[], quests:{}, stats:{int:10,foc:10,wil:10,ach:10}, chronicles:[{date:today(),text:"아르카나 마법 아카데미에 입학했습니다."}]});
let state = load();
function load(){try{return {...initial(),...JSON.parse(localStorage.getItem(STORE_KEY)||"{}")}}catch{return initial()}}
function save(){localStorage.setItem(STORE_KEY,JSON.stringify(state));$("saveStatus").textContent="✓ 기기 저장됨"}
function addExp(n,reason){state.xp+=n;let before=state.level;state.level=Math.floor(state.xp/100)+1;if(state.level>before)chronicle(`레벨 ${state.level} 달성! 새로운 가능성이 열렸습니다.`);save();render()}
function chronicle(text){state.chronicles.unshift({date:today(),text});state.chronicles=state.chronicles.slice(0,30)}
function dayLogs(){return state.logs.filter(x=>x.date===today())}
function totalMinutes(logs){return logs.reduce((s,x)=>s+x.minutes,0)}
function weekStart(){let d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.toLocaleDateString("en-CA")}
function weekLogs(){return state.logs.filter(x=>x.date>=weekStart()&&x.date<=today())}
function subjectName(v){return ({math:"마법 이론 연구",korean:"고대 문헌 해독",english:"고대 언어 연구",science:"원소학 연구",social:"제국사 연구",etc:"자유 연구"})[v]||"자유 연구"}
function fmt(min){return `${Math.floor(min/60)}h ${String(min%60).padStart(2,"0")}m`}
function render(){
 const now=new Date();$("todayDate").textContent=now.toLocaleDateString("ko-KR",{year:"numeric",month:"long",day:"numeric",weekday:"long"});
 $("level").textContent=state.level;$("xpText").textContent=`${state.xp%100} / 100 EXP`;$("xpBar").style.width=`${state.xp%100}%`;
 $("todayHours").textContent=fmt(totalMinutes(dayLogs()));
 let attended=state.attendance.includes(today());$("attendanceBtn").textContent=attended?"출석 완료":"출석하기 +20 EXP";$("attendanceBtn").classList.toggle("done",attended);$("attendanceBtn").disabled=attended;$("attendanceHint").textContent=attended?"오늘의 출석이 기록되었습니다.":"오늘의 출석을 기록해 보세요.";
 let w=totalMinutes(weekLogs());$("weeklyHours").textContent=`${(w/60).toFixed(1)} / 25h`;$("weeklyBar").style.width=`${Math.min(100,w/1500*100)}%`;
 ["int","foc","wil","ach"].forEach(k=>{ $(k+"Stat").textContent=state.stats[k];$("detail"+k[0].toUpperCase()+k.slice(1)).textContent=state.stats[k]});
 renderQuests();renderLogs();renderExams();renderChronicle();
}
function renderQuests(){
 const done=state.quests[today()]||[];const qs=[["attendance","아카데미 출석","오늘의 출석을 기록하세요.",20,"✧"],["study60","기초 마력 수련","오늘 공부 시간 1시간을 달성하세요.",15,"◈"],["study180","집중 연구","오늘 공부 시간 3시간을 달성하세요.",25,"⌘"],["study300","심화 마법 연구","오늘 공부 시간 5시간을 달성하세요.",40,"✦"]];
 let mins=totalMinutes(dayLogs());let auto=["attendance","study60","study180","study300"].filter((k,i)=>i===0?state.attendance.includes(today()):mins>=[0,60,180,300][i]);
 $("questList").innerHTML=qs.map(([id,title,desc,reward,ico])=>{let isDone=done.includes(id)||auto.includes(id);return `<article class="panel quest ${isDone?"done":""}"><div class="quest-icon">${ico}</div><div class="quest-main"><b>${title}</b><p>${desc}</p></div><span class="quest-reward">+${reward} EXP</span><button class="quest-check" aria-label="${title} 완료">${isDone?"✓":"·"}</button></article>`}).join("");
}
function renderLogs(){$("logList").innerHTML=state.logs.slice().reverse().slice(0,15).map(x=>`<article class="panel log-item"><div><b>${subjectName(x.subject)} · ${fmt(x.minutes)}</b><p>${x.date}${x.note?" · "+escapeHtml(x.note):""}</p></div><span class="log-exp">+${x.exp} EXP</span></article>`).join("")||'<p class="hint">아직 기록이 없습니다.</p>'}
function renderExams(){$("examList").innerHTML=state.exams.slice().reverse().map(x=>`<article class="panel log-item"><div><b>${escapeHtml(x.name)}</b><p>${x.date} · 국어 ${x.k} / 수학 ${x.m} / 영어 ${x.e}</p></div><span class="log-exp">평가 기록</span></article>`).join("")}
function renderChronicle(){$("chronicleList").innerHTML=state.chronicles.map(x=>`<div class="chronicle-entry"><small>${x.date}</small>${escapeHtml(x.text)}</div>`).join("")}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("attendanceBtn").addEventListener("click",()=>{if(state.attendance.includes(today()))return;state.attendance.push(today());state.stats.wil++;chronicle("아카데미 출석을 완료했습니다.");addExp(20,"출석")});
$("studyForm").addEventListener("submit",e=>{e.preventDefault();let h=Math.max(0,Math.min(24,Number($("hours").value)||0)),m=Math.max(0,Math.min(59,Number($("minutes").value)||0)),minutes=h*60+m;if(!minutes){alert("수련 시간을 입력해 주세요.");return}let subject=$("subject").value,note=$("studyNote").value.trim(),exp=Math.floor(minutes/6);state.logs.push({date:today(),subject,minutes,note,exp});state.stats.foc+=Math.max(1,Math.floor(minutes/120));if(["math","korean","english","science","social"].includes(subject))state.stats.int+=Math.max(1,Math.floor(minutes/180));chronicle(`${subjectName(subject)} ${fmt(minutes)} 기록을 남겼습니다.`);addExp(exp,"수련");e.target.reset();$("hours").value=1;$("minutes").value=0});
$("examForm").addEventListener("submit",e=>{e.preventDefault();let grade=id=>$(id).value==="미입력"?"-":$(id).value;let exam={name:$("examName").value.trim(),date:$("examDate").value,k:grade("gradeK"),m:grade("gradeM"),e:grade("gradeE")};state.exams.push(exam);state.stats.ach+=2;chronicle(`${exam.name} 평가 결과를 기록했습니다.`);addExp(30,"평가");e.target.reset()});
$("clearLogsBtn").addEventListener("click",()=>{if(confirm("수련 기록을 모두 삭제할까요? 삭제한 기록은 복구할 수 없습니다.")){state.logs=[];save();render()}});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".tab-panel").forEach(x=>x.classList.add("hidden"));$("tab-"+b.dataset.tab).classList.remove("hidden")}));
$("backupBtn").addEventListener("click",()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="arcana-academy-backup.json";a.click();URL.revokeObjectURL(url)});
$("restoreInput").addEventListener("change",async e=>{let f=e.target.files[0];if(!f)return;try{let data=JSON.parse(await f.text());if(!Array.isArray(data.logs)||!Array.isArray(data.attendance))throw Error();state={...initial(),...data};save();render();alert("백업을 복원했습니다.")}catch{alert("올바른 아르카나 아카데미 백업 파일이 아닙니다.")}});
$("restoreBtn").addEventListener("click",()=>$("restoreInput").click());
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
save();render();
