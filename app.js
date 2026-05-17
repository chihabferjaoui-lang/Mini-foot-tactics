const pitch=document.getElementById('pitch');
const redList=document.getElementById('redList');
const blueList=document.getElementById('blueList');
const messages=document.getElementById('messages');
let players={red:['R1','R2','R3','R4','R5'],blue:['B1','B2','B3','B4','B5']};
const formations={box:{red:[[50,89],[32,69],[68,69],[28,45],[72,45]],blue:[[50,11],[32,31],[68,31],[28,55],[72,55]]},diamond:{red:[[50,89],[30,72],[70,72],[50,61],[50,45]],blue:[[50,11],[30,28],[70,28],[50,39],[50,55]]},defensive:{red:[[50,89],[23,73],[42,73],[58,73],[77,73]],blue:[[50,11],[23,27],[42,27],[58,27],[77,27]]},attacking:{red:[[50,89],[35,73],[65,73],[35,55],[65,55]],blue:[[50,11],[35,27],[65,27],[35,45],[65,45]]}};
function renderLists(){redList.innerHTML='';blueList.innerHTML='';Object.entries(players).forEach(([team,list])=>list.forEach((name,i)=>{const el=document.createElement('div');el.className='player-card';el.innerHTML=`<span>${name}</span><small>${team} #${i+1}</small>`;(team==='red'?redList:blueList).appendChild(el)}));}
function makeToken(team,name,i,x,y){const t=document.createElement('div');t.className=`token ${team}`;t.dataset.team=team;t.dataset.name=name;t.innerHTML=`${i+1}<small>${name}</small>`;pitch.appendChild(t);move(t,x,y);drag(t)}
function move(t,x,y){t.style.left=`calc(${x}% - 32px)`;t.style.top=`calc(${y}% - 32px)`}
function renderPitch(type='box'){pitch.querySelectorAll('.token').forEach(t=>t.remove());Object.entries(players).forEach(([team,list])=>list.slice(0,5).forEach((name,i)=>makeToken(team,name,i,...formations[type][team][i])))}
function drag(el){let active=false;el.addEventListener('pointerdown',e=>{active=true;el.setPointerCapture(e.pointerId);el.style.cursor='grabbing'});el.addEventListener('pointermove',e=>{if(!active)return;const r=pitch.getBoundingClientRect();const x=Math.max(4,Math.min(96,(e.clientX-r.left)/r.width*100));const y=Math.max(4,Math.min(96,(e.clientY-r.top)/r.height*100));move(el,x,y)});el.addEventListener('pointerup',()=>{active=false;el.style.cursor='grab'})}
document.getElementById('formationSelect').addEventListener('change',e=>renderPitch(e.target.value));document.getElementById('resetBtn').onclick=()=>renderPitch(document.getElementById('formationSelect').value);
document.getElementById('addPlayer').onclick=()=>{const name=document.getElementById('playerName').value.trim();const team=document.getElementById('teamSelect').value;if(!name||players[team].length>=5)return;players[team].push(name);document.getElementById('playerName').value='';renderLists();renderPitch(document.getElementById('formationSelect').value)};
document.getElementById('sendChat').onclick=()=>{const input=document.getElementById('chatText');if(!input.value.trim())return;const msg=document.createElement('div');msg.className='msg';msg.textContent=`Coach: ${input.value.trim()}`;messages.appendChild(msg);input.value='';messages.scrollTop=messages.scrollHeight};
document.getElementById('saveBtn').onclick=()=>{localStorage.setItem('miniFootPlayers',JSON.stringify(players));alert('Tactic saved in this browser.')};
document.getElementById('shareBtn').onclick=()=>navigator.clipboard?.writeText(location.href).then(()=>alert('Lobby link copied!'));
renderLists();renderPitch();messages.innerHTML='<div class="msg">System: Lobby created. Invite both teams and set your 5v5 tactic.</div>';
