const weightStages=[
 {form:'Hefty',img:'assets/avatar_hefty.jpg',rank:'E',min:185,max:999,sub:'185+ lbs. Starting point.'},
 {form:'Fat',img:'assets/avatar_fat.jpg',rank:'D',min:180,max:184.9,sub:'180–184 lbs. Momentum begins.'},
 {form:'Chunky',img:'assets/avatar_chunky.jpg',rank:'C-',min:175,max:179.9,sub:'175–179 lbs. You are moving.'},
 {form:'Average',img:'assets/avatar_average.jpg',rank:'C',min:170,max:174.9,sub:'170–174 lbs. Discipline showing.'},
 {form:'Fit',img:'assets/avatar_fit.jpg',rank:'B',min:165,max:169.9,sub:'165–169 lbs. Goal zone.'},
 {form:'Tone',img:'assets/avatar_tone.jpg',rank:'A',min:160,max:164.9,sub:'160–164 lbs. Strong and athletic.'},
 {form:'Lean',img:'assets/avatar_lean.jpg',rank:'S',min:0,max:159.9,sub:'159 lbs or less. Lean form.'}
];
const titles=[[1,'Recruit'],[11,'Student'],[21,'Operator'],[31,'Specialist'],[41,'Analyst'],[51,'Cyber Warrior'],[76,'Network+ Slayer'],[100,'Shadow Architect']];
const runTasks=[
 {id:'run1',title:'Run / Walk 1 mile',xp:35},{id:'run2',title:'Run / Walk 2 miles',xp:60},{id:'run5k',title:'5K effort',xp:100},{id:'steps8',title:'8,000 steps',xp:40},{id:'steps10',title:'10,000 steps',xp:60}
];
const workoutTasks=[
 {id:'workout',title:'Workout complete',xp:100},{id:'push',title:'Push day',xp:100},{id:'pull',title:'Pull day',xp:100},{id:'legs',title:'Leg day',xp:110},{id:'mobility',title:'Mobility / stretching',xp:30}
];
const studyTasks=[
 {id:'study60',title:'Study 60 minutes',xp:100},{id:'notes',title:'Review notes',xp:50},{id:'wrong',title:'Wrong-answer review',xp:75},{id:'flash',title:'Flashcards',xp:75},{id:'pbq',title:'PBQ practice',xp:100}
];
const badgeList=[['First Blood','Complete first task','✅'],['Body Work','Complete body task','💪'],['Mind Work','Complete study task','📘'],['Day Won','Claim a full day','🔥'],['7 Streak','7 day streak','⚡'],['Fit Zone','Reach 165–169 lbs','🏋️'],['Lean Form','Reach 159 or less','👑'],['Boss Slayer','Defeat Network+ boss','🏆'],['Dion Grind','Complete 18 more sections','⚔️'],['75 Days','Finish discipline board','🧱']];
let state=JSON.parse(localStorage.getItem('richardPwaV5')||'{}');
state.weight??=185; state.bodyXp??=0; state.studyXp??=0; state.level??=1; state.done??={}; state.sections??=10; state.practice??=0; state.pbq??=0; state.streak??=0; state.days??=0; state.badges??={};

