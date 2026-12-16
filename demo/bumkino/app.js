/* Бум кино — статик демо. Бодит хувилбарт: Supabase (нэвтрэлт, захиалга, RLS), QPay V2, CallPro SMS, Bunny Stream (токен). */
(function () {
  'use strict';

  /* ---------- өгөгдөл (жишээ) ---------- */
  var BASE_MOVIES = [
    { id: 178, t: 'Хайж байсан хүн минь тэр байж', g: 'Романтик', d: '1 ц 52 мин', p: 2900, banner: 'b178', feat: true,
      s: 'Бороотой шөнө санамсаргүй таарсан залуу түүний олон жил хайсан хүн байсныг бүсгүй мэдээгүй. Хоёр гэр бүлийн нууц ил гарах тусам тэдний хайр сорилтод орно.' },
    { id: 177, t: 'Согтуу тулаанч', g: 'Тулаант', d: '1 ц 38 мин', p: 2900,
      s: 'Зоогийн газрын үүдэнд согтуу хэвтдэг өвгөнийг хүн бүр шоолдог. Гэвч дээрэмчид тосгон руу дайрах өдөр түүний жинхэнэ ур чадвар илчлэгдэнэ.' },
    { id: 176, t: 'Далд ертөнцийн хатан хаан', g: 'Тулаант', d: '1 ц 47 мин', p: 2900, banner: 'b176', feat: true,
      s: 'Нөхрөө алдсан бүсгүй хотын далд ертөнцийг гартаа авч, өшөөгөө авахаар шийднэ. Түүнд мөргөх хүн олон, харин итгэж болох хүн цөөхөн.' },
    { id: 175, t: 'Нууцлаг хүргэн', g: 'Гэр бүл', d: '1 ц 55 мин', p: 2900, banner: 'b175', feat: true,
      s: 'Баян гэр бүлийнхэн ядуу хүргэнээ дорд үзэж, ширээний захад суулгадаг. Тэдний мэдэхгүй зүйл бол хүргэний ард байгаа асар том компани.' },
    { id: 174, t: 'Гэрээт эхнэр', g: 'Романтик', d: '1 ц 41 мин', p: 2900,
      s: 'Өрөнд орсон бүсгүй нэг жилийн гэрээгээр захиралтай гэрлэнэ. Гэрээний сүүлийн сар болоход хэн нь түрүүлж дурласан нь тодорхой болно.' },
    { id: 173, t: 'Тэрбумтны эргэн ирэлт', g: 'Драм', d: '1 ц 50 мин', p: 2900,
      s: 'Найз нөхөд нь орхисон залуу арван жилийн дараа тэрбумтан болж эргэн ирнэ. Түүний хайж буй зүйл мөнгө биш — үнэн.' },
    { id: 172, t: 'Үүлэн дээрх илдчин', g: 'Түүхэн', d: '2 ц 04 мин', p: 2900, banner: 'b172', feat: true,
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
    { id: 190, t: 'Сүүлчийн захидал', g: 'Драм', d: '1 ц 43 мин', p: 2900,
      s: 'Тавин жил хадгалсан хайрын захидлаа өвгөн эцэст нь илгээхээр шийднэ. Хаягийн дагуу очсон ач охинд нь гэнэтийн түүх хүлээж байлаа.' },
    { id: 189, t: 'Захирлын туслах', g: 'Романтик', d: '1 ц 40 мин', p: 2900,
      s: 'Анхны ажлын өдрөө кофе асгачихсан бүсгүй компанийн хамгийн хатуу захирлын хувийн туслах болж томилогдоно.' },
    { id: 188, t: 'Шөнийн такси', g: 'Нууцлаг', d: '1 ц 34 мин', p: 2900,
      s: 'Шөнийн таксины жолооч нэгэн зорчигчийг хотын захаас авна. Зорчигч хаашаа явахаа хэлэхгүй, харин жолоочийн нэрийг мэдэж байв.' },
    { id: 187, t: 'Цагаан чонын хөндий', g: 'Түүхэн', d: '2 ц 12 мин', p: 3500, banner: 'b187',
      s: 'Нүүдэлчдийн отгон хүү цасан хөндийд цагаан чоно дагуулан овгоо аврахаар замд гарна. Түүнийг хүлээж буй дайсан бол өөрийн төрсөн ах нь.' },
    { id: 186, t: 'Ихэр хүүхдүүд', g: 'Гэр бүл', d: '1 ц 30 мин', p: 2900,
      s: 'Ганц бие аав ихэр хүүгээ өсгөхийн тулд гурван ажил хийнэ. Нэг өдөр хүүхдүүдийн ээж нь үүдэнд ирж зогсоно.' },
    { id: 185, t: 'Буцаж ирсэн бэр', g: 'Драм', d: '1 ц 49 мин', p: 2900, banner: 'b185', feat: true,
      s: 'Хадам ээж нь хөөж гаргасан бэр таван жилийн дараа тэдний компанийн шинэ эзэн болж эргэн ирнэ.' },
    { id: 184, t: 'Хуурамч сүйт залуу', g: 'Романтик', d: '1 ц 36 мин', p: 2900,
      s: 'Найзынхаа хуриманд ганцаараа очихгүйн тулд бүсгүй танихгүй залууг сүйт залуу болж өгөхийг гуйна. Нэг өдрийн тоглоом нэг жил үргэлжилнэ.' },
    { id: 183, t: 'Арван гурав дахь давхар', g: 'Нууцлаг', d: '1 ц 38 мин', p: 2900,
      s: 'Шөнийн ээлжинд үлдсэн ажилтан бүсгүйг лифт байхгүй давхарт аваачна. Тэнд түүний нэртэй ширээ хүлээж байлаа.' },
    { id: 182, t: 'Хааны охины гэрлэлт', g: 'Түүхэн', d: '2 ц 06 мин', p: 2900,
      s: 'Хоёр улсын эвийг хадгалахын тулд гүнж танихгүй хаанд хадамд гарах ёстой. Харин түүнийг дагалдан явсан жанжин өөр сэтгэлтэй.' },
    { id: 181, t: 'Хар бүсийн өшөө', g: 'Тулаант', d: '1 ц 41 мин', p: 2900,
      s: 'Багшийнхаа дэвжээг булаалгасан шавь бороотой гудамжинд ганцаараа хариугаа авахаар шийднэ.' },
    { id: 180, t: 'Ээжийн гарын хоол', g: 'Гэр бүл', d: '1 ц 32 мин', p: 2900,
      s: 'Хүүхдүүд нь өсөж том болоод тарсан ээж жил бүрийн шинийн нэгэнд бүгдийг нэг ширээнд цуглуулахыг хичээнэ. Энэ жил нэг сандал хоосон үлдэнэ.' },
    { id: 179, t: 'Миний нууц хамгаалагч', g: 'Романтик', d: '1 ц 45 мин', p: 2900, banner: 'b179', feat: true,
      s: 'Амь насанд нь заналхийлсэн захидал ирсний дараа залуу захиралд чимээгүй хамгаалагч томилогдоно. Тэр хүн бүсгүйн хүүхэд насны нууцыг мэддэг байв.' },
    { id: 165, t: 'Улаан коридор', g: 'Триллер', d: '1 ц 49 мин', p: 3900, adult: true, img: 901,
      s: 'Зочид буудлын улаан гэрэлтэй коридорт эхэлсэн танил хоёр хүнийг аюултай тоглоом руу татна.' },
    { id: 164, t: 'Шөнө дундын хундага', g: 'Драм', d: '1 ц 42 мин', p: 3900, adult: true, img: 902,
      s: 'Шөнө бүр нэг цонхны дэргэд хундага барьж зогсдог бүсгүйн нууц.' },
    { id: 163, t: 'Хос амьдрал', g: 'Нууцлаг', d: '1 ц 51 мин', p: 3900, adult: true, img: 903,
      s: 'Өдөр нь эелдэг хосууд, шөнө нь бие биенээсээ нууцтай хоёр хүн.' },
    { id: 162, t: 'Сүүлчийн бүжиг', g: 'Романтик', d: '1 ц 37 мин', p: 3900, adult: true, img: 904,
      s: 'Хаагдах гэж буй жазз баарны сүүлчийн шөнө хоёр танихгүй хүний түүх.' },
    { id: 161, t: 'Нууц өрөө', g: 'Триллер', d: '1 ц 39 мин', p: 3900, adult: true,
      s: 'Хөршийн хаалганы цаанаас сонссон дуу хоолой бүсгүйн амьдралыг өөрчилнө.' },
    { id: 160, t: 'Цэнхэр гэрэл', g: 'Романтик', d: '1 ц 35 мин', p: 3900, adult: true,
      s: 'Шөнийн хотоор хамт явсан хоёр хүний ганц шөнийн түүх.' }
  ];
  var SPOT = 187;
  var TOP = [178, 176, 175, 177, 179, 185, 174, 172, 184, 3];
  var GENRES = ['Романтик', 'Гэр бүл', 'Тулаант', 'Түүхэн', 'Нууцлаг', 'Драм', 'Триллер'];
  var BASE_PLANS = [
    { id: 'w', name: '7 хоног', days: 7, price: 6900, kind: 'vip', note: 'Бүх кино 7 хоног хязгааргүй' },
    { id: 'm', name: '1 сар', days: 30, price: 14900, kind: 'vip', note: 'Бүх кино 30 хоног хязгааргүй', badge: 'Санал болгох' },
    { id: 'q', name: '3 сар', days: 90, price: 34900, kind: 'vip', note: 'Бүх кино 90 хоног хязгааргүй' },
    { id: 'aw', name: '7 хоног', days: 7, price: 9900, kind: 'adult', note: 'Зөвхөн 18+ кино 7 хоног' },
    { id: 'am', name: '1 сар', days: 30, price: 24900, kind: 'adult', note: 'Зөвхөн 18+ кино 30 хоног' }
  ];
  var BANKS = ['Хаан банк', 'Голомт банк', 'ХХБанк', 'Төрийн банк', 'Хас банк', 'Капитрон', 'Богд банк', 'М банк', 'Ард апп', 'SocialPay', 'MonPay', 'Бусад'];
  var RENT_H = 48;
  var PIN_LEN = 4;
  var SMS_COOLDOWN = 60;
  var VIDEO = 'img/demo.mp4';
  var FB = 'https://www.facebook.com/profile.php?id=100067396337022';

  /* ---------- хадгалалт (энэ хөтөч дээр) ---------- */
  var mem = {};
  var S = {
    get: function (k, d) { try { var v = localStorage.getItem('bk_' + k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } },
    set: function (k, v) { try { localStorage.setItem('bk_' + k, JSON.stringify(v)); } catch (e) { mem[k] = v; } },
    del: function (k) { try { localStorage.removeItem('bk_' + k); } catch (e) { delete mem[k]; } }
  };
  function over() { return S.get('over', { movies: {}, plans: {}, promo: '', maint: false }); }
  function setOver(fn) { var o = over(); o.movies = o.movies || {}; o.plans = o.plans || {}; fn(o); S.set('over', o); }
  function all() { var o = over().movies || {}; return BASE_MOVIES.map(function (m) { return Object.assign({}, m, o[m.id] || {}); }); }
  function plans() { var o = over().plans || {}; return BASE_PLANS.map(function (p) { return Object.assign({}, p, o[p.id] || {}); }); }
  function plan(id) { return plans().filter(function (p) { return p.id === id; })[0]; }
  function byId(id) { var a = all(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function visible() { return all().filter(function (m) { return !m.hidden; }); }
  function normal() { return visible().filter(function (m) { return !m.adult; }); }
  function adults() { return visible().filter(function (m) { return m.adult; }); }
  function newest() { return normal().sort(function (a, b) { return b.id - a.id; }); }
  function minVip() { return Math.min.apply(null, plans().filter(function (p) { return p.kind === 'vip'; }).map(function (p) { return p.price; })); }

  /* ---------- туслах ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return Number(n).toLocaleString('en-US') + '₮'; }
  function poster(m) { return 'img/m' + (m.img || m.id) + '.webp'; }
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
  function dt(ts, time) {
    var d = new Date(ts), z = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '.' + z(d.getMonth() + 1) + '.' + z(d.getDate()) + (time ? ' ' + z(d.getHours()) + ':' + z(d.getMinutes()) : '');
  }
  function toast(t) {
    var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = t;
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 2800);
  }
  function go(h) { if (location.hash === h) render(); else location.hash = h; }
  function uid() { return Math.random().toString(16).slice(2, 8).toUpperCase(); }
  function weakPin(p) { return /^(\d)\1+$/.test(p) || '0123456789'.indexOf(p) > -1 || '9876543210'.indexOf(p) > -1 || ['1212', '2580', '1122', '6969'].indexOf(p) > -1; }
  function inApp() { return /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Messenger|Line\/|KAKAOTALK/i.test(navigator.userAgent || ''); }

  var ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 12h18"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14"/></svg>',
    fs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    check: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>'
  };

  /* ---------- карт, эгнээ ---------- */
  function progOf(m) { var p = S.get('prog', {})[m.id]; return p && p.d ? Math.min(100, Math.round(p.t / p.d * 100)) : 0; }
  function card(m, opts) {
    opts = opts || {};
    var a = access(m), isNew = newest().slice(0, 3).some(function (x) { return x.id === m.id; });
    var tag = a ? '<span class="tag own">Нээлттэй</span>' : (m.adult ? '<span class="tag a18">18+</span>' : (isNew ? '<span class="tag new">Шинэ</span>' : ''));
    var pr = opts.prog ? progOf(m) : 0;
    return '<a class="card" href="#/' + (opts.prog && a ? 'watch' : 'm') + '/' + m.id + '">' +
      '<div class="ph"><img src="' + poster(m) + '" alt="' + esc(m.t) + '" loading="lazy" decoding="async" width="540" height="965">' + tag +
      '<span class="hov" aria-hidden="true"><span class="hp">' + ICON.play + '</span><span class="hd">' + m.d + '</span></span>' +
      (pr ? '<span class="prog" aria-label="' + pr + '% үзсэн"><i style="width:' + pr + '%"></i></span>' : '') + '</div>' +
      '<div class="ct">' + esc(m.t) + '</div><div class="cm">' + (opts.prog ? pr + '% үзсэн' : esc(m.g) + ' · ' + money(m.p)) + '</div></a>';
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
    return '<li><span class="pn">' + esc(p.name) + (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') + '</span>' +
      '<span class="pd">' + esc(p.note) + '</span><span class="pp">' + money(p.price) + '</span>' +
      '<button class="btn ' + (p.kind === 'adult' ? 'btn-velvet' : 'btn-wave') + ' btn-sm pick" type="button" data-plan="' + p.id + '">Сонгох</button></li>';
  }
  var PLAN_BG = { w: 'img/b176-m.webp', m: 'img/b178-m.webp', q: 'img/b172-m.webp', aw: 'img/m902.webp', am: 'img/m901.webp' };
  function planCard(p, best) {
    return '<button type="button" class="pcard' + (best ? ' best' : '') + (p.kind === 'adult' ? ' v' : '') + '" data-plan="' + p.id + '">' +
      '<img src="' + PLAN_BG[p.id] + '" alt="" loading="lazy">' + (best ? '<span class="ring" aria-hidden="true"></span>' : '') +
      '<span class="pc-top"><span class="pc-n">' + esc(p.name) + '</span>' + (p.badge || best ? '<span class="badge">' + esc(p.badge || 'Санал болгох') + '</span>' : '') + '</span>' +
      '<span class="pc-b"><span class="pc-d">' + esc(p.note) + '</span><span class="pc-p">' + money(p.price) + '</span>' +
      '<span class="pc-per">' + (p.days >= 30 ? 'өдөрт ' + money(Math.round(p.price / p.days)) : '') + '</span>' +
      '<span class="btn ' + (best ? (p.kind === 'adult' ? 'btn-velvet' : 'btn-wave') : 'btn-glass') + '">Багц сонгох</span></span></button>';
  }
  function priceSec() {
    var vip = plans().filter(function (p) { return p.kind === 'vip'; });
    return '<div class="pcards">' + vip.map(function (p) { return planCard(p, !!p.badge); }).join('') + '</div>' +
      '<div class="single"><div><b>Зөвхөн нэг кино үзэх үү?</b><span>Кино бүр өөрийн үнэтэй, 48 цаг үзнэ. Киноны хуудаснаас «Түрээслэх» дарна.</span></div><a class="btn btn-line btn-sm" href="#/movies">Кино сонгох</a></div>';
  }
  function adultPlans() { var ad = plans().filter(function (p) { return p.kind === 'adult'; }); return '<div class="pcards two">' + ad.map(function (p, i) { return planCard(p, i === 1); }).join('') + '</div>'; }

  /* ---------- нүүр ---------- */
  function carousel() {
    var feat = normal().filter(function (m) { return m.feat; });
    if (!feat.length) feat = newest().slice(0, 3);
    var img = function (m, mob) { return m.banner ? 'img/' + m.banner + (mob ? '-m' : '') + '.webp' : poster(m); };
    var dots = function (cls) { return feat.length < 2 ? '' : '<div class="dots ' + (cls || '') + '">' + feat.map(function (m, i) { return '<button type="button" data-go="' + i + '" aria-label="' + (i + 1) + '-р баннер: ' + esc(m.t) + '"' + (i === 0 ? ' aria-current="true"' : '') + '><i></i></button>'; }).join('') + '</div>'; };
    return '<section class="car" aria-label="Онцлох кино">' +
      '<div class="wrap cw"><div class="car-d" id="carD">' +
        feat.map(function (m, i) {
          return '<div class="slide' + (i === 0 ? ' on' : '') + (m.banner ? '' : ' pf') + '" aria-hidden="' + (i !== 0) + '"><img class="kb" src="' + img(m) + '" alt="" ' + (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') + '>' +
            (m.banner ? '' : '<img class="pfp" src="' + poster(m) + '" alt="" loading="lazy">') +
            '<div class="txt"><span class="flag"><i></i>Онцлох кино</span><h2>' + esc(m.t) + '</h2><div class="meta"><span>' + esc(m.g) + '</span><span>' + m.d + '</span><span>' + money(m.p) + ' / 48 цаг</span></div>' +
            '<p>' + esc(m.s) + '</p><div class="buy"><a class="btn btn-wave" href="#/m/' + m.id + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + ICON.play + 'Одоо үзэх</a>' +
            '<button class="btn btn-glass" type="button" data-trailer="' + m.id + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + ICON.film + 'Трейлер</button></div></div></div>';
        }).join('') +
        (feat.length > 1 ? '<div class="car-nav"><button class="ar" type="button" data-step="-1" aria-label="Өмнөх">' + ICON.prev + '</button>' + dots() + '<button class="ar" type="button" data-step="1" aria-label="Дараах">' + ICON.next + '</button></div>' +
          '<div class="thumbs" aria-label="Бусад онцлох">' + feat.map(function (m, i) { return '<button type="button" data-go="' + i + '"' + (i === 0 ? ' aria-current="true"' : '') + ' aria-label="' + esc(m.t) + '"><img src="' + poster(m) + '" alt="" loading="lazy"></button>'; }).join('') + '</div>' : '') +
      '</div></div>' +
      '<div class="car-m" id="carM">' + feat.map(function (m) {
        return '<a href="#/m/' + m.id + '"' + (m.banner ? '' : ' class="pf"') + '><picture>' + (m.banner ? '<source media="(min-width:600px)" srcset="img/' + m.banner + '-m.webp">' : '') + '<img src="' + poster(m) + '" alt="' + esc(m.t) + '"></picture><span class="cap"><span><b>' + esc(m.t) + '</b><small>' + esc(m.g) + ' · ' + m.d + '</small></span><span class="pl">' + ICON.play + '</span></span></a>';
      }).join('') + '</div><div class="car-m-dots">' + dots('m') + '</div></section>';
  }
  function spotlight() {
    var m = byId(SPOT); if (!m || m.hidden || m.adult) return '';
    return '<section class="sec wrap"><div class="spot"><img src="img/' + m.banner + '.webp" alt="" loading="lazy">' +
      '<div class="spot-t"><span class="flag"><i></i>Энэ долоо хоногт</span><h2>' + esc(m.t) + '</h2><div class="meta"><span>' + esc(m.g) + '</span><span>' + m.d + '</span><span>' + money(m.p) + ' / 48 цаг</span></div>' +
      '<p>' + esc(m.s) + '</p><div class="buy"><a class="btn btn-wave" href="#/m/' + m.id + '">' + ICON.play + 'Одоо үзэх</a><button class="btn btn-glass" type="button" data-trailer="' + m.id + '">' + ICON.film + 'Трейлер</button></div></div></div></section>';
  }
  function genreTiles() {
    var gs = GENRES.filter(function (g) { return normal().some(function (m) { return m.g === g; }); });
    return '<section class="sec wrap"><div class="sec-h"><h2>Төрлөөр үзэх</h2></div><div class="gtiles">' + gs.map(function (g) {
      var list = normal().filter(function (m) { return m.g === g; }).sort(function (a, b) { return b.id - a.id; });
      return '<a class="gtile" href="#/movies?g=' + encodeURIComponent(g) + '">' + list.slice(0, 3).map(function (m, i) { return '<img src="' + poster(m) + '" alt="" loading="lazy" class="g' + i + '">'; }).join('') +
        '<span class="gt"><b>' + g + '</b><small>' + list.length + ' кино</small></span></a>';
    }).join('') + '</div></section>';
  }
  function howSec() {
    return '<section class="sec wrap"><div class="how"><div class="how-h"><h2>Гурван алхмаар үзнэ</h2><p class="lede">Бүртгэл, төлбөр, үзэх — бүгд утсан дээрээ 1 минутад.</p></div>' +
      '<ol class="steps">' +
        '<li><b>Утсаараа нэвтэр</b><span>Анх SMS кодоор, дараа нь 4 оронтой PIN-ээр шууд.</span></li>' +
        '<li><b>QPay-ээр төл</b><span>Ямар ч банкны аппаар. Төлмөгц эрх автоматаар нээгдэнэ.</span></li>' +
        '<li><b>Хаанаас ч үз</b><span>Утас, компьютер, зурагт — 2 төхөөрөмж зэрэг. Зогсоосон газраасаа үргэлжлүүлнэ.</span></li>' +
      '</ol><div class="paylogos" aria-label="Төлбөрийн аргууд"><span>QPay</span><span>Хаан банк</span><span>Голомт</span><span>ХХБанк</span><span>Төрийн банк</span><span>SocialPay</span><span>MonPay</span></div></div></section>';
  }
  function home(promo) {
    var cont = user() ? normal().concat(ageOk() ? adults() : []).filter(function (m) { return access(m) && progOf(m) > 0; }) : [];
    var html = '<h1 class="sr">Бум кино — кино онлайнаар түрээслэх</h1>' +
      '<div class="top">' + (promo ? '<div class="wrap promo-h"><h2>Чанартай киног манайхаас</h2><p class="lede">Кино бүрийг 48 цагаар түрээслэх эсвэл VIP багцаар бүгдийг хязгааргүй үзнэ. QPay-ээр төлөөд шууд нээгдэнэ.</p></div>' : '') +
      carousel() +
      '<nav class="gchips" aria-label="Төрлүүд">' + GENRES.filter(function (g) { return normal().some(function (m) { return m.g === g; }); }).map(function (g) { return '<a href="#/movies?g=' + encodeURIComponent(g) + '">' + g + '</a>'; }).join('') + '</nav></div>';
    if (cont.length) html += rowSec('Үргэлжлүүлж үзэх', '#/my', cont.map(function (m) { return card(m, { prog: true }); }).join(''));
    var top = TOP.map(byId).filter(function (m) { return m && !m.hidden && !m.adult; });
    html += rowSec('Топ 10 кино', '#/movies', top.map(rankCard).join(''), 'rank');
    html += rowSec('Шинээр нэмэгдсэн', '#/new', newest().slice(0, 12).map(function (m) { return card(m); }).join(''));
    html += spotlight();
    ['Романтик', 'Гэр бүл'].forEach(function (g) {
      var items = normal().filter(function (m) { return m.g === g; });
      if (items.length >= 5) html += rowSec(g, '#/movies?g=' + encodeURIComponent(g), items.map(function (m) { return card(m); }).join(''));
    });
    html += genreTiles();
    ['Тулаант', 'Түүхэн'].forEach(function (g) {
      var items = normal().filter(function (m) { return m.g === g; });
      if (items.length >= 5) html += rowSec(g, '#/movies?g=' + encodeURIComponent(g), items.map(function (m) { return card(m); }).join(''));
    });
    html += '<section class="sec wrap" aria-labelledby="hPrice"><div class="sec-h"><div><h2 id="hPrice">Бүх киног ' + money(minVip()) + '-өөс</h2><p class="mut" style="margin-top:8px">Нэг багцаар бүх киног хязгааргүй үзнэ. QPay-ээр төлөөд шууд нээгдэнэ.</p></div><a class="more" href="#/packages">Багцын дэлгэрэнгүй →</a></div>' + priceSec() + '</section>';
    html += howSec();
    if (!promo) html += '<section class="adult-band" aria-labelledby="hAdult"><div class="wrap"><div><h2 id="hAdult"><span class="p">18+</span> кино тусдаа</h2>' +
        '<p class="lede">Насанд хүрэгчдийн кино нүүр хуудас, ерөнхий жагсаалтад харагдахгүй. Тусдаа багцтай бөгөөд нас баталгаажуулсны дараа л нээгдэнэ.</p>' +
        '<a class="btn btn-velvet" href="#/18">18+ хэсэг рүү</a></div>' +
        '<div class="blurs" aria-hidden="true">' + adults().slice(0, 4).map(function (m) { return '<div><img src="' + poster(m) + '" alt="" loading="lazy"></div>'; }).join('') + '</div></div></section>';
    return html;
  }
  var carTimer = null;
  function bindHome() {
    var d = $('#carD');
    if (d) {
      var slides = $$('.slide', d), cur = 0, paused = false;
      var show = function (i) {
        cur = (i + slides.length) % slides.length;
        slides.forEach(function (s, k) {
          var on = k === cur; s.classList.toggle('on', on); s.setAttribute('aria-hidden', String(!on));
          $$('a,button', s).forEach(function (el) { el.tabIndex = on ? 0 : -1; });
        });
        $$('.dots:not(.m) button, .thumbs button', d).forEach(function (b) { if (+b.dataset.go === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      };
      $$('[data-step]', d).forEach(function (b) { b.addEventListener('click', function () { show(cur + (+b.dataset.step)); }); });
      $$('.dots:not(.m) [data-go], .thumbs [data-go]', d).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.go); }); });
      d.addEventListener('mouseenter', function () { paused = true; });
      d.addEventListener('mouseleave', function () { paused = false; });
      d.addEventListener('focusin', function () { paused = true; });
      clearInterval(carTimer);
      if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) carTimer = setInterval(function () {
        if (!paused && document.visibilityState === 'visible' && d.offsetParent) show(cur + 1);
      }, 6500);
    }
    var m = $('#carM'), md = $$('.dots.m button');
    if (m && m.firstElementChild) {
      var mCur = function () { var w = m.firstElementChild.getBoundingClientRect().width + 12; return Math.round(m.scrollLeft / w); };
      m.addEventListener('scroll', function () { var c = mCur(); md.forEach(function (b, k) { if (k === c) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }, { passive: true });
      var mgo = function (k) { m.scrollTo({ left: m.children[k].offsetLeft - m.offsetLeft - parseFloat(getComputedStyle(m).paddingLeft), behavior: 'smooth' }); };
      md.forEach(function (b, k) { b.addEventListener('click', function () { mgo(k); }); });
      var touched = false; m.addEventListener('touchstart', function () { touched = true; }, { passive: true });
      if (m.children.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) timers.push(setInterval(function () {
        if (touched || !m.offsetParent || document.visibilityState !== 'visible') return;
        mgo((mCur() + 1) % m.children.length);
      }, 5500));
    }
    bindTrailers(); bindPlans();
    if (!user() && !S.get('promoSeen', false)) {
      var t = setTimeout(function () {
        if (location.hash.replace('#', '') !== '/' && location.hash !== '') return;
        if (dlg.open) return;
        S.set('promoSeen', true);
        openDlg('<button class="x" type="button" data-close aria-label="Хаах">' + ICON.x + '</button>' +
          '<div class="promo-pop"><img src="img/logo.svg" alt="" width="64" height="64"><h3 id="dlgT">Бүх киног нэг багцаар</h3>' +
          '<p class="mut" style="margin-top:10px">VIP багц ' + money(minVip()) + '-өөс эхэлнэ. QPay-ээр төлмөгц бүх кино шууд нээгдэнэ.</p>' +
          '<a class="btn btn-wave" href="#/packages" data-close style="width:100%;margin-top:20px">Багц харах</a>' +
          '<button class="btn btn-line" type="button" data-close style="width:100%;margin-top:10px">Дараа</button></div>');
      }, 9000);
      timers.push(t);
    }
  }

  function bindTrailers() {
    $$('[data-trailer]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = byId(+b.dataset.trailer);
        openDlg('<button class="x" type="button" data-close aria-label="Хаах">' + ICON.x + '</button><h3 id="dlgT">' + esc(m.t) + ' · трейлер</h3>' +
          '<div class="trailer" style="margin-top:14px"><video src="' + VIDEO + '" controls autoplay playsinline poster="' + (m.banner ? 'img/' + m.banner + '-m.webp' : poster(m)) + '"></video></div>' +
          '<p class="demo">Демо бичлэг. Бодит сайтад киноны трейлер энд тоглоно.</p>', 'wide');
      });
    });
  }
  function bindPlans() {
    $$('[data-plan]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = plan(b.dataset.plan);
        if (p.kind === 'adult' && !ageOk()) { askAge(function () { startPay({ plan: p }); }); return; }
        startPay({ plan: p });
      });
    });
  }

  /* ---------- жагсаалт ---------- */
  function movies(q) {
    var g = q.g || 'Бүгд';
    var gs = ['Бүгд'].concat(GENRES.filter(function (x) { return normal().some(function (m) { return m.g === x; }); }));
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
      box.innerHTML = res.length ? '<div class="grid">' + res.map(function (m) { return card(m); }).join('') + '</div>' :
        '<p class="empty">«' + esc(qi.value) + '» гэсэн кино олдсонгүй. Өөр үгээр хайгаад үзээрэй.</p>';
      var nq = '#/movies' + (g !== 'Бүгд' || s ? '?' + [g !== 'Бүгд' ? 'g=' + encodeURIComponent(g) : '', s ? 'q=' + encodeURIComponent(qi.value.trim()) : ''].filter(Boolean).join('&') : '');
      if (location.hash !== nq) history.replaceState(null, '', nq);
    }
    qi.addEventListener('input', draw);
    $$('.fchip').forEach(function (b) {
      b.addEventListener('click', function () { g = b.dataset.g; $$('.fchip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); });
    });
    draw();
    if (q.f || q.q) qi.focus();
  }
  function newPage() {
    return '<section class="wrap ph1"><h1>Шинээр нэмэгдсэн</h1><p class="lede">Сүүлд нэмэгдсэн кинонууд эхэндээ.</p></section>' +
      '<section class="wrap" style="margin-top:30px"><div class="grid">' + newest().map(function (m) { return card(m); }).join('') + '</div></section>';
  }

  /* ---------- кино ---------- */
  function movie(id) {
    var m = byId(id);
    if (!m || m.hidden) return '<section class="wrap ph1"><h1>Кино олдсонгүй</h1><p class="lede">Энэ кино одоогоор нээгдээгүй эсвэл холбоос буруу байна. <a class="link" href="#/movies">Бүх кино</a></p></section>';
    if (m.adult && !ageOk()) return gateHTML('#/m/' + m.id);
    var a = access(m), pr = progOf(m);
    var sim = visible().filter(function (x) { return x.id !== m.id && !!x.adult === !!m.adult; })
      .sort(function (x, y) { return (y.g === m.g) - (x.g === m.g) || y.id - x.id; }).slice(0, 8);
    var bg = m.banner ? '<div class="bg"><img src="img/' + m.banner + '.webp" alt=""></div>' : '<div class="bg blur"><img src="' + poster(m) + '" alt=""></div>';
    var share = '<button class="btn btn-line" type="button" id="share" aria-label="Хуваалцах">' + ICON.share + '<span class="hide-s">Хуваалцах</span></button>';
    var buy = a
      ? '<div class="own-box"><b>Танд нээлттэй.</b><span class="mut">Эрх дуусахад</span><span class="cd" data-until="' + a.until + '">' + left(a.until - Date.now()) + '</span></div>' +
        '<div class="buy"><a class="btn btn-wave" href="#/watch/' + m.id + '">' + ICON.play + (pr ? 'Үргэлжлүүлэх · ' + pr + '%' : 'Одоо үзэх') + '</a><button class="btn btn-line" type="button" data-trailer="' + m.id + '">' + ICON.film + 'Трейлер</button>' + share + '</div>'
      : '<p class="pricetag"><b>' + money(m.p) + '</b>48 цагийн түрээс</p>' +
        '<div class="buy"><button class="btn ' + (m.adult ? 'btn-velvet' : 'btn-wave') + '" type="button" id="rent">' + ICON.play + 'Түрээслэх</button>' +
        '<a class="btn btn-glass" href="' + (m.adult ? '#/18' : '#/packages') + '">' + (m.adult ? '18+ багцаар үзэх' : 'Багцаар үзэх') + '</a>' +
        '<button class="btn btn-line" type="button" data-trailer="' + m.id + '">' + ICON.film + 'Трейлер</button>' + share + '</div>';
    return '<div class="mvb' + (m.adult ? ' zone' : '') + '">' + bg + '<div class="wrap"><article class="mv">' +
      '<div class="mv-post"><img src="' + poster(m) + '" alt="' + esc(m.t) + '" width="540" height="965"></div>' +
      '<div class="mv-head"><h1>' + esc(m.t) + '</h1><div class="meta"><span>' + esc(m.g) + '</span><span>' + m.d + '</span>' + (m.adult ? '<span class="mark18">18+</span>' : '') + '</div></div>' +
      '<div class="mv-body"><p class="desc">' + esc(m.s) + '</p>' + buy +
        '<ul class="facts"><li><b>48 цаг</b><span>түрээсийн хугацаа</span></li><li><b>2</b><span>төхөөрөмж зэрэг</span></li><li><b>HD</b><span>утас, ТВ, компьютер</span></li><li><b>QPay</b><span>төлмөгц шууд нээгдэнэ</span></li></ul>' +
      '</div></article></div></div>' +
      '<div class="wrap' + (m.adult ? ' zone' : '') + '"><section class="sec"><div class="sec-h"><h2>Төстэй кино</h2></div><div class="row">' + sim.map(function (x) { return card(x); }).join('') + '</div></section></div>';
  }
  function bindMovie(id) {
    var m = byId(id), b = $('#rent');
    if (b) b.addEventListener('click', function () { startPay({ movie: m }); });
    var sh = $('#share');
    if (sh) sh.addEventListener('click', function () {
      var url = location.href;
      if (navigator.share) navigator.share({ title: m.t + ' — Бум кино', url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('Холбоос хуулагдлаа'); }, function () { toast(url); });
      else toast(url);
    });
    bindTrailers();
  }

  /* ---------- багц ---------- */
  var FAQ = [
    ['Хэрхэн төлөх вэ?', 'QPay нэхэмжлэл гарна. Ямар ч банкны аппаар QR уншуулж, эсвэл утсан дээрээ банкны аппаа сонгож төлнө. QPay ажиллахгүй үед дансаар шилжүүлж болно — гүйлгээний утгад захиалгын кодоо бичнэ.'],
    ['Эрх хэзээ нээгдэх вэ?', 'QPay-ээр төлбөл хэдхэн секундэд автоматаар нээгдэнэ. Дансаар шилжүүлсэн бол админ шалгаад нээж өгнө, нээгдмэгц сайт дээр мэдэгдэл гарна.'],
    ['Нэвтрэх бүрт SMS код хэрэгтэй юу?', 'Үгүй. Анх SMS кодоор нэвтрээд 4 оронтой PIN үүсгэнэ. Дараа нь утасны дугаар + PIN-ээр нэвтэрнэ. PIN мартвал «PIN мартсан» дарж SMS-ээр шинэчилнэ.'],
    ['Хэдэн төхөөрөмж дээр үзэж болох вэ?', 'Нэг бүртгэлээр 2 төхөөрөмж дээр зэрэг үзнэ. Утас, таблет, компьютер аль нь ч болно.'],
    ['Фэйсбүүкээс нээхэд нэвтэрч чадахгүй байна', 'Фэйсбүүкийн дотор нээгдсэн хөтөч заримдаа нэвтрэлт, төлбөрийг хаадаг. Баруун дээд буланд ••• дарж «Browser дээр нээх»-ийг сонгоно уу.'],
    ['18+ кино VIP багцад орох уу?', 'Үгүй. 18+ кино тусдаа багцтай. VIP багцад 18+ кино, 18+ багцад энгийн кино ордоггүй.'],
    ['Нэг кино түрээслэхэд хэдэн цаг үзэх вэ?', 'Төлсөн мөчөөс 48 цаг. Энэ хугацаанд хэдэн ч удаа үзэж болно, зогсоосон газраасаа үргэлжлүүлнэ.']
  ];
  function faqHTML(list) { return '<div class="faq">' + list.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div>'; }
  function packages() {
    var ad = plans().filter(function (p) { return p.kind === 'adult'; });
    return '<section class="wrap ph1"><h1>Багц</h1><p class="lede">Нэг багцаар бүх киног хугацаандаа хязгааргүй үзнэ. QPay-ээр төлөөд шууд нээгдэнэ.</p></section>' +
      '<section class="wrap" style="margin-top:34px">' + priceSec() + '</section>' + howSec() +
      '<section class="adult-band" aria-labelledby="hA2"><div class="wrap">' +
        '<div><h2 id="hA2"><span class="p">18+</span> багц</h2><p class="lede">Зөвхөн насанд хүрэгчдийн кино. Сонгохоос өмнө 18 нас хүрснээ баталгаажуулна.</p></div>' +
        adultPlans() +
      '</div></section>' +
      '<section class="wrap sec" aria-labelledby="hFaq"><h2 id="hFaq" style="margin-bottom:8px">Түгээмэл асуулт</h2>' + faqHTML(FAQ.slice(0, 4).concat([FAQ[5]])) + '</section>';
  }
  function help() {
    return '<section class="wrap ph1"><h1>Тусламж</h1><p class="lede">Асуух зүйл байвал доорх хариултыг харна уу. Шийдэгдэхгүй бол Фэйсбүүк пэйжээр бичээрэй.</p>' +
      '<div class="buy"><a class="btn btn-wave" href="' + FB + '" target="_blank" rel="noopener">Фэйсбүүк пэйжээр бичих ↗</a></div></section>' +
      '<section class="wrap sec" style="padding-top:40px">' + faqHTML(FAQ) + '</section>';
  }

  /* ---------- 18+ ---------- */
  function gateHTML(next) {
    return '<section class="wrap"><div class="gate"><div class="n" aria-hidden="true">18+</div><h1>Насанд хүрэгчдэд зориулсан хэсэг</h1>' +
      '<p class="lede" style="margin-left:auto;margin-right:auto">Энэ хэсгийн кинонууд 18 ба түүнээс дээш насныханд зориулагдсан. Үргэлжлүүлэхийн тулд нас баталгаажуулна уу.</p>' +
      '<div class="btns"><button class="btn btn-velvet" type="button" id="ageYes" data-next="' + next + '">Би 18 нас хүрсэн</button><a class="btn btn-line" href="#/">Нүүр хуудас руу</a></div></div></section>';
  }
  function adult() {
    if (!ageOk()) return gateHTML('#/18');
    var ad = plans().filter(function (p) { return p.kind === 'adult'; });
    return '<div class="zone"><section class="wrap ph1"><h1><span style="color:var(--velvet)">18+</span> кино</h1><p class="lede">Энэ хэсгийн кино нүүр хуудас болон «Кинонууд» жагсаалтад харагдахгүй. 18+ багцаар эсвэл нэг бүрчлэн түрээслэж үзнэ.</p></section>' +
      '<section class="wrap" style="margin-top:32px"><div class="grid">' + adults().map(function (m) { return card(m); }).join('') + '</div></section>' +
      '<section class="wrap sec"><div class="sec-h"><h2>18+ багц</h2></div><div style="max-width:760px">' + adultPlans() + '</div></section></div>';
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

  /* ---------- нэвтрэх: SMS → PIN ---------- */
  function login(q) {
    if (user()) return '<section class="wrap auth"><h1>Та нэвтэрсэн байна</h1><a class="btn btn-wave" href="' + (q.next ? '#' + q.next : '#/my') + '">Үргэлжлүүлэх</a></section>';
    return '<section class="wrap auth"><h1 id="lh">Нэвтрэх</h1><p class="lede" id="lp" style="margin-top:12px">Утасны дугаараараа нэвтэрнэ. Анх удаа бол бүртгэл автоматаар үүснэ.</p>' +
      '<form id="lf" novalidate>' +
        '<div class="field" id="fPhone"><label for="ph">Утасны дугаар</label><input class="inp" id="ph" type="tel" inputmode="numeric" maxlength="8" placeholder="8800 0000" autocomplete="tel-national" spellcheck="false" value="' + esc(S.get('lastPhone', '')) + '"></div>' +
        '<div class="field" id="fPin" hidden><label for="pin">PIN код (' + PIN_LEN + ' орон)</label><input class="inp code" id="pin" type="password" inputmode="numeric" maxlength="' + PIN_LEN + '" autocomplete="current-password" spellcheck="false">' +
          '<p style="margin-top:10px;font-size:14px" class="mut"><button type="button" class="link" id="forgot">PIN мартсан? SMS код авах</button></p></div>' +
        '<div class="field" id="fCode" hidden><label for="cd">SMS-ээр ирсэн 6 оронтой код</label><input class="inp code" id="cd" inputmode="numeric" maxlength="6" placeholder="••••••" autocomplete="one-time-code" spellcheck="false">' +
          '<p style="margin-top:10px;font-size:14px" class="mut">Код ирээгүй юу? <button type="button" class="link" id="resend" disabled>Дахин илгээх</button> <span id="cdw"></span></p></div>' +
        '<div id="fSet" hidden><div class="field"><label for="np">Шинэ PIN (' + PIN_LEN + ' орон)</label><input class="inp code" id="np" type="password" inputmode="numeric" maxlength="' + PIN_LEN + '" autocomplete="new-password"></div>' +
          '<div class="field"><label for="np2">PIN давтах</label><input class="inp code" id="np2" type="password" inputmode="numeric" maxlength="' + PIN_LEN + '" autocomplete="new-password"></div></div>' +
        '<p class="err" id="lerr" aria-live="polite"></p>' +
        '<button class="btn btn-wave" type="submit" id="lbtn">Үргэлжлүүлэх</button>' +
        '<button class="btn btn-line" type="button" id="skip" hidden>Дараа үүсгэх</button>' +
      '</form>' +
      '<div id="gwrap"><div class="or">эсвэл</div><button class="btn btn-line" type="button" id="gbtn" style="width:100%">Google-ээр нэвтрэх</button></div>' +
      '<p class="demo">Демо: SMS илгээгдэхгүй — дурын 6 оронтой код бичнэ. Бодит сайтад CallPro-гоор SMS очно.</p></section>';
  }
  function bindLogin(q) {
    var f = $('#lf'); if (!f) return;
    var step = 'phone', err = $('#lerr'), phone = '', reset = false;
    var users = function () { return S.get('users', {}); };
    function set(st) {
      step = st;
      $('#fPin').hidden = st !== 'pin'; $('#fCode').hidden = st !== 'code'; $('#fSet').hidden = st !== 'setpin'; $('#fPhone').hidden = st === 'setpin';
      $('#ph').readOnly = st !== 'phone'; $('#skip').hidden = st !== 'setpin'; $('#gwrap').hidden = st !== 'phone';
      $('#lbtn').textContent = { phone: 'Үргэлжлүүлэх', pin: 'Нэвтрэх', code: 'Баталгаажуулах', setpin: 'PIN хадгалах' }[st];
      if (st === 'setpin') { $('#lh').textContent = 'PIN код үүсгэх'; $('#lp').textContent = 'Дараагийн удаа SMS хүлээлгүй, дугаар + PIN-ээр шууд нэвтэрнэ.'; }
      var fx = { pin: '#pin', code: '#cd', setpin: '#np' }[st]; if (fx) setTimeout(function () { $(fx).focus(); }, 30);
    }
    function cooldown() {
      var until = S.get('smsUntil', 0), r = $('#resend'), w = $('#cdw');
      var t = setInterval(upd, 250); timers.push(t);
      function upd() {
        var s = Math.ceil((until - Date.now()) / 1000);
        if (s <= 0) { clearInterval(t); r.disabled = false; w.textContent = ''; } else { r.disabled = true; w.textContent = '(' + s + ' сек)'; }
      }
      upd();
    }
    function sendSms() {
      var until = S.get('smsUntil', 0);
      if (until > Date.now()) { toast('Код саяхан илгээсэн. ' + Math.ceil((until - Date.now()) / 1000) + ' секундын дараа дахин авна уу.'); }
      else { S.set('smsUntil', Date.now() + SMS_COOLDOWN * 1000); S.set('smsFor', phone); toast(phone + ' руу код илгээлээ'); }
      set('code'); cooldown();
    }
    function done(u) {
      S.set('user', u); S.set('lastPhone', u.phone || ''); S.del('smsFor'); toast('Амжилттай нэвтэрлээ');
      go(q.next ? '#' + q.next : '#/my');
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); err.textContent = '';
      if (step === 'phone') {
        phone = $('#ph').value.replace(/\D/g, '');
        if (!/^[6-9]\d{7}$/.test(phone)) { err.textContent = '8 оронтой утасны дугаар бичнэ үү (6, 7, 8, 9-өөр эхэлнэ).'; $('#ph').focus(); return; }
        var u = users()[phone];
        if (u && u.pin) set('pin'); else sendSms();
      } else if (step === 'pin') {
        var p = $('#pin').value, u2 = users()[phone];
        if (p.length !== PIN_LEN) { err.textContent = 'PIN ' + PIN_LEN + ' оронтой.'; return; }
        if (!u2 || u2.pin !== p) { err.textContent = 'PIN буруу байна. Мартсан бол «PIN мартсан» дарна уу.'; $('#pin').value = ''; $('#pin').focus(); return; }
        done({ phone: phone, id: u2.id });
      } else if (step === 'code') {
        var c = $('#cd').value.replace(/\D/g, '');
        if (c.length !== 6) { err.textContent = '6 оронтой код бичнэ үү.'; $('#cd').focus(); return; }
        var all2 = users(); if (!all2[phone]) all2[phone] = { id: uid(), at: Date.now() }; S.set('users', all2);
        if (!all2[phone].pin || reset) set('setpin'); else done({ phone: phone, id: all2[phone].id });
      } else if (step === 'setpin') {
        var a = $('#np').value, b = $('#np2').value;
        if (!new RegExp('^\\d{' + PIN_LEN + '}$').test(a)) { err.textContent = 'PIN ' + PIN_LEN + ' оронтой тоо байна.'; return; }
        if (weakPin(a)) { err.textContent = 'Хэтэрхий амархан PIN байна (1111, 1234 гэх мэт). Өөр PIN сонгоно уу.'; return; }
        if (a !== b) { err.textContent = 'PIN таарахгүй байна.'; $('#np2').value = ''; $('#np2').focus(); return; }
        var us = users(); us[phone].pin = a; S.set('users', us); toast('PIN хадгалагдлаа');
        done({ phone: phone, id: us[phone].id });
      }
    });
    $('#forgot').addEventListener('click', function () { reset = true; err.textContent = ''; sendSms(); });
    $('#resend').addEventListener('click', function () { sendSms(); });
    $('#skip').addEventListener('click', function () { done({ phone: phone, id: users()[phone].id }); });
    $('#gbtn').addEventListener('click', function () { done({ email: 'demo@gmail.com', id: uid() }); });
    if (S.get('smsUntil', 0) > Date.now() && S.get('smsFor', '') && S.get('smsFor', '') === $('#ph').value) { phone = $('#ph').value; set('code'); cooldown(); }
  }

  /* ---------- захиалга, төлбөр ---------- */
  function orders() { return S.get('orders', []); }
  function saveOrder(o) { var l = orders(), i = l.findIndex(function (x) { return x.code === o.code; }); if (i > -1) l[i] = o; else l.unshift(o); S.set('orders', l); }
  function orderBy(code) { return orders().filter(function (o) { return o.code === code; })[0]; }
  function startPay(o) {
    var u = user();
    if (!u) { toast('Эхлээд нэвтэрнэ үү'); go('#/login?next=' + encodeURIComponent(o.movie ? '/m/' + o.movie.id : (o.plan.kind === 'adult' ? '/18' : '/packages'))); return; }
    var ord = {
      code: 'БК-' + Math.floor(1000 + Math.random() * 9000), kind: o.movie ? 'rent' : 'plan', ref: o.movie ? o.movie.id : o.plan.id,
      title: o.movie ? o.movie.t : (o.plan.kind === 'adult' ? '18+ багц · ' : 'VIP багц · ') + o.plan.name,
      price: o.movie ? o.movie.p : o.plan.price, status: 'pending', method: 'qpay', at: Date.now(), who: u.phone || u.email, uid: u.id
    };
    saveOrder(ord); go('#/pay/' + encodeURIComponent(ord.code));
  }
  function grant(o) {
    var now = Date.now();
    if (o.kind === 'rent') { var r = S.get('rent', {}); r[o.ref] = now + RENT_H * 3600e3; S.set('rent', r); return r[o.ref]; }
    var p = plan(o.ref), ps = S.get('plans', {}); ps[p.kind] = Math.max(ps[p.kind] || 0, now) + p.days * 864e5; S.set('plans', ps); return ps[p.kind];
  }
  function markPaid(o, via) {
    o.status = 'paid'; o.via = via; o.paidAt = Date.now(); o.until = grant(o); saveOrder(o);
    if (via === 'admin') { var n = S.get('notices', []); n.push({ code: o.code, text: o.title + ' — эрх нээгдлээ' }); S.set('notices', n); }
    return o;
  }
  function stLabel(s) { return { pending: 'Төлөгдөөгүй', review: 'Шалгаж байна', paid: 'Төлөгдсөн', cancel: 'Цуцлагдсан' }[s] || s; }
  function payPage(code) {
    var o = orderBy(code), u = user();
    if (!u) { setTimeout(function () { go('#/login'); }, 0); return ''; }
    if (!o) return '<section class="wrap ph1"><h1>Захиалга олдсонгүй</h1><p class="lede"><a class="link" href="#/my">Миний захиалгууд</a></p></section>';
    if (o.status === 'paid') return paidHTML(o);
    var target = o.kind === 'rent' ? byId(o.ref) : null;
    return '<section class="wrap ph1 payw"><h1>Төлбөр төлөх</h1>' +
      '<div class="pay">' +
        '<div class="pan sumpan">' + (target ? '<img src="' + poster(target) + '" alt="" class="sp">' : '<img src="img/logo.svg" alt="" class="sp lg">') +
          '<div><div class="mut" style="font-size:14px">Захиалга <b class="code">' + esc(o.code) + '</b></div><div class="t">' + esc(o.title) + '</div>' +
          '<div class="mut" style="font-size:14px">' + (o.kind === 'rent' ? '48 цагийн түрээс' : esc((plan(o.ref) || {}).note || '')) + '</div>' +
          '<div class="big" style="font-size:44px;margin-top:10px">' + money(o.price) + '</div></div></div>' +
        '<div class="pan">' +
          '<div class="seg" role="tablist" aria-label="Төлбөрийн арга"><button type="button" role="tab" id="tQ" aria-selected="' + (o.status !== 'review') + '">QPay</button><button type="button" role="tab" id="tB" aria-selected="' + (o.status === 'review') + '">Дансаар</button></div>' +
          '<div id="pQ"' + (o.status === 'review' ? ' hidden' : '') + '>' +
            '<div class="qr">' + fakeQR() + '<span>Демо QR — уншихгүй</span></div>' +
            '<p class="mut c" style="margin-top:40px;font-size:15px">Банкны аппаараа QR-ийг уншуулна уу. Утсан дээрээ бол банкаа сонгоно уу.</p>' +
            '<div class="banks" aria-label="Банкны апп">' + BANKS.map(function (b) { return '<button type="button" class="bk">' + b + '</button>'; }).join('') + '</div>' +
            '<button class="btn btn-wave" type="button" id="chk" style="width:100%;margin-top:18px">Төлбөр шалгах</button>' +
            '<p class="demo c" id="poll">Төлбөр орохыг автоматаар шалгаж байна…</p>' +
          '</div>' +
          '<div id="pB"' + (o.status === 'review' ? '' : ' hidden') + '>' +
            '<dl class="bank"><div><dt>Банк</dt><dd>Хаан банк</dd></div><div><dt>Данс</dt><dd class="num">5000 000 000 <span class="mut">(жишээ)</span></dd></div><div><dt>Хүлээн авагч</dt><dd>Бум кино</dd></div><div><dt>Дүн</dt><dd>' + money(o.price) + '</dd></div><div><dt>Гүйлгээний утга</dt><dd><b class="code">' + esc(o.code) + '</b> <button type="button" class="link" id="cpy">Хуулах</button></dd></div></dl>' +
            (o.status === 'review' ? '<div class="st-box"><span class="st review">Шалгаж байна</span> Таны шилжүүлгийг админ шалгаад эрхийг нээнэ. Нээгдмэгц энд мэдэгдэл гарна.</div>'
              : '<button class="btn btn-wave" type="button" id="sent" style="width:100%;margin-top:16px">Шилжүүлэг хийсэн</button>') +
            '<p class="demo">Демо: админ хэсгээс энэ захиалгыг «Батлах» дарахад эрх нээгдэнэ.</p>' +
          '</div>' +
        '</div>' +
      '</div></section>';
  }
  function paidHTML(o) {
    var watchable = o.kind === 'rent';
    return '<section class="wrap"><div class="ok paid"><div class="ring">' + ICON.check + '</div><h1>Төлбөр орлоо</h1>' +
      '<p class="lede" style="margin:12px auto 0">' + esc(o.title) + ' · ' + (watchable ? dt(o.until, true) + ' хүртэл нээлттэй' : dt(o.until) + ' хүртэл идэвхтэй') + '</p>' +
      '<div class="btns">' + (watchable ? '<a class="btn btn-wave" href="#/watch/' + o.ref + '">' + ICON.play + 'Одоо үзэх</a>' : '<a class="btn btn-wave" href="' + (plan(o.ref).kind === 'adult' ? '#/18' : '#/movies') + '">Кино сонгох</a>') +
      '<a class="btn btn-line" href="#/my">Миний захиалга</a></div>' +
      ('Notification' in window && Notification.permission !== 'granted' && !S.get('pushAsked', false) ?
        '<div class="pushask"><span class="bi">' + ICON.bell + '</span><div><b>Шинэ кино нэмэгдэхэд мэдэгдэл авах уу?</b><div class="mut" style="font-size:14px">Утас, компьютер дээр тань мэдэгдэл ирнэ.</div></div><button class="btn btn-line btn-sm" type="button" id="pushYes">Тийм</button></div>' : '') +
      '</div></section>';
  }
  function bindPay(code) {
    var o = orderBy(code); if (!o) return;
    var py = $('#pushYes'); if (py) py.addEventListener('click', function () { S.set('pushAsked', true); askPush(); });
    if (o.status === 'paid') return;
    var tQ = $('#tQ'), tB = $('#tB');
    function tab(q) { tQ.setAttribute('aria-selected', String(q)); tB.setAttribute('aria-selected', String(!q)); $('#pQ').hidden = !q; $('#pB').hidden = q; }
    tQ.addEventListener('click', function () { tab(true); }); tB.addEventListener('click', function () { tab(false); });
    $$('.bk').forEach(function (b) { b.addEventListener('click', function () { toast('Утсан дээр ' + b.textContent + ' апп нээгдэнэ (демо)'); }); });
    var c = $('#chk');
    if (c) c.addEventListener('click', function () {
      c.disabled = true; c.textContent = 'Шалгаж байна…';
      setTimeout(function () { markPaid(o, 'qpay'); render(); window.scrollTo(0, 0); }, 900);
    });
    var cp = $('#cpy'); if (cp) cp.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(o.code).then(function () { toast('Код хуулагдлаа'); }); });
    var sn = $('#sent'); if (sn) sn.addEventListener('click', function () { o.status = 'review'; o.method = 'bank'; saveOrder(o); toast('Хүлээн авлаа — админ шалгана'); render(); });
    // бодит сайтад: 4 секунд тутам QPay-ээс шалгана
    var t = setInterval(function () { var cur = orderBy(code); if (cur && cur.status === 'paid') { render(); window.scrollTo(0, 0); } }, 4000); timers.push(t);
  }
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
  function askPush() {
    if (!('Notification' in window)) { toast('Энэ хөтөч мэдэгдэл дэмжихгүй. iPhone дээр «Add to Home Screen» хийсний дараа ажиллана.'); return; }
    Notification.requestPermission().then(function (p) {
      S.set('push', p === 'granted');
      if (p === 'granted') { try { new Notification('Бум кино', { body: 'Мэдэгдэл асаалаа. Шинэ кино нэмэгдэхэд танд хэлнэ.', icon: 'img/logo.svg' }); } catch (e) {} toast('Мэдэгдэл асаалаа'); }
      else toast('Мэдэгдэл зөвшөөрөгдсөнгүй — хөтчийн тохиргооноос асаана.');
      if ($('#pushTg')) $('#pushTg').checked = p === 'granted';
    });
  }

  /* ---------- үзэх ---------- */
  function watch(id) {
    var m = byId(id), u = user();
    if (!m || m.hidden) return movie(id);
    if (m.adult && !ageOk()) return gateHTML('#/watch/' + id);
    if (!u) { setTimeout(function () { toast('Эхлээд нэвтэрнэ үү'); go('#/login?next=/watch/' + id); }, 0); return ''; }
    var a = access(m);
    if (!a) { setTimeout(function () { toast('Энэ киног үзэх эрх алга — түрээслэх эсвэл багц авна уу'); go('#/m/' + id); }, 0); return ''; }
    var mark = (u.phone || u.email) + ' · ' + u.id;
    return '<section class="wrap" style="padding-top:16px">' +
      '<div class="player" id="pl" tabindex="-1">' +
        '<video id="vid" src="' + VIDEO + '" controls playsinline preload="metadata" poster="' + (m.banner ? 'img/' + m.banner + '.webp' : poster(m)) + '" controlslist="nodownload noplaybackrate nofullscreen" disablepictureinpicture></video>' +
        '<div class="wbrand" aria-hidden="true"><img src="img/logo.svg" alt=""><span class="wm"><b>Бум</b><span>кино</span></span></div>' +
        '<span class="wmk" aria-hidden="true">' + esc(mark) + '</span><span class="wmk b" aria-hidden="true">' + esc(mark) + '</span>' +
        '<button class="fsb" type="button" id="fsb" aria-label="Бүтэн дэлгэц">' + ICON.fs + '</button>' +
      '</div>' +
      '<p class="fallback"><a href="' + VIDEO + '" target="_blank" rel="noopener">Видео харагдахгүй байна уу? <b>Тусдаа цонхонд нээх ↗</b></a></p>' +
      '<div class="wt"><div><h1>' + esc(m.t) + '</h1><div class="meta" style="margin-top:8px"><span>' + esc(m.g) + '</span><span>' + m.d + '</span></div></div>' +
        '<div><div class="mut" style="font-size:14px">' + (a.type === 'rent' ? 'Түрээс дуусахад' : 'Багц дуусахад') + '</div><div class="cd" data-until="' + a.until + '">' + left(a.until - Date.now()) + '</div></div></div>' +
      '<p class="demo">Демо бичлэг. Бодит сайтад кино Bunny Stream-ээр, хугацаатай токен хамгаалалттай тоглоно. Нэг бүртгэлээр 2 төхөөрөмж дээр зэрэг үзнэ. Товчлуур: Space — тоглуулах, F — бүтэн дэлгэц, ← → — 10 секунд.</p>' +
    '</section>';
  }
  function bindWatch(id) {
    var pl = $('#pl'); if (!pl) return;
    var v = $('#vid');
    function fs() {
      var d = document, inFs = d.fullscreenElement || d.webkitFullscreenElement;
      if (inFs) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
      if (pl.classList.contains('fs')) { pl.classList.remove('fs'); return; }
      var req = pl.requestFullscreen || pl.webkitRequestFullscreen;
      if (req) { try { var r = req.call(pl); if (r && r.catch) r.catch(function () { pl.classList.add('fs'); }); } catch (e) { pl.classList.add('fs'); } }
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
      else pl.classList.add('fs');
    }
    $('#fsb').addEventListener('click', fs);
    pl.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    var prog = S.get('prog', {}), saved = prog[id];
    v.addEventListener('loadedmetadata', function () {
      if (saved && saved.t > 3 && saved.t < v.duration - 2) { v.currentTime = saved.t; toast('Зогсоосон газраасаа үргэлжлүүлж байна'); }
    });
    var lastSave = 0;
    function save(force) {
      if (!v.duration) return;
      if (!force && Date.now() - lastSave < 2000) return; lastSave = Date.now();
      var pr = S.get('prog', {});
      if (v.ended || v.currentTime > v.duration - 1) delete pr[id]; else pr[id] = { t: v.currentTime, d: v.duration };
      S.set('prog', pr);
    }
    v.addEventListener('timeupdate', function () { save(false); });
    v.addEventListener('pause', function () { save(true); });
    v.addEventListener('ended', function () { save(true); });
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    keyH = function (e) {
      if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); if (v.paused) v.play(); else v.pause(); }
      else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); fs(); }
      else if (e.key === 'ArrowRight') { v.currentTime = Math.min(v.duration || 0, v.currentTime + 10); }
      else if (e.key === 'ArrowLeft') { v.currentTime = Math.max(0, v.currentTime - 10); }
    };
    document.addEventListener('keydown', keyH);
  }
  var keyH = null;

  /* ---------- миний ---------- */
  function my() {
    var u = user();
    if (!u) return '<section class="wrap auth"><h1>Миний</h1><p class="lede" style="margin-top:12px">Түрээсэлсэн кино, багц, захиалгаа харахын тулд нэвтэрнэ үү.</p><a class="btn btn-wave" href="#/login?next=/my">Нэвтрэх</a></section>';
    var now = Date.now(), r = S.get('rent', {}), p = S.get('plans', {});
    var items = [];
    if (p.vip > now) items.push('<li><img src="img/logo.svg" alt="" class="lg"><div><div class="t">VIP багц</div><div class="s">Бүх кино · ' + dt(p.vip) + ' хүртэл</div></div><span class="cd" data-until="' + p.vip + '">' + left(p.vip - now) + '</span></li>');
    if (p.adult > now) items.push('<li><img src="img/logo.svg" alt="" class="lg"><div><div class="t" style="color:var(--velvet)">18+ багц</div><div class="s">' + dt(p.adult) + ' хүртэл</div></div><span class="cd" data-until="' + p.adult + '">' + left(p.adult - now) + '</span></li>');
    Object.keys(r).forEach(function (k) {
      var m = byId(+k); if (!m || r[k] <= now) return;
      items.push('<li><img src="' + poster(m) + '" alt=""><div><a class="t" href="#/watch/' + m.id + '">' + esc(m.t) + '</a><div class="s">Түрээс · ' + (progOf(m) ? progOf(m) + '% үзсэн' : '48 цаг') + '</div></div><span class="cd" data-until="' + r[k] + '">' + left(r[k] - now) + '</span></li>');
    });
    var mine = orders().filter(function (o) { return o.uid === u.id; });
    var paidN = mine.filter(function (o) { return o.status === 'paid'; }).length;
    var watched = Object.keys(S.get('prog', {})).length;
    return '<section class="wrap ph1"><h1>Миний</h1>' +
      '<div class="prof"><div class="ava">' + esc((u.phone || u.email).slice(0, 1).toUpperCase()) + '</div><div style="min-width:0"><div style="font-weight:700;font-size:18px">' + esc(u.phone || u.email) + '</div><div class="id">ID ' + esc(u.id) + '</div></div>' +
        '<button class="btn btn-line btn-sm" type="button" id="out" style="margin-left:auto">Гарах</button></div>' +
      '<div class="stats"><div><b>' + items.length + '</b><span>Идэвхтэй эрх</span></div><div><b>' + paidN + '</b><span>Төлсөн захиалга</span></div><div><b>' + watched + '</b><span>Үзэж буй кино</span></div><div><b>1/2</b><span>Төхөөрөмж</span></div></div>' +
      '<h2 style="margin-top:40px">Идэвхтэй эрх</h2>' +
      (items.length ? '<ul class="acc">' + items.join('') + '</ul>' : '<p class="empty">Одоогоор идэвхтэй эрх алга. <a class="link" href="#/movies">Кино сонгох</a></p>') +
      '<h2 style="margin-top:40px">Захиалгууд</h2>' +
      (mine.length ? '<ul class="olist">' + mine.map(function (o) {
        return '<li><div><b class="code">' + esc(o.code) + '</b> · ' + esc(o.title) + '<div class="s">' + dt(o.at, true) + ' · ' + money(o.price) + (o.method === 'bank' ? ' · Дансаар' : ' · QPay') + '</div></div>' +
          '<span class="st ' + o.status + '">' + stLabel(o.status) + '</span>' + (o.status === 'pending' ? '<a class="link" href="#/pay/' + encodeURIComponent(o.code) + '">Төлөх</a>' : '') + '</li>';
      }).join('') + '</ul>' : '<p class="empty">Захиалга алга.</p>') +
      '<h2 style="margin-top:40px">Тохиргоо</h2>' +
      '<label class="swrow"><span><b>Шинэ киноны мэдэгдэл</b><span class="s">Шинэ кино нэмэгдэхэд утас, компьютерт мэдэгдэл ирнэ</span></span><input type="checkbox" class="sw" id="pushTg"' + (S.get('push', false) ? ' checked' : '') + '></label>' +
      '</section>';
  }
  function bindMy() {
    var o = $('#out');
    if (o) o.addEventListener('click', function () { S.del('user'); toast('Гарлаа'); render(); });
    var pt = $('#pushTg');
    if (pt) pt.addEventListener('change', function () { if (pt.checked) askPush(); else { S.set('push', false); toast('Мэдэгдэл унтраалаа'); } });
  }

  /* ---------- админ (демо) ---------- */
  function adminPage(q) {
    var tab = q.t || 'orders';
    var ol = orders(), paid = ol.filter(function (o) { return o.status === 'paid'; });
    var rev = paid.reduce(function (s, o) { return s + o.price; }, 0);
    var review = ol.filter(function (o) { return o.status === 'review'; }).length;
    var tabs = [['orders', 'Захиалга' + (review ? ' (' + review + ')' : '')], ['movies', 'Кино'], ['plans', 'Багц'], ['users', 'Хэрэглэгч'], ['settings', 'Тохиргоо']];
    var body = '';
    if (tab === 'orders') {
      var page = Math.max(1, +(q.p || 1)), per = 10, pages = Math.max(1, Math.ceil(ol.length / per));
      var slice = ol.slice((page - 1) * per, page * per);
      body = (ol.length ? '<div class="tblwrap"><table class="tbl"><thead><tr><th>Код</th><th>Хэрэглэгч</th><th>Юу</th><th class="r">Дүн</th><th>Арга</th><th>Огноо</th><th>Төлөв</th><th></th></tr></thead><tbody>' +
        slice.map(function (o) {
          return '<tr><td><b class="code">' + esc(o.code) + '</b></td><td>' + esc(o.who) + '</td><td>' + esc(o.title) + '</td><td class="r num">' + money(o.price) + '</td><td>' + (o.method === 'bank' ? 'Данс' : 'QPay') + '</td><td>' + dt(o.at, true) + '</td>' +
            '<td><span class="st ' + o.status + '">' + stLabel(o.status) + '</span></td><td class="act">' +
            (o.status === 'review' || o.status === 'pending' ? '<button class="btn btn-wave btn-xs" type="button" data-ok="' + esc(o.code) + '">Батлах</button><button class="btn btn-line btn-xs" type="button" data-no="' + esc(o.code) + '">Цуцлах</button>' : '') + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        (pages > 1 ? '<div class="pager">' + Array.apply(null, { length: pages }).map(function (_, i) { return '<a href="#/admin?t=orders&p=' + (i + 1) + '"' + (i + 1 === page ? ' aria-current="page"' : '') + '>' + (i + 1) + '</a>'; }).join('') + '</div>' : '')
        : '<p class="empty">Захиалга алга. Сайт дээр кино түрээслэх эсвэл багц сонгоход энд гарна.</p>');
    } else if (tab === 'movies') {
      body = '<p class="mut" style="margin-bottom:14px">Үнэ, онцлох баннер, 18+ ангилал, нуух/харуулахыг энд өөрчилнө. Өөрчлөлт сайт дээр шууд харагдана.</p><div class="tblwrap"><table class="tbl"><thead><tr><th></th><th>Кино</th><th>Төрөл</th><th>Үнэ (₮)</th><th>Онцлох</th><th>18+</th><th>Харагдах</th></tr></thead><tbody>' +
        all().map(function (m) {
          return '<tr><td><img class="thumb" src="' + poster(m) + '" alt=""></td><td><b>' + esc(m.t) + '</b></td><td>' + esc(m.g) + '</td>' +
            '<td><input class="inp sm num" type="number" min="0" step="100" value="' + m.p + '" data-mp="' + m.id + '" aria-label="' + esc(m.t) + ' үнэ"></td>' +
            '<td><input type="checkbox" class="sw" data-mf="' + m.id + '"' + (m.feat ? ' checked' : '') + (m.adult ? ' disabled' : '') + ' aria-label="Онцлох"></td>' +
            '<td><input type="checkbox" class="sw v" data-ma="' + m.id + '"' + (m.adult ? ' checked' : '') + ' aria-label="18+"></td>' +
            '<td><input type="checkbox" class="sw" data-mv="' + m.id + '"' + (m.hidden ? '' : ' checked') + ' aria-label="Харагдах"></td></tr>';
        }).join('') + '</tbody></table></div>';
    } else if (tab === 'plans') {
      body = '<div class="tblwrap"><table class="tbl"><thead><tr><th>Багц</th><th>Төрөл</th><th>Хоног</th><th>Үнэ (₮)</th></tr></thead><tbody>' +
        plans().map(function (p) {
          return '<tr><td><b>' + esc(p.name) + '</b></td><td>' + (p.kind === 'adult' ? '<span class="mark18">18+</span>' : 'VIP') + '</td><td class="num">' + p.days + '</td>' +
            '<td><input class="inp sm num" type="number" min="0" step="100" value="' + p.price + '" data-pp="' + p.id + '" aria-label="' + esc(p.name) + ' үнэ"></td></tr>';
        }).join('') + '</tbody></table></div><p class="demo">Нэг киноны үнийг «Кино» таб дээр тус бүрд нь тохируулна.</p>';
    } else if (tab === 'users') {
      var us = S.get('users', {}), keys = Object.keys(us);
      body = keys.length ? '<ul class="ulist">' + keys.map(function (ph) {
        var x = us[ph];
        return '<li><div class="uh"><div><b>' + esc(ph) + '</b> <span class="mut">ID ' + esc(x.id) + '</span><div class="s">Бүртгүүлсэн ' + dt(x.at || Date.now()) + (x.pin ? ' · PIN-тэй' : ' · PIN-гүй') + '</div></div>' +
          '<button class="btn btn-line btn-xs" type="button" data-open="' + esc(ph) + '">+ Эрх / VIP олгох</button></div>' +
          '<div class="grant" id="g' + esc(ph) + '" hidden><select class="inp sm" aria-label="Багц сонгох">' + plans().map(function (p) { return '<option value="' + p.id + '">' + (p.kind === 'adult' ? '18+ ' : 'VIP ') + esc(p.name) + '</option>'; }).join('') + '</select>' +
          '<button class="btn btn-wave btn-xs" type="button" data-grant="' + esc(ph) + '">Олгох</button></div></li>';
      }).join('') + '</ul><p class="demo">Эрх олгох хэсэг товч дарахад л нээгдэнэ — олон хэрэглэгчтэй үед хуудас гацахгүй.</p>' : '<p class="empty">Утсаар нэвтэрсэн хэрэглэгч алга.</p>';
    } else if (tab === 'settings') {
      var ov = over();
      body = '<div class="setg"><label class="swrow"><span><b>Засварын горим</b><span class="s">Асаавал хэрэглэгчдэд «Түр засвартай» хуудас харагдана, админ хэсэг ажилласаар</span></span><input type="checkbox" class="sw" id="maint"' + (ov.maint ? ' checked' : '') + '></label>' +
        '<div class="swrow"><span><b>Демо өгөгдөл цэвэрлэх</b><span class="s">Захиалга, хэрэглэгч, эрх, өөрчлөлтийг бүгдийг арилгана</span></span><button class="btn btn-line btn-sm" type="button" id="wipe">Цэвэрлэх</button></div></div>';
    }
    return '<section class="wrap ph1 adm"><div class="adm-h"><h1>Админ</h1><span class="pill">Демо</span></div>' +
      '<p class="mut" style="margin-top:8px">Бодит сайтад зөвхөн админ эрхтэй хүн орно. Энд хийсэн өөрчлөлт зөвхөн энэ хөтөч дээр хадгалагдана.</p>' +
      '<div class="kpis"><div><span>Орлого (баталгаажсан)</span><b>' + money(rev) + '</b></div><div><span>Захиалга</span><b>' + ol.length + '</b></div><div><span>Шалгах</span><b>' + review + '</b></div><div><span>Хэрэглэгч</span><b>' + Object.keys(S.get('users', {})).length + '</b></div></div>' +
      '<nav class="adm-tabs" aria-label="Админ цэс">' + tabs.map(function (t) { return '<a href="#/admin?t=' + t[0] + '"' + (t[0] === tab ? ' aria-current="page"' : '') + '>' + t[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="adm-body">' + body + '</div></section>';
  }
  function bindAdmin(q) {
    $$('[data-ok]').forEach(function (b) { b.addEventListener('click', function () { var o = orderBy(b.dataset.ok); markPaid(o, 'admin'); toast(o.code + ' батлагдлаа — эрх нээгдэв'); render(); }); });
    $$('[data-no]').forEach(function (b) { b.addEventListener('click', function () { var o = orderBy(b.dataset.no); o.status = 'cancel'; saveOrder(o); toast(o.code + ' цуцлагдлаа'); render(); }); });
    function mset(id, k, v) { setOver(function (o) { o.movies[id] = Object.assign(o.movies[id] || {}, (function () { var x = {}; x[k] = v; return x; })()); }); toast('Хадгалагдлаа'); }
    $$('[data-mp]').forEach(function (i) { i.addEventListener('change', function () { var v = Math.max(0, Math.round(+i.value || 0)); mset(+i.dataset.mp, 'p', v); }); });
    $$('[data-mf]').forEach(function (i) { i.addEventListener('change', function () { mset(+i.dataset.mf, 'feat', i.checked); }); });
    $$('[data-ma]').forEach(function (i) { i.addEventListener('change', function () { mset(+i.dataset.ma, 'adult', i.checked); if (i.checked) mset(+i.dataset.ma, 'feat', false); render(); }); });
    $$('[data-mv]').forEach(function (i) { i.addEventListener('change', function () { mset(+i.dataset.mv, 'hidden', !i.checked); }); });
    $$('[data-pp]').forEach(function (i) { i.addEventListener('change', function () { var id = i.dataset.pp, v = Math.max(0, Math.round(+i.value || 0)); setOver(function (o) { o.plans[id] = Object.assign(o.plans[id] || {}, { price: v }); }); toast('Хадгалагдлаа'); }); });
    $$('[data-open]').forEach(function (b) { b.addEventListener('click', function () { var g = document.getElementById('g' + b.dataset.open); g.hidden = !g.hidden; }); });
    $$('[data-grant]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ph = b.dataset.grant, sel = b.parentNode.querySelector('select'), p = plan(sel.value), us = S.get('users', {})[ph];
        var o = { code: 'БК-' + Math.floor(1000 + Math.random() * 9000), kind: 'plan', ref: p.id, title: (p.kind === 'adult' ? '18+ багц · ' : 'VIP багц · ') + p.name, price: 0, status: 'pending', method: 'admin', at: Date.now(), who: ph, uid: us.id };
        saveOrder(o); markPaid(o, 'admin'); toast(ph + ' хэрэглэгчид ' + o.title + ' олголоо'); render();
      });
    });
    var ps = $('#promoSave'); if (ps) ps.addEventListener('click', function () { var v = $('#promoTxt').value.trim(); setOver(function (o) { o.promo = v; }); promoBar(); toast('Хадгалагдлаа'); });
    var mt = $('#maint'); if (mt) mt.addEventListener('change', function () { setOver(function (o) { o.maint = mt.checked; }); toast(mt.checked ? 'Засварын горим асаалаа' : 'Засварын горим унтраалаа'); });
    var wp = $('#wipe');
    if (wp) wp.addEventListener('click', function () {
      openDlg('<button class="x" type="button" data-close aria-label="Хаах">' + ICON.x + '</button><h3 id="dlgT">Демо өгөгдөл цэвэрлэх үү?</h3><p class="mut" style="margin-top:10px">Захиалга, хэрэглэгч, эрх, админ өөрчлөлт бүгд арилна. Буцаах боломжгүй.</p>' +
        '<div class="buy"><button class="btn btn-wave" type="button" id="wipeYes">Тийм, цэвэрлэ</button><button class="btn btn-line" type="button" data-close>Болих</button></div>');
      $('#wipeYes').addEventListener('click', function () {
        ['user', 'users', 'orders', 'rent', 'plans', 'over', 'prog', 'notices', 'age', 'promoSeen', 'smsUntil', 'smsFor', 'lastPhone', 'push', 'pushAsked', 'iabHide'].forEach(function (k) { S.del(k); });
        closeDlg(); toast('Цэвэрлэгдлээ'); promoBar(); go('#/');
      });
    });
  }
  function maintPage() {
    return '<section class="wrap"><div class="gate"><img src="img/logo.svg" alt="" width="88" height="88" style="margin:0 auto"><h1 style="margin-top:20px">Түр засвартай байна</h1>' +
      '<p class="lede" style="margin-left:auto;margin-right:auto">Сайтыг сайжруулж байна. Удахгүй эргэн нээгдэнэ. Түрээсийн хугацаа тань засварын хугацаанд хасагдахгүй.</p>' +
      '<div class="btns"><a class="btn btn-line" href="' + FB + '" target="_blank" rel="noopener">Фэйсбүүк пэйж ↗</a><a class="btn btn-line" href="#/admin?t=settings">Админ (демо)</a></div></div></section>';
  }

  /* ---------- дээд зурвас, мэдэгдэл, FB хөтөч ---------- */
  function defaultPromo() { return 'VIP багц ' + money(minVip()) + '-өөс — бүх киног хязгааргүй үз'; }
  function promoBar(path) {
    var el = $('#promo'); if (!el) return;
    var hide = /^\/(admin|watch|pay|login)/.test(path || '') || over().maint;
    el.hidden = hide; if (hide) return;
    el.innerHTML = '<span>' + esc(over().promo || defaultPromo()) + ' →</span>';
  }
  function noticesHTML() {
    var n = user() ? S.get('notices', []) : [];
    if (!n.length) return '';
    return '<div class="wrap"><div class="notice" role="status"><span class="bi">' + ICON.bell + '</span><div><b>Төлбөр баталгаажлаа</b><div>' + n.map(function (x) { return esc(x.text); }).join('<br>') + '</div></div>' +
      '<button class="x" type="button" id="ntClose" aria-label="Мэдэгдэл хаах">' + ICON.x + '</button></div></div>';
  }
  function iabHTML() {
    if (!inApp() || S.get('iabHide', false)) return '';
    return '<div class="wrap"><div class="notice iab" role="note"><div><b>Фэйсбүүкийн дотор нээгдсэн байна</b><div>Нэвтрэх, төлбөр төлөхөд асуудал гарч болзошгүй. Баруун дээд буланд <b>•••</b> дарж <b>«Browser дээр нээх»</b>-ийг сонгоно уу.</div>' +
      '<button class="link" type="button" id="iabCopy" style="margin-top:8px">Линк хуулах</button></div><button class="x" type="button" id="iabClose" aria-label="Хаах">' + ICON.x + '</button></div></div>';
  }
  function bindTopNotes() {
    var c = $('#ntClose'); if (c) c.addEventListener('click', function () { S.set('notices', []); c.closest('.wrap').remove(); });
    var ic = $('#iabCopy'); if (ic) ic.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { toast('Линк хуулагдлаа — Chrome эсвэл Safari-д буулгана уу'); }); else toast(location.href); });
    var ix = $('#iabClose'); if (ix) ix.addEventListener('click', function () { S.set('iabHide', true); ix.closest('.wrap').remove(); });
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
    var vb = $('#vipb'), vu = S.get('plans', {}).vip || 0, now = Date.now();
    if (vb) {
      if (user() && vu > now) { vb.classList.add('on'); vb.href = '#/my'; $('#vipt').innerHTML = 'VIP<span class="hide-s"> · ' + Math.ceil((vu - now) / 864e5) + ' хоног</span>'; vb.setAttribute('aria-label', 'VIP идэвхтэй'); }
      else { vb.classList.remove('on'); vb.href = '#/packages'; $('#vipt').innerHTML = 'VIP<span class="hide-s"> болох</span>'; vb.removeAttribute('aria-label'); }
    }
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
    timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = []; clearInterval(carTimer);
    if (keyH) { document.removeEventListener('keydown', keyH); keyH = null; }
    var r = parse(), p = r.path, app = $('#app'), key = '', html, bind = function () {}, mm, title = 'Бум кино';
    document.body.classList.toggle('promo-mode', p === '/promo');
    if (over().maint && !/^\/admin/.test(p)) { html = maintPage(); title = 'Түр засвартай — Бум кино'; }
    else if (p === '/' || p === '/promo') { html = home(p === '/promo'); bind = bindHome; key = 'home'; title = 'Бум кино — Чанартай киног манайхаас'; }
    else if (p === '/movies') { html = movies(r.q); bind = function () { bindMovies(r.q); }; key = 'movies'; title = 'Кинонууд — Бум кино'; }
    else if (p === '/new') { html = newPage(); key = 'new'; title = 'Шинэ — Бум кино'; }
    else if ((mm = p.match(/^\/m\/(\d+)$/))) { var id = +mm[1], mv = byId(id); html = movie(id); bind = function () { bindMovie(id); bindGate(); }; key = mv && mv.adult ? 'adult' : 'movies'; title = (mv ? mv.t : 'Кино') + ' — Бум кино'; }
    else if (p === '/packages') { html = packages(); bind = bindPlans; key = 'packages'; title = 'Багц — Бум кино'; }
    else if (p === '/18') { html = adult(); bind = function () { bindGate(); bindPlans(); }; key = 'adult'; title = '18+ — Бум кино'; }
    else if (p === '/login') { html = login(r.q); bind = function () { bindLogin(r.q); }; key = 'my'; title = 'Нэвтрэх — Бум кино'; }
    else if (p === '/my') { html = my(); bind = bindMy; key = 'my'; title = 'Миний — Бум кино'; }
    else if (p === '/help') { html = help(); title = 'Тусламж — Бум кино'; }
    else if ((mm = p.match(/^\/pay\/(.+)$/))) { var code = decodeURIComponent(mm[1]); html = payPage(code); bind = function () { bindPay(code); }; key = 'my'; title = 'Төлбөр — Бум кино'; }
    else if ((mm = p.match(/^\/watch\/(\d+)$/))) { var w = +mm[1]; html = watch(w); bind = function () { bindWatch(w); bindGate(); }; key = 'movies'; title = 'Үзэх — Бум кино'; }
    else if (p === '/admin') { html = adminPage(r.q); bind = function () { bindAdmin(r.q); }; title = 'Админ — Бум кино'; }
    else { html = '<section class="wrap ph1"><h1>Хуудас олдсонгүй</h1><p class="lede"><a class="link" href="#/">Нүүр хуудас руу</a></p></section>'; }
    if (dlg.open) closeDlg();
    hdrRefresh(); promoBar(p); document.title = title;
    app.innerHTML = iabHTML() + (/^\/(admin|watch)/.test(p) ? '' : noticesHTML()) + html; bind(); bindTopNotes();
    $$('[data-r]').forEach(function (a) { if (a.dataset.r === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (p !== last) { window.scrollTo(0, 0); if (last) app.focus({ preventScroll: true }); }
    last = p;
    timers.push(setInterval(tick, 1000));
  }
  window.addEventListener('hashchange', render);
  window.addEventListener('storage', function (e) { if (e.key && e.key.indexOf('bk_') === 0 && !/^\/(watch|login)/.test(parse().path)) render(); });

  /* ---------- нээх үеийн splash ---------- */
  var sp = $('#splash');
  if (sp) {
    var seen = false; try { seen = sessionStorage.getItem('bk_splash') === '1'; sessionStorage.setItem('bk_splash', '1'); } catch (e) {}
    if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) sp.remove();
    else setTimeout(function () { sp.classList.add('out'); setTimeout(function () { sp.remove(); }, 450); }, 1100);
  }
  render();
})();
