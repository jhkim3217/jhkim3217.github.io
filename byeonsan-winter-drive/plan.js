'use strict';
const visit = id=>'https://access.visitkorea.or.kr/ms/detail.do?cotId='+id;
const sono='https://www.sonohotelsresorts.com/belle_bs/';
const dining=id=>'https://www.diningcode.com/profile.php?rid='+id;
const roomLink=sono+'roomsviewall/detail/RM00000445';
const saunaLink=sono+'sauna/detail/ADD00025830';
const tableLink=sono+'restaurant/detail/DIN00000434';
const buan='https://www.buan.go.kr/board/view.buan?boardId=';
const tideLink=date=>`https://m.badatime.com/view_day.jsp?cdate=${date}&idx=430`;
const park='https://www.knps.or.kr/front/portal/safe/acsCtrList.do?menuNo=8000340';
const hotel={zone:'H',addr:'변산면 소노로 10 · 소노벨 변산',tel:'1588-4888',query:'소노벨 변산',pic:'stay',src:[['소노벨 변산 객실 안내',roomLink]]};
const photos={
 sun:['솔섬 낙조','솔섬 위로 지는 해와 바다에 비친 햇빛','김영식 〈솔섬일몰〉 · 부안군',buan+'BBS_0000134&dataSid=152068&paging=ok&startPage=22'],
 twilight:['격포의 저녁','해가 진 격포해수욕장의 수평선','Choi Sun Photography','https://choisunphotography.com/byeonsan-peninsula-gyeokpo-beach'],
 beach:['격포해수욕장','높은 곳에서 바라본 격포해수욕장과 해안선','한국관광공사 · 바다온','https://www.badaon.or.kr/seantour_map/travel/destination/detail.do?destId=DEST001148'],
 cliff:['채석강','채석강의 층층이 쌓인 해안 절벽과 바다','스타투어','https://www.star7tour.com/goods/chaeseokgang'],
 stay:['소노벨 변산','바다 건너에서 바라본 소노벨 변산 전경','NOL · 소노벨 변산','https://nol.yanolja.com/stay/domestic/3000944'],
 spa:['소노벨 변산 사우나','소노벨 변산 사우나 공식 소개 사진의 수건과 나무 물통','소노호텔앤리조트',saunaLink],
 lunch:['바다마을식당','바다마을식당의 죽과 조개 요리','다이닝코드 · 바다마을',dining('x9nGsCiMPu1X')],
 dinner:['더 테이블 석식','소노벨 변산 더 테이블의 창가 좌석과 식당 내부','소노호텔앤리조트',tableLink],
 breakfast:['더 테이블','소노벨 변산 더 테이블의 뷔페 공간','소노호텔앤리조트',tableLink],
 temple:['내소사 설경','눈 덮인 내소사 사찰과 나무','한국관광공사 · 여행 숙소이야기','https://v.daum.net/v/yte79lmjLa'],
 gomso:['곰소 아리랑 식당','여러 종류의 젓갈이 담긴 백반 한 상','다이닝코드 · 곰소 아리랑 식당',dining('882CA4JN6gMU')],
 port:['곰소항','곰소 포구에 정박해 있는 어선','스포츠경향','https://sports.khan.co.kr/article/201301092120036']
};
const places={
 beach:{zone:'B',name:'격포해수욕장',cat:'관광',mins:70,
  short:'백사장을 따라 걷는 겨울 바다 산책',desc:'닭이봉과 채석강 사이에 펼쳐진 모래사장을 걸어보세요. 바람이 거세면 해변 뒤편 산책로에서 파도를 감상해도 좋습니다.',
  addr:'변산면 변산해변로 1',tel:'063-580-4493',info:'겨울은 해변 산책 일정입니다. 동절기 관람 시간과 정기 휴무일은 별도 공지가 없어 현장 통제를 확인하세요.',src:[['한국관광공사',visit('704728b0-d487-4d96-b5a4-fb139219ad93')]]},
 lunch:{zone:'L',name:'바다마을식당',cat:'점심',mins:90,
  short:'뜨끈한 백합죽과 바지락칼국수',desc:'백합죽과 바지락칼국수를 하나씩 시켜 나눠 먹기 좋은 격포의 식당입니다. 식사와 휴식 시간을 감안해 점심을 넉넉히 잡았습니다.',
  addr:'변산면 채석강길 11',tel:'063-581-4444',info:'08:00~20:00 · 수요일 휴무 · 마지막 주문 19:30. 겨울 임시 휴무와 재료 소진 여부는 전화로 확인하세요.',src:[['다이닝코드',dining('x9nGsCiMPu1X')],['테이블링','https://www.tabling.co.kr/place/677ccdc666de5f069881b0e6']],hours:[480,1200,1170,3]},
 stay:{...hotel,name:'소노벨 변산 체크인',cat:'숙소',mins:30,
  short:'짐을 풀고 바다를 보며 잠시 쉬어 가기',desc:'아빠와 아들이 각자 편하게 쉴 수 있는 트윈 객실을 추천합니다. 오션뷰와 침대 구성은 예약한 객실에 따라 달라집니다.',
  info:'체크인 15:00부터 · 다음 날 체크아웃 11:00까지. 정기 휴무 공지는 없으며 예약 확인서의 이용 시간을 우선하세요. 22시 이후 입실 시 미리 연락하세요.'},
 cliff:{zone:'C',name:'채석강',cat:'관광',mins:45,
  short:'책장을 포갠 듯한 해안 절벽과 파도',desc:'해변 쪽에서 층층이 쌓인 지층을 감상하세요. 간조 예보만으로 갯바위나 동굴 진입 가능 여부를 판단할 수 없습니다. 파도가 높거나 길이 얼었다면 해안 산책로에 머무세요.',
  addr:'변산면 변산해변로 1',tel:'063-582-7808',info:'상시 개방 · 연중무휴. 물때, 너울과 국립공원 통제에 따라 접근이 제한됩니다. 당일 탐방안내소와 현장 안내를 확인하세요.',src:[['한국관광공사',visit('7bc93132-e88e-43c1-a6fa-deca36218e1b')],['국립공원 통제 현황',park]]},
 sun:{zone:'S',name:'솔섬 낙조',cat:'관광',mins:50,
  short:'수련원 앞 해변에서 바라보는 서해 일몰',desc:'학생해양수련원 앞 해변에서 작은 섬의 소나무 사이로 지는 해를 기다려 보세요. 일몰 30분 전쯤 도착하면 하늘빛이 바뀌는 모습을 담을 수 있습니다.',
  addr:'변산면 변산로 3318 · 학생해양수련원 앞 해변',query:'전북 부안군 변산면 변산로 3318',tel:'063-580-4545',info:'조망 해변은 상시 개방 · 연중무휴. 물때와 기상에 따른 현장 통제를 따르세요. 섬에 들어가는 코스는 제외했습니다.',src:[['한국관광공사','https://korean.visitkorea.or.kr/detail/rem_detail.do?cotid=2cd35f68-4f88-4d4a-98da-71c64482e01b'],['부안군 변산마실길','https://www.buan.go.kr/masil/index.buan?menuCd=DOM_000002302004000000']]},
 dinner:{...hotel,name:'더 테이블 석식',cat:'저녁',mins:60,pic:'dinner',tel:'063-580-8833',
  short:'소노벨 웨스트타워에서 격포바지락비빔밥',desc:'두 여행일 모두 첫날이 월요일입니다. 격포항횟집은 월요일에 쉬는 경우가 많아 숙소의 한식당을 추천합니다. 웨스트타워 로비층에서 식사한 뒤 이스트타워 사우나로 이동하세요.',
  info:'석식 17:00~21:00 · 정기 휴무일은 별도 공지가 없습니다. 방문 전 연말 운영 여부와 마지막 주문 시간을 확인하세요.',src:[['더 테이블 공식 안내',tableLink],['격포항횟집 휴무 안내',buan+'BBS_0000245&dataSid=326316&menuCd=']],hours:[1020,1260]},
 spa:{...hotel,name:'소노벨 변산 사우나',cat:'휴식',mins:45,pic:'spa',
  short:'관광을 마치고 온탕과 사우나에서 휴식',desc:'이스트타워 로비층 오션플레이 안에 건식·습식 사우나가 있습니다. 천연온천수 사용 여부는 확인되지 않았습니다. 음주 후 이용은 피하세요.',
  info:'2026년 10월 12일~12월 31일 매일 06:00~20:00. 마지막 입장 시각과 정기 휴무일은 별도 표기가 없습니다. 1~2월 시간표와 점검 휴장은 방문 전 확인하세요.',src:[['소노벨 변산 사우나',saunaLink]]},
 breakfast:{...hotel,name:'더 테이블 조식',cat:'아침',mins:45,pic:'breakfast',tel:'063-580-8833',
  short:'웨스트타워 로비층에서 아침 뷔페',desc:'객실을 정리하기 전에 조식 뷔페에서 천천히 아침을 드세요. 마지막 입장은 오전 9시 30분입니다.',
  info:'조식 07:30~10:00 · 입장 마감 09:30. 정기 휴무일은 별도 공지가 없습니다. 혼잡도에 따라 운영이 달라질 수 있습니다.',src:[['소노벨 변산 더 테이블',tableLink]],hours:[450,600,570]},
 checkout:{...hotel,name:'소노벨 변산 체크아웃',cat:'숙소',mins:35,
  short:'객실 정리와 짐 챙기기',desc:'객실에 두고 가는 물건이 없는지 확인하고 차에 짐을 실은 뒤 내소사로 향하세요.',info:'체크아웃 11:00까지. 정기 휴무 공지는 없습니다. 예약 조건을 확인하세요.'},
 temple:{zone:'T',name:'내소사 전나무 숲길',cat:'관광',mins:90,
  short:'일주문부터 이어지는 숲길과 겨울 산사',desc:'일주문에서 시작하는 약 600m의 전나무 길을 지나 대웅보전까지 걸어보세요. 눈이 온 날은 결빙과 탐방로 통제 여부를 먼저 살펴보세요.',
  addr:'진서면 내소사로 191',tel:'063-583-7281',query:'부안 내소사 주차장',info:'연중무휴. 한국관광공사 안내가 국립공원 페이지는 동절기 07:00~18:00, 사찰 페이지는 일출~일몰로 다릅니다. 낮에 방문하고 당일 확인하세요.',src:[['내소사 안내',visit('1e25a913-555a-481a-8a87-c9b85d670f1b')],['공원 안내',visit('7011a37e-6b3c-4bfa-9ca8-5c369c2b90fb')],['탐방 통제',park]]},
 gomso:{zone:'G',name:'곰소 아리랑 식당',cat:'점심',mins:60,
  short:'여러 가지 곰소 젓갈을 곁들인 백반',desc:'곰소항 시장 앞에서 젓갈백반을 맛보세요. 식사 후에는 마음에 든 젓갈을 주변 상점에서 골라볼 수 있습니다.',
  addr:'진서면 곰소항길 77-1',tel:'063-582-7021',info:'08:00~18:00 · 정기 휴무 없음. 비정기 휴무가 있을 수 있어 미리 전화로 확인하세요.',src:[['관광정보','https://info.koreacharts.com/tour/2870355/contents.html'],['다이닝코드',dining('882CA4JN6gMU')]],hours:[480,1080]},
 port:{zone:'F',name:'곰소항',cat:'관광',mins:40,
  short:'어선이 정박한 포구와 젓갈 가게 구경',desc:'포구에서 곰소만의 풍경을 바라보고 젓갈 가게를 둘러보세요. 귀갓길에는 휴게소에서 한 번 쉬어 가는 시간을 넣었습니다.',
  addr:'진서면 곰소리 · 곰소항',tel:'063-581-5114',info:'항구는 상시 개방·연중무휴로 안내됩니다. 겨울철 작업 구역의 통제와 개별 상점 휴무·운영시간은 현장에서 확인하세요.',src:[['한국관광공사','https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=c54d68fb-c589-4e28-a482-576e4e7f482c'],['관광정보','https://festival.ttpk.co.kr/places/127690']]}
};
const options=['2026-12-21','2026-12-28'];
// Gyeokpo port prediction times (KST), checked 2026-12-13. See tideLink for source.
const tides={
 '2026-12-21':{low:'06:13 · 19:11',high:'12:29',sun:1045,noon:'만조 12:29',note:'낮 12:29에 물이 가장 높고 다음 간조는 해가 진 뒤입니다. 채석강은 해안 산책로에서 절벽을 감상하세요.'},
 '2026-12-22':{low:'07:11 · 20:09',high:'00:33 · 13:26',sun:1045,note:'격포항 기준입니다. 곰소항은 현장 물때와 출입 안내를 확인하세요.'},
 '2026-12-28':{low:'00:12 · 12:12',high:'05:40 · 18:15',sun:1049,noon:'간조 12:12',note:'낮 12:12 간조에 맞춰 채석강을 먼저 방문하는 코스입니다. 물이 다시 드는 시각과 너울에 주의하세요.'},
 '2026-12-29':{low:'00:56 · 12:59',high:'06:29 · 18:59',sun:1049,note:'격포항 기준입니다. 곰소항은 현장 물때와 출입 안내를 확인하세요.'}
};
function makeDefault(date=options[0]){
 const earlyCliff=date===options[1];
 const order=[earlyCliff?'cliff':'beach','lunch','stay',earlyCliff?'beach':'cliff','sun','dinner','spa'];
 const mins=Object.fromEntries(Object.entries(places).map(([id,p])=>[id,p.mins]));
 if(earlyCliff)Object.assign(mins,{cliff:70,beach:45,sun:55});
 return {date,times:[600,540],order:[order,['breakfast','checkout','temple','gomso','port']],mins};
}
const dayOf=(iso,offset)=>new Date(Date.parse(iso+'T00:00:00Z')+offset*86400000).toISOString().slice(0,10);
const weekday=iso=>new Date(iso+'T00:00:00Z').getUTCDay();
const pad=v=>String(v).padStart(2,'0');
const hm=m=>pad(Math.floor(m/60)%24)+':'+pad(m%60);
const duration=m=>[m>=60?Math.floor(m/60)+'시간':'',m%60?m%60+'분':''].filter(Boolean).join(' ')||'0분';
const monthDay=iso=>`${iso.slice(5,7)}.${iso.slice(8)} (${'일월화수목금토'[weekday(iso)]})`;
const legs={D:{B:120,L:125,C:125,H:120,P:125,S:135,T:125,G:130,F:130},
 B:{L:10,C:10,H:5,P:15,S:20},L:{C:5,H:10,P:5,S:20},H:{C:10,P:10,S:20,T:35,G:40,F:40},C:{P:10,S:20},S:{P:20},T:{G:20,F:25},G:{F:5}};
