import React from 'react';
import {
  FaHeartPulse,
  FaStethoscope,
  FaCalendarCheck,
  FaBolt,
  FaCalendarPlus,
  FaPenToSquare,
  FaClockRotateLeft,
  FaPrint,
  FaCalendarDays,
  FaArrowLeft,
  FaCapsules,
  FaDownload,
  FaImages,
  FaPlus,
} from 'react-icons/fa6';

import thoot2 from '../../../assets/imges/patient/thoot2.jpg';
import thoot3 from '../../../assets/imges/patient/thoot3.jpg';
import thoot4 from '../../../assets/imges/patient/thoot4.jpg';

const PatientBottomBar = ({ item }) => {
  return (
    <section dir="rtl" className="w-full max-w-7xl mx-auto p-4 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <FaHeartPulse className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800 text-base">
              اطلاعات پزشکی و حساسیت‌ها
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-y-4 gap-x-3 text-sm lg:mt-5">
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium">گروه خون:</span>
              <span className="bg-blue-50 text-blue-700 font-bold px-3 py-1 rounded-full text-xs">
                {item?.BloodType}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium">فشار خون:</span>
              <span className="bg-slate-100 text-slate-700 font-bold px-3 py-1 rounded-full text-xs"></span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium">حساسیت‌های دارویی:</span>
              <span className="bg-red-50 text-red-600 font-semibold px-3 py-1 rounded-full text-xs"></span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium">سابقه بیماری قلبی:</span>
              <span className="bg-emerald-50 text-emerald-600 font-semibold px-3 py-1 rounded-full text-xs"></span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium">بیماری‌های زمینه‌ای:</span>
              <span className="bg-slate-100 text-slate-700 font-semibold px-3 py-1 rounded-full text-xs"></span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium">سابقه جراحی:</span>
              <span className="bg-emerald-50 text-emerald-600 font-semibold px-3 py-1 rounded-full text-xs"></span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-4">
            <FaStethoscope className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800 text-base">
              تشخیص‌های ثبت‌شده
            </h3>
          </div>
          <ul className="space-y-4 my-auto text-sm font-medium text-slate-700">
            <li className="flex items-center gap-2 w-full">
              <span className="block w-3 h-3 rounded-full bg-blue-950"></span>
              <span>پوسیدگی دندان</span>
            </li>
            <li className="flex items-center gap-2 w-full">
              <span className="block w-3 h-3 rounded-full bg-orange-400"></span>
              <span>پوسیدگی دندان</span>
            </li>
            <li className="flex items-center gap-2 w-full">
              <span className="block w-3 h-3 rounded-full bg-green-950"></span>
              <span>پوسیدگی دندان</span>
            </li>
            <li className="flex items-center gap-2 w-full">
              <span className="block w-3 h-3 rounded-full bg-blue-950"></span>
              <span>پوسیدگی دندان</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FaCalendarCheck className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-800 text-base">
                برنامه‌های درمانی
              </h3>
            </div>
            <span className="bg-emerald-50 text-emerald-600 text-xs font-semibold px-3 py-1 rounded-full"></span>
          </div>
          <div className="my-auto">
            <p className="text-slate-700 font-semibold text-sm mb-4">
              برنامه کامل دندان های عقب
            </p>
            <span className="text-slate-700 font-semibold text-sm mb-4">100%</span>
            <div className="flex items-center gap-3">
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-blue-600 h-2.5 rounded-full w-full" />
              </div>
              <span dir="ltr" className="text-slate-800 font-bold text-sm"></span>
            </div>
          </div>
          <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>
              تاریخ شروع: <strong className="text-slate-700 font-medium">1404/08/10</strong>
            </span>
            <span className="text-slate-300">|</span>
            <span>
              تاریخ پایان: <strong className="text-slate-700 font-medium">1404/09/10</strong>
            </span>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 mb-3 px-1">
            <FaBolt className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-slate-800 text-base">عملیات سریع</h3>
          </div>
          <div className="flex flex-col gap-2">
            <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-blue-50 hover:border-blue-200 transition text-slate-700 text-[10px] font-medium text-right cursor-pointer">
              <FaCalendarPlus className="w-3 h-3 text-blue-600 shrink-0" />
              <span>ثبت نوبت جدید</span>
            </button>
            <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-blue-50 hover:border-blue-200 transition text-slate-700 text-[10px] font-medium text-right cursor-pointer">
              <FaPenToSquare className="w-3 h-3 text-blue-600 shrink-0" />
              <span>ویرایش اطلاعات</span>
            </button>
            <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-blue-50 hover:border-blue-200 transition text-slate-700 text-[10px] font-medium text-right cursor-pointer">
              <FaClockRotateLeft className="w-3 h-3 text-blue-600 shrink-0" />
              <span>مشاهده سابقه درمان</span>
            </button>
            <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-blue-50 hover:border-blue-200 transition text-slate-700 text-[10px] font-medium text-right cursor-pointer">
              <FaPrint className="w-3 h-3 text-blue-600 shrink-0" />
              <span>چاپ پرونده</span>
            </button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaCalendarDays className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-800 text-base">
                تاریخچه نوبت‌ها و پرداخت‌ها
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-center border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 text-xs font-bold">
                    <th className="py-2.5 px-2 rounded-r-lg">تاریخ</th>
                    <th className="py-2.5 px-2">نوع</th>
                    <th className="py-2.5 px-2">وضعیت</th>
                    <th className="py-2.5 px-2 rounded-l-lg">مبلغ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  <tr>
                    <td className="py-3 px-2 text-slate-600 font-medium">1404/08/15</td>
                    <td className="py-3 px-2 text-slate-700 font-semibold">معاینه عمومی</td>
                    <td className="py-3 px-2">
                      <span className="bg-emerald-50 text-emerald-600 font-semibold px-2.5 py-1 rounded-full text-[11px]">
                        تکمیل‌شده
                      </span>
                    </td>
                    <td className="py-3 px-2 text-slate-800 font-bold" dir="ltr">
                      500 AFN
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 text-slate-600 font-medium">1404/07/20</td>
                    <td className="py-3 px-2 text-slate-700 font-semibold">درمان دندان</td>
                    <td className="py-3 px-2">
                      <span className="bg-blue-50 text-blue-600 font-semibold px-2.5 py-1 rounded-full text-[11px]">
                        انجام‌شده
                      </span>
                    </td>
                    <td className="py-3 px-2 text-slate-800 font-bold" dir="ltr">
                      1,000 AFN
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <button className="mt-4 pt-2 border-t border-slate-50 flex items-center justify-center gap-1.5 text-blue-600 hover:text-blue-700 text-xs font-bold transition cursor-pointer">
            <span>مشاهده همه</span>
            <FaArrowLeft className="w-3 h-3" />
          </button>
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaCapsules className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-800 text-base">
                نسخه‌های دارویی
              </h3>
            </div>
            <div className="divide-y divide-slate-100">
              <div className="py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    title="دانلود نسخه"
                    className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition cursor-pointer"
                  >
                    <FaDownload className="w-4 h-4" />
                  </button>
                  <span className="text-slate-800 font-bold text-sm" dir="ltr">
                    آموکسی‌سیلین 500mg
                  </span>
                </div>
                <span className="text-slate-500 text-xs font-medium">1404/08/15</span>
              </div>
              <div className="py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    title="دانلود نسخه"
                    className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition cursor-pointer"
                  >
                    <FaDownload className="w-4 h-4" />
                  </button>
                  <span className="text-slate-800 font-bold text-sm" dir="ltr">
                    مسکن ایبوپروفن 400mg
                  </span>
                </div>
                <span className="text-slate-500 text-xs font-medium">1404/08/15</span>
              </div>
            </div>
          </div>
          <button className="mt-4 pt-2 border-t border-slate-50 text-center text-blue-600 hover:text-blue-700 text-xs font-bold transition cursor-pointer">
            مشاهده همه نسخه‌ها
          </button>
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-4">
            <FaImages className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800 text-base">
              تصاویر رادیوگرافی و اسناد
            </h3>
          </div>
          <div className="grid grid-cols-4 gap-2.5 my-auto">
            <div className="aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-200 group">
              <img
                src={thoot2}
                alt="رادیوگرافی دندان ۲"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-200 group">
              <img
                src={thoot3}
                alt="رادیوگرافی دندان ۳"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-200 group">
              <img
                src={thoot4}
                alt="رادیوگرافی دندان ۴"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            <div className="aspect-square rounded-xl border-2 border-dashed border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 transition flex flex-col items-center justify-center gap-1.5 cursor-pointer text-blue-600">
              <FaPlus className="w-4 h-4" />
              <span className="text-[11px] font-bold text-center px-1">افزودن فایل</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PatientBottomBar;
