import React from 'react';
import { 
  FaHome, 
  FaPlus, 
  FaBriefcaseMedical, 
  FaCheckCircle, 
  FaRegClock, 
  FaRegCalendarAlt 
} from "react-icons/fa";
import { FaSackDollar } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { Link } from 'react-router-dom';

function TreatmentsTopBar() {
  return (
    <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy mb-6">
      {/* ردیف اول: مسیر صفحه (بردکرامب)، عنوان و دکمه ثبت */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        {/* سمت راست: مسیر صفحه و عنوان مدیریت درمان‌ها */}
        <div className="flex flex-col gap-2">
          <div className="w-fit bg-Light-Blue rounded-full flex items-center gap-2 text-[12px] py-1.5 px-4 font-Vazirmatn-Medium">
            <span className="flex items-center gap-1 text-Dark-Navy cursor-pointer">
              <FaHome className="text-Secondary-Blue text-[15px]" /> خانه
            </span>
            <IoIosArrowForward className="rotate-180 text-gray-400" />
            <span className="text-Secondary-Blue font-bold">درمان‌ها</span>
          </div>
          <div className="flex items-center gap-2.5 mt-1">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#0066FF] flex items-center justify-center text-[18px]">
              <FaBriefcaseMedical />
            </div>
            <h1 className="text-[19px] font-Vazirmatn-Bold text-Dark-Navy">مدیریت درمان‌ها</h1>
          </div>
        </div>

        {/* سمت چپ: دکمه ثبت درمان جدید */}
        <Link to='/treatments/create' className="bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[13.5px] px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer">
          <FaPlus className="text-[14px]" />
          <span>ثبت درمان جدید</span>
        </Link>
      </div>

      {/* ردیف دوم: ۴ کارت آمار */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* کارت ۱: هزینه کل درمان‌ها */}
        <div className="bg-[#E0F7F4] border border-[#BCECE6] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-1.5">
          <div className="text-[#0066FF] text-[26px] mb-1">
            <FaSackDollar />
          </div>
          <span className="text-[22px] font-Vazirmatn-Bold text-Dark-Navy">2,850,000</span>
          <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-600">هزینه کل درمان‌ها (AFN)</span>
        </div>

        {/* کارت ۲: مجموع درمان‌ها */}
        <div className="bg-[#EBF2FF] border border-[#D1E2FF] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-1.5">
          <div className="text-[#0066FF] text-[26px] mb-1">
            <FaRegCalendarAlt />
          </div>
          <span className="text-[22px] font-Vazirmatn-Bold text-Dark-Navy">264</span>
          <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-600">مجموع درمان‌ها</span>
        </div>

        {/* کارت ۳: درمان‌های در حال انجام */}
        <div className="bg-[#E4F8EB] border border-[#C3EED2] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-1.5">
          <div className="text-[#00A859] text-[26px] mb-1">
            <FaRegClock />
          </div>
          <span className="text-[22px] font-Vazirmatn-Bold text-Dark-Navy">75</span>
          <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-600">درمان‌های در حال انجام</span>
        </div>

        {/* کارت ۴: درمان‌های تکمیل‌شده */}
        <div className="bg-[#EBEBFF] border border-[#D4D4FF] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-1.5">
          <div className="text-[#0066FF] text-[26px] mb-1">
            <FaCheckCircle />
          </div>
          <span className="text-[22px] font-Vazirmatn-Bold text-Dark-Navy">189</span>
          <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-600">درمان‌های تکمیل‌شده</span>
        </div>
      </div>
    </div>
  );
}

export default TreatmentsTopBar;
