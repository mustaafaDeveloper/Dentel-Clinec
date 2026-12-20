import React, { useState, useEffect } from 'react';
import { FaEye, FaPen, FaTrashAlt, FaChartBar, FaRegClock, FaShoppingCart, FaChartPie } from "react-icons/fa";
import { FaSackDollar } from "react-icons/fa6";

import JsonIventory from '../jsonProviders/jsonProviders';

function ProvidersBottomBar() {
  const [suppliers, setSuppliers] = useState(JsonIventory);
  const [searchText, setSearchText] = useState('');
  const [selectedSupplier, setSelectedSupplier] = useState('همه تأمین‌کنندگان');
  const [selectedProduct, setSelectedProduct] = useState('همه محصولات');

  // گوش دادن به تغییرات نوار جستجو در بخش بالایی
  useEffect(function () {
    // پاک کردن فیلترهای قبلی هنگام باز شدن صفحه
    localStorage.removeItem('inv_search');
    localStorage.removeItem('inv_supplier');
    localStorage.removeItem('inv_product');

    function handleStorageChange() {
      setSearchText(localStorage.getItem('inv_search') || '');
      setSelectedSupplier(localStorage.getItem('inv_supplier') || 'همه تأمین‌کنندگان');
      setSelectedProduct(localStorage.getItem('inv_product') || 'همه محصولات');
    }

    window.addEventListener('storage', handleStorageChange);
    return function () {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  function handleDelete(id) {
    const updated = suppliers.filter(function (item) {
      return item.id !== id;
    });
    setSuppliers(updated);
  }

  // فیلتر کردن ردیف‌ها با شرط ساده
  const filteredSuppliers = suppliers.filter(function (item) {
    const matchSearch = item.name.includes(searchText) || item.phone.includes(searchText) || item.address.includes(searchText);

    let matchSupplier = true;
    if (selectedSupplier !== 'همه تأمین‌کنندگان') {
      matchSupplier = (item.name === selectedSupplier);
    }

    let matchProduct = true;
    if (selectedProduct !== 'همه محصولات') {
      matchProduct = item.products.includes(selectedProduct);
    }

    return matchSearch && matchSupplier && matchProduct;
  });

  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy">
      {/* بخش اول: جدول تأمین‌کنندگان */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-center text-[13px]">
            <thead>
              <tr className="bg-[#EEF4FF] text-Dark-Navy font-Vazirmatn-Bold">
                <th className="py-3.5 px-3">#</th>
                <th className="py-3.5 px-3">نام تأمین‌کننده</th>
                <th className="py-3.5 px-3">شماره تماس</th>
                <th className="py-3.5 px-3">آدرس</th>
                <th className="py-3.5 px-3">محصولات تأمین‌شده</th>
                <th className="py-3.5 px-3">تاریخ آخرین خرید</th>
                <th className="py-3.5 px-3">بدهکاری</th>
                <th className="py-3.5 px-3">وضعیت</th>
                <th className="py-3.5 px-3">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSuppliers.map(function (item, index) {
                let statusStyle = 'bg-emerald-50 text-emerald-600';
                if (item.status === 'معلق') {
                  statusStyle = 'bg-amber-50 text-amber-500';
                } else if (item.status === 'بدون بدهی') {
                  statusStyle = 'bg-emerald-50 text-emerald-600';
                } else if (item.status === 'غیرفعال') {
                  statusStyle = 'bg-red-50 text-red-500';
                }

                let debtColor = 'text-red-500';
                if (item.debt === '0 AFN') {
                  debtColor = 'text-Dark-Navy';
                }

                return (
                  <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium">{index + 1}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy">{item.name}</td>
                    <td className="py-3.5 px-3 text-gray-600 font-Vazirmatn-Medium" dir="ltr">{item.phone}</td>
                    <td className="py-3.5 px-3 text-gray-600">{item.address}</td>
                    <td className="py-3.5 px-3">
                      <span className="inline-block bg-blue-50/80 text-[#0066FF] text-[11.5px] font-Vazirmatn-Medium px-3.5 py-1 rounded-full">
                        {item.products}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-gray-600 font-Vazirmatn-Medium">{item.lastDate}</td>
                    <td className={`py-3.5 px-3 font-Vazirmatn-Bold ${debtColor}`} dir="ltr">{item.debt}</td>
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
      </div>
      {/* بخش دوم: ۳ کارت پایینی */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* کارت ۱: بدهکاری‌های فعال */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaChartBar className="text-[#0066FF] text-[18px]" />
            <span>بدهکاری‌های فعال</span>
          </div>

          <div className="flex items-center justify-center gap-4 my-auto py-3">
            <div className="w-14 h-14 rounded-full bg-red-50 text-red-500 flex items-center justify-center text-[24px] shrink-0"><FaSackDollar /></div>
            <div className="flex flex-col items-start">
              <span className="text-[22px] font-Vazirmatn-Bold text-red-500" dir="ltr">24,750 AFN</span>
              <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-600 mt-0.5">مجموع بدهکاری تأمین‌کنندگان فعال</span>
            </div>
          </div>
        </div>

        {/* کارت ۲: تاریخچه خریدهای اخیر */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaRegClock className="text-[#0066FF] text-[18px]" />
            <span>تاریخچه خریدهای اخیر</span>
          </div>

          <div className="flex flex-col gap-3.5 my-auto text-[12.5px]">
            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0066FF] flex items-center justify-center text-[12px]"><FaShoppingCart /></span>
                <span className="font-Vazirmatn-Bold text-[#0066FF]">شرکت تجهیزات دندان</span>
              </div>
              <span className="text-gray-500 font-Vazirmatn-Medium">2027/12/05</span>
            </div>

            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0066FF] flex items-center justify-center text-[12px]"><FaShoppingCart /></span>
                <span className="font-Vazirmatn-Bold text-[#0066FF]">بازرگانی سلامت آریا</span>
              </div>
              <span className="text-gray-500 font-Vazirmatn-Medium">2027/11/20</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0066FF] flex items-center justify-center text-[12px]"><FaShoppingCart /></span>
                <span className="font-Vazirmatn-Bold text-[#0066FF]">شرکت دارویی امید</span>
              </div>
              <span className="text-gray-500 font-Vazirmatn-Medium">2027/11/15</span>
            </div>
          </div>
        </div>

        {/* کارت ۳: بدهکاری بر اساس تأمین‌کننده */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaChartPie className="text-[#0066FF] text-[18px]" />
            <span>بدهکاری بر اساس تأمین‌کننده</span>
          </div>

          <div className="flex items-center justify-around my-auto">
            <div className="flex flex-col gap-3 text-[12px]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">شرکت تجهیزات دندان</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">41%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">بازرگانی سلامت آریا</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">34%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                <span className="text-gray-700 font-Vazirmatn-Medium">شرکت دارویی امید</span>
                <span className="font-Vazirmatn-Bold text-Dark-Navy mr-1">25%</span>
              </div>
            </div>

            <div className="w-28 h-28 rounded-full flex items-center justify-center shrink-0" style={{ background: 'conic-gradient(#0066FF 0% 41%, #22C55E 41% 75%, #F59E0B 75% 100%)' }}>
              <div className="w-20 h-20 bg-white rounded-full flex flex-col items-center justify-center text-center shadow-inner leading-tight">
                <span className="text-[14px] font-Vazirmatn-Bold text-Dark-Navy" dir="ltr">120.8K</span>
                <span className="text-[11px] font-Vazirmatn-Bold text-gray-600">AFN</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProvidersBottomBar;
