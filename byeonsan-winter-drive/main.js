'use strict';
const $=s=>document.querySelector(s);
const icons={
 undo:'M3 4v6h6M3.5 10a9 9 0 1 1 1.6 8',
 printer:'M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v7H6zM18 11.5h.4',
 car:'M4 9l1.7-4A2 2 0 0 1 7.6 4h8.8a2 2 0 0 1 1.9 1L20 9M4 9h16l2 3v5H2v-5zM4 17v3h2v-3M18 17v3h2v-3M5.5 13h2M16.5 13h2M2 8h1M21 8h1',
 moon:'M20.9 14a9.25 9.25 0 1 1-11-11A8 8 0 0 0 21 14ZM17 3v5M14.5 5.5h5',
 bed:'M2 18v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5M4 11V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M7 11V8h4v3M13 11V8h4v3M2 16h20M3 16v4M21 16v4',
 camera:'M2 9q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2zM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0',
 prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',
 calendar:'M4 5h16q1 0 1 2v13q0 1-2 1H5q-2 0-2-1V7q0-2 1-2ZM3 10h18M7 3v4M17 3v4M7 14h1M12 14h1M7 17h1M12 17h1',
 edit:'M13.5 5.5l5 5M4 15l12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1z',
 order:'M4 7l3-3 3 3M7 4v16M14 17l3 3 3-3M17 4v16',
 clock:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 6v6l3.5 2',
 map:'M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15M16 6v15',
 expand:'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6',
 check:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5L5 19',remove:'M5 12h14',add:'M5 12h14M12 5v14',
 walk:'M10 21l2-5-3-5 2-5 3 6 4 1M4 13l2-4 5-3M12 16l5 5M14 3a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 sun:'M2 16h20M5 20h14M6.5 16a5.5 5.5 0 0 1 11 0M12 3v3M3 7l2 2M19 9l2-2',
 water:'M2 6q3 3 6 0 3-3 7 0t7 0M2 12q3 3 6 0 3-3 7 0t7 0M2 18q3 3 6 0 3-3 7 0t7 0',
 info:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 11v5M12 7.5v.2',
 flag:'M5 21V4q3-2 7 0t8 0v10q-4 2-8 0t-7 0',
 phone:'M7 3H4q-2 0-1 4C4 14 10 20 18 21q3 .5 3-2v-3l-5-2-2 2q-5-2-6-6l2-2z',
 grip:'M9 5v.5M15 5v.5M9 12v.5M15 12v.5M9 19v.5M15 19v.5',
 steam:'M2 13q1 7 10 7t10-7M6 10q2-2 0-4t0-4M12 10q2-2 0-4t0-4M18 10q2-2 0-4t0-4'
};
const ic=(n,c='')=>`<svg aria-hidden="true" class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${n==='grip'?3.4:1.8}"><path d="${icons[n]}"/></svg>`;
document.querySelectorAll('i[data-icon]').forEach(i=>i.outerHTML=ic(i.dataset.icon));
const link=(label,url)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const imageTag=(id,css='')=>`<img class="${css}" src="./photos/${id}.webp" alt="${photos[id][1]}">`;
const source=id=>link(photos[id][2],photos[id][3]);
const storageKey='byeonsan.dates.v2';
let day=0,plan=makeDefault(),editing=false,saved=true,slide=0,section='schedule',filter='전체';
const main=$('#main'),dialog=$('#dialog');
const validDate=v=>typeof v==='string'&&/^(20\d{2})-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))&&dayOf(v,0)===v;
const savedPlans=new Map();
function validPlan(v){
 const valid=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 return v&&validDate(v.date)&&Array.isArray(v.order)&&v.order.length===2&&Array.isArray(v.times)&&makeDefault().order.every((a,d)=>valid(v.times[d],0,1439)&&Array.isArray(v.order[d])&&JSON.stringify([...a].sort())===JSON.stringify([...v.order[d]].sort())&&a.every(id=>valid(v.mins?.[id],5,360)));
}
function chooseDate(iso){
 if(iso===plan.date)return;
 savedPlans.set(plan.date,plan);
 if(savedPlans.has(iso))plan=savedPlans.get(iso);
 else if(options.includes(iso))plan=makeDefault(iso);
 else plan=JSON.parse(JSON.stringify({...plan,date:iso}));
}
try{
 const restored=JSON.parse(localStorage.getItem(storageKey));
 if(restored){
  for(const entry of restored.plans)if(validPlan(entry))savedPlans.set(entry.date,entry);
  plan=savedPlans.get(restored.active)||plan;
 }else{
  const old=JSON.parse(localStorage.getItem('byeonsan.route.v1'));
  if(validPlan(old)){
   const newDate=options.includes(old.date)?old.date:options[0];
   if(old.date!==newDate)savedPlans.set(old.date,old);
   plan=makeDefault(newDate);
   const previous=makeDefault();
   previous.mins.dinner=55;
   plan.times=old.times.slice();
   old.order.forEach((a,i)=>{if(a.join()!==previous.order[i].join())plan.order[i]=a.slice()});
   for(const id in places)if(old.mins[id]!==previous.mins[id])plan.mins[id]=old.mins[id];
  }
 }
}catch{}
function save(){
 savedPlans.set(plan.date,plan);
 try{localStorage.setItem(storageKey,JSON.stringify({active:plan.date,plans:[...savedPlans.values()]}));saved=true}catch{saved=false}
 $('#status').textContent=saved?'날짜별로 이 브라우저에 자동 저장됩니다.':'이 브라우저에서는 새로고침 시 변경 내용이 사라집니다.';
}
let timeout;
function toast(msg){
 const el=$('#notice');el.textContent=msg;el.classList.add('show');
 clearTimeout(timeout);timeout=setTimeout(()=>el.classList.remove('show'),2450);
}
const slides=['sun','cliff','stay','twilight'];
function showCover(){
 const id=slides[slide];$('#cover').innerHTML=imageTag(id,id);
 $('#caption').innerHTML=ic('camera')+photos[id][0];
}
const stamp=n=>`${n>=1440?`<small>+${Math.floor(n/1440)}일</small>`:''}${hm(n)}`;
const category=p=>`<span class="tag ${p.cat==='관광'?'view':p.cat==='숙소'?'room':p.cat==='휴식'?'bath':'meal'}">${p.cat}</span>`;
const legHTML=leg=>leg.min?`<div class="leg">${ic(leg.mode==='차량'?'car':'walk')}${leg.mode} 약 ${duration(leg.min)}</div>`:'';
const clockButton=(d,t,label)=>`<button class="timebtn" data-act="time" data-day="${d}" aria-label="${label} ${hm(t)} 변경">${hm(t)} ${ic('edit')}</button>`;
function summaryFor(id,iso){
 if(id==='cliff'&&iso===options[0])return '간조는 일몰 후 19:11 · 해안 산책로에서 조망';
 if(id==='cliff'&&iso===options[1])return '낮 간조 12:12 · 현장 출입 안내 확인';
 if(id==='sun'&&tides[iso])return `일몰 ${hm(tides[iso].sun)} · 수련원 앞 해변에서 노을 감상`;
 return places[id].short;
}
function rows(d,s,edit){
 return s.rows.map(({id,p,leg,t,end,mins,warn,iso},i)=>`
  ${legHTML(leg)}
  <div class="event ${edit?'changing':''}" data-id="${id}" ${edit?'draggable="true"':''}>
   <div class="slot">${stamp(t)}<span>${stamp(end)}</span></div><span class="node">${i+1}</span>
   <div class="stop">
    ${edit?`<div class="editrow">${ic('grip')}<div class="grow"><strong>${p.name}</strong>
    <button class="editmins" data-act="duration" data-id="${id}">${ic('clock')}${duration(mins)}${ic('edit')}</button></div>
    <div class="arrows"><button aria-label="${p.name} 위로" data-move="-1" ${i===0?'disabled':''}>${ic('up')}</button><button aria-label="${p.name} 아래로" data-move="1" ${i===s.rows.length-1?'disabled':''}>${ic('down')}</button></div></div>`:
    `<button class="place" data-place="${id}" aria-label="${p.name} 상세 정보">
     ${imageTag(p.pic||id,'thumb')}
     <span class="description"><span class="meta">${category(p)}<span>${ic('clock')}체류 ${duration(mins)}</span></span><strong>${p.name}</strong><span class="short">${summaryFor(id,iso)}</span></span>${ic('next','chev')}
    </button>`}
    ${warn.map(w=>`<div class="warning">${ic('info')}${w}</div>`).join('')}
   </div>
  </div>`).join('');
}
function timeline(s,d,edit=false){
 return `<div class="timeline ${edit?'edit':''}">
  <div class="event origin"><div class="slot">${clockButton(d,s.start,'시작 시간')}</div><span class="node">${ic(d?'bed':'car')}</span><div class="originName">${d?'소노벨 변산':'대전 출발'}<button class="startEdit" data-act="time" data-day="${d}">${d?'시작':'출발'} 시간 변경${ic('down')}</button></div></div>
  ${rows(d,s,edit)}${s.back.min?legHTML(s.back):'<div class="roomline"></div>'}
  <div class="event final"><div class="slot">${stamp(s.end)}</div><span class="node">${ic(d?'flag':'moon')}</span><strong>${d?'대전 도착':'소노벨 변산 숙박'}</strong></div>
 </div>`;
}
function tidePanel(iso){
 const tide=tides[iso];
 return `<div class="tipbox"><h3>${ic('sun')}격포항 물때와 일몰 <small class="tideDate">${monthDay(iso)}</small></h3>
 ${tide?`<dl class="tideRows"><div><dt>간조</dt><dd>${tide.low}</dd></div><div><dt>만조</dt><dd>${tide.high}</dd></div><div><dt>일몰</dt><dd>${hm(tide.sun)}</dd></div></dl>`:''}
 <p>${tide?tide.note:'아래 물때표에서 당일 간조와 일몰 시각을 확인하세요.'} ${options.includes(iso)?'현장 출입 통제를 우선하세요.':''}</p>
 ${link('바다타임에서 물때표 확인',tideLink(iso))}</div>`;
}
function choices(){
 return `<div role="group" class="choices" aria-label="여행 날짜 선택">${options.map(iso=>{
  const tide=tides[iso],selected=plan.date===iso;
  return `<button data-option="${iso}" aria-pressed="${selected}" aria-label="12월 ${iso.slice(-2)}일 월요일부터 ${dayOf(iso,1).slice(-2)}일 화요일까지">
  <span class="choiceTitle"><span class="choiceMark">${selected?ic('check'):''}</span>${monthDay(iso)} – ${monthDay(dayOf(iso,1))}</span>
  <span class="choiceMeta">${tide.noon} <span>·</span> 일몰 ${hm(tide.sun)}</span></button>`;
 }).join('')}</div>`;
}
function side(s){
 return `<aside>
 <section class="mapbox"><div class="maptitle"><h2>${ic('map')}${day+1}일차 이동 경로</h2><button data-act="map" aria-label="경로 크게 보기">${ic('expand')}</button></div>
 <div class="graphic">${diagram(plan,day)}</div>
 <div class="stats">${[['이동 시간',duration(s.moving)],['체류 시간',duration(s.stay)],[day?'대전 도착':'일정 종료',stamp(s.end)]].map(([k,v])=>`<div><span>${k}</span><strong>${v}</strong></div>`).join('')}</div></section>
 ${tidePanel(s.date)}${day===0?'':`<div class="tipbox"><h3>${ic('info')}둘째 날 아침</h3><p>더 테이블 조식은 09:30 입장 마감, 객실 체크아웃은 11:00까지입니다. 내소사로 떠나기 전에 결빙과 탐방로 상황을 확인하세요.</p>${link('국립공원 통제 현황',park)}</div>`}
 <p class="fineprint">지도는 방문 순서를 나타낸 약도입니다. 이동시간은 주차와 휴식을 고려한 예상치로 실제 교통 상황에 따라 달라집니다.</p></aside>`;
}
function planner(days){
 const s=days[day],warnings=s.rows.filter(x=>x.warn.length).length,other=days[1-day].rows.filter(x=>x.warn.length).length;
 return `<div class="layout"><section class="schedule" aria-label="일정표">
 ${choices()}
 <div class="toolbar">
 <div class="days">${days.map((x,d)=>`<button class="day" data-day="${d}" aria-pressed="${day===d}">${d+1}일차</button>`).join('')}</div>
 <button class="datebtn" data-act="date" aria-label="여행 날짜 변경">${ic('calendar')}<span>${s.date.slice(0,4)}.${monthDay(s.date)}</span>${ic('down')}</button>
 <button class="btn editbtn ${editing?'primary':''}" data-act="edit">${ic(editing?'check':'order')}<span>${editing?'편집 완료':'일정 편집'}</span></button></div>
 <div class="mini"><button data-act="map">${ic('map')}경로 보기</button><span>이동 ${duration(s.moving)}</span><span>${day?'도착':'종료'} ${stamp(s.end)}</span></div>
 ${editing?`<div class="explain">${ic('info')}<span>위아래 버튼으로 순서를 바꾸고 체류 시간을 눌러 조정하세요. 변경 사항은 바로 반영됩니다.</span></div>`:''}
 ${warnings||other?`<div class="alert">${ic('info')}${warnings?`운영시간 등 확인이 필요한 장소가 ${warnings}곳 있습니다.`:''}${other?`<button data-day="${1-day}">${2-day}일차 ${other}곳 확인</button>`:''}</div>`:''}
 ${timeline(s,day,editing)}
 <div class="endrow"><button class="btn" data-day="${1-day}">${ic('calendar')}${2-day}일차 일정 보기</button></div>
 </section>${side(s)}</div>`;
}
function placesView(){
 const ids=plan.order.flat(),tabs=['전체','관광','식당','숙소·휴식'];
 return `<section class="section"><h2>장소 모음</h2><div class="filters">${tabs.map(tab=>`<button data-filter="${tab}" aria-pressed="${tab===filter}">${tab}</button>`).join('')}</div>
 <div class="grid">${ids.filter(id=>id!=='checkout'&&(filter==='전체'||filter===({'관광':'관광','숙소':'숙소·휴식','휴식':'숙소·휴식'}[places[id].cat]||'식당'))).map(id=>{
 const p=places[id];return `<button class="tile" data-place="${id}">${imageTag(p.pic||id)}<span>${category(p)}<strong>${id==='stay'?'소노벨 변산':p.name}</strong></span><p>${p.short}</p></button>`}).join('')}</div></section>`;
}
function tips(days){
 return `<section class="section tips"><h2>겨울 여행 정보</h2>
 <p>2026년 12월 13일 공개 안내를 확인했습니다. 기상 악화나 점검으로 달라질 수 있는 사항은 방문 당일 다시 확인하세요.</p>
 <div class="tipsgrid">${tidePanel(days[0].date)}${tidePanel(days[1].date)}</div><div>
 <div class="tipbox"><h3>${ic('steam')}관광 후 사우나</h3><p>${places.spa.info} 천연온천수 사용 여부는 확인되지 않았습니다.</p>${link('소노벨 공식 안내',saunaLink)}</div></div>
 <h3>겨울 운영시간과 휴무</h3>
 ${plan.order.flat().filter(id=>id!=='checkout').map(id=>{const p=places[id];return `<article><button data-place="${id}">${p.name}${ic('next')}</button><div><p>${p.info}</p><div class="sources">${p.src.map(a=>link(...a)).join('')}<a href="tel:${p.tel}">${p.tel}</a></div></div></article>`}).join('')}
 <h3>출발 전에</h3><p>방풍 외투와 미끄럼에 강한 신발을 준비하세요. 현장 기상과 통제 상황을 우선하고, 해안 산책은 밝을 때 마치세요. ${link('탐방로 통제 확인',park)}</p>
 <p>대전 시내에서 승용차로 출발하는 일정입니다. 구간별 시간은 실시간 길 찾기와 차이가 있으며 숙소와 식당은 별도 예약이 필요할 수 있습니다.</p>
 <h3>사진 출처</h3><p>사진은 각각 촬영 시기가 달라 실제 적설량과 방문 당일 풍경에 차이가 있습니다. 사진 제목을 누르면 크게 볼 수 있습니다.</p>
 ${Object.entries(photos).map(([id,meta])=>`<div class="photoRow"><button data-photo="${id}">${ic('camera')}${meta[0]}</button>${source(id)}</div>`).join('')}</section>`;
}
function render(){
 const days=schedule(plan);
 document.querySelectorAll('nav a').forEach(a=>{a.toggleAttribute('aria-current',a.hash==='#'+section);if(a.hash==='#'+section)a.setAttribute('aria-current','page')});
 main.innerHTML=section==='schedule'?planner(days):section==='places'?placesView():tips(days);
}
function dialogHTML(title,body,type=''){
 dialog.className=type;dialog.innerHTML=`<div class="dhead"><h2 id="dialogtitle">${title}</h2><button aria-label="닫기" data-act="close">${ic('close')}</button></div><div class="dbody">${body}</div>`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function photo(id){
 const [name,alt]=photos[id];
 dialogHTML(name,`${imageTag(id,'full')}<div class="photocap"><p>${alt}</p>사진 출처　${source(id)}</div>`,'lightbox');
}
function details(id){
 const p=places[id],pic=p.pic||id,d=plan.order.findIndex(arr=>arr.includes(id)),r=schedule(plan)[d].rows.find(row=>row.id===id);
 const search='https://map.naver.com/p/search/'+encodeURIComponent(p.query||'부안 '+p.name);
 dialogHTML(p.name,`<button data-photo="${pic}" class="zoom" aria-label="사진 크게 보기">${imageTag(pic)}<span>${ic('expand')}</span></button>
 <div class="inset"><div class="caption">사진 출처　${source(pic)}</div>
 <div class="detailtime">${category(p)} ${monthDay(r.iso)}　${hm(r.t)}~${hm(r.end)}<button data-act="duration" data-id="${id}">${duration(r.mins)}${ic('edit')}</button></div>
 ${r.warn.map(w=>`<div class="warning">${w}</div>`).join('')}
 <p>${p.desc}</p><h3>${ic('clock')}운영시간과 휴무</h3><p>${p.info}</p>
 <div class="sources">${p.src.map(a=>link(...a)).join('')}</div>
 ${['cliff','sun','beach'].includes(id)?tidePanel(r.iso):''}
 <h3>${ic('pin')}찾아가기</h3><p>전북 부안군 ${p.addr}</p>
 <div class="contact"><a class="btn" href="tel:${p.tel}">${ic('phone')}${p.tel}</a><a class="btn primary" href="${search}" target="_blank" rel="noopener noreferrer">${ic('map')}지도 열기</a></div>
 <span class="checked">공개 정보 확인일 2026.12.13</span></div>`,'detail');
}
function mapView(){
 const s=schedule(plan)[day];
 dialogHTML(`${day+1}일차 이동 경로`,`${diagram(plan,day,true)}<div class="inset"><p>방문 순서를 나타낸 약도입니다. 장소를 선택하면 주소와 지도를 볼 수 있습니다.</p>
 ${s.rows.map(({id,p,t},i)=>`<button data-place="${id}" class="maprow"><b>${i+1}</b>${p.name}<span>${stamp(t)}</span>${ic('next')}</button>`).join('')}</div>`,'largemap');
}
function editor(kind,id,d=day){
 const isDate=kind==='date',isTime=kind==='time',v=plan.mins[id];
 const name=isDate?'여행 날짜 변경':isTime?`${d+1}일차 ${d?'시작':'출발'} 시간`:places[id].name;
 const input=isDate?`<label>1일차 출발일<input type="date" name="entry" required min="2000-01-01" max="2099-12-30" value="${plan.date}"></label><p>둘째 날은 다음 날로 설정됩니다. 날짜별로 편집한 내용은 따로 저장됩니다.</p>`:isTime?`<label>${d?'소노벨 변산에서 일정 시작':'대전에서 출발'}<input type="time" name="entry" required value="${hm(plan.times[d])}"></label><p>이날 방문할 모든 장소의 도착과 종료 시각을 다시 계산합니다.</p>`:
 `<label for="mins">체류 시간 (분)</label><div class="step"><button type="button" data-step="-5" aria-label="5분 줄이기">${ic('remove')}</button><input id="mins" type="number" inputmode="numeric" name="entry" min="5" max="360" required value="${v}"><button type="button" data-step="5" aria-label="5분 늘리기">${ic('add')}</button></div><p>5분부터 360분까지 직접 입력할 수 있습니다.</p>`;
 dialogHTML(name,`<form>${input}<div class="contact"><button type="button" data-act="close" class="btn">취소</button><button type="submit" class="btn primary">적용</button></div></form>`,'compact');
 dialog.querySelector('form').onsubmit=ev=>{
  ev.preventDefault();
  const val=new FormData(ev.currentTarget).get('entry');
  if(isDate){if(!validDate(val))return;chooseDate(val)}
  else if(isTime){const [h,m]=val.split(':').map(Number);plan.times[d]=60*h+m}
  else plan.mins[id]=Number(val);
  dialog.close();save();render();toast('일정을 다시 계산했습니다.');
 };
}
function go(){
 section=['places','tips'].includes(location.hash.slice(1))?location.hash.slice(1):'schedule';
 editing=false;render();
 if(location.hash)window.scrollTo(0,main.offsetTop-$('header').offsetHeight+5);
}
function keepPosition(selector,act){
 const old=main.querySelector(selector)?.getBoundingClientRect().top;
 act();save();render();
 const el=main.querySelector(selector);
 if(el&&old!=null)window.scrollBy(0,el.getBoundingClientRect().top-old);
}
function reorder(id,target){
 const a=plan.order[day],from=a.indexOf(id);
 if(from<0||target<0||target>=a.length||from===target)return;
 a.splice(target,0,a.splice(from,1)[0]);save();render();
 const row=main.querySelector(`.event[data-id="${id}"]`);
 row.classList.add('moved');
 if(row.getBoundingClientRect().bottom>innerHeight||row.getBoundingClientRect().top<150)row.scrollIntoView({block:'nearest'});
}
let dragged;
main.ondragstart=e=>{
 const r=e.target.closest('.changing');if(!r){e.preventDefault();return}
 dragged=r.dataset.id;e.dataTransfer.setData('text/plain',dragged);e.dataTransfer.effectAllowed='move';r.classList.add('dragging');
};
main.ondragover=e=>{
 const r=e.target.closest('.changing');if(!r||!dragged)return;
 e.preventDefault();main.querySelectorAll('.over').forEach(el=>el.classList.remove('over'));r.classList.add('over');
};
main.ondragend=()=>{dragged=null;main.querySelectorAll('.dragging,.over').forEach(el=>el.classList.remove('dragging','over'))};
main.ondrop=e=>{
 const r=e.target.closest('.changing');if(!r||!dragged)return;
 e.preventDefault();reorder(dragged,plan.order[day].indexOf(r.dataset.id));main.ondragend();
};
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button, a[href^="#"],[data-zone]');
 if(!el||el.disabled)return;
 if(el.matches('.brand')){e.preventDefault();history.replaceState(null,'',location.pathname);go();window.scrollTo(0,0);return}
 if(el.matches('a')){if(el.hash===location.hash)go();return}
 const {act,id,place,photo:pic,zone,day:d,filter:f,move,step}=el.dataset;
 if(el.dataset.option){
  const date=el.dataset.option;
  if(plan.date===date)return;
  chooseDate(date);save();render();
  main.querySelector(`[data-option="${date}"]`).focus({preventScroll:true});
  toast(`${monthDay(date)} 출발 일정으로 바꿨습니다.`);
  return;
 }
 if(zone){const ids=plan.order[day].filter(v=>places[v].zone===zone);if(ids.length>1){
 dialogHTML('소노벨 변산',`<div class="inset">${ids.map(i=>`<button class="maprow" data-place="${i}"><b>${plan.order[day].indexOf(i)+1}</b>${places[i].name}${ic('next')}</button>`).join('')}</div>`);
 }else details(ids[0]);return}
 if(place)return details(place);
 if(pic)return photo(pic);
 if(f){filter=f;render();return}
 if(move){
  const k=el.closest('.event').dataset.id;
  reorder(k,plan.order[day].indexOf(k)+Number(move));
  const b=main.querySelector(`.event[data-id="${k}"] [data-move="${move}"]`);if(b&&!b.disabled)b.focus({preventScroll:true});return;
 }
 if(step){const inp=$('#mins');inp.value=Math.max(5,Math.min(360,Number(inp.value)+Number(step)));return}
 if(!act&&d!=null){
  const bottom=el.closest('.endrow');day=Number(d);render();
  if(bottom)window.scrollTo({top:main.offsetTop-$('header').offsetHeight+5});return;
 }
 switch(act){
  case 'close':dialog.close();break;
  case 'credit':photo(slides[slide]);break;
  case 'next':case 'prev':slide=(slide+(act==='next'?1:slides.length-1))%slides.length;showCover();break;
  case 'date':case 'time':case 'duration':editor(act,id,d===undefined?day:Number(d));break;
  case 'map':mapView();break;
  case 'edit':keepPosition('.toolbar',()=>{editing=!editing});break;
  case 'print':window.print();break;
  case 'reset':dialogHTML('일정을 초기화할까요?',`<div class="inset"><p>${monthDay(plan.date)} 출발 일정만 초기화합니다. 다른 날짜에 저장한 일정은 그대로 유지됩니다.</p><div class="contact"><button class="btn" data-act="close">취소</button><button class="btn primary" data-act="confirm">초기화</button></div></div>`,'compact');break;
  case 'confirm':plan=makeDefault(plan.date);day=0;editing=false;dialog.close();save();render();toast('처음 일정으로 돌아왔습니다.');break;
 }
});
document.addEventListener('keydown',e=>{const n=e.target.closest('[data-zone]');if(n&&[' ','Enter'].includes(e.key)){e.preventDefault();n.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
window.addEventListener('beforeprint',()=>{
 $('#paper').innerHTML=schedule(plan).map((s,d)=>`<section><h1>변산반도 겨울여행</h1><h2>${d+1}일차　${s.date}　·　이동 ${duration(s.moving)}　·　체류 ${duration(s.stay)}</h2>
 ${tides[s.date]?`<p>격포항　간조 ${tides[s.date].low}　만조 ${tides[s.date].high}　일몰 ${hm(tides[s.date].sun)}</p>`:'' }
 <p>${hm(s.start)}　${d?'소노벨 변산':'대전 출발'}</p>
 ${s.rows.map(r=>`<article><strong>${stamp(r.t)} ~ ${stamp(r.end)}　${r.p.name}　·　체류 ${duration(r.mins)}</strong><span>${r.leg.min?r.leg.mode+' 약 '+duration(r.leg.min):''}</span><p>${r.p.addr}　${r.p.tel}</p><p>${r.p.info} ${r.warn.join(' ')}</p></article>`).join('')}
 <h3>${stamp(s.end)}　${d?'대전 도착':'소노벨 변산 숙박'}　${s.back.min?'차량 약 '+duration(s.back.min):''}</h3><p>2026.12.13 공개 정보 기준 · 교통 상황과 당일 운영시간 및 해안 물때를 확인하세요.</p></section>`).join('');
});
window.addEventListener('hashchange',go);
showCover();save();go();
