/* Бум кино — статик демо. Бодит хувилбарт: Supabase (нэвтрэлт, захиалга), QPay, CallPro SMS, Bunny Stream. */
(function () {
  'use strict';

  /* ---------- өгөгдөл (жишээ) ---------- */
  var MOVIES = [
    { id: 178, t: 'Хайж байсан хүн минь тэр байж', g: 'Романтик', d: '1 ц 52 мин', p: 2900, banner: 'b178',
      s: 'Бороотой шөнө санамсаргүй таарсан залуу түүний олон жил хайсан хүн байсныг бүсгүй мэдээгүй. Хоёр гэр бүлийн нууц ил гарах тусам тэдний хайр сорилтод орно.' },
    { id: 177, t: 'Согтуу тулаанч', g: 'Тулаант', d: '1 ц 38 мин', p: 2900,
      s: 'Зоогийн газрын үүдэнд согтуу хэвтдэг өвгөнийг хүн бүр шоолдог. Гэвч дээрэмчид тосгон руу дайрах өдөр түүний жинхэнэ ур чадвар илчлэгдэнэ.' },
    { id: 176, t: 'Далд ертөнцийн хатан хаан', g: 'Тулаант', d: '1 ц 47 мин', p: 2900, banner: 'b176',
      s: 'Нөхрөө алдсан бүсгүй хотын далд ертөнцийг гартаа авч, өшөөгөө авахаар шийднэ. Түүнд мөргөх хүн олон, харин итгэж болох хүн цөөхөн.' },
    { id: 175, t: 'Нууцлаг хүргэн', g: 'Гэр бүл', d: '1 ц 55 мин', p: 2900, banner: 'b175',
      s: 'Баян гэр бүлийнхэн ядуу хүргэнээ дорд үзэж, ширээний захад суулгадаг. Тэдний мэдэхгүй зүйл бол хүргэний ард байгаа асар том компани.' },
    { id: 174, t: 'Гэрээт эхнэр', g: 'Романтик', d: '1 ц 41 мин', p: 2900,
      s: 'Өрөнд орсон бүсгүй нэг жилийн гэрээгээр захиралтай гэрлэнэ. Гэрээний сүүлийн сар болоход хэн нь түрүүлж дурласан нь тодорхой болно.' },
    { id: 173, t: 'Тэрбумтны эргэн ирэлт', g: 'Драм', d: '1 ц 50 мин', p: 2900,
      s: 'Найз нөхөд нь орхисон залуу арван жилийн дараа тэрбумтан болж эргэн ирнэ. Түүний хайж буй зүйл мөнгө биш — үнэн.' },
    { id: 172, t: 'Үүлэн дээрх илдчин', g: 'Түүхэн', d: '2 ц 04 мин', p: 2900, banner: 'b172',
      s: 'Багшаа алсан хүнийг хайсан эмэгтэй илдчин үүлэн дээрх уулын сүмд хүрнэ. Тэнд хүлээж байсан хариулт түүний итгэдэг бүхнийг ганхуулна.' },
    { id: 171, t: 'Шөнийн ээлжийн эмч', g: 'Нууцлаг', d: '1 ц 36 мин', p: 2900,
      s: 'Шөнийн ээлжинд ажилладаг залуу эмч эмнэлгийн хонгилд нэгэн нууцлаг өвчтөнтэй таарна. Өглөө болоход тэр өвчтөний бүртгэл алга болсон байна.' },
    { id: 170, t: 'Хорин жилийн дараа', g: 'Гэр бүл', d: '1 ц 44 мин', p: 2900,
      s: 'Хорин жилийн өмнө галт тэрэгний буудал дээр төөрсөн хүү ээжийгээ эрсээр. Тэдний уулзалт хоёр гэр бүлийн амьдралыг орвонгоор нь эргүүлнэ.' },
    { id: 169, t: 'Хааны жанжин', g: 'Түүхэн', d: '2 ц 10 мин', p: 2900,
      s: 'Хаант улсын хамгийн залуу жанжин хаан ширээг хамгаалах уу, ард түмнээ хамгаалах уу гэсэн сонголтын өмнө зогсоно.' },
    { id: 168, t: 'Цасан дундах уулзалт', g: 'Романтик', d: '1 ц 39 мин', p: 2900,
      s: 'Цас орсон шөнө гудамжны гэрлийн доор уулзсан хоёр залуу дараагийн өвөл дахин уулзахаар тохирно. Харин амьдрал тэднийг өөр замаар хөтөлнө.' },
    { id: 167, t: 'Улаан хуримын захидал', g: 'Түүхэн', d: '1 ц 58 мин', p: 2900,
      s: 'Хуримынхаа өдөр битүүмжилсэн захидал гардан авсан бэр гэр бүлийнхээ нуусан үнэнийг тайлахаар шийднэ.' },
    { id: 166, t: 'Сүүлчийн раунд', g: 'Тулаант', d: '1 ц 46 мин', p: 2900,
      s: 'Карьераа дуусгах гэж буй боксчин охиныхоо эмчилгээний төлөө сүүлчийн тулаандаа гарна.' },
    { id: 3, t: '4н настай охины бэлэг', g: 'Гэр бүл', d: '1 ц 33 мин', p: 2900,
      s: 'Дөрвөн настай охин аавыгаа олохоор ганцаараа хот руу явна. Гартаа атгасан жижигхэн бэлэг нь хатуу ширүүн бизнесмэний амьдралыг өөрчилнө.' },
    { id: 165, t: 'Улаан коридор', g: 'Триллер', d: '1 ц 49 мин', p: 3900, adult: true, img: 901,
      s: 'Зочид буудлын улаан гэрэлтэй коридорт эхэлсэн танил хоёр хүнийг аюултай тоглоом руу татна.' },
    { id: 164, t: 'Шөнө дундын хундага', g: 'Драм', d: '1 ц 42 мин', p: 3900, adult: true, img: 902,
      s: 'Шөнө бүр нэг цонхны дэргэд хундага барьж зогсдог бүсгүйн нууц.' },
    { id: 163, t: 'Хос амьдрал', g: 'Нууцлаг', d: '1 ц 51 мин', p: 3900, adult: true, img: 903,
      s: 'Өдөр нь эелдэг хосууд, шөнө нь бие биенээсээ нууцтай хоёр хүн.' },
    { id: 162, t: 'Сүүлчийн бүжиг', g: 'Романтик', d: '1 ц 37 мин', p: 3900, adult: true, img: 904,
      s: 'Хаагдах гэж буй жазз баарны сүүлчийн шөнө хоёр танихгүй хүний түүх.' }
  ];
  var FEATURED = [178, 176, 172, 175];
  var TOP = [178, 176, 175, 177, 174, 172, 173, 170, 168, 3];
  var GENRES = ['Романтик', 'Гэр бүл', 'Тулаант', 'Түүхэн', 'Нууцлаг', 'Драм'];
  var PLANS = [
    { id: 'w', name: '7 хоног', days: 7, price: 6900, kind: 'vip', note: 'Бүх кино 7 хоног хязгааргүй' },
    { id: 'm', name: '1 сар', days: 30, price: 14900, kind: 'vip', note: 'Бүх кино 30 хоног хязгааргүй', badge: 'Санал болгох' },
    { id: 'q', name: '3 сар', days: 90, price: 34900, kind: 'vip', note: 'Бүх кино 90 хоног хязгааргүй' },
    { id: 'aw', name: '7 хоног', days: 7, price: 9900, kind: 'adult', note: 'Зөвхөн 18+ кино 7 хоног' },
    { id: 'am', name: '1 сар', days: 30, price: 24900, kind: 'adult', note: 'Зөвхөн 18+ кино 30 хоног' }
  ];
  var RENT_H = 48;
  var VIDEO = 'img/demo.mp4';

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
  function poster(m) { return 'img/m' + (m.img || m.id) + '.webp'; }
  function byId(id) { for (var i = 0; i < MOVIES.length; i++) if (MOVIES[i].id === id) return MOVIES[i]; return null; }
  function normal() { return MOVIES.filter(function (m) { return !m.adult; }); }
  function adults() { return MOVIES.filter(function (m) { return m.adult; }); }
  function newest() { return normal().slice().sort(function (a, b) { return b.id - a.id; }); }
  function user() { return S.get('user', null); }
  function ageOk() { return S.get('age', false) === true; }
  function access(m) {
    var now = Date.now(), r = S.get('rent', {}), p = S.get('plans', {});
    if (r[m.id] > now) return { type: 'rent', until: r[m.id] };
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
  function go(h) { if (location.hash === h) render(); else location.hash = h; }

  var ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 12h18"/></svg>',
    fs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    check: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
  };

  function card(m) {
    var a = access(m), isNew = newest().slice(0, 3).indexOf(m) > -1;
    var tag = a ? '<span class="tag own">Нээлттэй</span>' : (m.adult ? '<span class="tag a18">18+</span>' : (isNew ? '<span class="tag new">Шинэ</span>' : ''));
    return '<a class="card" href="#/m/' + m.id + '">' +
      '<div class="ph"><img src="' + poster(m) + '" alt="' + esc(m.t) + '" loading="lazy" decoding="async" width="540" height="965">' + tag + '</div>' +
      '<div class="ct">' + esc(m.t) + '</div><div class="cm">' + esc(m.g) + ' · ' + money(m.p) + '</div></a>';
  }
  function rankCard(m, i) {
    var a = access(m);
    return '<a class="card rk" href="#/m/' + m.id + '" aria-label="' + (i + 1) + '-р байр: ' + esc(m.t) + '"><div class="rkt"><span class="n" aria-hidden="true">' + (i + 1) + '</span>' +
      '<div class="ph"><img src="' + poster(m) + '" alt="' + esc(m.t) + '" loading="lazy" decoding="async" width="540" height="965">' + (a ? '<span class="tag own">Нээлттэй</span>' : '') + '</div></div>' +
      '<div class="ct">' + esc(m.t) + '</div><div class="cm">' + esc(m.g) + ' · ' + money(m.p) + '</div></a>';
  }
  function rowSec(title, more, items, cls) {
    return '<section class="sec wrap"><div class="sec-h"><h2>' + title + '</h2>' + (more ? '<a class="more" href="' + more + '">Бүгдийг үзэх →</a>' : '') + '</div>' +
      '<div class="row' + (cls ? ' ' + cls : '') + '">' + items + '</div></section>';
  }
  function planRow(p) {
    return '<li><span class="pn">' + p.name + (p.badge ? '<span class="badge">' + p.badge + '</span>' : '') + '</span>' +
      '<span class="pd">' + p.note + '</span><span class="pp">' + money(p.price) + '</span>' +
      '<button class="btn ' + (p.kind === 'adult' ? 'btn-velvet' : 'btn-wave') + ' btn-sm pick" type="button" data-plan="' + p.id + '">Сонгох</button></li>';
  }

  /* ---------- нүүр ---------- */
  function home() {
    var feat = FEATURED.map(byId);
    var vip = PLANS.filter(function (p) { return p.kind === 'vip'; });
    var dots = function (cls) { return '<div class="dots ' + (cls || '') + '">' + feat.map(function (m, i) { return '<button type="button" data-go="' + i + '" aria-label="' + (i + 1) + '-р баннер: ' + esc(m.t) + '"' + (i === 0 ? ' aria-current="true"' : '') + '><i></i></button>'; }).join('') + '</div>'; };
    var html = '<h1 class="sr">Бум кино — кино онлайнаар түрээслэх</h1>' +
      '<div class="top"><section class="car" aria-label="Онцлох кино">' +
        '<div class="wrap"><div class="car-d" id="carD">' +
          feat.map(function (m, i) {
            return '<div class="slide' + (i === 0 ? ' on' : '') + '" aria-hidden="' + (i !== 0) + '"><img src="img/' + m.banner + '.webp" alt="" ' + (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') + ' width="1600" height="900">' +
              '<div class="txt"><h2>' + esc(m.t) + '</h2><div class="meta"><span>' + esc(m.g) + '</span><span>' + m.d + '</span><span>' + money(m.p) + ' / 48 цаг</span></div>' +
              '<p>' + esc(m.s) + '</p><div class="buy"><a class="btn btn-wave" href="#/m/' + m.id + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + ICON.play + 'Одоо үзэх</a>' +
              '<button class="btn btn-line" type="button" data-trailer="' + m.id + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + ICON.film + 'Трейлер</button></div></div></div>';
          }).join('') +
          '<div class="car-nav"><button class="ar" type="button" data-step="-1" aria-label="Өмнөх">' + ICON.prev + '</button>' + dots() + '<button class="ar" type="button" data-step="1" aria-label="Дараах">' + ICON.next + '</button></div>' +
        '</div></div>' +
        '<div class="car-m" id="carM">' + feat.map(function (m) {
          return '<a href="#/m/' + m.id + '"><img src="img/' + m.banner + '-m.webp" alt="' + esc(m.t) + '" width="800" height="450"><span class="cap"><span><b>' + esc(m.t) + '</b><small>' + esc(m.g) + ' · ' + m.d + '</small></span><span class="pl">' + ICON.play + '</span></span></a>';
        }).join('') + '</div><div class="car-m-dots">' + dots('m') + '</div>' +
      '</section>' +
      '<nav class="gchips" aria-label="Төрлүүд">' + GENRES.map(function (g) { return '<a href="#/movies?g=' + encodeURIComponent(g) + '">' + g + '</a>'; }).join('') + '</nav></div>';
    html += rowSec('Топ 10 кино', '#/movies', TOP.map(byId).map(rankCard).join(''), 'rank');
    html += rowSec('Шинээр нэмэгдсэн', '#/new', newest().slice(0, 10).map(card).join(''));
    ['Романтик', 'Гэр бүл', 'Тулаант', 'Түүхэн'].forEach(function (g) {
      var items = normal().filter(function (m) { return m.g === g; });
      if (items.length) html += rowSec(g, '#/movies?g=' + encodeURIComponent(g), items.map(card).join(''));
    });
    html += '<section class="sec wrap" aria-labelledby="hPrice"><div class="sec-h"><h2 id="hPrice">Нэг кино, эсвэл бүгдийг</h2><a class="more" href="#/packages">Багцын дэлгэрэнгүй →</a></div>' +
      '<div class="price"><div class="pan"><h3>Нэг кино</h3><div class="big">' + money(2900) + '<small>/ 48 цаг</small></div>' +
        '<p class="mut" style="margin-top:14px">Киноны хуудаснаас «Түрээслэх» дарж төлмөгц эрх шууд нээгдэнэ.</p><a class="btn btn-line" style="margin-top:22px" href="#/movies">Кино сонгох</a></div>' +
      '<div class="pan"><h3>Бүх кино · VIP</h3><ul class="plans">' + vip.map(planRow).join('') + '</ul></div></div></section>' +
      '<section class="adult-band" aria-labelledby="hAdult"><div class="wrap"><div><h2 id="hAdult"><span class="p">18+</span> кино тусдаа</h2>' +
        '<p class="lede">Насанд хүрэгчдийн кино нүүр хуудас, ерөнхий жагсаалтад харагдахгүй. Тусдаа багцтай бөгөөд нас баталгаажуулсны дараа л нээгдэнэ.</p>' +
        '<a class="btn btn-velvet" href="#/18">18+ хэсэг рүү</a></div>' +
        '<div class="blurs" aria-hidden="true">' + adults().map(function (m) { return '<div><img src="' + poster(m) + '" alt="" loading="lazy"></div>'; }).join('') + '</div></div></section>';
    return html;
  }
  var carTimer = null;
  function bindHome() {
    var d = $('#carD'), slides = $$('.slide', d), cur = 0, paused = false;
    function show(i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        var on = k === cur; s.classList.toggle('on', on); s.setAttribute('aria-hidden', String(!on));
        $$('a,button', s).forEach(function (el) { el.tabIndex = on ? 0 : -1; });
      });
      $$('.dots:not(.m) button', d).forEach(function (b, k) { if (k === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }
    $$('[data-step]', d).forEach(function (b) { b.addEventListener('click', function () { show(cur + (+b.dataset.step)); }); });
    $$('.dots:not(.m) [data-go]', d).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.go); }); });
    d.addEventListener('mouseenter', function () { paused = true; });
    d.addEventListener('mouseleave', function () { paused = false; });
    d.addEventListener('focusin', function () { paused = true; });
    clearInterval(carTimer);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) carTimer = setInterval(function () {
      if (!paused && document.visibilityState === 'visible' && d.offsetParent) show(cur + 1);
    }, 6500);
    // phone carousel
    var m = $('#carM'), md = $$('.dots.m button');
    function mCur() { var w = m.firstElementChild.getBoundingClientRect().width + 12; return Math.round(m.scrollLeft / w); }
    m.addEventListener('scroll', function () { var c = mCur(); md.forEach(function (b, k) { if (k === c) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }, { passive: true });
    md.forEach(function (b, k) { b.addEventListener('click', function () { m.scrollTo({ left: m.children[k].offsetLeft - m.offsetLeft - parseFloat(getComputedStyle(m).paddingLeft), behavior: 'smooth' }); }); });
    bindTrailers(); bindPlans();
  }

  function bindTrailers() {
    $$('[data-trailer]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = byId(+b.dataset.trailer);
        openDlg('<button class="x" type="button" data-close aria-label="Хаах">' + ICON.x + '</button><h3 id="dlgT">' + esc(m.t) + ' · трейлер</h3>' +
          '<div class="trailer" style="margin-top:14px"><video src="' + VIDEO + '" controls autoplay playsinline poster="img/' + (m.banner || 'b178') + '-m.webp"></video></div>' +
          '<p class="demo">Демо бичлэг. Бодит сайтад киноны трейлер энд тоглоно.</p>', 'wide');
      });
    });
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

  /* ---------- жагсаалт ---------- */
  function movies(q) {
    var g = q.g || 'Бүгд';
    var gs = ['Бүгд'].concat(GENRES);
    return '<section class="wrap ph1"><h1>Кинонууд</h1><p class="lede">Бүх кино нэг дор. Нэрээр нь хайж, төрлөөр нь шүүнэ.</p></section>' +
      '<section class="wrap" style="margin-top:26px">' +
        '<label class="search">' + ICON.search + '<span class="sr">Кино хайх</span><input id="q" type="search" placeholder="Киноны нэрээр хайх" value="' + esc(q.q || '') + '" autocomplete="off"></label>' +
        '<div class="bar" role="group" aria-label="Төрөл">' + gs.map(function (x) { return '<button class="fchip" type="button" data-g="' + x + '" aria-pressed="' + (x === g) + '">' + x + '</button>'; }).join('') + '</div>' +
        '<div id="mgrid"></div></section>';
  }
  function bindMovies(q) {
    var g = q.g || 'Бүгд', box = $('#mgrid'), qi = $('#q');
    function draw() {
      var s = qi.value.trim().toLowerCase();
      var res = newest().filter(function (m) { return (g === 'Бүгд' || m.g === g) && (!s || m.t.toLowerCase().indexOf(s) > -1); });
      box.innerHTML = res.length ? '<div class="grid">' + res.map(card).join('') + '</div>' :
        '<p class="empty">«' + esc(qi.value) + '» гэсэн кино олдсонгүй.</p>';
    }
    qi.addEventListener('input', draw);
    $$('.fchip').forEach(function (b) {
      b.addEventListener('click', function () { g = b.dataset.g; $$('.fchip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); });
    });
    draw();
    if (q.f || q.q) { qi.focus(); }
  }
  function newPage() {
    return '<section class="wrap ph1"><h1>Шинээр нэмэгдсэн</h1><p class="lede">Сүүлд нэмэгдсэн кинонууд эхэндээ.</p></section>' +
      '<section class="wrap" style="margin-top:30px"><div class="grid">' + newest().map(card).join('') + '</div></section>';
  }

  /* ---------- кино ---------- */
  function movie(id) {
    var m = byId(id);
    if (!m) return '<section class="wrap ph1"><h1>Кино олдсонгүй</h1><p class="lede">Энэ кино устсан эсвэл холбоос буруу байна. <a class="link" href="#/movies">Бүх кино</a></p></section>';
    if (m.adult && !ageOk()) return gateHTML('#/m/' + m.id);
    var a = access(m);
    var sim = MOVIES.filter(function (x) { return x !== m && !!x.adult === !!m.adult; })
      .sort(function (x, y) { return (y.g === m.g) - (x.g === m.g) || y.id - x.id; }).slice(0, 8);
    var bg = m.banner ? '<div class="bg"><img src="img/' + m.banner + '.webp" alt=""></div>' : '<div class="bg blur"><img src="' + poster(m) + '" alt=""></div>';
    var buy = a
      ? '<div class="own-box"><b>Танд нээлттэй.</b><span class="mut">Эрх дуусахад</span><span class="cd" data-until="' + a.until + '">' + left(a.until - Date.now()) + '</span></div>' +
        '<div class="buy"><a class="btn btn-wave" href="#/watch/' + m.id + '">' + ICON.play + 'Одоо үзэх</a><button class="btn btn-line" type="button" data-trailer="' + m.id + '">' + ICON.film + 'Трейлер</button></div>'
      : '<p class="pricetag"><b>' + money(m.p) + '</b>48 цагийн түрээс</p>' +
        '<div class="buy"><button class="btn ' + (m.adult ? 'btn-velvet' : 'btn-wave') + '" type="button" id="rent">' + ICON.play + 'Түрээслэх</button>' +
        '<a class="btn btn-line" href="#/packages">' + (m.adult ? '18+ багцаар үзэх' : 'Багцаар үзэх') + '</a>' +
        '<button class="btn btn-line" type="button" data-trailer="' + m.id + '">' + ICON.film + 'Трейлер</button></div>';
    return '<div class="mvb' + (m.adult ? ' zone' : '') + '">' + bg + '<div class="wrap"><article class="mv">' +
      '<div class="mv-post"><img src="' + poster(m) + '" alt="' + esc(m.t) + '" width="540" height="965"></div>' +
      '<div class="mv-head"><h1>' + esc(m.t) + '</h1><div class="meta"><span>' + esc(m.g) + '</span><span>' + m.d + '</span>' + (m.adult ? '<span class="mark18">18+</span>' : '') + '</div></div>' +
      '<div class="mv-body"><p class="desc">' + esc(m.s) + '</p>' + buy + '</div></article></div></div>' +
      '<div class="wrap' + (m.adult ? ' zone' : '') + '">' + rowSecInner('Төстэй кино', sim.map(card).join('')) + '</div>';
  }
  function rowSecInner(title, items) { return '<section class="sec"><div class="sec-h"><h2>' + title + '</h2></div><div class="row">' + items + '</div></section>'; }
  function bindMovie(id) {
    var m = byId(id), b = $('#rent');
    if (b) b.addEventListener('click', function () { pay({ movie: m }); });
    bindTrailers();
  }

  /* ---------- багц ---------- */
  function packages() {
    var vip = PLANS.filter(function (p) { return p.kind === 'vip'; }), ad = PLANS.filter(function (p) { return p.kind === 'adult'; });
    var faq = [
      ['Хэрхэн төлөх вэ?', 'QPay нэхэмжлэл гарч ирнэ. Ямар ч банкны аппаар QR уншуулж, эсвэл утсан дээрээ банкны аппаа сонгож төлнө.'],
      ['Эрх хэзээ нээгдэх вэ?', 'Төлбөр орсны дараа автоматаар, хэдхэн секундэд нээгдэнэ.'],
      ['Хэдэн төхөөрөмж дээр үзэж болох вэ?', 'Нэг бүртгэлээр 2 төхөөрөмж дээр зэрэг үзнэ. Утас, таблет, компьютер аль нь ч болно.'],
      ['18+ кино VIP багцад орох уу?', 'Үгүй. 18+ кино тусдаа багцтай. VIP багцад 18+ кино, 18+ багцад энгийн кино ордоггүй.'],
      ['Нэг кино түрээслэхэд хэдэн цаг үзэх вэ?', 'Төлсөн мөчөөс 48 цаг. Энэ хугацаанд хэдэн ч удаа эхнээс нь үзэж болно.']
    ];
    return '<section class="wrap ph1"><h1>Багц</h1><p class="lede">Нэг багцаар бүх киног хугацаандаа хязгааргүй үзнэ. QPay-ээр төлөөд шууд нээгдэнэ.</p></section>' +
      '<section class="wrap" style="margin-top:34px"><div class="price">' +
        '<div class="pan"><h3>Нэг кино</h3><div class="big">' + money(2900) + '<small>/ 48 цаг</small></div><p class="mut" style="margin-top:14px">Кино бүр өөрийн үнэтэй. Киноны хуудаснаас «Түрээслэх» дарна.</p><a class="btn btn-line" style="margin-top:22px" href="#/movies">Кино сонгох</a></div>' +
        '<div class="pan"><h3>Бүх кино · VIP</h3><ul class="plans">' + vip.map(planRow).join('') + '</ul></div>' +
      '</div></section>' +
      '<section class="adult-band" aria-labelledby="hA2"><div class="wrap">' +
        '<div><h2 id="hA2"><span class="p">18+</span> багц</h2><p class="lede">Зөвхөн насанд хүрэгчдийн кино. Сонгохоос өмнө 18 нас хүрснээ баталгаажуулна.</p></div>' +
        '<div class="pan v" style="background:#1B1036"><ul class="plans">' + ad.map(planRow).join('') + '</ul></div>' +
      '</div></section>' +
      '<section class="wrap sec" aria-labelledby="hFaq"><h2 id="hFaq" style="margin-bottom:8px">Түгээмэл асуулт</h2><div class="faq">' +
        faq.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') +
      '</div></section>';
  }

  /* ---------- 18+ ---------- */
  function gateHTML(next) {
    return '<section class="wrap"><div class="gate"><div class="n" aria-hidden="true">18+</div><h1>Насанд хүрэгчдэд зориулсан хэсэг</h1>' +
      '<p class="lede" style="margin-left:auto;margin-right:auto">Энэ хэсгийн кинонууд 18 ба түүнээс дээш насныханд зориулагдсан. Үргэлжлүүлэхийн тулд нас баталгаажуулна уу.</p>' +
      '<div class="btns"><button class="btn btn-velvet" type="button" id="ageYes" data-next="' + next + '">Би 18 нас хүрсэн</button><a class="btn btn-line" href="#/">Нүүр хуудас руу</a></div></div></section>';
  }
  function adult() {
    if (!ageOk()) return gateHTML('#/18');
    var ad = PLANS.filter(function (p) { return p.kind === 'adult'; });
    return '<div class="zone"><section class="wrap ph1"><h1><span style="color:var(--velvet)">18+</span> кино</h1><p class="lede">Энэ хэсгийн кино нүүр хуудас болон «Кинонууд» жагсаалтад харагдахгүй. 18+ багцаар эсвэл нэг бүрчлэн түрээслэж үзнэ.</p></section>' +
      '<section class="wrap" style="margin-top:32px"><div class="grid">' + adults().map(card).join('') + '</div></section>' +
      '<section class="wrap sec"><div class="sec-h"><h2>18+ багц</h2></div><div class="pan v" style="background:#1B1036;max-width:720px"><ul class="plans">' + ad.map(planRow).join('') + '</ul></div></section></div>';
  }
  function bindGate() {
    var y = $('#ageYes');
    if (y) y.addEventListener('click', function () { S.set('age', true); go(y.dataset.next); });
  }
  function askAge(cb) {
    openDlg('<button class="x" type="button" data-close aria-label="Хаах">' + ICON.x + '</button><h3 id="dlgT">18 нас хүрсэн үү?</h3>' +
      '<p class="mut" style="margin-top:12px">18+ багц зөвхөн насанд хүрэгчдэд зориулагдсан.</p>' +
      '<div class="buy"><button class="btn btn-velvet" type="button" id="ay">Тийм, 18 хүрсэн</button><button class="btn btn-line" type="button" data-close>Үгүй</button></div>');
    $('#ay').addEventListener('click', function () { S.set('age', true); closeDlg(); cb(); });
  }

  /* ---------- нэвтрэх (демо) ---------- */
  function login(q) {
    if (user()) return '<section class="wrap auth"><h1>Та нэвтэрсэн байна</h1><a class="btn btn-wave" href="' + (q.next ? '#' + q.next : '#/my') + '">Үргэлжлүүлэх</a></section>';
    return '<section class="wrap auth"><h1>Нэвтрэх</h1><p class="lede" style="margin-top:12px">Утасны дугаараараа нэвтэрнэ. Бүртгэл автоматаар үүснэ.</p>' +
      '<form id="lf" novalidate>' +
        '<div class="field"><label for="ph">Утасны дугаар</label><input class="inp" id="ph" type="tel" inputmode="numeric" maxlength="8" placeholder="8800 0000" autocomplete="tel-national" spellcheck="false"></div>' +
        '<div class="field" id="fCode" hidden><label for="cd">SMS-ээр ирсэн 6 оронтой код</label><input class="inp code" id="cd" inputmode="numeric" maxlength="6" placeholder="••••••" autocomplete="one-time-code" spellcheck="false">' +
          '<p style="margin-top:10px;font-size:14px" class="mut">Код ирээгүй юу? <button type="button" class="link" id="resend" disabled>Дахин илгээх</button> <span id="cdw"></span></p></div>' +
        '<p class="err" id="lerr" aria-live="polite"></p>' +
        '<button class="btn btn-wave" type="submit" id="lbtn">Код авах</button>' +
      '</form>' +
      '<div class="or">эсвэл</div><button class="btn btn-line" type="button" id="gbtn" style="width:100%">Google-ээр нэвтрэх</button>' +
      '<p class="demo">Демо: SMS илгээгдэхгүй — дурын 6 оронтой код бичнэ.</p></section>';
  }
  function bindLogin(q) {
    var f = $('#lf'); if (!f) return;
    var step = 1, err = $('#lerr');
    function done(u) { S.set('user', u); toast('Амжилттай нэвтэрлээ'); go(q.next ? '#' + q.next : '#/my'); }
    function cool() {
      var until = Date.now() + 60000, r = $('#resend'), w = $('#cdw');
      r.disabled = true;
      var t = setInterval(function () {
        var s = Math.ceil((until - Date.now()) / 1000);
        if (s <= 0) { clearInterval(t); r.disabled = false; w.textContent = ''; } else w.textContent = '(' + s + ' сек)';
      }, 250);
      timers.push(t);
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); err.textContent = '';
      if (step === 1) {
        var p = $('#ph').value.replace(/\D/g, '');
        if (p.length !== 8) { err.textContent = '8 оронтой утасны дугаар бичнэ үү.'; $('#ph').focus(); return; }
        step = 2; $('#fCode').hidden = false; $('#ph').readOnly = true; $('#lbtn').textContent = 'Нэвтрэх'; $('#cd').focus(); cool();
      } else {
        var c = $('#cd').value.replace(/\D/g, '');
        if (c.length !== 6) { err.textContent = '6 оронтой код бичнэ үү.'; $('#cd').focus(); return; }
        done({ phone: $('#ph').value.replace(/\D/g, ''), id: Math.random().toString(16).slice(2, 8).toUpperCase() });
      }
    });
    $('#resend').addEventListener('click', function () { toast('Код дахин илгээгдлээ'); cool(); });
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
    if (!user()) { toast('Эхлээд нэвтэрнэ үү'); go('#/login?next=' + encodeURIComponent(o.movie ? '/m/' + o.movie.id : (o.plan.kind === 'adult' ? '/18' : '/packages'))); return; }
    var title = o.movie ? esc(o.movie.t) : (o.plan.kind === 'adult' ? '18+ багц · ' : 'VIP багц · ') + o.plan.name;
    var sub = o.movie ? '48 цагийн түрээс' : o.plan.note;
    var price = o.movie ? o.movie.p : o.plan.price;
    var code = 'БК-' + Math.floor(1000 + Math.random() * 9000);
    openDlg('<button class="x" type="button" data-close aria-label="Хаах">' + ICON.x + '</button>' +
      '<h3 id="dlgT">QPay-ээр төлөх</h3><p style="margin-top:8px;font-weight:700">' + title + '</p>' +
      '<div class="sum"><span>' + sub + ' · ' + code + '</span><b>' + money(price) + '</b></div>' +
      '<div class="qr">' + fakeQR() + '<span>Демо QR — уншихгүй</span></div>' +
      '<div class="banks" aria-label="Банкны апп">' + ['Хаан банк', 'Голомт', 'ХХБанк', 'Төрийн банк', 'Хас банк', 'Бусад'].map(function (b) { return '<button type="button" class="bk">' + b + '</button>'; }).join('') + '</div>' +
      '<button class="btn btn-wave" type="button" id="chk" style="width:100%;margin-top:18px">Төлбөр шалгах</button>' +
      '<p class="demo">Демо: бодит төлбөр авахгүй. «Төлбөр шалгах» дарахад төлсөн гэж үзнэ.</p>');
    $$('.bk').forEach(function (b) { b.addEventListener('click', function () { toast('Утсан дээр ' + b.textContent + '-ны апп нээгдэнэ'); }); });
    $('#chk').addEventListener('click', function () {
      var b = this; b.disabled = true; b.textContent = 'Шалгаж байна…';
      setTimeout(function () {
        var now = Date.now(), until;
        if (o.movie) { var r = S.get('rent', {}); until = now + RENT_H * 3600e3; r[o.movie.id] = until; S.set('rent', r); }
        else { var p = S.get('plans', {}); until = Math.max(p[o.plan.kind] || 0, now) + o.plan.days * 864e5; p[o.plan.kind] = until; S.set('plans', p); }
        $('#dlgBody').innerHTML = '<div class="ok"><div class="ring">' + ICON.check + '</div><h3 id="dlgT" style="padding:0">Төлбөр орлоо</h3>' +
          '<p class="mut" style="margin-top:10px">' + (o.movie ? 'Эрх ' + dateStr(until) + ' хүртэл, ' + RENT_H + ' цаг нээлттэй.' : 'Багц ' + dateStr(until) + ' хүртэл идэвхтэй.') + '</p>' +
          '<a class="btn btn-wave" style="margin-top:20px;width:100%" href="' + (o.movie ? '#/watch/' + o.movie.id : (o.plan.kind === 'adult' ? '#/18' : '#/movies')) + '" data-close>' + (o.movie ? 'Одоо үзэх' : 'Кино сонгох') + '</a></div>';
        bindClose();
        if (!o.movie) { hdrRefresh(); }
      }, 1000);
    });
  }

  /* ---------- үзэх ---------- */
  function watch(id) {
    var m = byId(id), u = user();
    if (!m) return movie(id);
    if (m.adult && !ageOk()) return gateHTML('#/watch/' + id);
    if (!u) { setTimeout(function () { toast('Эхлээд нэвтэрнэ үү'); go('#/login?next=/watch/' + id); }, 0); return ''; }
    var a = access(m);
    if (!a) { setTimeout(function () { toast('Энэ киног үзэх эрх алга — түрээслэх эсвэл багц авна уу'); go('#/m/' + id); }, 0); return ''; }
    var mark = (u.phone || u.email) + ' · ' + u.id;
    return '<section class="wrap" style="padding-top:16px">' +
      '<div class="player" id="pl">' +
        '<video id="vid" src="' + VIDEO + '" controls playsinline preload="metadata" poster="img/' + (m.banner || 'b178') + '.webp" controlslist="nodownload noplaybackrate nofullscreen" disablepictureinpicture></video>' +
        '<div class="wbrand" aria-hidden="true"><img src="img/logo.svg" alt=""><span class="wm"><b>Бум</b><span>кино</span></span></div>' +
        '<span class="wmk" aria-hidden="true">' + esc(mark) + '</span><span class="wmk b" aria-hidden="true">' + esc(mark) + '</span>' +
        '<button class="fsb" type="button" id="fsb" aria-label="Бүтэн дэлгэц">' + ICON.fs + '</button>' +
      '</div>' +
      '<p class="fallback"><a href="' + VIDEO + '" target="_blank" rel="noopener">Видео харагдахгүй байна уу? <b>Тусдаа цонхонд нээх ↗</b></a></p>' +
      '<div class="wt"><div><h1>' + esc(m.t) + '</h1><div class="meta" style="margin-top:8px"><span>' + esc(m.g) + '</span><span>' + m.d + '</span></div></div>' +
        '<div><div class="mut" style="font-size:14px">' + (a.type === 'rent' ? 'Түрээс дуусахад' : 'Багц дуусахад') + '</div><div class="cd" data-until="' + a.until + '">' + left(a.until - Date.now()) + '</div></div></div>' +
      '<p class="demo">Демо бичлэг. Бодит сайтад кино Bunny Stream-ээр, хугацаатай токен хамгаалалттай тоглоно.</p>' +
    '</section>';
  }
  function bindWatch() {
    var pl = $('#pl'); if (!pl) return;
    $('#fsb').addEventListener('click', function () {
      var d = document, inFs = d.fullscreenElement || d.webkitFullscreenElement;
      if (inFs) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
      if (pl.classList.contains('fs')) { pl.classList.remove('fs'); return; }
      var req = pl.requestFullscreen || pl.webkitRequestFullscreen;
      if (req) { try { var r = req.call(pl); if (r && r.catch) r.catch(function () { pl.classList.add('fs'); }); } catch (e) { pl.classList.add('fs'); } }
      else pl.classList.add('fs');
    });
    pl.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    var v = $('#vid'); if (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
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
      var m = byId(+k); if (!m || r[k] <= now) return;
      items.push('<li><img src="' + poster(m) + '" alt=""><div><a class="t" href="#/watch/' + m.id + '">' + esc(m.t) + '</a><div class="s">Түрээс · 48 цаг</div></div><span class="cd" data-until="' + r[k] + '">' + left(r[k] - now) + '</span></li>');
    });
    return '<section class="wrap ph1"><h1>Миний</h1>' +
      '<div class="prof"><div class="ava">' + esc((u.phone || u.email).slice(0, 1).toUpperCase()) + '</div><div><div style="font-weight:700;font-size:18px">' + esc(u.phone || u.email) + '</div><div class="id">ID ' + esc(u.id) + '</div></div>' +
        '<button class="btn btn-line btn-sm" type="button" id="out" style="margin-left:auto">Гарах</button></div>' +
      '<h2 style="margin-top:40px">Идэвхтэй эрх</h2>' +
      (items.length ? '<ul class="acc">' + items.join('') + '</ul>' : '<p class="empty">Одоогоор идэвхтэй эрх алга. <a class="link" href="#/movies">Кино сонгох</a></p>') +
      '</section>';
  }
  function bindMy() {
    var o = $('#out');
    if (o) o.addEventListener('click', function () { S.del('user'); toast('Гарлаа'); render(); });
  }

  /* ---------- dialog ---------- */
  var dlg = $('#dlg');
  function openDlg(html, cls) {
    dlg.className = cls || '';
    $('#dlgBody').innerHTML = html; bindClose();
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
  }
  function closeDlg() { $$('video', dlg).forEach(function (v) { v.pause(); }); if (dlg.close) { if (dlg.open) dlg.close(); } else dlg.removeAttribute('open'); }
  function bindClose() { $$('[data-close]', dlg).forEach(function (b) { b.addEventListener('click', closeDlg); }); }
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });
  dlg.addEventListener('close', function () { $$('video', dlg).forEach(function (v) { v.pause(); }); });

  /* ---------- header, router ---------- */
  function hdrRefresh() {
    $('#hdrR').innerHTML = user() ? '<a class="btn btn-line btn-sm" href="#/my">Миний</a>' : '<a class="btn btn-wave btn-sm" href="#/login">Нэвтрэх</a>';
  }
  $('#hs').addEventListener('submit', function (e) {
    e.preventDefault(); var v = $('#hsq').value.trim();
    go('#/movies' + (v ? '?q=' + encodeURIComponent(v) : '?f=1'));
  });
  var timers = [];
  function tick() { $$('[data-until]').forEach(function (el) { el.textContent = left(+el.dataset.until - Date.now()); }); }
  function parse() {
    var h = location.hash.replace(/^#/, '') || '/';
    var parts = h.split('?'), q = {};
    (parts[1] || '').split('&').forEach(function (kv) { if (!kv) return; var x = kv.split('='); q[decodeURIComponent(x[0])] = decodeURIComponent(x[1] || ''); });
    return { path: parts[0], q: q };
  }
  var last = '';
  function render() {
    timers.forEach(clearInterval); timers = []; clearInterval(carTimer);
    var r = parse(), p = r.path, app = $('#app'), key = '', html, bind = function () {}, mm, title = 'Бум кино';
    if (p === '/') { html = home(); bind = bindHome; key = 'home'; title = 'Бум кино — Чанартай киног манайхаас'; }
    else if (p === '/movies') { html = movies(r.q); bind = function () { bindMovies(r.q); }; key = 'movies'; title = 'Кинонууд — Бум кино'; }
    else if (p === '/new') { html = newPage(); key = 'new'; title = 'Шинэ — Бум кино'; }
    else if ((mm = p.match(/^\/m\/(\d+)$/))) { var id = +mm[1], mv = byId(id); html = movie(id); bind = function () { bindMovie(id); bindGate(); }; key = mv && mv.adult ? 'adult' : 'movies'; title = (mv ? mv.t : 'Кино') + ' — Бум кино'; }
    else if (p === '/packages') { html = packages(); bind = bindPlans; key = 'packages'; title = 'Багц — Бум кино'; }
    else if (p === '/18') { html = adult(); bind = function () { bindGate(); bindPlans(); }; key = 'adult'; title = '18+ — Бум кино'; }
    else if (p === '/login') { html = login(r.q); bind = function () { bindLogin(r.q); }; key = 'my'; title = 'Нэвтрэх — Бум кино'; }
    else if (p === '/my') { html = my(); bind = bindMy; key = 'my'; title = 'Миний — Бум кино'; }
    else if ((mm = p.match(/^\/watch\/(\d+)$/))) { var w = +mm[1]; html = watch(w); bind = function () { bindWatch(); bindGate(); }; key = 'movies'; title = 'Үзэх — Бум кино'; }
    else { html = '<section class="wrap ph1"><h1>Хуудас олдсонгүй</h1><p class="lede"><a class="link" href="#/">Нүүр хуудас руу</a></p></section>'; }
    if (dlg.open) closeDlg();
    hdrRefresh(); document.title = title;
    app.innerHTML = html; bind();
    $$('[data-r]').forEach(function (a) { if (a.dataset.r === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (p !== last) { window.scrollTo(0, 0); if (last) app.focus({ preventScroll: true }); }
    last = p;
    timers.push(setInterval(tick, 1000));
  }
  window.addEventListener('hashchange', render);
  render();
})();
