/* Shared header / footer / floating buttons, injected into every page. */
(function () {
  var C = window.CLINIC;
  var page = document.body.getAttribute('data-page') || '';
  var links = [
    ['home', 'index.html', 'الرئيسية'],
    ['about', 'about.html', 'عن الدكتور'],
    ['services', 'services.html', 'الخدمات'],
    ['branches', 'branches.html', 'الفروع والمواعيد'],
    ['faq', 'faq.html', 'الأسئلة الشائعة'],
    ['booking', 'booking.html', 'احجز موعدك']
  ];

  var nav = links.map(function (l) {
    return '<a href="' + l[1] + '" class="nav-link text-slate-700 hover:text-medical-primary font-semibold text-sm transition-colors' + (page === l[0] ? ' active' : '') + '">' + l[2] + '</a>';
  }).join('');
  var mnav = links.map(function (l) {
    return '<a href="' + l[1] + '" class="block px-4 py-2.5 rounded-xl font-semibold ' + (page === l[0] ? 'bg-medical-light text-medical-primary' : 'text-slate-700 hover:bg-medical-bg') + '">' + l[2] + '</a>';
  }).join('');

  var header =
    '<div id="progress"></div>' +
    '<div class="hidden md:block bg-medical-ink text-white/90 text-xs"><div class="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">' +
      '<div class="flex items-center gap-5"><span><i class="fa-solid fa-location-dot text-medical-secondary ml-1.5"></i>الحامول • ٦٩ • غرب تيرة</span><span id="topbar-status" class="font-semibold"></span></div>' +
      '<a href="' + C.facebook + '" target="_blank" rel="noopener" class="hover:text-medical-secondary transition-colors"><i class="fa-brands fa-facebook ml-1.5"></i>تابعنا على فيسبوك</a>' +
    '</div></div>' +
    '<header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between items-center h-20">' +
      '<a href="index.html" class="flex items-center gap-3 group">' +
        '<div class="w-12 h-12 rounded-2xl bg-white border border-slate-200 p-1 shadow-sm group-hover:scale-105 group-hover:border-medical-secondary/50 transition-all shrink-0"><img src="assets/img/logo.png" alt="شعار عيادات دكتور حسين منصور" class="w-full h-full object-contain"></div>' +
        '<div><span class="block text-lg sm:text-xl font-extrabold text-medical-primary leading-tight">عيادات د. حسين منصور</span><span class="block text-[11px] sm:text-xs text-slate-500 font-medium">الباطنة والكبد والجهاز الهضمي والحميات</span></div>' +
      '</a>' +
      '<nav class="hidden lg:flex items-center gap-6" aria-label="التنقل الرئيسي">' + nav + '</nav>' +
      '<div class="hidden sm:flex items-center gap-2.5">' +
        '<a href="tel:+' + C.phone + '" class="bg-medical-bg hover:bg-medical-primary text-medical-primary hover:text-white border border-medical-primary/20 px-4 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2"><i class="fa-solid fa-phone"></i><span dir="ltr">' + C.phoneDisplay + '</span></a>' +
        '<a href="booking.html" class="bg-whatsapp hover:bg-whatsapp-dark text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center gap-2"><i class="fa-brands fa-whatsapp text-lg"></i><span>احجز الآن</span></a>' +
      '</div>' +
      '<button id="menu-btn" aria-label="فتح القائمة" aria-expanded="false" class="lg:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100"><i class="fa-solid fa-bars text-xl"></i></button>' +
    '</div></div>' +
    '<div id="mobile-menu" class="hidden lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-1.5 shadow-lg">' + mnav +
      '<div class="pt-3 grid grid-cols-2 gap-2">' +
        '<a href="https://wa.me/' + C.phone + '" target="_blank" rel="noopener" class="bg-whatsapp text-white py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2"><i class="fa-brands fa-whatsapp text-xl"></i>واتساب</a>' +
        '<a href="tel:+' + C.phone + '" class="bg-medical-primary text-white py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2"><i class="fa-solid fa-phone-volume"></i>اتصل</a>' +
      '</div></div></header>';

  var footer =
    '<footer class="bg-medical-ink text-white pt-16 pb-24 sm:pb-10"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10">' +
      '<div><div class="flex items-center gap-3 mb-4"><div class="w-12 h-12 rounded-2xl bg-white p-1"><img src="assets/img/logo.png" alt="" class="w-full h-full object-contain"></div><div><p class="font-extrabold text-lg">عيادات د. حسين منصور</p><p class="text-xs text-white/60" dir="ltr">Dr. Hussien Mansour - Hepatology &amp; Gastroenterology</p></div></div>' +
        '<p class="text-white/70 text-sm leading-loose">زمالة أمراض الباطنة والكبد والجهاز الهضمي. رعاية متكاملة في الحامول و٦٩ وغرب تيرة.</p>' +
        '<div class="flex gap-3 mt-5">' +
          '<a href="' + C.facebook + '" target="_blank" rel="noopener" aria-label="فيسبوك" class="w-11 h-11 rounded-xl bg-white/10 hover:bg-medical-secondary flex items-center justify-center transition-colors"><i class="fa-brands fa-facebook-f"></i></a>' +
          '<a href="https://wa.me/' + C.phone + '" target="_blank" rel="noopener" aria-label="واتساب" class="w-11 h-11 rounded-xl bg-white/10 hover:bg-whatsapp flex items-center justify-center transition-colors"><i class="fa-brands fa-whatsapp text-lg"></i></a>' +
          '<a href="tel:+' + C.phone + '" aria-label="اتصال" class="w-11 h-11 rounded-xl bg-white/10 hover:bg-medical-primary flex items-center justify-center transition-colors"><i class="fa-solid fa-phone"></i></a>' +
        '</div></div>' +
      '<div><h4 class="font-bold mb-4">روابط سريعة</h4><ul class="space-y-2.5 text-sm text-white/70">' +
        links.map(function (l) { return '<li><a href="' + l[1] + '" class="hover:text-medical-secondary">' + l[2] + '</a></li>'; }).join('') +
      '</ul></div>' +
      '<div><h4 class="font-bold mb-4">تواصل معنا</h4><ul class="space-y-3 text-sm text-white/70">' +
        '<li class="flex gap-3"><i class="fa-solid fa-phone text-medical-secondary mt-1"></i><a href="tel:+' + C.phone + '" dir="ltr" class="hover:text-white">' + C.phoneDisplay + '</a></li>' +
        '<li class="flex gap-3"><i class="fa-solid fa-location-dot text-medical-secondary mt-1"></i><span>الحامول - ٦٩ - غرب تيرة</span></li>' +
        '<li class="flex gap-3"><i class="fa-solid fa-triangle-exclamation text-amber-400 mt-1"></i><span>للحالات الطارئة اتصل بالإسعاف 123</span></li>' +
      '</ul></div>' +
    '</div>' +
    '<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-white/10 text-center text-xs text-white/50">© <span id="year"></span> عيادات دكتور حسين منصور.</div></footer>' +
    '<a href="https://wa.me/' + C.phone + '" target="_blank" rel="noopener" aria-label="واتساب" class="wa-pulse fixed z-40 bottom-24 sm:bottom-6 left-5 w-14 h-14 rounded-full bg-whatsapp text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform"><i class="fa-brands fa-whatsapp text-3xl"></i></a>' +
    '<button id="to-top" aria-label="للأعلى" class="hidden fixed z-40 bottom-24 sm:bottom-6 right-5 w-12 h-12 rounded-full bg-medical-primary text-white shadow-lg hover:bg-medical-dark transition"><i class="fa-solid fa-arrow-up"></i></button>' +
    '<div class="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-[0_-8px_24px_rgba(0,0,0,.08)] grid grid-cols-2 gap-2 p-2.5">' +
      '<a href="tel:+' + C.phone + '" class="bg-medical-primary text-white font-bold py-3 rounded-xl text-center flex items-center justify-center gap-2"><i class="fa-solid fa-phone-volume"></i>اتصل الآن</a>' +
      '<a href="booking.html" class="bg-whatsapp text-white font-bold py-3 rounded-xl text-center flex items-center justify-center gap-2"><i class="fa-brands fa-whatsapp text-lg"></i>احجز</a>' +
    '</div>' +
    '<div id="toast" class="fixed top-24 left-1/2 -translate-x-1/2 z-50 hidden w-11/12 max-w-md"><div class="bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 text-sm font-medium border border-slate-700"><i id="toast-icon" class="fa-solid fa-circle-check text-medical-secondary text-lg shrink-0"></i><span id="toast-msg"></span></div></div>';

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;
})();
