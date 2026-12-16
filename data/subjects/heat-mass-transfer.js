/* Heat and Mass Transfer II subject: module and lesson list, plus its own views (lesson page, practice page, full quiz), drawn through render(parts).
   Content lives in data/subjects/heat-mass-transfer/module<n>.js, each file setting window.M37_HMT2_CONTENT[n]. A module with no content file shows "coming soon". */
window.M37_SUBJECT_HEAT_MASS_TRANSFER = (function(){
  var MODS = [
    {id:1, title:"Boiling and Condensation", lecture:"Lecture 1",
     desc:"Evaporation versus boiling, the pool boiling curve and its regimes, boiling and condensation heat transfer correlations, flow boiling, and film and dropwise condensation.",
     ar:"الفرق بين التبخر والغليان، منحنى الغليان وأنماطه، علاقات انتقال الحرارة في الغليان والتكثيف، الغليان الجبري، والتكثيف الفيلمي والقطري.",
     arTitle:"الغليان والتكثيف",
     lessons:[{en:"Boiling versus Evaporation, and Classification of Boiling",ar:"الفرق بين التبخر والغليان، وتصنيف الغليان",cv:"تعريف الغليان والتبخر، الغليان الحر والجبري، والغليان تحت-المبرد والمشبع."},{en:"The Pool Boiling Curve and Its Regimes",ar:"منحنى الغليان الحر وأنماطه",cv:"الحمل الطبيعي، الغليان النووي، الانتقالي والفيلمي، وظاهرة الحرق."},{en:"Pool Boiling Heat Transfer Correlations",ar:"علاقات انتقال الحرارة في الغليان الحر",cv:"علاقة روزينو، الفيض الحرج، أقل فيض حراري، الغليان الفيلمي، وتحسين الأداء."},{en:"Flow Boiling",ar:"الغليان الجبري",cv:"الغليان الجبري الخارجي والداخلي، وأنماط الجريان ثنائي الطور داخل الأنابيب."},{en:"Film Condensation on a Vertical Plate",ar:"التكثيف الفيلمي على صفيحة رأسية",cv:"تحليل نسلت، رقم رينولدز للتكثيف، وعلاقات الأنماط الثلاثة."},{en:"Condensation on Other Geometries and Dropwise Condensation",ar:"التكثيف على الأشكال الأخرى والتكثيف بالقطرات",cv:"الصفيحة المائلة، الأنابيب الأفقية وحزم الأنابيب، والتكثيف بالقطرات."}]},
    {id:2, title:"Heat Exchangers", lecture:"Lecture 2",
     desc:"Classification of heat exchangers and their types, the overall heat transfer coefficient and fouling, and design calculation methodology.",
     ar:"تصنيف المبادلات الحرارية وأنواعها، معامل انتقال الحرارة الكلي والتلوث، ومنهجية حسابات التصميم.",
     arTitle:"المبادلات الحرارية",
     lessons:[{en:"Classification of Heat Exchangers",ar:"تصنيف المبادلات الحرارية",cv:"الاسترجاعية والتخزينية والتلامس المباشر."},{en:"Shell-and-Tube, Cross-Flow and Compact Heat Exchangers",ar:"القشرة والأنابيب، التدفق المتقاطع، والمبادلات المدمجة",cv:"تعدد الممرات، الحواجز، والمبادلات الصفيحية والحلزونية."},{en:"The Overall Heat Transfer Coefficient U",ar:"معامل انتقال الحرارة الكلي",cv:"المقاومات الحرارية وحساب U للأنابيب والأسطح المزعنفة."},{en:"Fouling Factors",ar:"عوامل التلوث",cv:"تأثير التلوث على معامل U والأداء."},{en:"Heat Exchanger Design Calculations",ar:"منهجية حسابات تصميم المبادلات",cv:"موازنة الطاقة وطريقة LMTD والفعالية-NTU."}]},
    {id:3, title:"Mass Transfer", lecture:"Lecture 3",
     desc:"Modes of mass transfer and examples, the analogy between heat and mass transfer, and diffusion mass transfer.",
     ar:"أنماط انتقال الكتلة وأمثلتها، التشابه بين انتقال الحرارة وانتقال الكتلة، والانتقال الكتلي بالانتشار.",
     arTitle:"انتقال الكتلة",
     lessons:[{en:"Introduction to Mass Transfer",ar:"مقدمة في انتقال الكتلة",cv:"أنماط انتقال الكتلة وأمثلتها في الغازات والسوائل والمواد الصلبة."},{en:"Analogy Between Heat and Mass Transfer",ar:"التشابه بين انتقال الحرارة والكتلة",cv:"تشابه التوصيل الحراري مع الانتشار، والحمل الحراري مع الحمل الكتلي."},{en:"Diffusion Mass Transfer",ar:"الانتقال الكتلي بالانتشار",cv:"قانون فيك، والكسور الكتلية والمولية."}]},
    {id:4, title:"Convection Mass Transfer", lecture:"Lecture 4",
     desc:"The concentration boundary layer, dimensionless parameters, the heat and mass transfer analogy, evaporative cooling, and mass convection relations.",
     ar:"طبقة التركيز الحدودية، الأرقام اللامعيارية، تشابه الحرارة والكتلة، التبريد التبخيري، وعلاقات الحمل الكتلي.",
     arTitle:"انتقال الكتلة بالحمل",
     lessons:[{en:"Velocity, Thermal and Concentration Boundary Layers",ar:"طبقات الحدود: السرعة والحرارة والتركيز",cv:"طبقة التركيز الحدودية وتشابهها مع الحرارية في الجريان الداخلي والخارجي."},{en:"Dimensionless Parameters and Their Physical Significance",ar:"الأرقام اللامعيارية ومعناها الفيزيائي",cv:"أرقام Schmidt وLewis وSherwood ودلالاتها."},{en:"The Heat and Mass Transfer Analogy",ar:"تشابه انتقال الحرارة والكتلة",cv:"تشابه رينولدز وتشيلتون-كولبرن."},{en:"Evaporative Cooling",ar:"التبريد التبخيري",cv:"انتقال الحرارة والكتلة معاً، وتطبيقات التكييف."},{en:"Mass Convection Relations",ar:"علاقات الحمل الكتلي",cv:"علاقات الحمل الجبري للجريان الخارجي والداخلي."}]}
  ];
  var SLOTS = ["Detailed explanation","أسئلة الفهم","المسائل الحسابية"];
  var LEGACY_REV = 'lecture1-rewrite-1';
  var labels = {concept:'أسئلة الفهم', calculation:'المسائل الحسابية', quiz:'Original guided set', extra:'Original further guided set'};
  function countText(n){ return n + (n === 1 ? ' question' : ' questions'); }
  var SOON = '<span class="soon-note" dir="rtl" lang="ar">قريباً</span>';
  var NOTE = '<p class="note" dir="rtl" lang="ar">خارج الفاينل حسب المنهج</p>';
  var PKEY = 'm37:hmt2:progress';
  var PARTS = ['read', 'quiz', 'extra'];
  function loadP(){ try{ return JSON.parse(localStorage.getItem(PKEY)) || {}; }catch(e){ return {}; } }
  function saveP(p){ try{ localStorage.setItem(PKEY, JSON.stringify(p)); }catch(e){} }
  function hasContent(m){ return !!(window.M37_HMT2_CONTENT && window.M37_HMT2_CONTENT[m.id]); }
  function isDone(p, m, i, part){ return !!p[m.id + '-' + i + '-' + part]; }
  var AKEY = 'm37:hmt2:attempt';
  function blueprint(m){ return (window.M37_HMT2_BLUEPRINT || {})[m.id]; }
  function revision(m){ var b = blueprint(m); return b ? b.revision : 'unversioned'; }
  function currentKey(m, key){ return key + ':' + (/(?:quiz|extra)$/.test(key) ? LEGACY_REV : revision(m)); }
  function previousTimed(m, p){
    var old = [p['E' + m.id], p['E' + m.id + ':' + LEGACY_REV]].filter(function(x){ return x != null; });
    return old.length ? Math.max.apply(null, old) : null;
  }
  function setQuestions(c, part){
    if (!c) return [];
    if (part === 'quiz' || part === 'extra') return c[part];
    if (part !== 'concept' && part !== 'calculation') return [];
    return c.quiz.concat(c.extra, c.extension || []).filter(function(q){ return q.kind === part; });
  }
  function sections(m, i){
    var c = cont(m, i);
    return ['read'].concat(['concept','calculation'].filter(function(p){ return setQuestions(c, p).length; }));
  }
  function figure(q){
    var svg = q.figure && (window.M37_HMT2_FIGURES || {})[q.figure];
    return svg ? '<figure class="hmt2-figure" style="margin:12px 0;background:#fff;border:1px solid #b8c7cf;border-radius:6px"><div style="width:100%;line-height:0">' + svg + '</div><figcaption style="font-size:.82rem;padding:6px;color:#263645">Illustrative chart for this question</figcaption></figure>' : '';
  }
  function lessonBadge(m, p, i){
    var parts = sections(m, i), n = parts.filter(function(k){ return isDone(p, m, i, k); }).length;
    return {ok: n===parts.length, text: n + '/' + parts.length};
  }
  function scoreBadge(m, key, p){
    var newer = p[currentKey(m, key)], old = p[key], picked = newer || old;
    return picked ? '<span class="badge ready">' + (newer ? 'Best ' : 'Earlier bank: ') + picked.score + '/' + picked.total + '</span>' : '';
  }
  function modulePct(m, p){
    if (!hasContent(m)) return 0;
    var total = 1, done = 0, older = 0, prior = previousTimed(m, p) || 0;
    m.lessons.forEach(function(l, i){
      var parts = sections(m, i); total += parts.length;
      parts.forEach(function(k){ if (isDone(p, m, i, k)) done++; });
      PARTS.forEach(function(k){ if (isDone(p, m, i, k)) older++; });
    });
    done += Math.max(0, Math.min(100, p[currentKey(m, 'E' + m.id)] || 0)) / 100;
    older += Math.max(0, Math.min(100, prior)) / 100;
    return Math.max(Math.round(done / total * 100), Math.round(older / (m.lessons.length * PARTS.length + 1) * 100));
  }
  /* every module counts: a module with no content is 0%, so the course reaches 100% only when all are done */
  function overallPct(p){
    return Math.round(MODS.reduce(function(a, m){ return a + modulePct(m, p); }, 0) / MODS.length);
  }
  function shuf(arr){
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function norm(x){
    return x.tf ? {id: x.id, q: x.q, o: ['True', 'False'], a: x.a ? 0 : 1, w: x.w, tf: true}
                : {id: x.id, q: x.q, o: x.o, a: x.a, w: x.w, figure: x.figure, kind: x.kind};
  }
  function pool(m){
    var out = [];
    (window.M37_HMT2_CONTENT[m.id] || []).forEach(function(L, i){
      L.quiz.concat(L.extra, L.extension || []).forEach(function(x){ var n = norm(x); n.lesson = i; out.push(n); });
    });
    return out;
  }
  function doneBtn(m, i, part, label){
    var p = loadP();
    if (isDone(p, m, i, part)) return '<p class="note done-note" style="margin-top:10px">✓ Done.</p>';
    return '<button class="btn ghost hmt2-done" type="button" data-k="' + m.id + '-' + i + '-' + part + '" style="margin-top:10px">' + label + '</button>';
  }
  function refreshUI(mid){
    var m = byId(mid), p = loadP(), bar = document.getElementById('hmt2-modbar');
    if (!m) return;
    if (bar){ var pc = modulePct(m, p); bar.firstChild.style.width = pc + '%'; document.getElementById('hmt2-modpct').textContent = pc + '%'; }
    document.querySelectorAll('[data-lb]').forEach(function(el){
      var i = parseInt(el.getAttribute('data-lb'), 10);
      var badge = lessonBadge(m, p, i);
      el.textContent = (badge.ok ? '✓ ' : '') + badge.text;
      el.className = 'badge ' + (badge.ok ? 'ready' : 'wait');
    });
  }
  function expl(q){ return '<div class="ar hmt2-explanation" dir="rtl" lang="ar">' + q.w + '</div>'; }
  function revItem(q, yours, pos){
    var ok = yours === q.a;
    var opts = q.o.map(function(o, j){
      var mark = j === q.a ? ' <strong style="color:var(--ok)">✓ correct</strong>' : (j === yours ? ' <strong style="color:var(--bad)">✗ your answer</strong>' : '');
      return '<div style="margin-inline-start:14px">' + esc(o) + mark + '</div>';
    }).join('');
    return '<div class="item"><strong>' + (ok ? '✓' : '✗') + ' ' + (pos + 1) + '. ' + esc(q.q) + '</strong>' + figure(q) + opts +
      (yours == null ? '<div style="margin-inline-start:14px;color:var(--warn)">— not answered</div>' : '') +
      expl(q) + '</div>';
  }
  /* ----- lesson practice: worked reasoning immediately after a committed answer ----- */
  function runIntro(m, i, part){
    var c = cont(m, i), n = setQuestions(c, part).length, p = loadP(), key = 'S' + m.id + '-' + i + '-' + part;
    return '<div class="hmt2-run" data-m="' + m.id + '" data-l="' + i + '" data-part="' + part + '">' +
      '<p class="note">' + countText(n) + ' · four options each · untimed · worked solution after each answer' + (part === 'calculation' ? ' · have your lecture formulas and a calculator ready' : '') + ' ' + scoreBadge(m, key, p) + '</p>' +
      '<button class="btn hmt2-start" type="button">' + (p[currentKey(m, key)] ? 'Practice again' : 'Start') + '</button></div>';
  }
  function focusBelowHeader(el){
    var header = document.getElementById('site-head');
    el.tabIndex = -1;
    el.style.scrollMarginTop = ((header ? header.offsetHeight : 0) + 10) + 'px';
    el.focus({preventScroll:true}); el.scrollIntoView({block:'start', behavior:'instant'});
  }
  function runQuestion(box, st){
    var q = st.qs[st.i];
    var order = q.tf ? [0, 1] : shuf(q.o.map(function(_, j){ return j; }));
    st.answered = false;
    box.innerHTML = '<div class="q-progress">Question ' + (st.i + 1) + ' of ' + st.qs.length + '</div>' +
      '<div class="p-bar" style="margin-bottom:12px"><div style="width:' + (st.i / st.qs.length * 100) + '%"></div></div>' +
      (q.tf ? '<div class="cat-tag">True or False</div>' : '') +
      '<div class="q-question" style="font-size:1rem">' + esc(q.q) + '</div>' + figure(q) + '<div class="hmt2-opts">' +
      order.map(function(j){ return '<button class="q-opt" type="button" data-orig="' + j + '">' + esc(q.o[j]) + '</button>'; }).join('') +
      '</div><div class="hmt2-foot"></div>';
    focusBelowHeader(box.querySelector('.q-progress'));
  }
  function runFinish(box, st){
    var m = byId(st.m), key = st.m + '-' + st.l + '-' + st.part, p = loadP(), sk = currentKey(m, 'S' + key), prev = p[sk];
    if (!st.retry && (!prev || st.score > prev.score)) p[sk] = {score: st.score, total: st.qs.length};
    p[key] = true; saveP(p);
    box.innerHTML = '<div class="q-result"><div class="q-score">' + st.score + ' / ' + st.qs.length + '</div><p>' + Math.round(st.score / st.qs.length * 100) + '%</p><div style="margin-top:10px">' +
      (st.wrong.length ? '<button class="btn hmt2-redo" type="button">Redo the ' + st.wrong.length + ' you missed</button> ' : '') +
      '<button class="btn ghost hmt2-start" type="button">Start over</button></div></div>' +
      '<h3 style="text-align:left;margin-top:14px">Review</h3><div class="q-review">' + (st.log || []).map(function(e, n){ return revItem(e.q, e.pick, n); }).join('') + '</div>';
    refreshUI(st.m); focusBelowHeader(box.querySelector('.q-result'));
  }
  var runs = new WeakMap();
  /* ----- full timed module quiz ----- */
  var fqTimer = null;
  function getAttempts(){ try{ return JSON.parse(localStorage.getItem(AKEY)) || {}; }catch(e){ return {}; } }
  function putAttempt(mid, a){ var all = getAttempts(); if (a) all[mid] = a; else delete all[mid]; try{ localStorage.setItem(AKEY, JSON.stringify(all)); }catch(e){} }
  function examBank(m){
    var b = blueprint(m), list, byId = Object.create(null), seen = Object.create(null);
    if (!b || !b.groups.length || !hasContent(m)) return null;
    list = pool(m);
    if (!list.every(function(q){ if (!q.id || byId[q.id]) return false; byId[q.id] = q; return true; })) return null;
    if (!b.groups.every(function(group){ return group.length && group.every(function(id){
      if (!byId[id] || seen[id]) return false; seen[id] = true; return true;
    }); })) return null;
    return {meta: b, byId: byId};
  }
  function newAttempt(bank){
    var order = shuf(bank.meta.groups.map(function(group){ return shuf(group)[0]; })), optOrder = {};
    order.forEach(function(id){ var q = bank.byId[id]; optOrder[id] = q.tf ? [0, 1] : shuf(q.o.map(function(_, j){ return j; })); });
    return {revision: bank.meta.revision, order: order, optOrder: optOrder, answers: {}, flags: {}, endsAt: Date.now() + bank.meta.minutes * 60000};
  }
  function validAttempt(bank, a){
    if (!bank || !a || a.revision !== bank.meta.revision || !Array.isArray(a.order) || !a.optOrder || !a.answers || !a.flags || !Number.isFinite(a.endsAt)) return false;
    if (a.order.length !== bank.meta.groups.length || new Set(a.order).size !== a.order.length) return false;
    if (!bank.meta.groups.every(function(group){ return group.filter(function(id){ return a.order.indexOf(id) !== -1; }).length === 1; })) return false;
    return a.order.every(function(id, pos){
      var q = bank.byId[id], o = a.optOrder[id], pick = a.answers[pos];
      return q && Array.isArray(o) && o.length === q.o.length && new Set(o).size === o.length && o.every(function(i){ return Number.isInteger(i) && i >= 0 && i < q.o.length; }) && (pick == null || o.indexOf(pick) !== -1);
    }) && Object.keys(a.answers).every(function(pos){ return /^(0|[1-9]\d*)$/.test(pos) && +pos < a.order.length; });
  }
  function fqView(m){
    var back = '<nav class="back"><a href="#/heat-mass-transfer/module/' + m.id + '">← Module ' + m.id + '</a></nav>', bank = examBank(m);
    if (!bank) return back + '<section><h2>Timed Module Practice</h2><p class="note">Coming soon.</p></section>';
    return back + '<section class="fq-sec"><h2>Timed Module Practice: Module ' + m.id + '</h2>' +
      '<div class="q-banner">' + bank.meta.groups.length + ' questions sampled across six lessons (9 concept and 9 calculation/quantitative). This is not the whole bank. ' + bank.meta.minutes + ' minutes. Have your lecture formulas and a calculator ready. You can revisit answers before submitting. No marks, correct choices or worked solutions are shown until you submit or time runs out.</div>' +
      '<div class="qstrip" id="qstrip" aria-label="Question navigator" style="display:none"></div><div id="fq-body"></div>' +
      '<div class="fq-bar" style="display:none"><span class="timer" id="timer"></span><span id="answered-count" style="color:var(--muted);font-size:.9rem"></span>' +
      '<button class="btn" id="fq-submit" type="button" style="margin-inline-start:auto">Submit practice</button></div></section>';
  }
  function fqInit(m){
    if (fqTimer){ clearInterval(fqTimer); fqTimer = null; }
    var body = document.getElementById('fq-body'), bank = examBank(m);
    if (!body || !bank) return;
    var attempt = getAttempts()[m.id], bar = document.querySelector('.fq-bar'), submitButton = document.getElementById('fq-submit');
    var strip = document.getElementById('qstrip'), submitted = false, countTotal = bank.meta.groups.length;
    if (!validAttempt(bank, attempt)){
      strip.style.display = 'none'; bar.style.display = 'none';
      body.innerHTML = (attempt ? '<p class="note">Your unfinished attempt is from an earlier version of this question bank and cannot continue here. Completed progress and past scores are unchanged.</p>' : '') +
        '<button type="button" class="btn" id="hmt2-exam-start">' + (attempt ? 'Start with the revised questions' : 'Start timed practice') + '</button>';
      document.getElementById('hmt2-exam-start').onclick = function(){
        putAttempt(m.id, newAttempt(bank)); fqInit(m);
      };
      return;
    }
    var expiredOnLoad = Date.now() >= attempt.endsAt;
    strip.style.display = ''; bar.style.display = '';
    function save(){ putAttempt(m.id, attempt); }
    function count(){ return Object.keys(attempt.answers).length; }
    body.innerHTML = attempt.order.map(function(qi, pos){
      var q = bank.byId[qi];
      return '<div class="fq-q" id="eq' + pos + '" style="border-top:1px solid var(--line);padding:12px 0"><fieldset><legend>' + (pos + 1) + '. ' + esc(q.q) +
        '<button class="flag-btn" type="button" data-pos="' + pos + '">⚑ review later</button></legend>' + figure(q) +
        attempt.optOrder[qi].map(function(j){ return '<label style="display:block;margin-bottom:4px;cursor:pointer"><input type="radio" name="eq' + pos + '" value="' + j + '"> ' + esc(q.o[j]) + '</label>'; }).join('') +
        '</fieldset></div>';
    }).join('');
    Object.keys(attempt.answers).forEach(function(pos){
      var inp = body.querySelector('input[name="eq' + pos + '"][value="' + attempt.answers[pos] + '"]'); if (inp) inp.checked = true;
    });
    Object.keys(attempt.flags).forEach(function(pos){
      var fb = body.querySelector('.flag-btn[data-pos="' + pos + '"]'); if (fb && attempt.flags[pos]) fb.classList.add('on');
    });
    function hdr(){ var hd = document.getElementById('site-head'); if (hd) document.documentElement.style.setProperty('--hdr', hd.offsetHeight + 'px'); }
    hdr();
    function renderStrip(){
      strip.innerHTML = attempt.order.map(function(qi, pos){
        var cls = (attempt.answers[pos] != null ? 'ans' : '') + (attempt.flags[pos] ? ' flag' : '');
        return '<button type="button" class="' + cls.trim() + '" data-pos="' + pos + '">' + (pos + 1) + '</button>';
      }).join('');
      strip.querySelectorAll('button').forEach(function(b){
        b.addEventListener('click', function(){
          var el = document.getElementById('eq' + b.getAttribute('data-pos')); if (!el) return;
          var hd = document.getElementById('site-head');
          window.scrollTo({top: Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - (hd ? hd.offsetHeight : 0) - strip.offsetHeight - 12), behavior: 'smooth'});
        });
      });
      document.getElementById('answered-count').textContent = 'Answered ' + count() + ' of ' + countTotal;
    }
    renderStrip();
    body.onchange = function(e){
      var nm = e.target.name;
      if (nm && nm.indexOf('eq') === 0){ attempt.answers[parseInt(nm.slice(2), 10)] = parseInt(e.target.value, 10); save(); renderStrip(); }
    };
    body.onclick = function(e){
      var fb = e.target.closest('.flag-btn'); if (!fb) return;
      var pos = fb.getAttribute('data-pos');
      attempt.flags[pos] = !attempt.flags[pos]; if (!attempt.flags[pos]) delete attempt.flags[pos];
      fb.classList.toggle('on'); save(); renderStrip();
    };
    var tEl = document.getElementById('timer');
    function tick(){
      if (!document.getElementById('timer')){ clearInterval(fqTimer); fqTimer = null; return; }
      var r = Math.max(0, Math.round((attempt.endsAt - Date.now()) / 1000)), mm = Math.floor(r / 60), ss = r % 60;
      tEl.textContent = '⏱ ' + mm + ':' + (ss < 10 ? '0' : '') + ss;
      if (r <= 0){ clearInterval(fqTimer); fqTimer = null; submit(true); }
    }
    if (!expiredOnLoad) { fqTimer = setInterval(tick, 1000); tick(); }
    function submit(auto){
      if (submitted) return;
      var n = count();
      if (!auto && n < countTotal && !window.confirm('You answered ' + n + ' of ' + countTotal + '. Submit anyway?')) return;
      submitted = true; if (fqTimer){ clearInterval(fqTimer); fqTimer = null; }
      var score = 0, per = {};
      attempt.order.forEach(function(qi, pos){
        var q = bank.byId[qi], ok = attempt.answers[pos] === q.a;
        if (ok) score++;
        per[q.lesson] = per[q.lesson] || {n: 0, ok: 0}; per[q.lesson].n++; if (ok) per[q.lesson].ok++;
      });
      var pct = Math.round(score / countTotal * 100), p = loadP();
      var scoreKey = currentKey(m, 'E' + m.id);
      if (p[scoreKey] == null || pct > p[scoreKey]) p[scoreKey] = pct;
      saveP(p); putAttempt(m.id, null);
      var rows = Object.keys(per).sort().map(function(i){
        return '<div class="progress-row"><span class="lbl">Lesson ' + (parseInt(i, 10) + 1) + ': ' + esc(m.lessons[i].en) + '</span><span class="p-bar"><div style="width:' + Math.round(per[i].ok / per[i].n * 100) + '%"></div></span><span class="pct">' + per[i].ok + '/' + per[i].n + '</span></div>';
      }).join('');
      var review = attempt.order.map(function(qi, pos){ return revItem(bank.byId[qi], attempt.answers[pos], pos); }).join('');
      document.querySelector('.fq-bar').style.display = 'none'; strip.style.display = 'none';
      body.innerHTML = '<div class="q-result"><div class="q-score">' + score + ' / ' + countTotal + '</div><p>' + pct + '%</p><p>' + (pct >= 80 ? 'Excellent.' : pct >= 50 ? 'Good, review below.' : 'Go back through the lessons, then retake.') + '</p></div>' +
        '<h3 style="text-align:left">Report by lesson</h3>' + rows +
        '<h3 style="text-align:left;margin-top:14px">Full review (all ' + countTotal + ')</h3><div class="q-review">' + review + '</div>' +
        '<div style="margin-top:14px"><button class="btn" id="hmt2-retake" type="button">Retake (shuffled)</button> <a class="btn ghost" href="#/heat-mass-transfer/module/' + m.id + '">Module page</a></div>';
      document.getElementById('hmt2-retake').onclick = function(){ fqInit(m); };
      window.scrollTo(0, 0);
    }
    submitButton.onclick = function(){ submit(false); };
    if (expiredOnLoad) submit(true); else save();
  }
  document.addEventListener('click', function(e){
    var t = e.target; if (!t || !t.closest) return;
    var b = t.closest('.hmt2-done');
    if (b){
      var p = loadP(); p[b.getAttribute('data-k')] = true; saveP(p);
      var note = document.createElement('p'); note.className = 'note done-note'; note.style.marginTop = '10px'; note.textContent = '✓ Done.';
      b.replaceWith(note); refreshUI(parseInt(b.getAttribute('data-k'), 10)); return;
    }
    var box = t.closest('.hmt2-run'); if (!box) return;
    var st = runs.get(box);
    if (t.closest('.hmt2-start')){
      var mm = parseInt(box.getAttribute('data-m'), 10), l = parseInt(box.getAttribute('data-l'), 10), part = box.getAttribute('data-part');
      var qs = shuf(setQuestions(cont(byId(mm), l), part).map(norm));
      st = {m: mm, l: l, part: part, qs: qs, i: 0, score: 0, wrong: [], retry: false, log: []};
      runs.set(box, st); runQuestion(box, st); return;
    }
    if (!st) return;
    if (t.closest('.hmt2-redo')){ st.qs = st.wrong.slice(); st.wrong = []; st.i = 0; st.score = 0; st.retry = true; st.log = []; runQuestion(box, st); return; }
    var opt = t.closest('.q-opt');
    if (opt && !st.answered){
      st.answered = true;
      var q = st.qs[st.i], pick = parseInt(opt.getAttribute('data-orig'), 10), ok = pick === q.a;
      st.log.push({q: q, pick: pick}); if (ok) st.score++; else st.wrong.push(q);
      box.querySelectorAll('.q-opt').forEach(function(x){
        x.disabled = true; var o = parseInt(x.getAttribute('data-orig'), 10);
        if (o === q.a) x.classList.add('correct'); else if (o === pick) x.classList.add('wrong');
      });
      var nb = document.createElement('button'); nb.className = 'btn hmt2-next'; nb.type = 'button'; nb.style.marginTop = '10px';
      nb.textContent = (st.i + 1 < st.qs.length) ? 'Next question' : 'Finish';
      var foot = box.querySelector('.hmt2-foot');
      foot.innerHTML = '<div class="hmt2-feedback" tabindex="-1"><p class="hmt2-verdict ' + (ok ? 'is-correct' : 'is-wrong') + '">' + (ok ? '✓ Correct' : '✗ Not quite') + '</p>' +
        '<p><strong>Correct answer:</strong> ' + esc(q.o[q.a]) + '</p>' + expl(q) + '</div>';
      foot.appendChild(nb);
      focusBelowHeader(foot.querySelector('.hmt2-feedback')); return;
    }
    if (t.closest('.hmt2-next')){
      if (st.i + 1 < st.qs.length){ st.i++; runQuestion(box, st); } else runFinish(box, st);
    }
  });
  function ARL(t){ return '<div class="ar-sub" dir="rtl" lang="ar">' + esc(t) + '</div>'; }
  function byId(id){ return MODS.filter(function(m){ return m.id === id; })[0]; }
  function dashboard(){
    var cards = MODS.map(function(m){
      return '<a class="card' + (window.M37_HMT2_CONTENT && window.M37_HMT2_CONTENT[m.id] ? '' : ' soon') + '" href="#/heat-mass-transfer/module/' + m.id + '"><h3>Module ' + m.id + ': ' + esc(m.title) + '</h3>' + ARL(m.arTitle) +
        (window.M37_HMT2_CONTENT && window.M37_HMT2_CONTENT[m.id] ? '<span class="badge ready">✓ Content ready</span>' : '<span class="badge wait" dir="rtl" lang="ar">قريباً</span>') +
        '<span class="badge wait">' + m.lessons.length + ' lessons</span>' +
        (m.notFinal ? '<span class="badge wait" dir="rtl" lang="ar">خارج الفاينل</span>' : '') +
        '<div class="desc">' + esc(m.desc) + '</div></a>';
    }).join('');
    var p = loadP();
    var rows = MODS.map(function(m){
      if (!hasContent(m)) return '<div class="progress-row"><span class="lbl" style="color:var(--muted)">Module ' + m.id + ': ' + esc(m.title) + '</span><span class="soon-note" dir="rtl" lang="ar">قريباً</span></div>';
      var pc = modulePct(m, p);
      return '<div class="progress-row"><span class="lbl">Module ' + m.id + ': ' + esc(m.title) + '</span><span class="p-bar"><div style="width:' + pc + '%"></div></span><span class="pct">' + pc + '%</span></div>';
    }).join('');
    var ov = overallPct(p);
    return '<div class="intro"><h1><span class="tick"></span>Heat and Mass Transfer II</h1>' +
      '<p class="sub">' + MODS.length + ' lectures · content is added one lecture at a time</p></div>' +
      '<section><h2>Course Progress Tracker</h2>' +
      '<div class="progress-row"><span class="lbl"><strong>Overall</strong></span><span class="p-bar"><div style="width:' + ov + '%"></div></span><span class="pct">' + ov + '%</span></div>' +
      rows + '<p class="note">Progress is saved on this device: for each lesson, reading the explanation and finishing the available practice sections, plus timed module practice. Earlier completed progress is preserved. Every module counts, so the course reaches 100% only when all four are done.</p></section>' +
      '<div class="grid">' + cards + '</div>';
  }
  function cont(m, i){ var c = window.M37_HMT2_CONTENT && window.M37_HMT2_CONTENT[m.id]; return c ? c[i] : null; }
  function slot(label, count, body){
    return '<details class="slot"><summary><span class="lbl">' + label + '</span>' + (count ? '<span class="badge ready">' + count + '</span>' : '') + '</summary><div class="slot-body">' + body + '</div></details>';
  }
  /* a lesson's practice sets open on their own page */
  function pLink(m, i, part, label, n){
    var p = loadP(), key = 'S' + m.id + '-' + i + '-' + part;
    return '<a class="fq-plink" href="#/heat-mass-transfer/practice/' + m.id + '/' + i + '/' + part + '"><span class="lbl">' + label + '</span>' +
      '<span class="fq-meta">' + scoreBadge(m, key, p) + '<span class="badge ready">' + countText(n) + '</span><span class="fq-go" aria-hidden="true">›</span></span></a>';
  }
  function practiceView(m, i, part){
    var c = cont(m, i), l = m.lessons[i];
    if (!c || !l || !setQuestions(c, part).length) return null;
    var label = labels[part];
    return '<nav class="back"><a href="#/heat-mass-transfer/module/' + m.id + '">← Lesson ' + (i + 1) + ': ' + esc(l.en) + '</a></nav>' +
      '<section><h2>' + label + '</h2>' + ARL(l.ar) +
      '<p class="note">Lesson ' + (i + 1) + ' · Module ' + m.id + ': ' + esc(m.title) + '</p>' + runIntro(m, i, part) + '</section>';
  }
  function moduleView(m){
    var lessons = m.lessons.map(function(l, i){
      var c = cont(m, i);
      var pp = loadP(), badge = lessonBadge(m, pp, i), rows;
      if (c){
        rows = slot(SLOTS[0], '', '<ul class="exp" dir="rtl" lang="ar">' + c.exp.map(function(t){ return '<li>' + t + '</li>'; }).join('') + '</ul>' + doneBtn(m, i, 'read', 'Mark explanation as read'));
        ['concept','calculation'].forEach(function(part){
          var n = setQuestions(c, part).length;
          if (n) rows += pLink(m, i, part, '<span dir="rtl" lang="ar">' + labels[part] + '</span>', n);
        });
        var earlier = ['quiz','extra'].filter(function(part){
          var k = 'S' + m.id + '-' + i + '-' + part;
          return isDone(pp, m, i, part) || pp[k] || pp[currentKey(m,k)];
        });
        if (earlier.length) rows += '<details class="slot"><summary>Earlier practice results</summary><div class="slot-body">' + earlier.map(function(part){
          return pLink(m, i, part, labels[part], setQuestions(c, part).length);
        }).join('') + '</div></details>';
      } else rows = SLOTS.map(function(s){ return '<div class="progress-row"><span class="lbl">' + s + '</span>' + SOON + '</div>'; }).join('');
      var tick = c ? ' <span data-lb="' + i + '" class="badge ' + (badge.ok ? 'ready' : 'wait') + '" style="vertical-align:middle">' + (badge.ok ? '✓ ' : '') + badge.text + '</span>' : '';
      return '<section><h3>Lesson ' + (i + 1) + ': ' + esc(l.en) + tick + '</h3>' + ARL(l.ar) + rows + '</section>';
    }).join('');
    return '<nav class="back"><a href="#/heat-mass-transfer">← Modules</a></nav>' +
      '<section><h2>Module ' + m.id + ': ' + esc(m.title) + '</h2>' + ARL(m.arTitle) +
      '<p><span class="badge wait">' + esc(m.lecture) + '</span></p>' +
      (hasContent(m) ? (function(){ var pc = modulePct(m, loadP()); return '<div class="progress-row"><span class="lbl">Module progress</span><span class="p-bar" id="hmt2-modbar"><div style="width:' + pc + '%"></div></span><span class="pct" id="hmt2-modpct">' + pc + '%</span></div>'; })() : '') +
      (hasContent(m) ? (function(){
        var p = loadP(), bank = examBank(m), at = getAttempts()[m.id], old = previousTimed(m,p), latest = p[currentKey(m, 'E' + m.id)];
        if (!bank) return '<p class="note">Timed module practice: قريباً</p>';
        var badge = latest != null ? ' <span class="badge ready">Best timed practice: ' + latest + '%</span>' :
          old != null ? ' <span class="badge wait">Earlier bank: ' + old + '%</span>' : '';
        return '<p><a class="btn" href="#/heat-mass-transfer/fullquiz/' + m.id + '">' +
          (validAttempt(bank, at) && Date.now() < at.endsAt ? 'Resume timed practice' : 'Timed Practice Sample (' + bank.meta.groups.length + ' questions · ' + bank.meta.minutes + ' min)') + '</a>' + badge + '</p>' +
          '<p class="note" dir="rtl" lang="ar">الاختبار المؤقت عيّنة. بنك الأسئلة الكامل موجود تحت كل درس: أسئلة فهم ومسائل حسابية حسب طبيعة الدرس. كل سؤال فيه ٤ خيارات.</p>';
      })() : '') +
      '<p>' + esc(m.desc) + '</p>' +
      '<div class="ar ar-box" dir="rtl" lang="ar">' + esc(m.ar) + '</div>' +
      (m.notFinal ? NOTE : '') + '</section>' + lessons;
  }
  return {
    id: "heat-mass-transfer",
    title: "انتقال الحرارة والكتلة ٢",
    enTitle: "Heat and Mass Transfer II",
    sections: [
      { id: "dashboard", title: "Modules overview", type: "dashboard" },
      { id: "modules",   title: "Course Modules",   type: "modules" }
    ],
    progress: function(){ return MODS.some(hasContent) ? overallPct(loadP()) : null; },
    modules: MODS.map(function(m){ return {id: m.id, title: m.title}; }),
    render: function(parts){
      if (!parts.length) return {html: dashboard(), title: 'Heat and Mass Transfer II'};
      if (parts[0] === 'module' && parts[1]){
        var m = byId(parseInt(parts[1], 10));
        if (m) return {html: moduleView(m), title: 'Module ' + m.id + ': ' + m.title};
      }
      if (parts[0] === 'practice' && parts[3]){
        var pm = byId(parseInt(parts[1], 10)), pl = parseInt(parts[2], 10), pv = pm ? practiceView(pm, pl, parts[3]) : null;
        if (pv) return {html: pv, title: 'Lesson ' + (pl + 1) + ' practice: Module ' + pm.id};
      }
      if (parts[0] === 'fullquiz' && parts[1]){
        var fm = byId(parseInt(parts[1], 10));
        if (fm){ setTimeout(function(){ if (examBank(fm)) fqInit(fm); }, 0); return {html: fqView(fm), title: 'Timed Module Practice: Module ' + fm.id}; }
      }
      return null;
    }
  };
})();
