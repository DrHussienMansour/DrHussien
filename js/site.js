/* Site behaviour: schedules, status, menu, animations, FAQ, booking form. */
(function () {
  var C = window.CLINIC, B = C.branches, DAYS = C.daysAr;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fmt = function (h) { var s = h >= 12 ? 'م' : 'ص', x = h % 12; if (x === 0) x = 12; return x + ' ' + s; };

  /* ---------- Cairo time ---------- */
  function cairoNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: map[o.weekday], mins: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) { var d = new Date(); return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() }; }
  }

  function status(k, n) {
    var b = B[k];
    if (b.days.indexOf(n.day) > -1) {
      if (n.mins >= b.from * 60 && n.mins < b.to * 60) return { t: 'مفتوحة الآن', c: 'open' };
      if (n.mins < b.from * 60) return { t: 'تفتح اليوم ' + fmt(b.from), c: 'today' };
    }
    for (var i = 1; i <= 7; i++) {
      var d = (n.day + i) % 7;
      if (b.days.indexOf(d) > -1) return { t: i === 1 ? 'تفتح غدًا' : 'تفتح ' + DAYS[d], c: 'closed' };
    }
    return { t: 'مغلقة', c: 'closed' };
  }

  /* ---------- Render branch cards ---------- */
  $$('[data-render="branches"]').forEach(function (box) {
    var i = 0;
    box.innerHTML = Object.keys(B).map(function (k) {
      var b = B[k], d = ['', ' reveal-d1', ' reveal-d2'][i++ % 3];
      return '<article class="reveal' + d + ' card-hover bg-white rounded-3xl border border-slate-100 shadow-card overflow-hidden flex flex-col" data-branch="' + k + '">' +
        '<div class="bg-gradient-to-l ' + b.grad + ' p-6 text-white"><div class="flex items-center justify-between mb-2"><h3 class="text-xl font-black">' + b.title + '</h3><span class="status-badge text-xs font-bold px-3 py-1 rounded-full bg-white/15">...</span></div><p class="text-white/80 text-sm">' + b.sub + '</p></div>' +
        '<div class="p-6 flex-1 flex flex-col gap-4">' +
          '<p class="flex items-start gap-3 text-sm text-slate-700"><i class="fa-solid fa-location-dot text-medical-secondary mt-1"></i><span>' + b.address + '</span></p>' +
          '<p class="flex items-start gap-3 text-sm text-slate-700"><i class="fa-solid fa-clock text-medical-secondary mt-1"></i><span><strong>' + b.daysText + '</strong><br>' + b.hoursText + '</span></p>' +
          '<div class="flex gap-2 mt-auto pt-2">' +
            '<a href="' + b.map + '" target="_blank" rel="noopener" class="flex-1 text-center bg-medical-light text-medical-primary hover:bg-medical-primary hover:text-white font-bold text-sm py-3 rounded-xl transition-colors"><i class="fa-solid fa-diamond-turn-right ml-1.5"></i>الاتجاهات</a>' +
            '<a href="booking.html?branch=' + k + '" class="flex-1 text-center bg-whatsapp hover:bg-whatsapp-dark text-white font-bold text-sm py-3 rounded-xl transition-colors"><i class="fa-brands fa-whatsapp ml-1.5"></i>احجز</a>' +
          '</div></div></article>';
    }).join('');
  });

  /* ---------- Weekly table ---------- */
  var wb = $('#week-body');
  if (wb) {
    wb.innerHTML = Object.keys(B).map(function (k) {
      var b = B[k];
      return '<tr class="border-t border-slate-100"><td class="py-3 text-right font-bold text-slate-800">' + b.name + '</td>' +
        C.weekOrder.map(function (d) {
          return b.days.indexOf(d) > -1
            ? '<td><span class="inline-block bg-medical-light text-medical-primary font-bold text-xs px-2.5 py-1 rounded-lg">' + fmt(b.from) + ' - ' + fmt(b.to) + '</span></td>'
            : '<td class="text-slate-300">—</td>';
        }).join('') + '</tr>';
    }).join('');
  }

  /* ---------- Live status ---------- */
  function renderStatus() {
    var n = cairoNow();
    $$('[data-branch]').forEach(function (card) {
      var s = status(card.dataset.branch, n), el = $('.status-badge', card);
      if (!el) return;
      el.textContent = s.t;
      el.className = 'status-badge text-xs font-bold px-3 py-1 rounded-full ' + (s.c === 'open' ? 'bg-green-400 text-green-950' : s.c === 'today' ? 'bg-amber-300 text-amber-950' : 'bg-white/15 text-white');
    });
    var tt = $('#today-text');
    if (tt) {
      var list = [];
      Object.keys(B).forEach(function (k) {
        var b = B[k];
        if (b.days.indexOf(n.day) > -1) list.push('<span class="text-medical-primary">' + b.name + '</span> من ' + fmt(b.from) + ' حتى ' + fmt(b.to));
      });
      tt.innerHTML = list.length ? DAYS[n.day] + ': ' + list.join(' • ') : DAYS[n.day] + ': لا توجد عيادات اليوم، أقرب موعد غدًا.';
    }
    var tb = $('#topbar-status');
    if (tb) {
      var anyOpen = Object.keys(B).some(function (k) { return status(k, n).c === 'open'; });
      tb.innerHTML = anyOpen
        ? '<i class="fa-solid fa-circle text-green-400 text-[8px] ml-1.5"></i>إحدى العيادات مفتوحة الآن'
        : '<i class="fa-solid fa-circle text-amber-300 text-[8px] ml-1.5"></i>العيادات مغلقة الآن';
    }
  }
  renderStatus(); setInterval(renderStatus, 60000);

  /* ---------- Toast ---------- */
  var tmr;
  function toast(msg, err) {
    var t = $('#toast'); if (!t) return;
    $('#toast-msg').textContent = msg;
    $('#toast-icon').className = 'fa-solid ' + (err ? 'fa-circle-exclamation text-amber-400' : 'fa-circle-check text-medical-secondary') + ' text-lg shrink-0';
    t.classList.remove('hidden'); clearTimeout(tmr);
    tmr = setTimeout(function () { t.classList.add('hidden'); }, 3500);
  }

  /* ---------- Mobile menu ---------- */
  var mb = $('#menu-btn'), mm = $('#mobile-menu');
  if (mb && mm) {
    mb.addEventListener('click', function () {
      var closed = mm.classList.toggle('hidden');
      mb.setAttribute('aria-expanded', String(!closed));
      mb.innerHTML = closed ? '<i class="fa-solid fa-bars text-xl"></i>' : '<i class="fa-solid fa-xmark text-xl"></i>';
    });
  }

  /* ---------- Reveal, counters, progress ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); }

  $$('.count').forEach(function (el) {
    var to = +el.dataset.to, i = 0;
    var t = setInterval(function () { i++; el.textContent = i; if (i >= to) clearInterval(t); }, 260);
  });

  var prog = $('#progress'), top = $('#to-top');
  window.addEventListener('scroll', function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    if (prog && max > 0) prog.style.width = (h.scrollTop / max * 100) + '%';
    if (top) top.classList.toggle('hidden', h.scrollTop < 600);
  }, { passive: true });
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* ---------- FAQ accordion + search ---------- */
  $$('.faq-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var it = b.parentElement, was = it.classList.contains('active');
      $$('.faq-item').forEach(function (x) { x.classList.remove('active'); $('.faq-btn', x).setAttribute('aria-expanded', 'false'); });
      if (!was) { it.classList.add('active'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  var fs = $('#faq-search');
  if (fs) {
    fs.addEventListener('input', function () {
      var q = fs.value.trim(), shown = 0;
      $$('.faq-item').forEach(function (it) {
        var ok = !q || it.textContent.indexOf(q) > -1;
        it.classList.toggle('hidden', !ok); if (ok) shown++;
      });
      var none = $('#faq-none'); if (none) none.classList.toggle('hidden', shown > 0);
    });
  }

  /* ---------- Booking form ---------- */
  var form = $('#booking-form');
  if (form) {
    var fb = $('#f-branch'), fd = $('#f-date'), warn = $('#day-warning');
    var z = function (n) { return String(n).padStart(2, '0'); };
    var now = new Date(); fd.min = now.getFullYear() + '-' + z(now.getMonth() + 1) + '-' + z(now.getDate());
    var dayOf = function (v) { var p = v.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).getDay(); };

    var qs = new URLSearchParams(location.search).get('branch');
    if (qs && B[qs]) fb.value = qs;

    function checkDay() {
      warn.classList.add('hidden');
      if (!fb.value || !fd.value) return true;
      var d = dayOf(fd.value), b = B[fb.value];
      if (b.days.indexOf(d) === -1) {
        warn.innerHTML = '<i class="fa-solid fa-triangle-exclamation ml-1.5"></i>عيادة ' + b.name + ' لا تعمل يوم ' + DAYS[d] + '. أيام العمل: ' + b.days.map(function (x) { return DAYS[x]; }).join(' - ') + '.';
        warn.classList.remove('hidden'); return false;
      }
      return true;
    }
    fb.addEventListener('change', checkDay); fd.addEventListener('change', checkDay);
    checkDay();

    var AR = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9' };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#f-name').value.trim();
      var phone = $('#f-phone').value.replace(/[٠-٩]/g, function (c) { return AR[c]; }).replace(/[\s-]/g, '');
      if (name.length < 3) return toast('من فضلك اكتب الاسم', true);
      if (!/^(\+?20|0)?1[0125][0-9]{8}$/.test(phone)) return toast('رقم الموبايل غير صحيح', true);
      if (!fb.value) return toast('اختر الفرع', true);
      if (!fd.value) return toast('اختر اليوم المفضل', true);
      if (!checkDay()) return toast('اختر يومًا من أيام عمل الفرع', true);
      var p = fd.value.split('-');
      var msg = 'السلام عليكم، أرغب في حجز موعد في عيادة د. حسين منصور\n' +
        'الاسم: ' + name + '\nالموبايل: ' + phone + '\nالفرع: ' + B[fb.value].name +
        '\nاليوم المفضل: ' + DAYS[dayOf(fd.value)] + ' ' + p[2] + '/' + p[1] + '/' + p[0] +
        '\nسبب الزيارة: ' + $('#f-type').value;
      var note = $('#f-note').value.trim(); if (note) msg += '\nملاحظات: ' + note;
      window.open('https://wa.me/' + C.phone + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      toast('تم تجهيز رسالة الحجز، أكمل الإرسال من واتساب');
    });
  }
})();
                                          