function save(){localStorage.setItem('richardPwaV5',JSON.stringify(state))}
function totalXp(){return state.bodyXp+state.studyXp}
function level(){return Math.floor(totalXp()/1000)+1}
function title(){return titles.slice().reverse().find(t=>level()>=t[0])[1]}
function stage(){return weightStages.find(s=>state.weight>=s.min&&state.weight<=s.max)||weightStages[0]}
function toast(m){let t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
function unlock(n){state.badges[n]=true}
function addXp(cat,xp){ if(cat==='body') state.bodyXp+=xp; else state.studyXp+=xp; state.level=level(); save(); render(); }
function allDoneCount(prefix){return Object.keys(state.done).filter(k=>k.startsWith(prefix)&&state.done[k]).length}
function completedTasks(){return Object.values(state.done).filter(Boolean).length}
function render(){
 const s=stage(); avatar.src=s.img; formName.textContent=s.form; formSub.textContent=s.sub; weightNow.textContent=state.weight; rankChip.textContent=s.rank+' Rank'; levelChip.textContent='Level '+level(); titleChip.textContent=title(); levelXp.textContent=totalXp()%1000; levelBar.style.width=((totalXp()%1000)/1000*100)+'%';
 weightLost.textContent=Math.max(0,(185-state.weight).toFixed(1)); weightBar.style.width=Math.min(100,Math.max(0,(185-state.weight)/20*100))+'%'; disciplineDays.textContent=state.days; streak.textContent=state.streak;
 bodyXpText.textContent=state.bodyXp+' Body XP'; studyXpText.textContent=state.studyXp+' Study XP'; bodyBar.style.width=Math.min(100,state.bodyXp/8000*100)+'%'; studyBar.style.width=Math.min(100,state.studyXp/8000*100)+'%';
 let hp=Math.max(0,50000-((state.sections-10)*1000)-(state.practice*3000)-(state.pbq*750)); bossHp.textContent=hp.toLocaleString()+' HP'; bossBar.style.width=(hp/50000*100)+'%'; sectionText.textContent=state.sections+'/28'; practiceText.textContent=state.practice; pbqText.textContent=state.pbq; if(hp===0)unlock('Boss Slayer'); if(state.sections>=28)unlock('Dion Grind');
 renderTasks('run',runTasks,runTasksEl,'body'); renderTasks('workout',workoutTasks,workoutTasksEl,'body'); renderTasks('study',studyTasks,studyTasksEl,'study');
 runCheck.textContent=allDoneCount('run'); workoutCheck.textContent=allDoneCount('workout'); studyCheck.textContent=allDoneCount('study'); totalCheck.textContent=completedTasks();
 renderHeatmap(); renderWeightMap(); renderBadges();
}
function renderTasks(prefix,arr,box,cat){box.innerHTML=''; arr.forEach(t=>{let id=prefix+'_'+t.id, done=!!state.done[id]; let el=document.createElement('div'); el.className='task '+(done?'done':''); el.innerHTML=`<div class="check">✓</div><div><div class="task-title">${t.title}</div><small>${cat==='body'?'Body XP':'Study XP'}</small></div><div class="xp">+${t.xp}</div>`; el.onclick=()=>{if(done)return; state.done[id]=true; unlock('First Blood'); if(cat==='body')unlock('Body Work'); else unlock('Mind Work'); addXp(cat,t.xp); toast(`${cat==='body'?'Body':'Study'} XP +${t.xp}`)}; box.appendChild(el);});}
function renderHeatmap(){heatmap.innerHTML=''; for(let i=1;i<=75;i++){let d=document.createElement('div'); d.className='daybox '+(i<=state.days?'done':''); heatmap.appendChild(d);}}
function renderWeightMap(){weightMap.innerHTML=''; weightStages.forEach(s=>{let row=document.createElement('div'); row.className='wrow '+(stage().form===s.form?'active':''); let range=s.min===0?'159 or less':s.max===999?'185+':`${s.min}-${s.max}`; row.innerHTML=`<b>${s.form}</b><span>${range} lbs</span>`; weightMap.appendChild(row);});}
function renderBadges(){badges.innerHTML=''; if(state.weight<=169.9)unlock('Fit Zone'); if(state.weight<=159.9)unlock('Lean Form'); if(state.streak>=7)unlock('7 Streak'); if(state.days>=75)unlock('75 Days'); badgeList.forEach(([n,d,i])=>{let open=!!state.badges[n]; let el=document.createElement('div'); el.className='badge '+(open?'unlocked':''); el.innerHTML=`<span>${open?i:'🔒'}</span><b>${n}</b><br><small>${open?d:'Locked'}</small>`; badges.appendChild(el);});}
saveWeight.onclick=()=>{let w=parseFloat(weightInput.value); if(!isNaN(w)&&w>100&&w<250){state.weight=w; save(); render(); toast('Weight saved. Avatar updated.')}};
sectionBtn.onclick=()=>{if(state.sections<28){state.sections++; addXp('study',150); toast('Section complete: -1,000 HP')}};
practiceBtn.onclick=()=>{state.practice++; addXp('study',300); toast('Practice/review complete: -3,000 HP')};
pbqBtn.onclick=()=>{state.pbq++; addXp('study',100); toast('PBQ/flashcards complete: -750 HP')};
claimDay.onclick=()=>{let run=allDoneCount('run')>0, workout=allDoneCount('workout')>0, study=allDoneCount('study')>0; if(run&&workout&&study){state.streak++; state.days=Math.min(75,state.days+1); state.done={}; unlock('Day Won'); addXp('body',100); addXp('study',100); toast('Day won: +100 Body / +100 Study')} else {state.streak=Math.max(0,state.streak-1); state.bodyXp=Math.max(0,state.bodyXp-150); state.done={}; save(); render(); toast('Need run/steps + workout + study. Body XP penalty.')}};
resetBtn.onclick=()=>{if(confirm('Reset all app progress?')){localStorage.removeItem('richardPwaV5');location.reload()}};
const runTasksEl=document.getElementById('runTasks'), workoutTasksEl=document.getElementById('workoutTasks'), studyTasksEl=document.getElementById('studyTasks');
render();
if('serviceWorker' in navigator){navigator.serviceWorker.register('service-worker.js').catch(()=>{});}
