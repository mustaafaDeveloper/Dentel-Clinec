import React, { useState } from 'react';
import { FaPlus, FaExchangeAlt, FaArrowDown, FaSignOutAlt, FaMedkit, FaUndo, FaHistory, FaSearch, FaFilter, FaRegCalendarAlt } from "react-icons/fa";
import { IoIosArrowForward, IoIosArrowDown, IoIosArrowBack } from "react-icons/io";

function TranscriptionsTopBar() {
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState('همه موارد');
  const [selectedCategory, setSelectedCategory] = useState('همه دسته‌ها');

  // ارسال مقادیر فیلتر به جدول پایینی
  function updateFilters(text, type, category) {
    localStorage.setItem('tr_search', text);
    localStorage.setItem('tr_type', type);
    localStorage.setItem('tr_category', category);
    window.dispatchEvent(new Event('storage'));
  }

  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy mb-5">

      {/* ردیف اول: بردکرامب، عنوان و دکمه ثبت تراکنش جدید */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-[11.5px] font-Vazirmatn-Medium text-gray-500">
            <span className="cursor-pointer hover:text-[#0066FF]">داشبورد</span>
            <IoIosArrowForward className="rotate-180 text-gray-400" />
            <span className="cursor-pointer hover:text-[#0066FF]">مدیریت انبار</span>
            <IoIosArrowForward className="rotate-180 text-gray-400" />
            <span className="text-[#0066FF] font-bold">ورود و خروج کالا</span>
          </div>

          <div className="flex items-center gap-2.5">
            <FaExchangeAlt className="text-[#0066FF] text-[22px]" />
            <h1 className="text-[21px] font-Vazirmatn-Bold text-Dark-Navy">ورود و خروج کالا</h1>
          </div>
        </div>

        <button className="bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[13.5px] px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer">
          <FaPlus className="text-[13px]" />
          <span>ثبت تراکنش جدید</span>
        </button>
      </div>

      {/* ردیف دوم: ۵ کارت انتخاب سریع نوع عملیات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-5">

        {/* کارت ۱: ورود کالا */}
        <div
          onClick={function () { setSelectedType('ورود کالا'); updateFilters(searchText, 'ورود کالا', selectedCategory); }}
          className="bg-[#EAFBF1] hover:shadow-md border border-[#C6F0D8] rounded-2xl p-3.5 flex items-center justify-between cursor-pointer transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-[#D1F5E0] text-[#00A859] flex items-center justify-center text-[18px]">
            <FaArrowDown />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[14px] font-Vazirmatn-Bold text-Dark-Navy">ورود کالا</span>
            <span className="text-[11.5px] text-gray-600 mt-0.5">به انبار</span>
          </div>
          <span className="w-6 h-6 rounded-full bg-white text-gray-500 flex items-center justify-center text-[12px] shadow-xs">
            <IoIosArrowBack />
          </span>
        </div>

        {/* کارت ۲: خروج کالا */}
        <div
          onClick={function () { setSelectedType('خروج کالا'); updateFilters(searchText, 'خروج کالا', selectedCategory); }}
          className="bg-[#FFEEEE] hover:shadow-md border border-[#FFD4D4] rounded-2xl p-3.5 flex items-center justify-between cursor-pointer transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-[#FFD9D9] text-[#EF4444] flex items-center justify-center text-[18px]">
            <FaSignOutAlt />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[14px] font-Vazirmatn-Bold text-Dark-Navy">خروج کالا</span>
            <span className="text-[11.5px] text-gray-600 mt-0.5">از انبار</span>
          </div>
          <span className="w-6 h-6 rounded-full bg-white text-gray-500 flex items-center justify-center text-[12px] shadow-xs">
            <IoIosArrowBack />
          </span>
        </div>

        {/* کارت ۳: مصرف در درمان */}
        <div
          onClick={function () { setSelectedType('مصرف در درمان'); updateFilters(searchText, 'مصرف در درمان', selectedCategory); }}
          className="bg-[#FFF7E6] hover:shadow-md border border-[#FFE6B3] rounded-2xl p-3.5 flex items-center justify-between cursor-pointer transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-[#FFECB3] text-[#F59E0B] flex items-center justify-center text-[18px]">
            <FaMedkit />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[14px] font-Vazirmatn-Bold text-Dark-Navy">مصرف در درمان</span>
            <span className="text-[11.5px] text-gray-600 mt-0.5">مصرف در بیماران</span>
          </div>
          <span className="w-6 h-6 rounded-full bg-white text-gray-500 flex items-center justify-center text-[12px] shadow-xs">
            <IoIosArrowBack />
          </span>
        </div>

        {/* کارت ۴: برگشت کالا */}
        <div
          onClick={function () { setSelectedType('برگشت کالا'); updateFilters(searchText, 'برگشت کالا', selectedCategory); }}
          className="bg-[#EAFBF1] hover:shadow-md border border-[#C6F0D8] rounded-2xl p-3.5 flex items-center justify-between cursor-pointer transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-[#D1F5E0] text-[#00A859] flex items-center justify-center text-[18px]">
            <FaUndo />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[14px] font-Vazirmatn-Bold text-Dark-Navy">برگشت کالا</span>
            <span className="text-[11.5px] text-gray-600 mt-0.5">مرجوعی به انبار</span>
          </div>
          <span className="w-6 h-6 rounded-full bg-white text-gray-500 flex items-center justify-center text-[12px] shadow-xs">
            <IoIosArrowBack />
          </span>
        </div>

        {/* کارت ۵: مشاهده تاریخچه */}
        <div
          onClick={function () { setSelectedType('همه موارد'); updateFilters('', 'همه موارد', 'همه دسته‌ها'); }}
          className="bg-[#F2EFFF] hover:shadow-md border border-[#DDD6FE] rounded-2xl p-3.5 flex items-center justify-between cursor-pointer transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-[#E0D9FF] text-[#6366F1] flex items-center justify-center text-[18px]">
            <FaHistory />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[14px] font-Vazirmatn-Bold text-Dark-Navy">مشاهده تاریخچه</span>
            <span className="text-[11.5px] text-gray-600 mt-0.5">همه تراکنش‌ها</span>
          </div>
          <span className="w-6 h-6 rounded-full bg-white text-gray-500 flex items-center justify-center text-[12px] shadow-xs">
            <IoIosArrowBack />
          </span>
        </div>

      </div>
      {/* ردیف سوم: نوار جستجو و فیلترها */}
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
                  updateFilters(e.target.value, selectedType, selectedCategory);
                }}
                placeholder="جستجو بر اساس نام محصول یا شماره تراکنش..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pr-10 pl-3 py-2 text-[12.5px] focus:outline-none focus:border-[#0066FF]"
              />
            </div>
          </div>

          {/* نوع عملیات */}
          <div className="w-full sm:w-auto lg:w-48 shrink-0">
            <div className="relative">
              <select
                value={selectedType}
                onChange={function (e) {
                  setSelectedType(e.target.value);
                  updateFilters(searchText, e.target.value, selectedCategory);
                }}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
              >
                <option>همه موارد</option>
                <option>ورود کالا</option>
                <option>خروج کالا</option>
                <option>مصرف در درمان</option>
                <option>برگشت کالا</option>
                <option>تعدیل موجودی</option>
              </select>
              <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* دسته‌بندی */}
          <div className="w-full sm:w-auto lg:w-48 shrink-0">
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={function (e) {
                  setSelectedCategory(e.target.value);
                  updateFilters(searchText, selectedType, e.target.value);
                }}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
              >
                <option>همه دسته‌ها</option>
                <option>لوازم مصرفی</option>
                <option>مواد ترمیمی</option>
                <option>دارو و بی‌حسی</option>
                <option>ابزار و تجهیزات</option>
              </select>
              <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          {/* بازه تاریخ */}
          <div className="w-full sm:w-auto lg:w-64 shrink-0">
            <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] text-gray-500 cursor-pointer">
              <span className="font-Vazirmatn-Bold text-Dark-Navy">بازه تاریخ:</span>
              <span>از تاریخ ← تا تاریخ</span>
              <FaRegCalendarAlt className="text-gray-400" />
            </div>
          </div>

          {/* دکمه اعمال فیلتر */}
          <div className="w-full sm:w-auto shrink-0">
            <button
              onClick={function () {
                setSearchText('');
                setSelectedType('همه موارد');
                setSelectedCategory('همه دسته‌ها');
                updateFilters('', 'همه موارد', 'همه دسته‌ها');
              }}
              className="w-full bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[12.5px] py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
            >
              <FaFilter className="text-[11px]" />
              <span>اعمال فیلتر</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}

export default TranscriptionsTopBar;
