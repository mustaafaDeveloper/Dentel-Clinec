import React, { useState, useEffect } from 'react';
import { FaEye, FaPrint, FaFileAlt, FaChartLine, FaBox, FaChartBar, FaArrowDown, FaSignOutAlt, FaPlusSquare } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

import TranscriptionJson from './transcriptionJson/transcriptionJson';

function TranscriptionsBottomBar() {
  const [transactions] = useState(TranscriptionJson);
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState('همه موارد');
  const [selectedCategory, setSelectedCategory] = useState('همه دسته‌ها');

  // گوش دادن به تغییرات نوار جستجو و کارت‌های بالای صفحه
  useEffect(function () {
    localStorage.removeItem('tr_search');
    localStorage.removeItem('tr_type');
    localStorage.removeItem('tr_category');

    function handleFilterChange() {
      setSearchText(localStorage.getItem('tr_search') || '');
      setSelectedType(localStorage.getItem('tr_type') || 'همه موارد');
      setSelectedCategory(localStorage.getItem('tr_category') || 'همه دسته‌ها');
    }

    window.addEventListener('storage', handleFilterChange);
    return function () {
      window.removeEventListener('storage', handleFilterChange);
    };
  }, []);

  // فیلتر کردن ردیف‌های جدول با شرط ساده
  const filteredList = transactions.filter(function (item) {
    const matchSearch = item.product.includes(searchText) || item.user.includes(searchText) || item.desc.includes(searchText);

    let matchType = true;
    if (selectedType !== 'همه موارد') {
      matchType = (item.type === selectedType);
    }

    let matchCategory = true;
    if (selectedCategory !== 'همه دسته‌ها') {
      matchCategory = (item.category === selectedCategory);
    }

    return matchSearch && matchType && matchCategory;
  });

  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy">
      {/* جدول تراکنش‌ها */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-center text-[13px]">
            <thead>
              <tr className="bg-[#EEF4FF] text-Dark-Navy font-Vazirmatn-Bold">
                <th className="py-3.5 px-3">#</th>
                <th className="py-3.5 px-3">تاریخ و زمان</th>
                <th className="py-3.5 px-3">نوع عملیات</th>
                <th className="py-3.5 px-3">محصول</th>
                <th className="py-3.5 px-3">تعداد</th>
                <th className="py-3.5 px-3">واحد</th>
                <th className="py-3.5 px-3">کاربر</th>
                <th className="py-3.5 px-3">توضیحات</th>
                <th className="py-3.5 px-3">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredList.map(function (item, index) {
                // تعیین رنگ برچسب نوع عملیات با شرط ساده
                let badgeStyle = 'bg-emerald-50 text-emerald-600';
                if (item.type === 'خروج کالا') {
                  badgeStyle = 'bg-red-50 text-red-500';
                } else if (item.type === 'مصرف در درمان') {
                  badgeStyle = 'bg-blue-50 text-[#0066FF]';
                } else if (item.type === 'برگشت کالا') {
                  badgeStyle = 'bg-amber-50 text-amber-500';
                } else if (item.type === 'تعدیل موجودی') {
                  badgeStyle = 'bg-purple-50 text-purple-600';
                }

                return (
                  <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium">{index + 1}</td>
                    <td className="py-3.5 px-3 text-gray-600 font-Vazirmatn-Medium" dir="ltr">{item.dateTime}</td>
                    <td className="py-3.5 px-3">
                      <span className={`inline-block text-[11.5px] font-Vazirmatn-Bold px-3.5 py-1 rounded-full ${badgeStyle}`}>
                        {item.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy">{item.product}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold" dir="ltr">
                      <div className="inline-flex items-center gap-1">
                        <span>{item.qty}</span>
                        {item.qty.includes('+') && (
                          <span className="w-5 h-5 rounded-full bg-gray-100 text-gray-500 inline-flex items-center justify-center text-[10px]">
                            <IoIosArrowDown />
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-gray-600">{item.unit}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium text-gray-700">{item.user}</td>
                    <td className="py-3.5 px-3 text-gray-600">{item.desc}</td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center justify-center gap-2">
                        <button className="w-7 h-7 rounded-lg bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer"><FaEye className="text-[12px]" /></button>
                        <button className="w-7 h-7 rounded-lg bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer"><FaPrint className="text-[11px]" /></button>
                        <button className="w-7 h-7 rounded-lg bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer"><FaFileAlt className="text-[11px]" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {/* ردیف پایینی: ۳ کارت آمار، آخرین تراکنش‌ها و روند تراکنش‌ها */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* کارت ۱ (راست): آمار تراکنش‌ها */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaChartBar className="text-[#0066FF] text-[18px]" />
            <span>آمار تراکنش‌ها</span>
          </div>

          <div className="flex items-center justify-around my-auto">
            <div className="flex flex-col gap-2.5 text-[12px]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">ورود کالا</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">40%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">خروج کالا</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">30%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">مصرف در درمان</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">20%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">برگشت کالا</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">10%</span>
              </div>
            </div>

            <div className="w-28 h-28 rounded-full flex items-center justify-center shrink-0" style={{ background: 'conic-gradient(#22C55E 0% 40%, #EF4444 40% 70%, #0066FF 70% 90%, #F59E0B 90% 100%)' }}>
              <div className="w-20 h-20 bg-white rounded-full flex flex-col items-center justify-center text-center shadow-inner leading-tight">
                <span className="text-[18px] font-Vazirmatn-Bold text-Dark-Navy">245</span>
                <span className="text-[10.5px] text-gray-500">کل تراکنش‌ها</span>
              </div>
            </div>
          </div>
        </div>

        {/* کارت ۲ (وسط): آخرین تراکنش‌ها */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaBox className="text-[#0066FF] text-[18px]" />
            <span>آخرین تراکنش‌ها</span>
          </div>

          <div className="flex flex-col gap-3.5 my-auto text-[12px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-[13px]"><FaArrowDown /></span>
                <div className="flex flex-col">
                  <span className="font-Vazirmatn-Bold text-[#0066FF]">ورود کالا - دستکش معاینه</span>
                  <span className="text-[11px] text-gray-400">توسط علی محمدی · 2 ساعت پیش</span>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center text-[13px]"><FaSignOutAlt /></span>
                <div className="flex flex-col">
                  <span className="font-Vazirmatn-Bold text-[#0066FF]">خروج کالا - کامپوزیت A2</span>
                  <span className="text-[11px] text-gray-400">توسط دکتر کریمی · 3 ساعت پیش</span>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-[#0066FF] flex items-center justify-center text-[13px]"><FaPlusSquare /></span>
                <div className="flex flex-col">
                  <span className="font-Vazirmatn-Bold text-[#0066FF]">مصرف در درمان - مواد بی‌حسی</span>
                  <span className="text-[11px] text-gray-400">توسط دکتر کریمی · 5 ساعت پیش</span>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF]"></span>
            </div>
          </div>
        </div>

        {/* کارت ۳ (چپ): روند تراکنش‌ها */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaChartLine className="text-[#0066FF] text-[18px]" />
            <span>روند تراکنش‌ها</span>
          </div>

          <div className="flex flex-col justify-between h-32 pt-2" dir="ltr">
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
                <path d="M 10 60 L 130 35 L 250 10" fill="none" stroke="#0066FF" strokeWidth="2.5" />
                <circle cx="10" cy="60" r="4.5" fill="#0066FF" />
                <circle cx="130" cy="35" r="4.5" fill="#0066FF" />
                <circle cx="250" cy="10" r="4.5" fill="#0066FF" />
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

      </div>
    </div>
  );
}

export default TranscriptionsBottomBar;
