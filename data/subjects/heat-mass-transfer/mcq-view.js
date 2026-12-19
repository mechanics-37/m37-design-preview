/* Heat and Mass Transfer II: question-only views inside the batch site's subject router. */
window.M37_SUBJECT_HEAT_MASS_TRANSFER = (function(){
  'use strict';
  const BANK=window.M37_HMT2_MCQ_BANK, ROOT='#/heat-mass-transfer', ABC='ABCD';
  const STORE='m37:hmt2:mcq:v1';
  const TOTAL=BANK.reduce((t,m)=>t+m.groups.reduce((sum,g)=>sum+g.items.length,0),0);
  const MODULE=n=>ROOT+'/module/'+n;
  const TOPIC=(n,g)=>MODULE(n)+'/group/'+g;
  const ar=v=>String(v).replace(/[0-9]/g,n=>'٠١٢٣٤٥٦٧٨٩'[n]);
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let liveState=null, storageOk=true;
  function state(){
    if(!liveState){
      try { const read=JSON.parse(localStorage.getItem(STORE)); liveState=read && typeof read==='object' && !Array.isArray(read)?read:{}; }
      catch(_) { liveState={}; storageOk=false; }
    }
    return liveState;
  }
  function read(m,g){
    const s=state()[m.id+'.'+g.id]||{}, answers={};
    for(const q of g.items){ const a=s.answers && s.answers[q[0]]; if(Number.isInteger(a)&&a>=0&&a<4) answers[q[0]]=a; }
    return {answers, at:Number.isInteger(s.at)?Math.min(g.items.length-1,Math.max(0,s.at)):0, submitted:s.submitted===true, best:Number.isInteger(s.best)?Math.min(g.items.length,Math.max(0,s.best)):null};
  }
  function save(m,g,s){
    state()[m.id+'.'+g.id]=s;
    try {localStorage.setItem(STORE,JSON.stringify(state()));} catch(_) {storageOk=false;}
  }
  function scores(m){
    return m.groups.reduce((a,g)=>{a.total+=g.items.length;if(read(m,g).best!==null){a.done+=g.items.length;a.seen++;}return a;},{total:0,done:0,seen:0});
  }
  function prettyArabic(s){
    // Isolate the original technical tokens inside Arabic prose without changing the approved words.
    const run=/([+−-]?[\p{Script=Latin}\p{Script=Greek}0-9_∞Δ∼×·²³⁴⁵⁶⁷⁸⁹⁰⁺⁻¹₀-₉°]+(?:[ /.,_‑–^⁄*−+()=<>≤≥≈×÷·]*[\p{Script=Latin}\p{Script=Greek}0-9_∞Δ∼×·²³⁴⁵⁶⁷⁸⁹⁰⁺⁻¹₀-₉°]+)*)/gu;
    return s.split(run).map((x,i)=>i%2?'<bdi dir="ltr"'+(x.length<=23?' class="hmc-token"':'')+'>'+esc(x)+'</bdi>':esc(x)).join('');
  }
  function shell(inner){return '<div class="hmc" lang="ar" dir="rtl">'+inner+'</div>';}
  function back(label,href){return '<nav class="hmc-back" aria-label="الرجوع"><a href="'+href+'">'+esc(label)+'</a></nav>';}
  function label(m){return 'المحاضرة '+ar(m.id);}
  function count(n){return '<bdi>'+ar(n)+'</bdi> سؤال';}
  function en(tag,title,attrs=''){return '<'+tag+' lang="en" dir="ltr"'+attrs+'>'+esc(title)+'</'+tag+'>';}
  function course(){
    return shell('<header class="hmc-hero"><p class="hmc-kicker">بنك الأسئلة</p>' + en('h1','Heat and Mass Transfer II') +
      '<p class="hmc-sub">انتقال الحرارة والكتلة ٢</p><p class="hmc-note">ضع دائرة: اختار إجابة واحدة. التصحيح والشرح بالعربي بعد التسليم.</p>'+
      '<div class="hmc-stats"><span><b>'+ar(BANK.length)+'</b> محاضرات</span><span><b>'+ar(TOTAL)+'</b> سؤال</span></div></header>'+
      '<h2 class="hmc-section-title">اختار المحاضرة</h2><ol class="hmc-grid">'+BANK.map(m=>{
        const s=scores(m);
        return '<li><a class="hmc-card" href="'+MODULE(m.id)+'"><div class="hmc-card-meta"><span>'+label(m)+'</span><span>'+count(s.total)+'</span></div>'+en('h3',m.title)+'<p>'+esc(m.ar)+'</p><div class="hmc-card-foot"><span>افتح الأسئلة</span><span>'+(s.seen?ar(s.seen)+' من '+ar(m.groups.length)+' مجموعات':'')+'</span></div></a></li>';
      }).join('')+'</ol>');
  }
  function lecture(m){
    const s=scores(m);
    return shell(back('→ كل المحاضرات',ROOT)+'<header class="hmc-hero compact"><p class="hmc-kicker">'+label(m)+'</p>'+en('h1',m.title)+'<p class="hmc-sub">'+esc(m.ar)+'</p><div class="hmc-stats"><span>'+count(s.total)+'</span><span>'+'أكملت '+ar(s.seen)+' من '+ar(m.groups.length)+' مجموعات</span></div></header>'+
      '<h2 class="hmc-section-title">مجموعات الأسئلة</h2><ol class="hmc-topics">'+m.groups.map(g=>{
        const prog=read(m,g), n=g.items.length, answered=Object.keys(prog.answers).length;
        return '<li><a href="'+TOPIC(m.id,g.id)+'" class="hmc-topic"><span class="hmc-topic-n" aria-hidden="true">'+ar(g.id)+'</span><div>'+en('h3',g.title)+'<p>'+count(n)+(prog.best!==null?' · أفضل نتيجة <bdi dir="ltr">'+prog.best+'/'+n+'</bdi>':'')+'</p></div><span class="hmc-topic-action">'+(prog.submitted?'النتيجة':answered?'واصل':'ابدأ')+'</span></a></li>';
      }).join('')+'</ol>');
  }
  function exercise(m,g,s){
    const n=g.items.length;
    if(s.submitted){
      const correct=g.items.filter(q=>s.answers[q[0]]===q[4]).length;
      return '<header class="hmc-result"><div><p class="hmc-kicker">النتيجة</p><h2 class="hmc-heading" tabindex="-1"><bdi dir="ltr">'+correct+' / '+n+'</bdi></h2></div><button type="button" class="btn ghost" data-hmc-action="retake">أعد المجموعة</button></header>'+
        '<h3 class="hmc-section-title">مراجعة الإجابات</h3><div class="hmc-review">'+g.items.map((q,i)=>{
          const a=s.answers[q[0]], ok=a===q[4];
          return '<details class="hmc-review-item" data-qid="'+q[0]+'"><summary><span class="hmc-review-meta"><span class="hmc-verdict '+(ok?'right':'miss')+'">'+(ok?'صح':a===undefined?'ما جاوبت':'خطأ')+'</span></span>'+en('span',(i+1)+'. '+q[2])+'</summary><div class="hmc-review-body"><p class="hmc-review-answer"><strong>الإجابة الصحيحة: </strong>'+en('bdi',ABC[q[4]]+'. '+q[3][q[4]])+'</p>'+(a!==undefined&&!ok?'<p class="hmc-your-answer">إجابتك: '+en('bdi',ABC[a]+'. '+q[3][a])+'</p>':'')+'<p class="hmc-explain">'+prettyArabic(q[5])+'</p><small>المحاضرة '+ar(m.id)+' · الشرائح <bdi dir="ltr">'+esc(q[1])+'</bdi></small></div></details>';
        }).join('')+'</div>';
    }
    const q=g.items[s.at], count=Object.keys(s.answers).length;
    return '<div class="hmc-practice"><div class="hmc-tracker"><p>السؤال '+ar(s.at+1)+' من '+ar(n)+'</p><p role="status" class="hmc-answered">أجبت عن '+ar(count)+' من '+ar(n)+'</p></div><progress class="hmc-progress" value="'+count+'" max="'+n+'" aria-label="الأسئلة المجاب عنها"></progress>'+
      '<fieldset class="hmc-question" lang="en" dir="ltr" data-qid="'+q[0]+'"><legend class="hmc-heading" tabindex="-1">'+esc(q[2])+'</legend><div class="hmc-options">'+q[3].map((o,j)=>'<label class="hmc-option"><input type="radio" name="hmc-choice" value="'+j+'"'+(s.answers[q[0]]===j?' checked':'')+'><span class="hmc-letter" aria-hidden="true">'+ABC[j]+'</span><span>'+esc(o)+'</span></label>').join('')+'</div></fieldset>'+
      '<div class="hmc-actions"><button class="btn ghost" type="button" data-hmc-action="prev"'+(s.at===0?' disabled':'')+'>السابق</button><button class="btn" type="button" data-hmc-action="next"'+(s.at===n-1?' disabled':'')+'>التالي</button><button class="btn ghost hmc-submit" type="button" data-hmc-action="submit">سلّم الإجابات</button></div>'+
      '<div class="hmc-confirm" hidden><p>في <bdi>'+ar(n-count)+'</bdi> سؤال بدون إجابة. تسلّم كدا؟</p><button type="button" class="btn" data-hmc-action="confirm">سلّم</button> <button type="button" class="btn ghost" data-hmc-action="cancel">ارجع للأسئلة</button></div>'+
      '<p class="hmc-note hmc-save">'+(storageOk?'اختياراتك بتتحفظ على الجهاز دا.':'الحفظ على الجهاز غير متاح هنا.')+'</p></div>';
  }
  function practice(m,g){
    return shell(back('→ مجموعات المحاضرة '+ar(m.id),MODULE(m.id))+'<header class="hmc-hero compact"><p class="hmc-kicker">'+label(m)+' · المجموعة '+ar(g.id)+'</p>'+en('h1',g.title)+'</header><div class="hmc-run" data-lecture="'+m.id+'" data-group="'+g.id+'">'+exercise(m,g,read(m,g))+'</div>');
  }
  function resolveRun(el){
    const box=el.closest('.hmc-run'), m=box&&BANK[+box.dataset.lecture-1], g=m&&m.groups[+box.dataset.group-1];
    return g && {box,m,g,s:read(m,g)};
  }
  function paint(run, jump){
    const {box,m,g,s}=run;
    save(m,g,s);box.innerHTML=exercise(m,g,s);
    const heading=box.querySelector('.hmc-heading');
    if(jump)heading.scrollIntoView({block:'start'});
    heading.focus({preventScroll:true});
  }
  document.addEventListener('change',e=>{
    const el=e.target;if(!el.matches('.hmc-run input[name=hmc-choice]'))return;
    const run=resolveRun(el);if(!run||run.s.submitted)return;
    const {m,g,s,box}=run;
    s.answers[g.items[s.at][0]]=Number(el.value);save(m,g,s);
    const n=Object.keys(s.answers).length;
    box.querySelector('.hmc-answered').textContent='أجبت عن '+ar(n)+' من '+ar(g.items.length);
    box.querySelector('.hmc-progress').value=n;
    box.querySelector('.hmc-confirm').hidden=true;
    if(!storageOk)box.querySelector('.hmc-save').textContent='الحفظ على الجهاز غير متاح هنا.';
  });
  document.addEventListener('click',e=>{
    const el=e.target.closest('.hmc-run [data-hmc-action]');if(!el||el.disabled)return;
    const run=resolveRun(el);if(!run)return;
    const {box,g,s}=run, action=el.dataset.hmcAction, n=g.items.length;
    if(action==='retake'){
      if(!s.submitted)return;
      s.answers={};s.at=0;s.submitted=false;paint(run,true);return;
    }
    if(s.submitted)return;
    if(action==='prev'||action==='next'){
      s.at=Math.min(n-1,Math.max(0,s.at+(action==='next'?1:-1)));paint(run,true);return;
    }
    if(action==='cancel'){
      box.querySelector('.hmc-confirm').hidden=true;box.querySelector('.hmc-submit').focus();return;
    }
    if(action==='submit' && Object.keys(s.answers).length<n){
      box.querySelector('.hmc-confirm').hidden=false;
      box.querySelector('[data-hmc-action=confirm]').focus();return;
    }
    if(action==='confirm'||action==='submit'){
      s.best=Math.max(s.best===null?-1:s.best,g.items.filter(q=>s.answers[q[0]]===q[4]).length);
      s.submitted=true;paint(run,true);
    }
  });
  return {
    id:'heat-mass-transfer',title:'انتقال الحرارة والكتلة ٢',enTitle:'Heat and Mass Transfer II',
    sections:[{id:'dashboard',title:'بنك الأسئلة',type:'dashboard'},{id:'modules',title:'المحاضرات',type:'modules'}],
    modules:BANK.map(m=>({id:m.id,title:'Lecture '+m.id+': '+m.title})),
    progress:()=>Math.round(100*BANK.reduce((n,m)=>n+scores(m).done,0)/TOTAL),
    render(p){
      if(!p.length||p[0]==='dashboard')return {html:course(),title:'Heat and Mass Transfer II'};
      const m=/^[1-4]$/.test(p[1])&&BANK[+p[1]-1];if(!m)return null;
      if(p[0]==='module'&&p[2]==='group'&&p.length===4&&/^[1-7]$/.test(p[3])&&m.groups[+p[3]-1]){
        const g=m.groups[+p[3]-1];return {html:practice(m,g),title:g.title};
      }
      // Keep old reading, worked-question, practice and quiz hash links usable without reopening excluded material.
      if(['module','practice','fullquiz'].includes(p[0]))return {html:lecture(m),title:'Lecture '+m.id+': '+m.title};
      return null;
    }
  };
})();
