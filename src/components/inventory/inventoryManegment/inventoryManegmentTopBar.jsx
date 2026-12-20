import React, { useState } from 'react';
import { FaPlus, FaCube, FaShoppingCart, FaExclamationTriangle, FaBox, FaCoins, FaExclamationCircle, FaChartLine, FaChartPie, FaSearch, FaFilter, FaRegCalendarAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

function InventoryManegmentTopBar() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('دسته‌بندی');
  const [selectedStatus, setSelectedStatus] = useState('وضعیت');

  // ارسال مقادیر سرچ و فیلتر به جدول پایینی
  function updateFilters(text, category, status) {
    localStorage.setItem('im_search', text);
    localStorage.setItem('im_category', category);
    localStorage.setItem('im_status', status);
    window.dispatchEvent(new Event('storage'));
  }

  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy mb-5">

      {/* ردیف اول: عنوان مدیریت انبار و دکمه افزودن قلم جدید */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-2.5">
          <FaCube className="text-[#0066FF] text-[26px]" />
          <h1 className="text-[21px] font-Vazirmatn-Bold text-Dark-Navy">مدیریت انبار</h1>
        </div>

        <button className="bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[13.5px] px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer">
          <FaPlus className="text-[13px]" />
          <span>افزودن قلم جدید</span>
        </button>
      </div>

      {/* ردیف دوم: ۴ کارت آمار */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {/* کارت ۱: اقلام مصرفی این ماه */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0066FF] flex items-center justify-center text-[22px] shrink-0">
            <FaShoppingCart />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">12</span>
            <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">اقلام مصرفی این ماه</span>
          </div>
        </div>

        {/* کارت ۲: مواد کم‌موجود */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center text-[22px] shrink-0">
            <FaExclamationTriangle />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">8</span>
            <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">مواد کم‌موجود</span>
          </div>
        </div>

        {/* کارت ۳: تعداد کل اقلام */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-[22px] shrink-0">
            <FaBox />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">245</span>
            <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">تعداد کل اقلام</span>
          </div>
        </div>

        {/* کارت ۴: ارزش کل موجودی */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-[22px] shrink-0">
            <FaCoins />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy" dir="ltr">120,750 AFN</span>
            <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">ارزش کل موجودی</span>
          </div>
        </div>
      </div>
      {/* ردیف سوم: ۳ کارت میانی (هشدار کمبود، روند مصرف ماهانه، ارزش موجودی) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5">

        {/* کارت ۱ (راست): هشدار کمبود موجودی */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaExclamationCircle className="text-red-500 text-[18px]" />
            <span>هشدار کمبود موجودی</span>
          </div>

          <div className="flex flex-col gap-3 my-auto text-[13px]">
            <div className="flex items-center justify-between bg-gray-50/80 rounded-xl px-3.5 py-2.5">
              <span className="font-Vazirmatn-Bold text-Dark-Navy">دستکش معاینه</span>
              <span className="bg-red-50 text-red-500 font-Vazirmatn-Bold text-[12px] px-3 py-0.5 rounded-full">5 عدد</span>
            </div>

            <div className="flex items-center justify-between bg-gray-50/80 rounded-xl px-3.5 py-2.5">
              <span className="font-Vazirmatn-Bold text-Dark-Navy">ماسک جراحی</span>
              <span className="bg-red-50 text-red-500 font-Vazirmatn-Bold text-[12px] px-3 py-0.5 rounded-full">10 عدد</span>
            </div>

            <div className="flex items-center justify-between bg-gray-50/80 rounded-xl px-3.5 py-2.5">
              <span className="font-Vazirmatn-Bold text-Dark-Navy">کامپوزیت A2</span>
              <span className="bg-red-50 text-red-500 font-Vazirmatn-Bold text-[12px] px-3 py-0.5 rounded-full">3 عدد</span>
            </div>
          </div>
        </div>

        {/* کارت ۲ (وسط): روند مصرف ماهانه */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaChartLine className="text-[#0066FF] text-[18px]" />
            <span>روند مصرف ماهانه</span>
          </div>

          <div className="flex flex-col justify-between h-36 pt-2" dir="ltr">
            <div className="flex items-center h-full">
              <div className="flex flex-col justify-between h-full text-[11px] text-gray-500 font-bold pr-3">
                <span>150</span>
                <span>100</span>
                <span>50</span>
                <span>0</span>
              </div>

              <svg viewBox="0 0 260 90" className="w-full h-full overflow-visible">
                <line x1="0" y1="10" x2="260" y2="10" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="35" x2="260" y2="35" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="60" x2="260" y2="60" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="85" x2="260" y2="85" stroke="#F1F5F9" strokeWidth="1" />
                <path d="M 10 55 L 90 38 L 170 30 L 250 12" fill="none" stroke="#0066FF" strokeWidth="2.5" />
                <circle cx="10" cy="55" r="4.5" fill="#0066FF" />
                <circle cx="90" cy="38" r="4.5" fill="#0066FF" />
                <circle cx="250" cy="12" r="4.5" fill="#0066FF" />
              </svg>
            </div>

            <div className="flex justify-between text-[11px] text-gray-600 font-Vazirmatn-Medium pl-7 pt-2">
              <span>مهر</span>
              <span>آبان</span>
              <span>آذر</span>
              <span>دی</span>
            </div>
          </div>
        </div>

        {/* کارت ۳ (چپ): ارزش موجودی بر دسته‌بندی */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaChartPie className="text-[#0066FF] text-[18px]" />
            <span>ارزش موجودی بر دسته‌بندی</span>
          </div>

          <div className="flex items-center justify-around my-auto">
            <div className="flex flex-col gap-2.5 text-[12px]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">مواد ترمیمی</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">35%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">مواد جراحی</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">25%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">مواد بهداشتی</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">20%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">ابزار و لوازم</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">20%</span>
              </div>
            </div>

            <div className="w-28 h-28 rounded-full flex items-center justify-center shrink-0" style={{ background: 'conic-gradient(#0066FF 0% 35%, #22C55E 35% 60%, #F59E0B 60% 80%, #8B5CF6 80% 100%)' }}>
              <div className="w-20 h-20 bg-white rounded-full flex flex-col items-center justify-center text-center shadow-inner leading-tight">
                <span className="text-[14px] font-Vazirmatn-Bold text-Dark-Navy" dir="ltr">120.8K</span>
                <span className="text-[11px] font-Vazirmatn-Bold text-gray-600">AFN</span>
              </div>
            </div>
          </div>
        </div>

      </div>
      {/* ردیف چهارم: نوار جستجو و فیلترها */}
      <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100">
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-3">

          {/* فیلد جستجو */}
          <div className="w-full lg:flex-1">
            <div className="relative">
              <FaSearch className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[14px]" />
              <input
                type="text"
                value={searchText}
                onChange={function (e) {
                  setSearchText(e.target.value);
                  updateFilters(e.target.value, selectedCategory, selectedStatus);
                }}
                placeholder="جستجو بر اساس نام یا کد..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pr-10 pl-3 py-2 text-[12.5px] focus:outline-none focus:border-[#0066FF]"
              />
            </div>
          </div>

          {/* از تاریخ */}
          <div className="w-full sm:w-auto lg:w-36 shrink-0">
            <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] text-gray-500 cursor-pointer">
              <FaRegCalendarAlt className="text-gray-400" />
              <span>از تاریخ</span>
            </div>
          </div>

          {/* دسته‌بندی */}
          <div className="w-full sm:w-auto lg:w-40 shrink-0">
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={function (e) {
                  setSelectedCategory(e.target.value);
                  updateFilters(searchText, e.target.value, selectedStatus);
                }}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
              >
                <option>دسته‌بندی</option>
                <option>مواد ترمیمی</option>
                <option>مواد جراحی</option>
                <option>مواد بهداشتی</option>
                <option>ابزار و لوازم</option>
              </select>
              <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* وضعیت */}
          <div className="w-full sm:w-auto lg:w-36 shrink-0">
            <div className="relative">
              <select
                value={selectedStatus}
                onChange={function (e) {
                  setSelectedStatus(e.target.value);
                  updateFilters(searchText, selectedCategory, e.target.value);
                }}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
              >
                <option>وضعیت</option>
                <option>موجود</option>
                <option>کم‌موجود</option>
              </select>
              <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* دکمه فیلتر پیشرفته */}
          <div className="w-full sm:w-auto shrink-0">
            <button
              onClick={function () {
                setSearchText('');
                setSelectedCategory('دسته‌بندی');
                setSelectedStatus('وضعیت');
                updateFilters('', 'دسته‌بندی', 'وضعیت');
              }}
              className="w-full bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[12.5px] py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
            >
              <FaFilter className="text-[11px]" />
              <span>فیلتر پیشرفته</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}

export default InventoryManegmentTopBar;
