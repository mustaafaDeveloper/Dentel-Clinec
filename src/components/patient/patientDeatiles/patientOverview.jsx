import React from 'react';
import { FaUser, FaHeartPulse, FaCalendarCheck, FaUsersGear, FaClipboardList, FaTooth, FaImage, FaFilePrescription, FaMoneyBillWave, FaFileInvoiceDollar, FaWallet, FaCircleExclamation, FaCircleCheck, FaEye, FaCreditCard, FaMars, } from 'react-icons/fa6';
import thoot from "../../../assets/imges/patient/thoot.svg";

const ToothIcon = ({ status }) => {
  const styles = {
    healthy: 'bg-white border-[#E2E8F0] text-[#64748B]/40',
    hasTooth: 'bg-[#3B82F6] border-[#2563EB] text-white shadow-xs',
    needsTreatment: 'bg-[#FEE2E2] border-[#EF4444] text-[#EF4444] shadow-xs',
    restored: 'bg-[#F8FAFC] border-[#64748B] text-[#64748B]',
    extracted: 'bg-[#10B981] border-[#059669] text-white shadow-xs',
  }

  return (
    <div className={`w-6 h-7 rounded-t-lg rounded-b-sm border flex items-center justify-center transition-transform hover:scale-110 cursor-pointer ${styles[status] || styles.healthy}`}>
      <FaTooth className="text-[11px]" />
    </div>
  )
}

