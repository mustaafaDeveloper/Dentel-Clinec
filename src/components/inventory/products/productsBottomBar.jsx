import React, { useState, useEffect } from 'react';
import { FaEye, FaPen, FaTrashAlt, FaChartBar, FaExclamationTriangle, FaChartPie } from "react-icons/fa";

import ProductsJson from './productsJson/productsJson';

function ProductsBottomBar() {
  const [products, setProducts] = useState(ProductsJson);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('دسته‌بندی');
  const [selectedStatus, setSelectedStatus] = useState('وضعیت');
  const [selectedUnit, setSelectedUnit] = useState('واحد اندازه‌گیری');
  const [currentPage, setCurrentPage] = useState(1);

  // گوش دادن به تغییرات نوار جستجو و فیلترهای بخش بالایی
  useEffect(function () {
    localStorage.removeItem('prod_search');
    localStorage.removeItem('prod_category');
    localStorage.removeItem('prod_status');
    localStorage.removeItem('prod_unit');

    function handleFilterChange() {
      setSearchText(localStorage.getItem('prod_search') || '');
      setSelectedCategory(localStorage.getItem('prod_category') || 'دسته‌بندی');
      setSelectedStatus(localStorage.getItem('prod_status') || 'وضعیت');
      setSelectedUnit(localStorage.getItem('prod_unit') || 'واحد اندازه‌گیری');
    }

    window.addEventListener('storage', handleFilterChange);
    return function () {
      window.removeEventListener('storage', handleFilterChange);
    };
  }, []);

  // تابع حذف محصول از جدول
  function handleDelete(id) {
    const updated = products.filter(function (item) {
      return item.id !== id;
    });
    setProducts(updated);
  }

  // فیلتر کردن محصولات با شرط‌های ساده
  const filteredProducts = products.filter(function (item) {
    const matchSearch = item.name.includes(searchText) || item.code.toLowerCase().includes(searchText.toLowerCase());

    let matchCategory = true;
    if (selectedCategory !== 'دسته‌بندی') {
      matchCategory = (item.category === selectedCategory);
    }

    let matchStatus = true;
    if (selectedStatus !== 'وضعیت') {
      matchStatus = (item.status === selectedStatus);
    }

    let matchUnit = true;
    if (selectedUnit !== 'واحد اندازه‌گیری') {
      matchUnit = (item.unit === selectedUnit);
    }

    return matchSearch && matchCategory && matchStatus && matchUnit;
  });

  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy">
      {/* جدول محصولات انبار */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-center text-[13px]">
            <thead>
              <tr className="bg-[#EEF4FF] text-Dark-Navy font-Vazirmatn-Bold">
                <th className="py-3.5 px-3">#</th>
                <th className="py-3.5 px-3">نام محصول</th>
                <th className="py-3.5 px-3">کد محصول</th>
                <th className="py-3.5 px-3">دسته‌بندی</th>
                <th className="py-3.5 px-3">موجودی</th>
                <th className="py-3.5 px-3">واحد اندازه‌گیری</th>
                <th className="py-3.5 px-3">حداقل موجودی</th>
                <th className="py-3.5 px-3">قیمت خرید</th>
                <th className="py-3.5 px-3">تاریخ انقضا</th>
                <th className="py-3.5 px-3">وضعیت</th>
                <th className="py-3.5 px-3">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map(function (item, index) {
                let statusStyle = 'bg-emerald-50 text-emerald-600';
                if (item.status === 'در حال اتمام') {
                  statusStyle = 'bg-amber-50 text-amber-500';
                } else if (item.status === 'ناموجود') {
                  statusStyle = 'bg-red-50 text-red-500';
                }

                return (
                  <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium">{index + 1}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy">{item.name}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium text-gray-700" dir="ltr">{item.code}</td>
                    <td className="py-3.5 px-3">
                      <span className="inline-block bg-blue-50/80 text-[#0066FF] text-[11.5px] font-Vazirmatn-Medium px-3.5 py-1 rounded-full">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy">{item.stock}</td>
                    <td className="py-3.5 px-3 text-gray-600">{item.unit}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium text-gray-700">{item.minStock}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy" dir="ltr">{item.buyPrice}</td>
                    <td className="py-3.5 px-3 text-gray-600 font-Vazirmatn-Medium">{item.expDate}</td>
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
            نمایش <span className="font-Vazirmatn-Bold text-Dark-Navy">1</span> تا <span className="font-Vazirmatn-Bold text-Dark-Navy">{filteredProducts.length}</span> از <span className="font-Vazirmatn-Bold text-Dark-Navy">{products.length}</span> محصول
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
      {/* ردیف پایینی: ۳ کارت آمار و نمودار */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* کارت ۱ (راست): ارزش موجودی بر اساس دسته‌بندی (نمودار ستونی ساده) */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaChartBar className="text-[#0066FF] text-[18px]" />
            <span>ارزش موجودی بر اساس دسته‌بندی</span>
          </div>

          <div className="flex items-end justify-between h-36 pt-4 px-2">
            {/* محور اعداد */}
            <div className="flex flex-col justify-between h-28 text-[10px] text-gray-400 font-bold pb-5">
              <span>100K</span>
              <span>50K</span>
              <span>0</span>
            </div>

            {/* ستون‌ها */}
            <div className="flex items-end justify-around flex-1 gap-3">
              <div className="flex flex-col items-center gap-1.5">
                <span className="text-[11px] font-Vazirmatn-Bold text-Dark-Navy">90K</span>
                <div className="w-8 h-24 bg-[#1E6BFF] rounded-t-md"></div>
                <span className="text-[10.5px] font-Vazirmatn-Medium text-gray-600">ابزار و لوازم</span>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <span className="text-[11px] font-Vazirmatn-Bold text-Dark-Navy">70K</span>
                <div className="w-8 h-20 bg-[#1E6BFF] rounded-t-md"></div>
                <span className="text-[10.5px] font-Vazirmatn-Medium text-gray-600">مواد جراحی</span>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <span className="text-[11px] font-Vazirmatn-Bold text-Dark-Navy">50K</span>
                <div className="w-8 h-14 bg-[#1E6BFF] rounded-t-md"></div>
                <span className="text-[10.5px] font-Vazirmatn-Medium text-gray-600">مواد بهداشتی</span>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <span className="text-[11px] font-Vazirmatn-Bold text-Dark-Navy">40K</span>
                <div className="w-8 h-11 bg-[#1E6BFF] rounded-t-md"></div>
                <span className="text-[10.5px] font-Vazirmatn-Medium text-gray-600">مواد ترمیمی</span>
              </div>
            </div>
          </div>
        </div>

        {/* کارت ۲ (وسط): محصولات کم‌موجود */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaExclamationTriangle className="text-red-500 text-[18px]" />
            <span>محصولات کم‌موجود</span>
          </div>

          <div className="flex flex-col gap-4 my-auto text-[12.5px]">
            {/* ردیف ۱ */}
            <div className="flex items-center justify-between gap-3">
              <span className="font-Vazirmatn-Bold text-Dark-Navy w-28">مواد قالب‌گیری</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-red-500 rounded-full"></div>
              </div>
              <span className="font-Vazirmatn-Bold text-Dark-Navy w-14 text-left">5 عدد</span>
            </div>

            {/* ردیف ۲ */}
            <div className="flex items-center justify-between gap-3">
              <span className="font-Vazirmatn-Bold text-Dark-Navy w-28">کامپوزیت A2</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="w-1/2 h-full bg-amber-400 rounded-full"></div>
              </div>
              <span className="font-Vazirmatn-Bold text-Dark-Navy w-14 text-left">10 عدد</span>
            </div>

            {/* ردیف ۳ */}
            <div className="flex items-center justify-between gap-3">
              <span className="font-Vazirmatn-Bold text-Dark-Navy w-28">محلول ضدعفونی</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-[#0066FF] rounded-full"></div>
              </div>
              <span className="font-Vazirmatn-Bold text-Dark-Navy w-14 text-left">20 لیتر</span>
            </div>
          </div>
        </div>

        {/* کارت ۳ (چپ): وضعیت موجودی محصولات */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaChartPie className="text-[#0066FF] text-[18px]" />
            <span>وضعیت موجودی محصولات</span>
          </div>

          <div className="flex items-center justify-around my-auto">
            <div className="flex flex-col gap-3 text-[12px]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">موجود</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">60%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">در حال اتمام</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">25%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">ناموجود</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">15%</span>
              </div>
            </div>

            <div className="w-28 h-28 rounded-full flex items-center justify-center shrink-0" style={{ background: 'conic-gradient(#22C55E 0% 60%, #F59E0B 60% 85%, #EF4444 85% 100%)' }}>
              <div className="w-20 h-20 bg-white rounded-full flex flex-col items-center justify-center text-center shadow-inner leading-tight">
                <span className="text-[16px] font-Vazirmatn-Bold text-Dark-Navy">1,250</span>
                <span className="text-[10.5px] text-gray-500">مجموع</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductsBottomBar;