function travel(a,b){
 if(a===b)return {min:a==='H'?5:0,mode:'실내 이동'};
 const min=legs[a]?.[b]??legs[b]?.[a];
 if(min==null)throw Error('Missing leg '+a+b);
 const pair=[a,b].sort().join('');
 return {min,mode:['BC','BL','BH','CL','CP','LP','FG'].includes(pair)?'도보':'차량'};
}
function warnings(plan,d,id,t,e,iso){
 const p=places[id],w=[],arr=plan.order[d];
 const later=arr.slice(arr.indexOf(id)+1);
 if(t>=1440||e>=1440)w.push('자정을 넘기는 일정입니다.');
 if (p.hours){
  const [open,close,last,off]=p.hours;
  if(off===weekday(iso))w.push(`${'일월화수목금토'[off]}요일 휴무 예정 · 전화 확인`);
  if(t%1440<open||t%1440>=close||e%1440>close||Math.floor(t/1440)!==Math.floor(e/1440)) w.push(`이용 시간 ${hm(open)}~${hm(close)}을 벗어납니다.`);
  else if(last!=null&&t%1440>last)w.push(`${hm(last)} ${id==='breakfast'?'입장':'주문'} 마감 후 도착합니다.`);
 }
 if(id==='stay'&&t<900)w.push('15:00부터 입실합니다. 먼저 짐을 맡길 수 있는지 문의하세요.');
 if(id==='checkout'&&e>660)w.push('11:00까지 퇴실하도록 시간을 앞당겨 주세요.');
 if(id==='spa'){
  if(later.some(i=>places[i].cat==='관광'))w.push('관광 후 사우나를 이용하려면 순서를 뒤로 옮기세요.');
  if(iso<'2026-10-12'||iso>'2026-12-31')w.push('해당 날짜의 사우나 운영시간은 확인이 필요합니다.');
  else if(t<360||e>1200)w.push('사우나 운영시간은 06:00~20:00입니다.');
 }
 const tide=tides[iso];
 if(id==='sun'&&tide&&(t%1440>tide.sun||e%1440<tide.sun))w.push(`예상 일몰 ${hm(tide.sun)}가 방문 시간 밖입니다.`);
 if(id==='cliff'&&iso===options[1]&&(t%1440>732||e%1440<732))w.push('낮 간조 12:12와 방문 시간이 다릅니다. 현장 통제를 확인하세요.');
 if(id==='cliff'&&iso===options[0]&&t%1440<=749&&e%1440>=749)w.push('12:29 만조입니다. 해안 산책로에서만 감상하세요.');
 if(['beach','temple','port','cliff'].includes(id)&&(t<480||e>1050))w.push('겨울에는 어두울 수 있어 일출·일몰을 확인하세요.');
 if(id==='temple'&&(t<420||e>1080))w.push('동절기 07:00~18:00 안내를 벗어납니다.');
 return w;
}
function compute(plan,d){
 const date=dayOf(plan.date,d),start=plan.times[d],order=plan.order[d];
 let prev=d?'H':'D',time=start,moving=0,stay=0;
 const rows=order.map((id,i)=>{
  const p=places[id],leg=d&&i===0&&p.zone==='H'?{min:0,mode:'실내 이동'}:travel(prev,p.zone);
  const t=time+leg.min,mins=plan.mins[id],end=t+mins,iso=dayOf(date,Math.floor(t/1440));
  prev=p.zone;time=end;moving+=leg.min;stay+=mins;
  return {id,p,leg,t,mins,end,iso,warn:warnings(plan,d,id,t,end,iso)};
 });
 const finishZone=d?'D':'H',back=prev===finishZone?{min:0,mode:''}:travel(prev,finishZone);
 moving+=back.min;
 return {date,start,rows,moving,stay,back,end:time+back.min};
}
function schedule(plan){
 const days=[compute(plan,0),compute(plan,1)];
 if(days[0].end>=1440+days[1].start)days.forEach(d=>d.rows[0].warn.push('두 날짜의 일정이 겹칩니다. 출발 또는 체류 시간을 조정하세요.'));
 return days;
}
