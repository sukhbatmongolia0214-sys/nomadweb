/* Бум кино — статик демо. Бодит хувилбарт: Supabase (нэвтрэлт, захиалга), QPay, CallPro SMS, Bunny Stream. */
(function () {
  'use strict';

  /* ---------- өгөгдөл (жишээ) ---------- */
  var MOVIES = [
    { n: 178, t: 'Хайж байсан хүн минь тэр байж', g: 'Романтик', d: '1 ц 52 мин', p: 2900, fb: true,
      s: 'Бороотой шөнө санамсаргүй таарсан залуу түүний олон жил хайсан хүн байсныг бүсгүй мэдээгүй. Хоёр гэр бүлийн нууц ил гарах тусам тэдний хайр сорилтод орно.' },
    { n: 177, t: 'Согтуу тулаанч', g: 'Тулаант', d: '1 ц 38 мин', p: 2900, fb: true,
      s: 'Зоогийн газрын үүдэнд согтуу хэвтдэг өвгөнийг хүн бүр шоолдог. Гэвч дээрэмчид тосгон руу дайрах өдөр түүний жинхэнэ ур чадвар илчлэгдэнэ.' },
    { n: 176, t: 'Далд ертөнцийн хатан хаан', g: 'Тулаант', d: '1 ц 47 мин', p: 2900, fb: true,
      s: 'Нөхрөө алдсан бүсгүй хотын далд ертөнцийг гартаа авч, өшөөгөө авахаар шийднэ. Түүнд мөргөх хүн олон, харин итгэж болох хүн цөөхөн.' },
    { n: 175, t: 'Нууцлаг хүргэн', g: 'Гэр бүл', d: '1 ц 55 мин', p: 2900, fb: true,
      s: 'Баян гэр бүлийнхэн ядуу хүргэнээ дорд үзэж, ширээний захад суулгадаг. Тэдний мэдэхгүй зүйл бол хүргэний ард байгаа асар том компани.' },
    { n: 174, t: 'Гэрээт эхнэр', g: 'Романтик', d: '1 ц 41 мин', p: 2900,
      s: 'Өрөнд орсон бүсгүй нэг жилийн гэрээгээр захиралтай гэрлэнэ. Гэрээний сүүлийн сар болоход хэн нь түрүүлж дурласан нь тодорхой болно.' },
    { n: 173, t: 'Тэрбумтны эргэн ирэлт', g: 'Драм', d: '1 ц 50 мин', p: 2900,
      s: 'Найз нөхөд нь орхисон залуу арван жилийн дараа тэрбумтан болж эргэн ирнэ. Түүний хайж буй зүйл мөнгө биш — үнэн.' },
    { n: 172, t: 'Үүлэн дээрх илдчин', g: 'Түүхэн', d: '2 ц 04 мин', p: 2900,
      s: 'Багшаа алсан хүнийг хайсан эмэгтэй илдчин үүлэн дээрх уулын сүмд хүрнэ. Тэнд хүлээж байсан хариулт түүний итгэдэг бүхнийг ганхуулна.' },
    { n: 171, t: 'Шөнийн ээлжийн эмч', g: 'Нууцлаг', d: '1 ц 36 мин', p: 2900,
      s: 'Шөнийн ээлжинд ажилладаг залуу эмч эмнэлгийн хонгилд нэгэн нууцлаг өвчтөнтэй таарна. Өглөө болоход тэр өвчтөний бүртгэл алга болсон байна.' },
    { n: 170, t: 'Хорин жилийн дараа', g: 'Гэр бүл', d: '1 ц 44 мин', p: 2900,
      s: 'Хорин жилийн өмнө галт тэрэгний буудал дээр төөрсөн хүү ээжийгээ эрсээр. Тэдний уулзалт хоёр гэр бүлийн амьдралыг орвонгоор нь эргүүлнэ.' },
    { n: 169, t: 'Хааны жанжин', g: 'Түүхэн', d: '2 ц 10 мин', p: 2900,
      s: 'Хаант улсын хамгийн залуу жанжин хаан ширээг хамгаалах уу, ард түмнээ хамгаалах уу гэсэн сонголтын өмнө зогсоно.' },
    { n: 168, t: 'Цасан дундах уулзалт', g: 'Романтик', d: '1 ц 39 мин', p: 2900,
      s: 'Цас орсон шөнө гудамжны гэрлийн доор уулзсан хоёр залуу дараагийн өвөл дахин уулзахаар тохирно. Харин амьдрал тэднийг өөр замаар хөтөлнө.' },
    { n: 167, t: 'Улаан хуримын захидал', g: 'Түүхэн', d: '1 ц 58 мин', p: 2900,
      s: 'Хуримынхаа өдөр битүүмжилсэн захидал гардан авсан бэр гэр бүлийнхээ нуусан үнэнийг тайлахаар шийднэ.' },
    { n: 166, t: 'Сүүлчийн раунд', g: 'Тулаант', d: '1 ц 46 мин', p: 2900,
      s: 'Карьераа дуусгах гэж буй боксчин охиныхоо эмчилгээний төлөө сүүлчийн тулаандаа гарна.' },
    { n: 3, t: '4н настай охины бэлэг', g: 'Гэр бүл', d: '1 ц 33 мин', p: 2900, fb: true,
      s: 'Дөрвөн настай охин аавыгаа олохоор ганцаараа хот руу явна. Гартаа атгасан жижигхэн бэлэг нь хатуу ширүүн бизнесмэний амьдралыг өөрчилнө.' },
    { n: 165, t: 'Улаан коридор', g: 'Триллер', d: '1 ц 49 мин', p: 3900, adult: true, img: 901,
      s: 'Зочид буудлын улаан гэрэлтэй коридорт эхэлсэн танил хоёр хүнийг аюултай тоглоом руу татна.' },
    { n: 164, t: 'Шөнө дундын хундага', g: 'Драм', d: '1 ц 42 мин', p: 3900, adult: true, img: 902,
      s: 'Шөнө бүр нэг цонхны дэргэд хундага барьж зогсдог бүсгүйн нууц.' },
    { n: 163, t: 'Хос амьдрал', g: 'Нууцлаг', d: '1 ц 51 мин', p: 3900, adult: true, img: 903,
      s: 'Өдөр нь эелдэг хосууд, шөнө нь бие биенээсээ нууцтай хоёр хүн.' },
    { n: 162, t: 'Сүүлчийн бүжиг', g: 'Романтик', d: '1 ц 37 мин', p: 3900, adult: true, img: 904,
      s: 'Хаагдах гэж буй жазз баарны сүүлчийн шөнө хоёр танихгүй хүний түүх.' }
  ];
  var PLANS = [
    { id: 'w', name: '7 хоног', days: 7, price: 6900, kind: 'vip', note: 'Бүх кино 7 хоног хязгааргүй' },
    { id: 'm', name: '1 сар', days: 30, price: 14900, kind: 'vip', note: 'Бүх кино 30 хоног хязгааргүй', tag: 'Санал болгох' },
    { id: 'q', name: '3 сар', days: 90, price: 34900, kind: 'vip', note: 'Бүх кино 90 хоног, сард 11,633₮' },
    { id: 'aw', name: '7 хоног', days: 7, price: 9900, kind: 'adult', note: 'Зөвхөн 18+ кино 7 хоног' },
    { id: 'am', name: '1 сар', days: 30, price: 24900, kind: 'adult', note: 'Зөвхөн 18+ кино 30 хоног' }
  ];
  var RENT_H = 48;
  var FB_URL = 'https://www.facebook.com/profile.php?id=100067396337022';

  /* ---------- туслах ---------- */
  var mem = {};
  var S = {
    get: function (k, d) { try { var v = localStorage.getItem('bk_' + k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } },
    set: function (k, v) { try { localStorage.setItem('bk_' + k, JSON.stringify(v)); } catch (e) { mem[k] = v; } },
    del: function (k) { try { localStorage.removeItem('bk_' + k); } catch (e) { delete mem[k]; } }
  };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return n.toLocaleString('en-US') + '₮'; }
  function img(m) { return 'img/m' + (m.img || m.n) + '.webp'; }
  function byNum(n) { for (var i = 0; i < MOVIES.length; i++) if (MOVIES[i].n === n) return MOVIES[i]; return null; }
  function normal() { return MOVIES.filter(function (m) { return !m.adult; }); }
  function adults() { return MOVIES.filter(function (m) { return m.adult; }); }
  function user() { return S.get('user', null); }
  function ageOk() { return S.get('age', false) === true; }
  function access(m) {
    var now = Date.now(), r = S.get('rent', {}), p = S.get('plans', {});
    if (r[m.n] > now) return { type: 'rent', until: r[m.n] };
    var k = m.adult ? 'adult' : 'vip';
    if (p[k] > now) return { type: k, until: p[k] };
    return null;
  }
  function left(ms) {
    if (ms <= 0) return '0:00:00';
    var s = Math.floor(ms / 1000), h = Math.floor(s / 3600), mi = Math.floor(s % 3600 / 60), se = s % 60;
    if (h >= 72) return Math.ceil(h / 24) + ' хоног';
    return h + ':' + String(mi).padStart(2, '0') + ':' + String(se).padStart(2, '0');
  }
  function dateStr(ts) { var d = new Date(ts); return d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0'); }
  function toast(t) {
    var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = t;
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 2600);
  }
  function go(h) { location.hash = h; }

  var ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z"/></svg>',
    fs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    check: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
  };

  function card(m) {
    var a = access(m);
    return '<a class="card rv" href="#/m/' + m.n + '">' +
      '<div class="ph"><img src="' + img(m) + '" alt="' + esc(m.t) + '" loading="lazy" decoding="async" width="540" height="965">' +
      '<span class="badge">№' + m.n + '</span>' + (a ? '<span class="own">Нээлттэй</span>' : '') + '</div>' +
      '<div class="ct">' + esc(m.t) + '</div><div class="cm">' + esc(m.g) + ' · ' + money(m.p) + '</div></a>';
  }

  /* ---------- хуудсууд ---------- */
  function home() {
    var list = normal().sort(function (a, b) { return b.n - a.n; });
    var latest = list.slice(0, 3);
    var first = list[0];
    var vip = PLANS.filter(function (p) { return p.kind === 'vip'; });
    return '' +
      '<section class="hero" aria-labelledby="h1">' +
        '<picture class="hero-bg"><source media="(max-width:767px)" srcset="img/hero-m.webp"><img src="img/hero.webp" alt="" width="1920" height="1074" fetchpriority="high"></picture>' +
        '<div class="wrap">' +
          '<div>' +
            '<h1 id="h1">Дугаараа бич.<br>Киногоо бүтэн үз.</h1>' +
            '<p class="lede">Фэйсбүүкт эхлэлийг нь үзээд «178» гэж коммент бичдэг байсан бол одоо хүлээх хэрэггүй. Дугаарыг энд бичихэд бүтэн кино нь нээгдэнэ.</p>' +
            '<form class="look" id="look" autocomplete="off" novalidate>' +
              '<label for="lookIn">Постын доорх киноны дугаар</label>' +
              '<div class="look-row"><div class="look-box"><span class="no" aria-hidden="true">№</span>' +
                '<input id="lookIn" inputmode="numeric" spellcheck="false" enterkeyhint="go" pattern="[0-9]*" maxlength="4" placeholder="178" aria-describedby="lookMsg"></div>' +
                '<button class="btn btn-wave" type="submit">Үзэх</button></div>' +
              '<div class="look-hint">Сүүлд нэмэгдсэн:' + latest.map(function (m) { return ' <button type="button" class="chip" data-n="' + m.n + '">№' + m.n + '</button>'; }).join('') + '</div>' +
              '<p class="look-msg" id="lookMsg" aria-live="polite"></p>' +
            '</form>' +
          '</div>' +
          '<div class="pv" id="pv">' + pvHTML(first) + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="sec wrap" aria-labelledby="hNew">' +
        '<div class="sec-h"><h2 id="hNew" class="rv">Цоо шинэ</h2><a class="more" href="#/movies">Бүх кино →</a></div>' +
        '<div class="row">' + list.slice(0, 8).map(card).join('') + '</div>' +
      '</section>' +

      '<section class="sec wrap" aria-labelledby="hFlow">' +
        '<div class="flow">' +
          '<div class="rv"><h2 id="hFlow">Эхлэлийг Фэйсбүүкт,<br>төгсгөлийг энд.</h2>' +
          '<p class="lede">Пэйж дээр кино бүрийн эхний 19 минут гардаг. Үлдсэн хэсгийг коммент, чатаар хүлээлгүй, шууд энд үзнэ.</p></div>' +
          '<div class="tl rv" style="--d:80ms">' +
            '<div class="tl-top"><span>№178 · Хайж байсан хүн минь тэр байж</span><span class="num">1:52:00</span></div>' +
            '<div class="tl-bar" role="img" aria-label="Эхний 19 минут Фэйсбүүкт, үлдсэн 1 цаг 33 минут Бум кино дээр"><i class="fb"></i><i class="bk"></i></div>' +
            '<div class="tl-leg"><span><b>0:00–19:03</b> Фэйсбүүкт үнэгүй</span><span><b>19:03–1:52:00</b> энд бүтэн</span></div>' +
            '<ol class="steps">' +
              '<li><div><b>Дугаараа бич</b><span>Постын доорх 178 гэх мэт дугаар</span></div></li>' +
              '<li><div><b>QPay-ээр төл</b><span>Ямар ч банкны аппаар</span></div></li>' +
              '<li><div><b>48 цаг үз</b><span>Утас, компьютер дээр</span></div></li>' +
            '</ol>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="sec wrap" aria-labelledby="hPrice">' +
        '<div class="sec-h"><h2 id="hPrice" class="rv">Нэг кино, эсвэл бүгдийг.</h2><a class="more" href="#/packages">Багцын дэлгэрэнгүй →</a></div>' +
        '<div class="price">' +
          '<div class="pan rv"><h3>Нэг кино</h3><div class="big">' + money(2900) + '<small>/ 48 цаг</small></div>' +
            '<p class="mut" style="margin-top:14px">Киноны хуудаснаас «Түрээслэх» дарж төлмөгц эрх шууд нээгдэнэ.</p>' +
            '<a class="btn btn-line" style="margin-top:24px" href="#/movies">Кино сонгох</a></div>' +
          '<div class="pan rv" style="--d:80ms"><h3>Бүх кино · VIP</h3><ul class="plans">' + vip.map(planRow).join('') + '</ul></div>' +
        '</div>' +
      '</section>' +

      '<section class="adult-band" aria-labelledby="hAdult">' +
        '<div class="wrap">' +
          '<div class="rv"><h2 id="hAdult"><span class="p">18+</span> кино тусдаа.</h2>' +
          '<p class="lede">Насанд хүрэгчдийн кино нүүр хуудас, ерөнхий жагсаалтад харагдахгүй. Тусдаа багцтай бөгөөд нас баталгаажуулсны дараа л нээгдэнэ.</p>' +
          '<a class="btn btn-velvet" href="#/18">18+ хэсэг рүү</a></div>' +
          '<div class="blurs rv" style="--d:80ms" aria-hidden="true">' + adults().map(function (m) { return '<div><img src="' + img(m) + '" alt="" loading="lazy"></div>'; }).join('') + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="sec wrap" aria-labelledby="hAll">' +
        '<div class="sec-h"><h2 id="hAll" class="rv">Бүх кино</h2><a class="more" href="#/movies">Хайх, шүүх →</a></div>' +
        '<div class="grid">' + list.map(card).join('') + '</div>' +
      '</section>';
  }

  function planRow(p) {
    return '<li><span class="pn">' + p.name + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') + '</span>' +
      '<span class="pd">' + p.note + '</span><span class="pp">' + money(p.price) + '</span>' +
      '<button class="btn ' + (p.kind === 'adult' ? 'btn-velvet' : 'btn-wave') + ' btn-sm pick" type="button" data-plan="' + p.id + '">Сонгох</button></li>';
  }

  function pvHTML(m, msg) {
    if (!m) return '<div class="pv-empty">' + (msg || 'Дугаар бичихэд кино энд гарна') + '</div>';
    return '<a class="pv-card" href="#/m/' + m.n + '"><div class="pv-img"><img src="' + img(m) + '" alt="' + esc(m.t) + '" width="540" height="965"></div>' +
      '<div class="pv-cap"><span class="num">№' + m.n + '</span><span><span class="t">' + esc(m.t) + '</span><br><span class="g">' + esc(m.g) + ' · ' + m.d + '</span></span></div></a>';
  }

  function bindHome() {
    var inp = $('#lookIn'), pv = $('#pv'), msg = $('#lookMsg'), cur = null;
    function show(v) {
      v = v.replace(/\D/g, '').slice(0, 4);
      if (inp.value !== v) inp.value = v;
      var m = v ? byNum(+v) : null;
      var key = m ? m.n : (v ? 'x' + v : '');
      if (key === cur) return; cur = key;
      if (!v) { msg.textContent = ''; pv.innerHTML = pvHTML(normal().sort(function (a, b) { return b.n - a.n; })[0]); }
      else if (!m) { msg.textContent = '№' + v + ' дугаартай кино одоогоор алга. Постын дугаараа шалгаарай.'; pv.innerHTML = pvHTML(null, '№' + esc(v) + ' олдсонгүй'); }
      else if (m.adult && !ageOk()) { msg.textContent = '№' + m.n + ' бол 18+ кино. 18+ хэсэгт нас баталгаажуулж үзнэ.'; pv.innerHTML = pvHTML(null, '18+ кино'); }
      else { msg.textContent = ''; pv.innerHTML = pvHTML(m); }
      pv.classList.remove('swap'); void pv.offsetWidth; pv.classList.add('swap');
    }
    inp.addEventListener('input', function () { show(inp.value); });
    $('#look').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inp.value.replace(/\D/g, '');
      if (!v) { msg.textContent = 'Киноны дугаараа бичнэ үү.'; inp.focus(); return; }
      var m = byNum(+v);
      if (m) go('#/m/' + m.n); else show(v);
    });
    $$('.chip[data-n]').forEach(function (b) { b.addEventListener('click', function () { inp.value = b.dataset.n; show(b.dataset.n); inp.focus(); }); });
    bindPlans();
  }

  function bindPlans() {
    $$('[data-plan]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = PLANS.filter(function (x) { return x.id === b.dataset.plan; })[0];
        if (p.kind === 'adult' && !ageOk()) { askAge(function () { pay({ plan: p }); }); return; }
        pay({ plan: p });
      });
    });
  }

  function movies(q) {
    var g = q.g || 'Бүгд', s = q.q || '';
    var gs = ['Бүгд'].concat(normal().map(function (m) { return m.g; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    return '<section class="wrap ph1"><h1>Бүх кино</h1><p class="lede">Нэрээр нь эсвэл Фэйсбүүкийн постын дугаараар хайна.</p></section>' +
      '<section class="wrap" style="margin-top:28px">' +
        '<label class="search">' + ICON.search + '<span class="sr">Хайх</span><input id="q" type="search" placeholder="Киноны нэр эсвэл дугаар" value="' + esc(s) + '"></label>' +
        '<div class="bar" role="group" aria-label="Төрөл">' + gs.map(function (x) { return '<button class="fchip" type="button" data-g="' + x + '" aria-pressed="' + (x === g) + '">' + x + '</button>'; }).join('') + '</div>' +
        '<div id="mgrid"></div>' +
      '</section>';
  }
  function bindMovies(q) {
    var g = q.g || 'Бүгд', box = $('#mgrid'), qi = $('#q');
    function draw() {
      var s = qi.value.trim().toLowerCase().replace(/^№/, '');
      var res = normal().filter(function (m) {
        return (g === 'Бүгд' || m.g === g) && (!s || m.t.toLowerCase().indexOf(s) > -1 || String(m.n).indexOf(s) === 0);
      }).sort(function (a, b) { return b.n - a.n; });
      box.innerHTML = res.length ? '<div class="grid">' + res.map(card).join('') + '</div>' :
        '<p class="empty">«' + esc(qi.value) + '» гэсэн кино олдсонгүй. 18+ кино энд гарахгүй — <a class="link" href="#/18">18+ хэсэг</a>.</p>';
      reveal();
    }
    qi.addEventListener('input', draw);
    $$('.fchip').forEach(function (b) {
      b.addEventListener('click', function () {
        g = b.dataset.g; $$('.fchip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw();
      });
    });
    draw();
  }

  function movie(n) {
    var m = byNum(n);
    if (!m) return '<section class="wrap ph1"><h1>№' + esc(n) + ' олдсонгүй</h1><p class="lede">Ийм дугаартай кино одоогоор алга. <a class="link" href="#/movies">Бүх кино</a></p></section>';
    if (m.adult && !ageOk()) return gateHTML('#/m/' + m.n);
    var a = access(m);
    var sim = MOVIES.filter(function (x) { return x !== m && !!x.adult === !!m.adult; })
      .sort(function (x, y) { return (y.g === m.g) - (x.g === m.g) || y.n - x.n; }).slice(0, 6);
    var buy = a
      ? '<div class="own-box"><b>Танд нээлттэй.</b> Эрх дуусахад: <span class="cd" data-until="' + a.until + '">' + left(a.until - Date.now()) + '</span></div>' +
        '<div class="buy"><a class="btn btn-wave" href="#/watch/' + m.n + '">' + ICON.play.replace('<svg', '<svg width="18" height="18"') + ' Одоо үзэх</a></div>'
      : '<div class="buy"><button class="btn ' + (m.adult ? 'btn-velvet' : 'btn-wave') + '" type="button" id="rent">Түрээслэх · ' + money(m.p) + ' / 48 цаг</button>' +
        '<a class="btn btn-line" href="#/packages">' + (m.adult ? '18+ багцаар үзэх' : 'VIP багцаар бүгдийг') + '</a></div>';
    return '<div class="wrap' + (m.adult ? ' zone' : '') + '"><article class="mv">' +
      '<div class="mv-post"><img src="' + img(m) + '" alt="' + esc(m.t) + '" width="540" height="965"></div>' +
      '<div class="mv-head"><div class="num mv-no" style="' + (m.adult ? 'color:var(--velvet)' : '') + '">№' + m.n + '</div><h1>' + esc(m.t) + '</h1>' +
        '<div class="meta"><span>' + esc(m.g) + '</span><span>' + m.d + '</span>' + (m.adult ? '<span class="mark18">18+</span>' : '') + '</div></div>' +
        '<div class="mv-body"><p class="desc">' + esc(m.s) + '</p>' + buy +
        (m.fb ? '<p class="note">Эхний <b>19 минут</b>ыг Фэйсбүүк пэйж дээр үнэгүй үзсэн бол түрээслээд үргэлжлүүлэн үзээрэй. <a class="link" href="' + FB_URL + '" target="_blank" rel="noopener">Пэйж ↗</a></p>' : '') +
      '</div></article>' +
      '<section class="sec"><div class="sec-h"><h2>Төстэй кино</h2></div><div class="row">' + sim.map(card).join('') + '</div></section></div>';
  }
  function bindMovie(n) {
    var m = byNum(n), b = $('#rent');
    if (b) b.addEventListener('click', function () { pay({ movie: m }); });
  }

  function packages() {
    var vip = PLANS.filter(function (p) { return p.kind === 'vip'; }), ad = PLANS.filter(function (p) { return p.kind === 'adult'; });
    var faq = [
      ['Хэрхэн төлөх вэ?', 'QPay нэхэмжлэл гарч ирнэ. Ямар ч банкны аппаар QR уншуулж эсвэл утсан дээрээ банкны апп сонгож төлнө. (Демо дээр бодит төлбөр авахгүй.)'],
      ['Эрх хэзээ нээгдэх вэ?', 'Төлбөр орсны дараа автоматаар, хэдхэн секундэд нээгдэнэ. Админ гараар батлах шаардлагагүй.'],
      ['Хэдэн төхөөрөмж дээр үзэж болох вэ?', 'Нэг бүртгэлээр 2 төхөөрөмж дээр зэрэг үзнэ. Утас, таблет, компьютер аль нь ч болно.'],
      ['18+ кино VIP багцад орох уу?', 'Үгүй. 18+ кино тусдаа багцтай. VIP багцад 18+ кино, 18+ багцад энгийн кино ордоггүй.'],
      ['Нэг кино түрээслэхэд хэдэн цаг үзэх вэ?', 'Төлсөн мөчөөс 48 цаг. Энэ хугацаанд хэдэн ч удаа эхнээс нь үзэж болно.']
    ];
    return '<section class="wrap ph1"><h1>Багц</h1><p class="lede">Нэг багцаар бүх киног хугацаандаа хязгааргүй үзнэ. Үнэ нь жишээ — эзэмшигч админаас өөрчилнө.</p></section>' +
      '<section class="wrap sec" style="padding-top:40px"><div class="price">' +
        '<div class="pan rv"><h3>Нэг кино</h3><div class="big">' + money(2900) + '<small>/ 48 цаг</small></div><p class="mut" style="margin-top:14px">Кино бүр өөрийн үнэтэй. Киноны хуудаснаас «Түрээслэх» дарна.</p><a class="btn btn-line" style="margin-top:24px" href="#/movies">Кино сонгох</a></div>' +
        '<div class="pan rv" style="--d:80ms"><h3>Бүх кино · VIP</h3><ul class="plans">' + vip.map(planRow).join('') + '</ul></div>' +
      '</div></section>' +
      '<section class="adult-band" aria-labelledby="hA2"><div class="wrap">' +
        '<div class="rv"><h2 id="hA2"><span class="p">18+</span> багц</h2><p class="lede">Зөвхөн насанд хүрэгчдийн кино. Сонгохоос өмнө 18 нас хүрснээ баталгаажуулна.</p></div>' +
        '<div class="pan v rv" style="--d:80ms;background:#1B1036"><ul class="plans">' + ad.map(planRow).join('') + '</ul></div>' +
      '</div></section>' +
      '<section class="wrap sec" aria-labelledby="hFaq"><h2 id="hFaq" style="margin-bottom:12px">Түгээмэл асуулт</h2><div class="faq">' +
        faq.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') +
      '</div></section>';
  }

  function gateHTML(next) {
    return '<section class="wrap"><div class="gate"><div class="n" aria-hidden="true">18+</div><h1>Насанд хүрэгчдэд зориулсан хэсэг</h1>' +
      '<p class="lede" style="margin-left:auto;margin-right:auto">Энэ хэсгийн кинонууд 18 ба түүнээс дээш насныханд зориулагдсан. Үргэлжлүүлэхийн тулд нас баталгаажуулна уу.</p>' +
      '<div class="btns"><button class="btn btn-velvet" type="button" id="ageYes" data-next="' + next + '">Би 18 нас хүрсэн</button><a class="btn btn-line" href="#/">Нүүр хуудас руу</a></div></div></section>';
  }
  function adult() {
    if (!ageOk()) return gateHTML('#/18');
    var ad = PLANS.filter(function (p) { return p.kind === 'adult'; });
    return '<div class="zone"><section class="wrap ph1"><h1><span style="color:var(--velvet)">18+</span> кино</h1><p class="lede">Энэ хэсгийн кино нүүр хуудас болон «Бүх кино» жагсаалтад харагдахгүй. Тусдаа 18+ багцаар эсвэл нэг бүрчлэн түрээслэж үзнэ.</p></section>' +
      '<section class="wrap" style="margin-top:36px"><div class="grid">' + adults().map(card).join('') + '</div></section>' +
      '<section class="wrap sec"><div class="sec-h"><h2>18+ багц</h2></div><div class="pan v" style="background:#1B1036;max-width:720px"><ul class="plans">' + ad.map(planRow).join('') + '</ul></div></section></div>';
  }
  function bindGate() {
    var y = $('#ageYes');
    if (y) y.addEventListener('click', function () { S.set('age', true); var n = y.dataset.next; if (location.hash === n) render(); else go(n); });
  }
  function askAge(cb) {
    openDlg('<button class="x" type="button" data-close aria-label="Хаах">' + ICON.x + '</button><h3 id="dlgT">18 нас хүрсэн үү?</h3>' +
      '<p class="mut" style="margin-top:12px">18+ багц зөвхөн насанд хүрэгчдэд зориулагдсан.</p>' +
      '<div class="buy"><button class="btn btn-velvet" type="button" id="ay">Тийм, 18 хүрсэн</button><button class="btn btn-line" type="button" data-close>Үгүй</button></div>');
    $('#ay').addEventListener('click', function () { S.set('age', true); closeDlg(); cb(); });
  }

  /* ---------- нэвтрэх (демо) ---------- */
  function login(q) {
    var u = user();
    if (u) return '<section class="wrap auth"><h1>Та нэвтэрсэн байна</h1><a class="btn btn-wave" href="' + (q.next ? '#' + q.next : '#/my') + '">Үргэлжлүүлэх</a></section>';
    return '<section class="wrap auth"><h1>Нэвтрэх</h1><p class="lede" style="margin-top:12px">Утасны дугаараараа нэвтэрнэ. Бүртгэл автоматаар үүснэ.</p>' +
      '<form id="lf" novalidate>' +
        '<div class="field" id="fPhone"><label for="ph">Утасны дугаар</label><input class="inp" id="ph" type="tel" inputmode="numeric" spellcheck="false" maxlength="8" placeholder="8800 0000" autocomplete="tel-national"></div>' +
        '<div class="field" id="fCode" hidden><label for="cd">SMS-ээр ирсэн 6 оронтой код</label><input class="inp code" id="cd" inputmode="numeric" spellcheck="false" maxlength="6" placeholder="••••••" autocomplete="one-time-code">' +
          '<p style="margin-top:10px;font-size:14px" class="mut">Код ирээгүй юу? <button type="button" class="link" id="resend" disabled>Дахин илгээх</button> <span id="cdw"></span></p></div>' +
        '<p class="err" id="lerr" aria-live="polite"></p>' +
        '<button class="btn btn-wave" type="submit" id="lbtn">Код авах</button>' +
      '</form>' +
      '<div class="or">эсвэл</div><button class="btn btn-line" type="button" id="gbtn" style="width:100%">Google-ээр нэвтрэх</button>' +
      '<p class="demo">Демо: SMS илгээгдэхгүй — дурын 6 оронтой код бичнэ. Бодит сайтад CallPro SMS + 60 секундын давтан илгээх хүлээлт ажиллана.</p></section>';
  }
  function bindLogin(q) {
    var f = $('#lf'); if (!f) return;
    var step = 1, err = $('#lerr'), timer = null;
    function done(u) { S.set('user', u); hdr(); toast('Амжилттай нэвтэрлээ'); go(q.next ? '#' + q.next : '#/my'); }
    function cool() {
      var until = Date.now() + 60000, r = $('#resend'), w = $('#cdw');
      r.disabled = true; clearInterval(timer);
      timer = setInterval(function () {
        var s = Math.ceil((until - Date.now()) / 1000);
        if (s <= 0) { clearInterval(timer); r.disabled = false; w.textContent = ''; } else w.textContent = '(' + s + ' сек)';
      }, 250);
      timers.push(timer);
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); err.textContent = '';
      if (step === 1) {
        var p = $('#ph').value.replace(/\D/g, '');
        if (p.length !== 8) { err.textContent = '8 оронтой утасны дугаар бичнэ үү.'; $('#ph').focus(); return; }
        step = 2; $('#fCode').hidden = false; $('#ph').disabled = true; $('#lbtn').textContent = 'Нэвтрэх'; $('#cd').focus(); cool();
      } else {
        var c = $('#cd').value.replace(/\D/g, '');
        if (c.length !== 6) { err.textContent = '6 оронтой код бичнэ үү.'; return; }
        done({ phone: $('#ph').value.replace(/\D/g, ''), id: Math.random().toString(16).slice(2, 8).toUpperCase() });
      }
    });
    $('#resend').addEventListener('click', function () { toast('Код дахин илгээгдлээ (демо)'); cool(); });
    $('#gbtn').addEventListener('click', function () { done({ email: 'demo@gmail.com', id: Math.random().toString(16).slice(2, 8).toUpperCase() }); });
  }

  /* ---------- төлбөр (демо) ---------- */
  function fakeQR() {
    var n = 25, s = '', seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    function finder(x, y) { return '<rect x="' + x + '" y="' + y + '" width="7" height="7" fill="#040A1C"/><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"/><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" fill="#040A1C"/>'; }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      var inF = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
      if (!inF && rnd() > 0.52) s += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
    return '<svg viewBox="0 0 25 25" shape-rendering="crispEdges" aria-hidden="true"><g fill="#040A1C">' + s + '</g>' + finder(0, 0) + finder(18, 0) + finder(0, 18) + '</svg>';
  }
  function pay(o) {
    if (!user()) { toast('Эхлээд нэвтэрнэ үү'); go('#/login?next=' + encodeURIComponent(o.movie ? '/m/' + o.movie.n : '/packages')); return; }
    var title = o.movie ? '№' + o.movie.n + ' · ' + esc(o.movie.t) : (o.plan.kind === 'adult' ? '18+ багц · ' : 'VIP багц · ') + o.plan.name;
    var sub = o.movie ? '48 цагийн түрээс' : o.plan.note;
    var price = o.movie ? o.movie.p : o.plan.price;
    var code = 'БК-' + Math.floor(1000 + Math.random() * 9000);
    openDlg('<button class="x" type="button" data-close aria-label="Хаах">' + ICON.x + '</button>' +
      '<h3 id="dlgT">QPay-ээр төлөх</h3><p style="margin-top:8px;font-weight:700">' + title + '</p>' +
      '<div class="sum"><span>' + sub + ' · ' + code + '</span><b>' + money(price) + '</b></div>' +
      '<div class="qr">' + fakeQR() + '<span>Демо QR — уншихгүй</span></div>' +
      '<div class="banks" aria-label="Банкны апп">' + ['Хаан банк', 'Голомт', 'ХХБанк', 'Төрийн банк', 'Хас банк', 'Бусад'].map(function (b) { return '<button type="button" class="bk">' + b + '</button>'; }).join('') + '</div>' +
      '<button class="btn btn-wave" type="button" id="chk" style="width:100%;margin-top:18px">Төлбөр шалгах</button>' +
      '<p class="demo">Демо: бодит төлбөр авахгүй. Бодит сайтад QPay нэхэмжлэл үүсч, төлмөгц эрх автоматаар нээгдэнэ (QPay-ээс дахин шалгаж баталгаажуулна).</p>');
    $$('.bk').forEach(function (b) { b.addEventListener('click', function () { toast('Утсан дээр ' + b.textContent + '-ны апп нээгдэнэ (демо)'); }); });
    $('#chk').addEventListener('click', function () {
      var b = this; b.disabled = true; b.textContent = 'Шалгаж байна…';
      setTimeout(function () {
        var now = Date.now(), until;
        if (o.movie) { var r = S.get('rent', {}); until = now + RENT_H * 3600e3; r[o.movie.n] = until; S.set('rent', r); }
        else { var p = S.get('plans', {}); until = Math.max(p[o.plan.kind] || 0, now) + o.plan.days * 864e5; p[o.plan.kind] = until; S.set('plans', p); }
        $('#dlgBody').innerHTML = '<div class="ok"><div class="ring">' + ICON.check + '</div><h3 id="dlgT" style="padding:0">Төлбөр орлоо</h3>' +
          '<p class="mut" style="margin-top:10px">' + (o.movie ? 'Эрх ' + dateStr(until) + ' хүртэл, ' + RENT_H + ' цаг нээлттэй.' : 'Багц ' + dateStr(until) + ' хүртэл идэвхтэй.') + '</p>' +
          '<a class="btn btn-wave" style="margin-top:20px;width:100%" href="' + (o.movie ? '#/watch/' + o.movie.n : (o.plan.kind === 'adult' ? '#/18' : '#/movies')) + '" data-close>' + (o.movie ? 'Одоо үзэх' : 'Кино сонгох') + '</a></div>';
        bindClose();
      }, 1100);
    });
  }

  /* ---------- үзэх (демо) ---------- */
  function watch(n) {
    var m = byNum(n), u = user();
    if (!m) return movie(n);
    if (m.adult && !ageOk()) return gateHTML('#/watch/' + n);
    if (!u) { setTimeout(function () { go('#/login?next=/watch/' + n); }, 0); return ''; }
    var a = access(m);
    if (!a) { setTimeout(function () { toast('Энэ киног үзэх эрх алга'); go('#/m/' + n); }, 0); return ''; }
    var mark = (u.phone || u.email) + ' · ' + u.id;
    return '<section class="wrap" style="padding-top:20px">' +
      '<div class="player" id="pl">' +
        '<img class="bgp" src="' + img(m) + '" alt=""><img class="fg" src="' + img(m) + '" alt="' + esc(m.t) + '">' +
        '<div class="wbrand" aria-hidden="true"><img src="img/logo.svg" alt=""><span class="wm"><b>БУМ</b><span>КИНО</span></span></div>' +
        '<span class="wmk" aria-hidden="true">' + esc(mark) + '</span><span class="wmk b" aria-hidden="true">' + esc(mark) + '</span>' +
        '<button class="play" type="button" id="play" aria-label="Тоглуулах">' + ICON.play + '</button>' +
        '<div class="msg">Демо: энд Bunny Stream видео тоглоно. Холбоос бүр хугацаатай токеноор хамгаалагдсан, дэлгэц дээр таны дугаар watermark-аар харагдана.</div>' +
        '<div class="pctl"><button type="button" id="fsb" aria-label="Бүтэн дэлгэц">' + ICON.fs + '</button></div>' +
      '</div>' +
      '<p class="fallback"><a href="' + img(m) + '" target="_blank" rel="noopener">Видео харагдахгүй байна уу? <b>Тусдаа цонхонд нээх ↗</b></a></p>' +
      '<div class="wt"><div><div class="num" style="color:var(--wave);font-size:22px">№' + m.n + '</div><h1>' + esc(m.t) + '</h1></div>' +
        '<div><div class="mut" style="font-size:14px">' + (a.type === 'rent' ? 'Түрээс дуусахад' : 'Багц дуусахад') + '</div><div class="cd" data-until="' + a.until + '">' + left(a.until - Date.now()) + '</div></div></div>' +
    '</section>';
  }
  function bindWatch() {
    var pl = $('#pl'); if (!pl) return;
    $('#play').addEventListener('click', function () { pl.classList.add('on'); this.hidden = true; });
    $('#fsb').addEventListener('click', function () {
      var d = document, inFs = d.fullscreenElement || d.webkitFullscreenElement;
      if (inFs) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
      if (pl.classList.contains('fs')) { pl.classList.remove('fs'); return; }
      var req = pl.requestFullscreen || pl.webkitRequestFullscreen;
      if (req) { try { var r = req.call(pl); if (r && r.catch) r.catch(function () { pl.classList.add('fs'); }); } catch (e) { pl.classList.add('fs'); } }
      else pl.classList.add('fs');
    });
    pl.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }

  /* ---------- миний ---------- */
  function my() {
    var u = user();
    if (!u) return '<section class="wrap auth"><h1>Миний</h1><p class="lede" style="margin-top:12px">Түрээсэлсэн кино, багцаа харахын тулд нэвтэрнэ үү.</p><a class="btn btn-wave" href="#/login?next=/my">Нэвтрэх</a></section>';
    var now = Date.now(), r = S.get('rent', {}), p = S.get('plans', {});
    var items = [];
    if (p.vip > now) items.push('<li><img src="img/logo.svg" alt="" style="aspect-ratio:1;border-radius:999px"><div><div class="t">VIP багц</div><div class="s">Бүх кино · ' + dateStr(p.vip) + ' хүртэл</div></div><span class="cd" data-until="' + p.vip + '">' + left(p.vip - now) + '</span></li>');
    if (p.adult > now) items.push('<li><img src="img/logo.svg" alt="" style="aspect-ratio:1;border-radius:999px"><div><div class="t" style="color:var(--velvet)">18+ багц</div><div class="s">' + dateStr(p.adult) + ' хүртэл</div></div><span class="cd" data-until="' + p.adult + '">' + left(p.adult - now) + '</span></li>');
    Object.keys(r).forEach(function (k) {
      var m = byNum(+k); if (!m || r[k] <= now) return;
      items.push('<li><img src="' + img(m) + '" alt=""><div><a class="t" href="#/watch/' + m.n + '">№' + m.n + ' · ' + esc(m.t) + '</a><div class="s">Түрээс · 48 цаг</div></div><span class="cd" data-until="' + r[k] + '">' + left(r[k] - now) + '</span></li>');
    });
    return '<section class="wrap ph1"><h1>Миний</h1>' +
      '<div class="prof"><div class="ava">' + esc((u.phone || u.email).slice(0, 1).toUpperCase()) + '</div><div><div style="font-weight:700;font-size:18px">' + esc(u.phone || u.email) + '</div><div class="id">ID ' + esc(u.id) + '</div></div>' +
        '<button class="btn btn-line btn-sm" type="button" id="out" style="margin-left:auto">Гарах</button></div>' +
      '<h2 style="font-size:32px;margin-top:44px">Идэвхтэй эрх</h2>' +
      (items.length ? '<ul class="acc">' + items.join('') + '</ul>' : '<p class="empty">Одоогоор идэвхтэй эрх алга. <a class="link" href="#/movies">Кино сонгох</a></p>') +
      '<p class="demo">Демо: мэдээлэл зөвхөн энэ хөтөч дээр хадгалагдана.</p></section>';
  }
  function bindMy() {
    var o = $('#out');
    if (o) o.addEventListener('click', function () { S.del('user'); hdr(); toast('Гарлаа'); render(); });
  }

  /* ---------- dialog ---------- */
  var dlg = $('#dlg');
  function openDlg(html) {
    $('#dlgBody').innerHTML = html; bindClose();
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
  }
  function closeDlg() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  function bindClose() { $$('[data-close]', dlg).forEach(function (b) { b.addEventListener('click', closeDlg); }); }
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });

  /* ---------- header, router ---------- */
  function hdr() {
    var u = user();
    $('#hdrR').innerHTML = u ? '<a class="btn btn-line btn-sm" href="#/my">Миний</a>' : '<a class="btn btn-wave btn-sm" href="#/login">Нэвтрэх</a>';
  }
  var timers = [];
  function tick() {
    $$('[data-until]').forEach(function (el) { el.textContent = left(+el.dataset.until - Date.now()); });
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function reveal() {
    var els = $$('.rv:not(.in)');
    if (!io) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    els.forEach(function (e, i) { if (!e.style.getPropertyValue('--d') && e.classList.contains('card')) e.style.setProperty('--d', (i % 6) * 70 + 'ms'); io.observe(e); });
  }
  function parse() {
    var h = location.hash.replace(/^#/, '') || '/';
    var parts = h.split('?'), path = parts[0], q = {};
    (parts[1] || '').split('&').forEach(function (kv) { if (!kv) return; var x = kv.split('='); q[decodeURIComponent(x[0])] = decodeURIComponent(x[1] || ''); });
    return { path: path, q: q };
  }
  var last = '';
  function render() {
    timers.forEach(clearInterval); timers = [];
    var r = parse(), p = r.path, app = $('#app'), key = 'home', html, bind = function () {};
    var mm;
    if (p === '/' ) { html = home(); bind = bindHome; key = 'home'; document.title = 'Бум кино — Дугаараа бич, киногоо бүтэн үз'; }
    else if (p === '/movies') { html = movies(r.q); bind = function () { bindMovies(r.q); }; key = 'movies'; document.title = 'Бүх кино — Бум кино'; }
    else if ((mm = p.match(/^\/m\/(\d+)$/))) { var n = +mm[1]; html = movie(n); bind = function () { bindMovie(n); bindGate(); }; key = (byNum(n) || {}).adult ? 'adult' : 'movies'; document.title = ((byNum(n) || {}).t || 'Кино') + ' — Бум кино'; }
    else if (p === '/packages') { html = packages(); bind = bindPlans; key = 'packages'; document.title = 'Багц — Бум кино'; }
    else if (p === '/18') { html = adult(); bind = function () { bindGate(); bindPlans(); }; key = 'adult'; document.title = '18+ — Бум кино'; }
    else if (p === '/login') { html = login(r.q); bind = function () { bindLogin(r.q); }; key = 'my'; document.title = 'Нэвтрэх — Бум кино'; }
    else if (p === '/my') { html = my(); bind = bindMy; key = 'my'; document.title = 'Миний — Бум кино'; }
    else if ((mm = p.match(/^\/watch\/(\d+)$/))) { var w = +mm[1]; html = watch(w); bind = function () { bindWatch(); bindGate(); }; key = 'movies'; document.title = 'Үзэх — Бум кино'; }
    else { html = '<section class="wrap ph1"><h1>Хуудас олдсонгүй</h1><p class="lede"><a class="link" href="#/">Нүүр хуудас руу</a></p></section>'; }
    if (dlg.open) closeDlg();
    hdr(); app.innerHTML = html; bind(); reveal();
    $$('[data-r]').forEach(function (a) { if (a.dataset.r === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (p !== last) { window.scrollTo(0, 0); if (last) app.focus({ preventScroll: true }); }
    last = p;
    timers.push(setInterval(tick, 1000));
  }
  window.addEventListener('hashchange', render);
  hdr(); render();
})();
