// لیست داده‌های درمان‌ها برای استفاده در تمام صفحات
const TreatmentJson = [
  { id: 1, code: 'TR-001', patient: 'احمد محمدی', type: 'پرکردن دندان', sessions: 2, startDate: '1404/08/20', endDate: '1404/08/27', cost: '1,200', status: 'تکمیل‌شده' },
  { id: 2, code: 'TR-002', patient: 'فاطمه کریمی', type: 'عصب‌کشی دندان', sessions: 1, startDate: '1404/08/19', endDate: '—', cost: '1,500', status: 'در حال انجام' },
  { id: 3, code: 'TR-003', patient: 'محمد رحیمی', type: 'جرم‌گیری دندان', sessions: 1, startDate: '1404/08/18', endDate: '1404/08/18', cost: '500', status: 'انجام‌شده' },
  { id: 4, code: 'TR-004', patient: 'علی حسینی', type: 'درمان لثه', sessions: 3, startDate: '1404/08/15', endDate: '1404/08/25', cost: '1,800', status: 'لغوشده' },
  { id: 5, code: 'TR-005', patient: 'زهرا نظری', type: 'کشیدن دندان', sessions: 1, startDate: '1404/08/14', endDate: '1404/08/14', cost: '300', status: 'تکمیل‌شده' },
];

export default TreatmentJson;
