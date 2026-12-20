import React from 'react';
import {FaRegCalendarAlt, FaCheckCircle, FaRegClock, FaChartBar } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { FaSackDollar } from "react-icons/fa6";

import TreatmentJson from '../jsontreatment/treatmentJson';

function TreatmentBottomBar() {
  const recentTreatments = TreatmentJson.slice(0, 3);

  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy mt-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* کارت ۱: درآمد درمان‌ها */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaSackDollar className="text-[#0066FF] text-[18px]" />
            <span>درآمد درمان‌ها</span>
          </div>

          {/* نمودار خطی ساده با SVG */}
          <div className="relative w-full h-36 flex flex-col justify-between pt-4" dir="ltr">
            {/* برچسب مبلغ بالا */}
            <div className="absolute right-2 -top-1 bg-[#0A192F] text-white text-[11px] font-Vazirmatn-Bold px-2.5 py-1 rounded-md shadow">
              2,850,000 AFN
            </div>

            <div className="flex items-center h-full">
              {/* اعداد محور عمودی */}
              <div className="flex flex-col justify-between h-full text-[10px] text-gray-400 font-bold pr-2">
                <span>3M</span>
                <span>2M</span>
                <span>1M</span>
                <span>0</span>
              </div>

              {/* خط و سایه آبی نمودار */}
              <svg viewBox="0 0 300 100" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0066FF" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#0066FF" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* سایه زیر خط */}
                <path d="M 10 65 Q 50 45, 80 48 T 150 48 T 220 50 T 290 20 L 290 95 L 10 95 Z" fill="url(#blueGrad)" />
                {/* خط آبی اصلی */}
                <path d="M 10 65 Q 50 45, 80 48 T 150 48 T 220 50 T 290 20" fill="none" stroke="#0066FF" strokeWidth="3" />
                {/* نقاط روی نمودار */}
                <circle cx="10" cy="65" r="4" fill="#0066FF" />
                <circle cx="80" cy="48" r="4" fill="#0066FF" />
                <circle cx="150" cy="48" r="4" fill="#0066FF" />
                <circle cx="220" cy="50" r="4" fill="#0066FF" />
                <circle cx="290" cy="20" r="5" fill="#0066FF" stroke="#ffffff" strokeWidth="2" />
              </svg>
            </div>

            {/* ماه‌های سال در پایین نمودار */}
            <div className="flex justify-between text-[11px] text-gray-500 font-Vazirmatn-Medium pl-6 pt-2">
              <span>حوت</span>
              <span>سرطان</span>
              <span>اسد</span>
              <span>میزان</span>
              <span className="text-Dark-Navy font-bold">عقرب</span>
            </div>
          </div>
        </div>
        {/* کارت ۲: درمان‌های اخیر */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaRegCalendarAlt className="text-[#0066FF] text-[18px]" />
            <span>درمان‌های اخیر</span>
          </div>

          <div className="flex flex-col gap-3 my-auto">
            {recentTreatments.map(function (item) {
              // تعیین آیکون بر اساس وضعیت درمان
              let statusIcon = <FaCheckCircle className="text-[#00A859] text-[18px]" />;
              if (item.status === 'در حال انجام') {
                statusIcon = <FaRegClock className="text-[#0066FF] text-[18px]" />;
              }

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-gray-50/80 hover:bg-blue-50/50 border border-gray-100 rounded-xl px-3.5 py-2.5 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    {statusIcon}
                    <span className="text-[13px] font-Vazirmatn-Bold text-Dark-Navy">{item.type}</span>
                  </div>

                  <div className="flex items-center gap-2 text-[12px] text-gray-500 font-Vazirmatn-Medium">
                    <span>{item.startDate}</span>
                    <IoIosArrowBack className="text-gray-400" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* کارت ۳: وضعیت درمان‌ها */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
            <FaChartBar className="text-[#0066FF] text-[18px]" />
            <span>وضعیت درمان‌ها</span>
          </div>

          <div className="flex items-center justify-around my-auto">
            
            {/* نمودار دایره‌ای با CSS ساده (conic-gradient) */}
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center relative"
              style={{
                background: 'conic-gradient(#00A859 0% 72%, #1E88E5 72% 90%, #F44336 90% 100%)'
              }}
            >
              {/* دایره سفید وسط برای توخالی کردن نمودار */}
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-inner">
                <span className="text-[18px] font-Vazirmatn-Bold text-Dark-Navy">72%</span>
              </div>
            </div>

            {/* راهنمای درصدها */}
            <div className="flex flex-col gap-3 text-[12.5px]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00A859]"></span>
                  <span className="text-gray-600">تکمیل‌شده</span>
                </div>
                <span className="font-Vazirmatn-Bold text-Dark-Navy">72%</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1E88E5]"></span>
                  <span className="text-gray-600">در حال انجام</span>
                </div>
                <span className="font-Vazirmatn-Bold text-Dark-Navy">18%</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F44336]"></span>
                  <span className="text-gray-600">لغوشده</span>
                </div>
                <span className="font-Vazirmatn-Bold text-Dark-Navy">10%</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default TreatmentBottomBar;
