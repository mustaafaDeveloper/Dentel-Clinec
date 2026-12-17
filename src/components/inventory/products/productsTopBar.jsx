import React, { useState } from 'react';
import { FaPlus, FaCube, FaExclamationTriangle, FaBox, FaCoins, FaSearch, FaFilter, FaRegCalendarAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

function ProductsTopBar() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('دسته‌بندی');
  const [selectedStatus, setSelectedStatus] = useState('وضعیت');
  const [selectedUnit, setSelectedUnit] = useState('واحد اندازه‌گیری');

  // ارسال مقادیر فیلتر به جدول پایینی
  function updateFilters(text, category, status, unit) {
    localStorage.setItem('prod_search', text);
    localStorage.setItem('prod_category', category);
    localStorage.setItem('prod_status', status);
    localStorage.setItem('prod_unit', unit);
    window.dispatchEvent(new Event('storage'));
  }

  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy mb-5">

      {/* ردیف اول: عنوان محصولات انبار و دکمه افزودن محصول */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-2.5">
          <FaCube className="text-[#0066FF] text-[26px]" />
          <h1 className="text-[21px] font-Vazirmatn-Bold text-Dark-Navy">محصولات انبار</h1>
        </div>

        <button className="bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[13.5px] px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer">
          <FaPlus className="text-[13px]" />
          <span>افزودن محصول جدید</span>
        </button>
      </div>

      {/* ردیف دوم: ۴ کارت آمار */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">

        {/* کارت ۱: موجودی کل */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0066FF] flex items-center justify-center text-[22px] shrink-0">
            <FaCube />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">1,250</span>
            <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">موجودی کل (عدد)</span>
          </div>
        </div>

        {/* کارت ۲: محصول کم‌موجود */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center text-[22px] shrink-0">
            <FaExclamationTriangle />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">18</span>
            <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">محصول کم‌موجود</span>
          </div>
        </div>

        {/* کارت ۳: تعداد محصولات */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-[22px] shrink-0">
            <FaBox />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">245</span>
            <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">تعداد محصولات</span>
          </div>
        </div>

        {/* کارت ۴: ارزش کل محصولات */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-[22px] shrink-0">
            <FaCoins />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy" dir="ltr">152,500 AFN</span>
            <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">ارزش کل محصولات</span>
          </div>
        </div>

      </div>
      {/* ردیف سوم: نوار جستجو و فیلترها */}
      <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100">
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5">

          {/* فیلد جستجو */}
          <div className="w-full lg:flex-1">
            <div className="relative">
              <FaSearch className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[14px]" />
              <input
                type="text"
                value={searchText}
                onChange={function (e) {
                  setSearchText(e.target.value);
                  updateFilters(e.target.value, selectedCategory, selectedStatus, selectedUnit);
                }}
                placeholder="جستجو در نام یا کد محصول..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pr-10 pl-3 py-2 text-[12.5px] focus:outline-none focus:border-[#0066FF]"
              />
            </div>
          </div>

          {/* دسته‌بندی */}
          <div className="w-full sm:w-auto lg:w-36 shrink-0">
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={function (e) {
                  setSelectedCategory(e.target.value);
                  updateFilters(searchText, e.target.value, selectedStatus, selectedUnit);
                }}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
              >
                <option>دسته‌بندی</option>
                <option>مواد بهداشتی</option>
                <option>ابزار و لوازم</option>
                <option>مواد ترمیمی</option>
                <option>مواد قالب‌گیری</option>
                <option>مواد ضدعفونی</option>
              </select>
              <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* وضعیت */}
          <div className="w-full sm:w-auto lg:w-32 shrink-0">
            <div className="relative">
              <select
                value={selectedStatus}
                onChange={function (e) {
                  setSelectedStatus(e.target.value);
                  updateFilters(searchText, selectedCategory, e.target.value, selectedUnit);
                }}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
              >
                <option>وضعیت</option>
                <option>موجود</option>
                <option>در حال اتمام</option>
                <option>ناموجود</option>
              </select>
              <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* واحد اندازه‌گیری */}
          <div className="w-full sm:w-auto lg:w-36 shrink-0">
            <div className="relative">
              <select
                value={selectedUnit}
                onChange={function (e) {
                  setSelectedUnit(e.target.value);
                  updateFilters(searchText, selectedCategory, selectedStatus, e.target.value);
                }}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
              >
                <option>واحد اندازه‌گیری</option>
                <option>بسته</option>
                <option>عدد</option>
                <option>لیتر</option>
              </select>
              <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          {/* تاریخ انقضا از */}
          <div className="w-full sm:w-auto lg:w-32 shrink-0">
            <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] text-gray-500 cursor-pointer">
              <span>تاریخ انقضا از</span>
              <FaRegCalendarAlt className="text-gray-400" />
            </div>
          </div>

          {/* تا */}
          <div className="w-full sm:w-auto lg:w-24 shrink-0">
            <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] text-gray-500 cursor-pointer">
              <span>تا</span>
              <FaRegCalendarAlt className="text-gray-400" />
            </div>
          </div>

          {/* دکمه فیلترها */}
          <div className="w-full sm:w-auto shrink-0">
            <button
              onClick={function () {
                setSearchText('');
                setSelectedCategory('دسته‌بندی');
                setSelectedStatus('وضعیت');
                setSelectedUnit('واحد اندازه‌گیری');
                updateFilters('', 'دسته‌بندی', 'وضعیت', 'واحد اندازه‌گیری');
              }}
              className="w-full bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[12.5px] py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
            >
              <FaFilter className="text-[11px]" />
              <span>فیلترها</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}

export default ProductsTopBar;
