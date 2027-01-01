(()=>{
'use strict';
const $=id=>document.getElementById(id),{root,card}=document.body.dataset,rows=window.STUDYCARD6||[],published=rows.filter(t=>t.live),domains=[...new Set(rows.map(t=>t.code))],current=rows.find(r=>r.id===card&&r.live),home=root+'index.html';
const escape=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const load=(k,d='')=>{try{return localStorage.getItem('sc6.study.'+k)??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('sc6.study.'+k,v);return true}catch{return false}};
const completed=t=>load(t.id+'.done')==='1',starred=t=>load(t.id+'.star')==='1',url=t=>root+'pages/'+t.id+'.html';
const art='<svg class="art" aria-hidden="true" viewBox="0 0 390 250" fill="none"><defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#98e6e1" opacity=".28"/></pattern></defs><rect width="390" height="250" fill="url(#grid)"/><g transform="translate(195 112)"><path d="M-144 13L-9-61 141 19 9 95Z" stroke="#61c6b9" stroke-dasharray="3 6"/><path d="M-114 40L-7-17 109 42 2 101Z" fill="#1b736d" stroke="#79d1ba" stroke-width="1.2"/><path d="M-114 16L-7-41 109 18 2 77Z" fill="#329f91" stroke="#87edd1" stroke-width="1.2"/><path d="M-114 -8L-7-65 109-6 2 53Z" fill="#ecfff5"/><path d="M-114 -8L2 53 109-6V0L2 60-114-2Z" fill="#9fdbc8"/><g transform="matrix(1 .51 -1 .53 -7 -55)"><rect x="9" y="8" width="33" height="8" rx="3" fill="#11766c"/><path d="M9 31H89 M9 43H67" stroke="#6eb6ab" stroke-width="5" stroke-linecap="round"/><path d="M15 70L38 80 68 58 91 72" stroke="#188575" stroke-width="3"/><g fill="#0b5e56"><circle cx="15" cy="70" r="5"/><circle cx="38" cy="80" r="5"/><circle cx="68" cy="58" r="5"/><circle cx="91" cy="72" r="5"/></g></g><g fill="#adf8d4"><circle cx="-144" cy="13" r="4"/><circle cx="141" cy="19" r="4"/><path d="M110-64l2 9 9 2-9 2-2 9-2-9-9-2 9-2Z"/></g></g></svg>';
let scope=new URLSearchParams(location.search).get('d')||'',filter=new URLSearchParams(location.search).get('f')||'all',query='';
if(!domains.includes(scope))scope='';if(!['all','open','todo','done','star'].includes(filter))filter='all';
function theme(dark){document.documentElement.classList.toggle('dark',dark);$('mode').textContent=dark?'라이트 모드':'다크 모드';save('theme',dark?'dark':'light')}
theme(load('theme')==='dark');
$('mode').onclick=()=>theme(!document.documentElement.classList.contains('dark'));
$('menu').onclick=()=>$('side').classList.toggle('open');
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('side').classList.remove('open');if(!current&&e.key==='/'&&document.activeElement!==$('find')){e.preventDefault();$('find')?.focus();}});
function side(){
 const count=published.filter(completed).length,percent=published.length?Math.round(100*count/published.length):0;
 const link=(to,c,title,n,sel)=>'<a class="side-link '+(sel?'selected':'')+'" href="'+home+to+'"><i>'+escape(c)+'</i>'+escape(title)+'<span class="ct">'+n+'</span></a>';
 $('side').innerHTML='<div class="cap">학습 보관함</div>'+link('','ALL','전체 목차',rows.length,!current&&!scope&&filter!=='star')+link('?f=star','★','즐겨찾기',published.filter(starred).length,!current&&filter==='star')+'<hr class="sep"><div class="cap">분야별 목차</div>'+domains.map(code=>{const a=rows.filter(t=>t.code===code);return link('?d='+encodeURIComponent(code),code,a[0].domain,a.filter(t=>t.live).length+' / '+a.length,(current?.code||scope)===code)}).join('')+'<section class="progress"><div class="line">나의 학습률<strong>'+percent+'%</strong></div><div class="meter"><span style="width:'+percent+'%"></span></div><small>발행 '+published.length+'장 중 '+count+'장 학습 완료</small></section>';
}
const star=t=>'<button class="star '+(starred(t)?'active':'')+'" data-star="'+t.id+'" aria-pressed="'+starred(t)+'" aria-label="'+escape(t.topic)+' 즐겨찾기">'+(starred(t)?'★':'☆')+'</button>';
const foot='<p class="foot">학습 기록과 메모는 이 브라우저에만 저장됩니다. AI가 정리한 내용은 답안 작성 전 교재와 표준에서 확인하세요.</p>';
function list(){
 const parts=query.toLowerCase().split(/\s+/).filter(Boolean),selected=rows.filter(t=>(!scope||scope===t.code)&&({all:true,open:t.live,todo:t.live&&!completed(t),done:t.live&&completed(t),star:t.live&&starred(t)})[filter]&&parts.every(x=>[t.id,t.topic,t.domain,t.code,t.tags].join(' ').toLowerCase().includes(x)));
 $('matches').textContent=selected.length+'개 주제';
 $('catalog').classList.toggle('single',!!scope);
 $('catalog').innerHTML=domains.map(c=>{
 const items=selected.filter(t=>t.code===c);if(!items.length)return '';
 const group=rows.filter(t=>t.code===c);
 return '<section class="group"><div class="head"><a class="line" href="'+home+'?d='+encodeURIComponent(c)+'"><span class="code">'+escape(c)+'</span>'+escape(group[0].domain)+'</a><small>'+group.filter(t=>t.live).length+' / '+group.length+' 발행</small></div>'+items.map(t=>{
 const heading='<span class="no">'+String(rows.indexOf(t)+1).padStart(2,'0')+'</span>',text=escape(t.topic);
 return '<div class="item '+(t.live?'':'off')+'">'+heading+(t.live?'<a class="topic-title" href="'+url(t)+'"><strong>'+text+'</strong></a><span class="badge">'+(completed(t)?'완료':'학습 가능')+'</span>'+star(t):'<span class="topic-title">'+text+'</span><span class="badge">발행 예정</span>')+'</div>';
 }).join('')+'</section>';
 }).join('')||'<div class="box empty">조건에 맞는 카드가 없습니다. 검색어나 필터를 바꿔 보세요.</div>';
 document.querySelectorAll('[data-filter]').forEach(el=>{el.classList.toggle('on',el.dataset.filter===filter);el.setAttribute('aria-pressed',el.dataset.filter===filter)});
}
function overview(){
 const last=published.find(t=>t.id===load('last')&&!completed(t)),next=last||published.find(t=>!completed(t))||published[0];
 const count=published.filter(completed).length;
 $('main').innerHTML='<section class="hero">'+art+'<div class="kicker">IT PROFESSIONAL ENGINEER</div><h1>정보관리기술사 학습카드</h1><p>핵심 정의부터 개념도, 비교표와 암기 포인트까지 한 장으로 복습하세요.</p><div class="actions">'+(next?'<a class="primary" href="'+url(next)+'">'+(last?'이어서 학습하기':count===published.length?'처음부터 복습하기':count?'다음 카드 학습하기':'학습 시작하기')+' <span>→</span></a><span class="note">'+escape(next.id)+' · '+escape(next.domain)+'</span>':'첫 카드 발행 대기 중')+'</div></section><section class="nums">'+[['학습 분야',domains.length+'개'],['전체 주제',rows.length+'개'],['발행 카드',published.length+'장'],['학습 완료',count+'장']].map(([n,v],i)=>'<div><span>'+n+'</span><b class="'+(i===2?'em':'')+'">'+v+'</b></div>').join('')+'</section><div class="section-title"><h2>'+escape(rows.find(t=>t.code===scope)?.domain||'분야별 학습 목차')+'<span id="matches"></span></h2><label class="search"><svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input id="find" type="search" placeholder="주제, 핵심 용어 검색" aria-label="학습카드 검색"></label></div><div class="chips">'+[['all','전체'],['open','학습 가능'],['todo','미완료'],['done','완료'],['star','즐겨찾기']].map(([key,n])=>'<button data-filter="'+key+'">'+n+'</button>').join('')+'</div><div class="catalog" id="catalog"></div>'+foot;
 $('find').oninput=e=>{query=e.target.value;list()};list();
}
function detail(t){
 const build=document.querySelector('meta[name=studycard-build]')?.content;const suffix=build?'?v='+encodeURIComponent(build):'';const idx=published.indexOf(t);document.title=t.topic+' · StudyCard';save('last',t.id);
 const nav=(r,label,cl)=>'<a class="box '+cl+'" href="'+(r?url(r):home)+'"><small>'+label+'</small><strong>'+escape(r?r.topic:'전체 목차')+'</strong></a>';
 $('main').innerHTML='<div class="crumb"><a href="'+home+'">학습 목차</a>　/　<a href="'+home+'?d='+t.code+'">'+escape(t.domain)+'</a>　/　'+escape(t.id)+'</div><div class="status"><span class="code">'+escape(t.code)+'</span>　<span class="muted">'+(idx+1)+' / '+published.length+' 장</span></div><h1 class="page-title">'+escape(t.topic)+'</h1><div class="toolbar"><div class="actions"><button class="secondary" id="fit">원본 크기</button><a class="secondary" href="'+root+'sheets/'+t.id+'.html'+suffix+'" target="_blank" rel="noopener">새 창에서 보기 ↗</a>'+(t.png?'<a class="secondary" href="'+root+'images/'+t.id+'.png" download>PNG 저장</a>':'')+'</div><div class="actions"><span id="fav">'+star(t)+'</span><button class="primary" id="finish"></button></div></div><div class="viewport" id="view"><div class="sheet" id="holder"><iframe title="'+escape(t.topic)+' 학습카드" src="'+root+'sheets/'+t.id+'.html'+suffix+'" width="1100" height="1550"></iframe></div></div><div class="endnav">'+nav(published[idx-1],'← 이전','')+nav(published[idx+1],'다음 →','right')+'</div><section class="note-area box"><h3>복습 메모</h3><textarea id="memo" aria-label="복습 메모" placeholder="답안에 쓸 키워드나 다시 볼 내용을 적어 두세요."></textarea><small id="saved">이 브라우저에 자동 저장</small></section>'+foot;
 let actual=false;function resize(){const w=$('view').clientWidth,z=actual?1:Math.min(1,w/1100);$('holder').style.width=1100*z+'px';$('holder').style.height=1550*z+'px';document.querySelector('iframe').style.transform='scale('+z+')';$('fit').textContent=actual?'너비 맞춤':'원본 크기'}
 $('fit').onclick=()=>{actual=!actual;resize()};window.addEventListener('resize',resize);resize();
 const f=()=>{$('finish').textContent=completed(t)?'✓ 학습 완료 취소':'학습 완료 표시';$('finish').setAttribute('aria-pressed',completed(t))};f();
 $('finish').onclick=()=>{save(t.id+'.done',completed(t)?'0':'1');f();side()};
 $('memo').value=load(t.id+'.memo');$('memo').oninput=e=>{$('saved').textContent=save(t.id+'.memo',e.target.value)?'저장됨':'이 브라우저에 저장할 수 없습니다'};
}
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-filter]'),s=e.target.closest('[data-star]');
 if(f){filter=f.dataset.filter;side();list()}
 if(s){const t=rows.find(t=>t.id===s.dataset.star);save(t.id+'.star',starred(t)?'0':'1');side();if(current)$('fav').innerHTML=star(t);else list()}
 if(!e.target.closest('#side,#menu'))$('side').classList.remove('open');
});
side();if(current)detail(current);else overview();
})();