const PatientOverview = ({ item, activeTab = 'personal', setActiveTab = () => { } }) => {
  if (!item) return null

  const debtValue = Number(String(item.Debt ?? 0).replace(/[^0-9.-]+/g, ''));
  const hasDebt = debtValue > 0;

  const tabs = [
    { id: 'personal', label: 'اطلاعات شخصی', icon: <FaUser /> },
    { id: 'medical', label: 'اطلاعات پزشکی', icon: <FaHeartPulse /> },
    { id: 'visits', label: 'تاریخچه معاینات', icon: <FaCalendarCheck /> },
    { id: 'procedures', label: 'تاریخچه انجام شده', icon: <FaUsersGear /> },
    { id: 'treatmentPlans', label: 'برنامه‌های درمانی', icon: <FaClipboardList /> },
    { id: 'dentalChart', label: 'نمودار دندان‌ها', icon: <FaTooth /> },
    { id: 'documents', label: 'تصاویر و اسناد', icon: <FaImage /> },
    { id: 'prescriptions', label: 'نسخه‌های دارویی', icon: <FaFilePrescription /> },
    { id: 'debt', label: 'بدهکاری و حساب', icon: <FaMoneyBillWave /> },
    { id: 'invoices', label: 'فاکتورها و پرداخت‌ها', icon: <FaFileInvoiceDollar /> },
  ];


  return (
    <div className="w-full bg-white p-3 rounded-2xl border border-[#E2E8F0] shadow-xs text-[#1E293B]">
      <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar pb-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 text-[14px] px-4 py-2.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${isActive
                ? 'bg-[#DBEAFE] text-[#2563EB] font-semibold'
                : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E293B] font-normal'
                }`}
            >
              <span className={isActive ? 'text-[#2563EB]' : 'text-[#64748B]'}>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      <section className="w-full mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]/70">
        <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-3 text-[#1E293B] font-semibold text-[18px] pb-3 border-b border-[#E2E8F0]">
            <span className="w-8 h-8 rounded-lg bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center">
              <FaUser className="text-sm" />
            </span>
            <h5>اطلاعات شخصی بیمار</h5>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mt-4 text-[14px]">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-[#64748B] min-w-[80px]">نام کامل:</span>
                <span className="font-bold text-[#1E293B]">{item.CompleteName}</span>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-[#64748B] min-w-[80px]">نام پدر:</span>
                <span className="font-medium text-[#1E293B]">{item.FatherName || 'عبدالرحمن'}</span>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-[#64748B] min-w-[80px]">جنسیت:</span>
                <span className="inline-flex items-center gap-1.5 bg-[#DBEAFE] text-[#2563EB] px-3 py-0.5 rounded-full text-[12px] font-semibold">
                  <FaMars /> {item.Gender || 'مرد'}
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-[#64748B] min-w-[80px]">تاریخ تولد:</span>
                <span className="text-[#1E293B] font-medium text-[13px]" dir="ltr">
                  1370/05/12 <span className="text-[#64748B]">(سن: 35 سال)</span>
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-[#64748B] min-w-[80px]">شماره تماس:</span>
                <span className="font-semibold text-[#1E293B] tracking-wide" dir="ltr">
                  {item.PhoneNumber}
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-[#64748B] min-w-[80px]">شماره تماس دوم:</span>
                <span className="font-semibold text-[#1E293B] tracking-wide" dir="ltr">
                  0789 876 543
                </span>
              </div>
            </div>

            <div className="space-y-3.5 sm:border-r sm:border-[#E2E8F0] sm:pr-4">
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-[#64748B] min-w-[55px]">ایمیل:</span>
                <span className="text-[#1E293B] text-[13px] truncate" dir="ltr">
                  {item.Email || 'ahmad@example.com'}
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-[#64748B] min-w-[55px]">آدرس:</span>
                <span className="text-[#1E293B] font-medium">{item.Address || 'کابل، سرک گل سرخ'}</span>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-[#64748B] min-w-[55px]">شغل:</span>
                <span className="text-[#1E293B] font-medium">{item.Job || 'کارمند'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-3 text-[#1E293B] font-semibold text-[18px] pb-3 border-b border-[#E2E8F0]">
            <span className="w-8 h-8 rounded-lg bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center">
              <FaTooth className="text-sm" />
            </span>
            <h5>نمودار دندان‌ها</h5>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 my-auto pt-4">
            <div className="flex flex-col items-center gap-2 bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0]">
              <img className="object-contain h-60 w-full" src={thoot} alt="Tooth icon" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-3 bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-3 text-[#1E293B] font-semibold text-[18px] pb-3 border-b border-[#E2E8F0]">
            <span className="w-8 h-8 rounded-lg bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center">
              <FaWallet className="text-sm" />
            </span>
            <h5>وضعیت حساب بیمار</h5>
          </div>
          <div className="my-4 flex flex-col items-center text-center">
            <span className={`text-[28px] font-bold tracking-tight ${hasDebt ? 'text-[#EF4444]' : 'text-[#10B981]'}`}>
              {hasDebt ? item.Debt : '0 AFN'}
            </span>
            <span className="text-[12px] text-[#64748B] mt-1">بدهکاری باقی‌مانده</span>
            <div
              className={`w-full mt-4 border-r-4 py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 text-[13px] font-semibold ${hasDebt
                ? 'bg-[#FEE2E2] border-[#EF4444] text-[#EF4444]'
                : 'bg-[#DCFCE7] border-[#10B981] text-[#059669]'
                }`}
            >
              {hasDebt ? (
                <>
                  <FaCircleExclamation />
                  <span>پرداخت معوقه دارد</span>
                </>
              ) : (
                <>
                  <FaCircleCheck />
                  <span>قرضی ندارد (تسویه شده)</span>
                </>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button className="flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11px] font-semibold py-2 rounded-lg transition-colors cursor-pointer">
              <FaCreditCard />
              <span>ثبت پرداخت</span>
            </button>
            <button className="flex items-center justify-center gap-1.5 bg-[#DBEAFE] hover:bg-[#BFDBFE] text-[#2563EB] text-[11px] font-semibold py-2  rounded-lg transition-colors cursor-pointer">
              <FaEye />
              <span>جزئیات</span>
            </button>
          </div>
        </div>

      </section>
    </div>
  );
};

export default PatientOverview;
