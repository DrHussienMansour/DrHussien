/* Single source of truth for contact info, branches and schedules.
   Day numbers: 0 = Sunday ... 6 = Saturday. Hours are 24h. */
window.CLINIC = {
  phone: '201043480076',
  phoneDisplay: '01043480076',
  facebook: 'https://www.facebook.com/profile.php?id=61597435763938',
  branches: {
    hamoul: {
      name: 'الحامول',
      title: 'عيادة الحامول',
      sub: 'الفرع الرئيسي',
      address: 'شارع البحر بجوار التأمين الصحي برج ريتال',
      days: [0, 1, 3, 4, 5, 6],
      from: 12, to: 17,
      daysText: 'يوميًا ماعدا الثلاثاء',
      hoursText: 'من 12 ظهرًا حتى 5 م',
      map: 'https://maps.app.goo.gl/DfJqUaYBnVqjFvjT8',
      grad: 'from-medical-primary to-medical-dark'
    },
    m69: {
      name: '٦٩',
      title: 'عيادة ٦٩',
      sub: 'العنابر',
      address: 'العنابر بجوار صيدلية د. عبدالله عبدالوهاب',
      days: [1, 5],
      from: 17, to: 22,
      daysText: 'الإثنين والجمعة',
      hoursText: 'من 5 م حتى 10 م',
      map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('عيادة دكتور حسين منصور العنابر صيدلية عبدالله عبدالوهاب'),
      grad: 'from-medical-secondary to-teal-700'
    },
    tera: {
      name: 'غرب تيرة',
      title: 'عيادة غرب تيرة',
      sub: 'شارع نقطة الشرطة',
      address: 'شارع نقطة الشرطة أمام صيدلية د. محمود عصفور',
      days: [6, 0, 3, 4],
      from: 17, to: 22,
      daysText: 'السبت والأحد والأربعاء والخميس',
      hoursText: 'من 5 م حتى 10 م',
      map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('عيادة دكتور حسين منصور غرب تيرة نقطة الشرطة صيدلية محمود عصفور'),
      grad: 'from-blue-600 to-medical-primary'
    }
  },
  daysAr: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  weekOrder: [6, 0, 1, 2, 3, 4, 5]
};
