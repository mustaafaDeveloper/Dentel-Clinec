import React, { useState } from 'react';
import { FaSearch, FaFilter, FaEye, FaPen, FaTrashAlt, FaCheckCircle, FaPlayCircle, FaTimesCircle, FaRegCalendarAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

import TreatmentJson from '../jsontreatment/treatmentJson';
// فراخوانی صفحه پروفایل (در صورت نیاز مسیر فایل را با پوشه خودت هماهنگ کن)
import TreatmentProfileTopBar from '../treatmentProfile/treatmentProfileTopBar';

function TreatmentsList() {
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState('همه انواع درمان‌ها');
  const [selectedStatus, setSelectedStatus] = useState('همه وضعیت‌ها');
  const [currentPage, setCurrentPage] = useState(1);

  // این متغیر نگه می‌دارد که کدام بیمار انتخاب شده است (در ابتدا خالی است)
  const [selectedTreatment, setSelectedTreatment] = useState(null);

  // اگر کاربری روی یکی از ردیف‌ها کلیک کرده باشد، صفحه پروفایل را نشان بده
  if (selectedTreatment !== null) {
    return (
      <TreatmentProfileTopBar
        item={selectedTreatment}
        onBack={function () { setSelectedTreatment(null); }}
      />
    );
  }

  const filteredList = TreatmentJson.filter(function (item) {
    const matchSearch = item.patient.includes(searchText) || item.type.includes(searchText) || item.code.toLowerCase().includes(searchText.toLowerCase());

    let matchType = true;
    if (selectedType !== 'همه انواع درمان‌ها') {
      matchType = (item.type === selectedType);
    }

    let matchStatus = true;
    if (selectedStatus !== 'همه وضعیت‌ها') {
      matchStatus = (item.status === selectedStatus);
    }

    return matchSearch && matchType && matchStatus;
  });

  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy">

      {/* نوار جستجو و فیلترها */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 items-end">

          {/* فیلد جستجو */}
          <div className="lg:col-span-3">
            <div className="relative">
              <FaSearch className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[14px]" />
              <input
                type="text"
                value={searchText}
                onChange={function (e) { setSearchText(e.target.value); }}
                placeholder="جستجو بر اساس نام بیمار، نوع درمان..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pr-10 pl-3 py-2.5 text-[12.5px] focus:outline-none focus:border-[#0066FF]"
              />
            </div>
          </div>

          {/* فیلتر نوع درمان */}
          <div className="lg:col-span-2">
            <label className="block text-[11.5px] font-Vazirmatn-Bold text-Dark-Navy mb-1.5 mr-1">نوع درمان</label>
            <div className="relative">
              <select
                value={selectedType}
                onChange={function (e) { setSelectedType(e.target.value); }}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
              >
                <option>همه انواع درمان‌ها</option>
                <option>پرکردن دندان</option>
                <option>عصب‌کشی دندان</option>
                <option>جرم‌گیری دندان</option>
                <option>درمان لثه</option>
                <option>کشیدن دندان</option>
              </select>
              <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* فیلتر تاریخ شروع */}
          <div className="lg:col-span-2">
            <label className="block text-[11.5px] font-Vazirmatn-Bold text-Dark-Navy mb-1.5 mr-1">تاریخ شروع</label>
            <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] text-gray-500">
              <FaRegCalendarAlt className="text-[#0066FF] ml-2" />
              <span>انتخاب تاریخ...</span>
              <IoIosArrowDown className="mr-auto text-gray-400" />
            </div>
          </div>

          {/* فیلتر تاریخ پایان */}
          <div className="lg:col-span-2">
            <label className="block text-[11.5px] font-Vazirmatn-Bold text-Dark-Navy mb-1.5 mr-1">تاریخ پایان</label>
            <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] text-gray-500">
              <FaRegCalendarAlt className="text-[#0066FF] ml-2" />
              <span>انتخاب تاریخ...</span>
              <IoIosArrowDown className="mr-auto text-gray-400" />
            </div>
          </div>

          {/* فیلتر وضعیت درمان */}
          <div className="lg:col-span-2">
            <label className="block text-[11.5px] font-Vazirmatn-Bold text-Dark-Navy mb-1.5 mr-1">وضعیت درمان</label>
            <div className="relative">
              <select
                value={selectedStatus}
                onChange={function (e) { setSelectedStatus(e.target.value); }}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
              >
                <option>همه وضعیت‌ها</option>
                <option>تکمیل‌شده</option>
                <option>در حال انجام</option>
                <option>انجام‌شده</option>
                <option>لغوشده</option>
              </select>
              <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* دکمه فیلتر کردن */}
          <div className="lg:col-span-1">
            <button
              onClick={function () {
                setSearchText('');
                setSelectedType('همه انواع درمان‌ها');
                setSelectedStatus('همه وضعیت‌ها');
              }}
              title="پاک کردن فیلترها"
              className="w-full bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[12.5px] py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <FaFilter className="text-[12px]" />
              <span>فیلتر کردن</span>
            </button>
          </div>

        </div>
      </div>
      {/* جدول لیست درمان‌ها */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-center text-[13px]">
            <thead>
              <tr className="bg-[#EEF4FF] text-Dark-Navy font-Vazirmatn-Bold">
                <th className="py-3.5 px-3">#</th>
                <th className="py-3.5 px-3">شماره درمان</th>
                <th className="py-3.5 px-3">بیمار</th>
                <th className="py-3.5 px-3">نوع درمان</th>
                <th className="py-3.5 px-3">تعداد جلسات</th>
                <th className="py-3.5 px-3">تاریخ شروع</th>
                <th className="py-3.5 px-3">تاریخ پایان</th>
                <th className="py-3.5 px-3">هزینه (AFN)</th>
                <th className="py-3.5 px-3">وضعیت</th>
                <th className="py-3.5 px-3">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredList.map(function (item, index) {
                let badgeStyle = 'bg-emerald-50 text-emerald-600';
                let badgeIcon = <FaCheckCircle className="text-emerald-500 text-[13px]" />;

                if (item.status === 'در حال انجام') {
                  badgeStyle = 'bg-amber-50 text-amber-600';
                  badgeIcon = <FaPlayCircle className="text-amber-500 text-[13px]" />;
                } else if (item.status === 'انجام‌شده') {
                  badgeStyle = 'bg-blue-50 text-[#0066FF]';
                  badgeIcon = <FaCheckCircle className="text-[#0066FF] text-[13px]" />;
                } else if (item.status === 'لغوشده') {
                  badgeStyle = 'bg-purple-50 text-purple-600';
                  badgeIcon = <FaTimesCircle className="text-purple-500 text-[13px]" />;
                }

                return (
                  <tr
                    key={item.id}
                    onClick={function () { setSelectedTreatment(item); }}
                    className="hover:bg-blue-50/40 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium">{index + 1}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium text-gray-700">{item.code}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy">{item.patient}</td>
                    <td className="py-3.5 px-3 text-gray-700">{item.type}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Medium">{item.sessions}</td>
                    <td className="py-3.5 px-3 text-gray-600">{item.startDate}</td>
                    <td className="py-3.5 px-3 text-gray-600">{item.endDate}</td>
                    <td className="py-3.5 px-3 font-Vazirmatn-Bold text-Dark-Navy">{item.cost}</td>
                    <td className="py-3.5 px-3">
                      <span className={`inline-flex items-center gap-1.5 text-[11.5px] font-Vazirmatn-Medium px-3 py-1 rounded-full ${badgeStyle}`}>
                        {badgeIcon}
                        <span>{item.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-3" onClick={function (e) { e.stopPropagation(); }}>
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={function () { setSelectedTreatment(item); }}
                          title="مشاهده جزئیات"
                          className="w-7 h-7 rounded-full bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer"
                        >
                          <FaEye className="text-[12px]" />
                        </button>
                        <button className="w-7 h-7 rounded-full bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer">
                          <FaPen className="text-[11px]" />
                        </button>
                        <button className="w-7 h-7 rounded-full bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center cursor-pointer">
                          <FaTrashAlt className="text-[11px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* بخش پایین جدول: صفحه‌بندی و متن راهنما */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-4 px-1 text-[12.5px] text-gray-600">
        <div>
          نمایش <span className="font-Vazirmatn-Bold text-Dark-Navy">1</span> تا <span className="font-Vazirmatn-Bold text-Dark-Navy">{filteredList.length}</span> از <span className="font-Vazirmatn-Bold text-Dark-Navy">264</span> درمان
        </div>

        <div className="flex items-center gap-1.5">
          <button className="w-8 h-8 rounded-lg bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer font-bold">
            «
          </button>
          {[1, 2, 3].map(function (page) {
            let pageStyle = 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200';
            if (currentPage === page) {
              pageStyle = 'bg-[#0066FF] text-white';
            }
            return (
              <button
                key={page}
                onClick={function () { setCurrentPage(page); }}
                className={`w-8 h-8 rounded-lg font-Vazirmatn-Bold text-[12.5px] transition-all cursor-pointer ${pageStyle}`}
              >
                {page}
              </button>
            );
          })}
          <button className="w-8 h-8 rounded-lg bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer font-bold">
            »
          </button>
        </div>
      </div>

    </div>
  );
}

export default TreatmentsList;
