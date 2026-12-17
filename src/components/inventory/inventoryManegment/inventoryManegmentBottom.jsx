import React, { useState, useEffect } from 'react';
import { FaEye, FaPen, FaTrashAlt, FaRegClock, FaPlusCircle, FaMinusCircle, FaBox, FaMagic, FaFlask, FaTooth, FaShieldAlt, FaSyringe } from "react-icons/fa";

import InventoryManegmentJson from './inventoryManegmentJson/inventoryManegmentJson';

function InventoryManegmentBottom() {
  const [items, setItems] = useState(InventoryManegmentJson);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('دسته‌بندی');
  const [selectedStatus, setSelectedStatus] = useState('وضعیت');
  const [currentPage, setCurrentPage] = useState(1);

  // گوش دادن به تغییرات نوار جستجو و فیلترهای بخش بالایی
  useEffect(function () {
    localStorage.removeItem('im_search');
    localStorage.removeItem('im_category');
    localStorage.removeItem('im_status');

    function handleFilterChange() {
      setSearchText(localStorage.getItem('im_search') || '');
      setSelectedCategory(localStorage.getItem('im_category') || 'دسته‌بندی');
      setSelectedStatus(localStorage.getItem('im_status') || 'وضعیت');
    }

    window.addEventListener('storage', handleFilterChange);
    return function () {
      window.removeEventListener('storage', handleFilterChange);
    };
  }, []);

  // تابع حذف قلم از جدول
  function handleDelete(id) {
    const updated = items.filter(function (item) {
      return item.id !== id;
    });
    setItems(updated);
  }

  // فیلتر کردن ردیف‌ها با شرط‌های ساده
  const filteredItems = items.filter(function (item) {
    const matchSearch = item.name.includes(searchText) || item.code.toLowerCase().includes(searchText.toLowerCase());

    let matchCategory = true;
    if (selectedCategory !== 'دسته‌بندی') {
      matchCategory = (item.category === selectedCategory);
    }

    let matchStatus = true;
    if (selectedStatus !== 'وضعیت') {
      matchStatus = (item.status === selectedStatus);
    }

    return matchSearch && matchCategory && matchStatus;
  });

  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy">
      {/* جدول اقلام انبار */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-center text-[13px]">
            <thead>
              <tr className="bg-[#EEF4FF] text-Dark-Navy font-Vazirmatn-Bold">
                <th className="py-3.5 px-3">#</th>
                <th className="py-3.5 px-3">نام قلم</th>
                <th className="py-3.5 px-3">کد قلم</th>
                <th className="py-3.5 px-3">دسته‌بندی</th>
                <th className="py-3.5 px-3">حداقل موجودی</th>
                <th className="py-3.5 px-3">قیمت واحد</th>
                <th className="py-3.5 px-3">ارزش کل</th>
                <th className="py-3.5 px-3">وضعیت</th>
                <th className="py-3.5 px-3">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredItems.map(function (item, index) {
                let statusStyle = 'bg-emerald-50 text-emerald-600';
                if (item.status === 'کم‌موجود') {
                  statusStyle = 'bg-amber-50 text-amber-500';
                }

                return (
                  <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium">{index + 1}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy">{item.name}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium text-gray-700" dir="ltr">{item.code}</td>
                    <td className="py-3.5 px-3 text-gray-700 font-Vazirmatn-Medium">{item.category}</td>
                    <td className="py-3.5 px-3 text-gray-700 font-Vazirmatn-Medium">{item.minStock}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy" dir="ltr">{item.unitPrice}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy" dir="ltr">{item.totalValue}</td>
                    <td className="py-3.5 px-3">
                      <span className={`inline-block text-[11.5px] font-Vazirmatn-Bold px-3.5 py-1 rounded-full ${statusStyle}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center justify-center gap-2">
                        <button className="w-7 h-7 rounded-full bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer"><FaEye className="text-[12px]" /></button>
                        <button className="w-7 h-7 rounded-full bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer"><FaPen className="text-[11px]" /></button>
                        <button onClick={function () { handleDelete(item.id); }} className="w-7 h-7 rounded-full bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center cursor-pointer"><FaTrashAlt className="text-[11px]" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* فوتر جدول و صفحه‌بندی */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 border-t border-gray-100 text-[12px] text-gray-600">
          <div>
            نمایش <span className="font-Vazirmatn-Bold text-Dark-Navy">1</span> تا <span className="font-Vazirmatn-Bold text-Dark-Navy">{filteredItems.length}</span> از <span className="font-Vazirmatn-Bold text-Dark-Navy">{items.length}</span> قلم
          </div>

          <div className="flex items-center gap-1.5">
            <button className="w-7 h-7 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center cursor-pointer font-bold">»</button>
            <button className="w-7 h-7 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center cursor-pointer font-bold">›</button>
            <button onClick={function () { setCurrentPage(1); }} className={`w-7 h-7 rounded-lg font-Vazirmatn-Bold cursor-pointer ${currentPage === 1 ? 'bg-[#0066FF] text-white' : 'bg-gray-100 text-gray-600'}`}>1</button>
            <button className="w-7 h-7 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center cursor-pointer font-bold">‹</button>
            <button className="w-7 h-7 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center cursor-pointer font-bold">«</button>
          </div>
        </div>
      </div>
      {/* ردیف پایینی: فعالیت‌های اخیر و دسته‌بندی‌های مواد */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

        {/* ستون راست (۴ ستون): فعالیت‌های اخیر */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaRegClock className="text-[#0066FF] text-[18px]" />
            <span>فعالیت‌های اخیر</span>
          </div>

          <div className="flex flex-col gap-3.5 my-auto text-[12.5px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaPlusCircle className="text-[#0066FF] text-[15px]" />
                <span className="font-Vazirmatn-Bold text-Dark-Navy">افزودن قلم جدید: کامپوزیت A2</span>
              </div>
              <span className="text-[11.5px] text-gray-400">امروز 14:30</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaMinusCircle className="text-red-500 text-[15px]" />
                <span className="font-Vazirmatn-Bold text-Dark-Navy">کاهش موجودی: دستکش معاینه</span>
              </div>
              <span className="text-[11.5px] text-gray-400">امروز 12:20</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaPlusCircle className="text-emerald-500 text-[15px]" />
                <span className="font-Vazirmatn-Bold text-Dark-Navy">ورود موجودی: ماسک جراحی</span>
              </div>
              <span className="text-[11.5px] text-gray-400">دیروز 16:45</span>
            </div>
          </div>
        </div>

        {/* ستون چپ (۸ ستون): دسته‌بندی‌های مواد */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaBox className="text-[#0066FF] text-[18px]" />
            <span>دسته‌بندی‌های مواد</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 my-auto">
            {/* دسته ۱ */}
            <div className="bg-[#E6F8F6] border border-[#C6EFEA] rounded-2xl p-3 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer hover:shadow-xs">
              <FaMagic className="text-teal-500 text-[20px]" />
              <span className="text-[12px] font-Vazirmatn-Bold text-Dark-Navy">مواد ضدعفونی</span>
              <span className="text-[11px] text-gray-500">(10 قلم)</span>
            </div>

            {/* دسته ۲ */}
            <div className="bg-[#FFEEEE] border border-[#FFD6D6] rounded-2xl p-3 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer hover:shadow-xs">
              <FaFlask className="text-red-500 text-[20px]" />
              <span className="text-[12px] font-Vazirmatn-Bold text-Dark-Navy">مواد قالب‌گیری</span>
              <span className="text-[11px] text-gray-500">(8 قلم)</span>
            </div>

            {/* دسته ۳ */}
            <div className="bg-[#EAF2FF] border border-[#D1E2FF] rounded-2xl p-3 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer hover:shadow-xs">
              <FaTooth className="text-[#0066FF] text-[20px]" />
              <span className="text-[12px] font-Vazirmatn-Bold text-Dark-Navy">مواد ترمیمی</span>
              <span className="text-[11px] text-gray-500">(20 قلم)</span>
            </div>

            {/* دسته ۴ */}
            <div className="bg-[#FFF7E6] border border-[#FFE6B3] rounded-2xl p-3 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer hover:shadow-xs">
              <FaTooth className="text-amber-500 text-[20px]" />
              <span className="text-[12px] font-Vazirmatn-Bold text-Dark-Navy">مواد جراحی</span>
              <span className="text-[11px] text-gray-500">(15 قلم)</span>
            </div>

            {/* دسته ۵ */}
            <div className="bg-[#E8F8EE] border border-[#C8EED6] rounded-2xl p-3 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer hover:shadow-xs">
              <FaShieldAlt className="text-emerald-500 text-[20px]" />
              <span className="text-[12px] font-Vazirmatn-Bold text-Dark-Navy">مواد بهداشتی</span>
              <span className="text-[11px] text-gray-500">(18 قلم)</span>
            </div>

            {/* دسته ۶ */}
            <div className="bg-[#F2EFFF] border border-[#DDD6FE] rounded-2xl p-3 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer hover:shadow-xs">
              <FaSyringe className="text-indigo-500 text-[20px]" />
              <span className="text-[12px] font-Vazirmatn-Bold text-Dark-Navy">ابزار و لوازم</span>
              <span className="text-[11px] text-gray-500">(12 قلم)</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default InventoryManegmentBottom;
