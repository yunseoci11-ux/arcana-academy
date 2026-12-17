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
const origins = [
 {id:"noble",name:"명문 귀족",bonus:{int:3,ach:2},story:["제국의 오래된 마도 귀족 가문에서 태어났습니다. 어린 시절부터 예법과 마법 이론을 배웠지만, 가문의 이름이 언제나 당신의 실력을 대신해 주지는 않는다는 사실도 일찍 깨달았습니다.","가문은 당신에게 높은 기대를 걸고 있습니다. 아카데미 입학은 영광인 동시에, 스스로의 가치를 증명해야 하는 첫 시험입니다."]},
 {id:"fallen",name:"몰락 귀족",bonus:{wil:3,int:1},story:["한때 이름을 떨쳤으나 지금은 쇠락한 귀족 가문의 후손입니다. 화려했던 저택은 오래전에 떠났고, 가문에 남은 것은 낡은 문장과 오래된 마법서뿐입니다.","당신은 잃어버린 가문의 명예를 되찾기 위해 아카데미에 지원했습니다. 누구보다 절실하지만, 그 사실을 쉽게 드러내지는 않습니다."]},
 {id:"commoner",name:"평민",bonus:{foc:3,wil:1},story:["마법과는 거리가 먼 평범한 마을에서 자랐습니다. 정식 교육을 받을 기회는 많지 않았지만, 스스로 책을 구하고 틈틈이 마법을 익혀 왔습니다.","우연히 드러난 마력 적성은 당신을 제국 최고의 마법 아카데미로 이끌었습니다. 출신은 다르지만 입학 시험의 결과는 누구도 부정할 수 없습니다."]},
 {id:"merchant",name:"상인 가문",bonus:{ach:3,foc:1},story:["제국 각지를 오가는 상인 가문에서 태어났습니다. 다양한 사람과 문물을 접하며 자랐고, 손익을 계산하고 기회를 읽는 일에 익숙합니다.","가문은 마법을 새로운 가능성으로 보았고, 당신은 그 기대를 안고 아카데미에 입학합니다. 낯선 세계에서도 실리를 찾는 감각은 유용한 무기가 될 것입니다."]}
];
const traits = [
 {name:"탐구심",desc:"새로운 지식과 원리를 파고드는 성향",stat:"int",bonus:3},
 {name:"냉철함",desc:"흔들리지 않고 상황을 분석하는 성향",stat:"foc",bonus:3},
 {name:"불굴의 의지",desc:"쉽게 포기하지 않고 끝까지 버티는 성향",stat:"wil",bonus:3},
 {name:"승부욕",desc:"목표를 세우고 성과를 증명하려는 성향",stat:"ach",bonus:3}
];
const dorms = [
 {id:"celestia",name:"별빛의 탑 · 셀레스티아",short:"셀레스티아",stat:"int",desc:"지식과 진리를 추구하는 기숙사. 고대 마법과 이론 연구에 뛰어난 학생들이 모이며, 학문적 성취와 지적 호기심을 중시합니다."},
 {id:"nocturne",name:"월영관 · 녹투르네",short:"녹투르네",stat:"wil",desc:"절제와 인내를 중시하는 기숙사. 위기 속에서도 흔들리지 않는 판단력과 강한 정신력을 지닌 학생들이 선택됩니다."},
 {id:"sylva",name:"청록의 정원 · 실바",short:"실바",stat:"foc",desc:"관찰과 조화, 정교한 마력 제어를 중시하는 기숙사. 꾸준한 훈련과 섬세한 집중력을 지닌 학생들이 모입니다."},
 {id:"ignis",name:"홍련의 관 · 이그니스",short:"이그니스",stat:"ach",desc:"도전과 성취를 중시하는 기숙사. 야망과 실행력을 바탕으로 자신의 한계를 넘으려는 학생들이 모입니다."}
];
const surnames=["에버렛","아르덴","벨로아","로젠크란츠","엘드리안","발렌티아","칼리온","드레이크","아스테르","베르크"];
const givenNames=["루시엔","세레나","에리온","엘리시아","카시안","이벨린","테오도르","아리아","레온하르트","리시아","로웬","셀레네","노엘","이안","에스텔"];
let draftCharacter=null;
function pick(arr){return arr[Math.floor(Math.random()*arr.length)]}
function makeCharacter(){
 const origin=pick(origins),trait=pick(traits),base={int:10,foc:10,wil:10,ach:10};
 Object.entries(origin.bonus).forEach(([k,v])=>base[k]+=v);base[trait.stat]+=trait.bonus;
 const name=`${pick(surnames)} ${pick(givenNames)}`;
 return {name,origin:origin.id,originName:origin.name,trait:trait.name,traitDesc:trait.desc,traitStat:trait.stat,baseStats:base,backstory:pick(origin.story),dormMode:"aptitude",dormId:null};
}
function assignedDorm(profile,mode){if(mode==="random")return pick(dorms);let key=Object.entries(profile.baseStats).sort((a,b)=>b[1]-a[1])[0][0];return dorms.find(d=>d.stat===key)||pick(dorms)}
function updateDraft(){
 if(!draftCharacter)draftCharacter=makeCharacter();
 $("characterName").value=draftCharacter.name;$("originPreview").textContent=draftCharacter.originName;$("traitPreview").textContent=`${draftCharacter.trait} · ${draftCharacter.traitDesc}`;$("backstoryPreview").textContent=draftCharacter.backstory;
 const mode=document.querySelector('input[name="dormMode"]:checked')?.value||"aptitude";let dorm=assignedDorm(draftCharacter,mode);draftCharacter.dormMode=mode;draftCharacter.dormId=dorm.id;
 $("dormPreviewName").textContent=dorm.name;$("dormPreviewDesc").textContent=dorm.desc;
}
function openCharacterSetup(){draftCharacter=state.character?JSON.parse(JSON.stringify(state.character)):makeCharacter();$("characterSetup").classList.remove("hidden");let mode=draftCharacter.dormMode||"aptitude";document.querySelector(`input[name="dormMode"][value="${mode}"]`).checked=true;updateDraft()}
function renderCharacter(){let c=state.character;if(!c){$("playerName").textContent="신입생";$("rankText").textContent="출신 미정 · 아카데미 1학년";$("dormText").textContent="기숙사 배정 대기";return}$("playerName").textContent=c.name;let o=origins.find(x=>x.id===c.origin);$("rankText").textContent=`${c.originName||o?.name||"출신 미상"} · ${c.trait||"미확인"}`;let d=dorms.find(x=>x.id===c.dormId);$("dormText").textContent=d?`✦ ${d.name}`:"기숙사 미배정"}
function render(){
 const now=new Date();$("todayDate").textContent=now.toLocaleDateString("ko-KR",{year:"numeric",month:"long",day:"numeric",weekday:"long"});
 renderCharacter();$("level").textContent=state.level;$("xpText").textContent=`${state.xp%100} / 100 EXP`;$("xpBar").style.width=`${state.xp%100}%`;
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
$("editCharacterBtn").addEventListener("click",openCharacterSetup);
$("rerollBtn").addEventListener("click",()=>{let mode=document.querySelector('input[name="dormMode"]:checked')?.value||"aptitude";draftCharacter=makeCharacter();document.querySelector(`input[name="dormMode"][value="${mode}"]`).checked=true;updateDraft()});
document.querySelectorAll('input[name="dormMode"]').forEach(r=>r.addEventListener("change",updateDraft));
$("rerollDormBtn").addEventListener("click",()=>{document.querySelector('input[name="dormMode"][value="random"]').checked=true;updateDraft()});
$("confirmCharacterBtn").addEventListener("click",()=>{let name=$("characterName").value.trim();if(!name){alert("이름을 입력해 주세요.");return}draftCharacter.name=name;let mode=document.querySelector('input[name="dormMode"]:checked')?.value||"aptitude";let dorm=assignedDorm(draftCharacter,mode);draftCharacter.dormMode=mode;draftCharacter.dormId=dorm.id;state.character=draftCharacter;state.name=name;Object.entries(draftCharacter.baseStats).forEach(([k,v])=>state.stats[k]=Math.max(state.stats[k]||10,v));chronicle(`${name}, ${draftCharacter.originName} 출신. ${dorm.short} 기숙사에 배정되었습니다.`);save();$("characterSetup").classList.add("hidden");render()});
$("backupBtn").addEventListener("click",()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="arcana-academy-backup.json";a.click();URL.revokeObjectURL(url)});
$("restoreInput").addEventListener("change",async e=>{let f=e.target.files[0];if(!f)return;try{let data=JSON.parse(await f.text());if(!Array.isArray(data.logs)||!Array.isArray(data.attendance))throw Error();state={...initial(),...data};save();render();if(!state.character)openCharacterSetup();alert("백업을 복원했습니다.")}catch{alert("올바른 아르카나 아카데미 백업 파일이 아닙니다.")}});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
save();render();if(!state.character)openCharacterSetup();
