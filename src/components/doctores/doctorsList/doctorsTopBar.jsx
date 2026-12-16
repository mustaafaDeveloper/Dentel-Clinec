import React from 'react';
import {
  FaUserPlus,
  FaStethoscope,
  FaUserMd,
  FaCalendarAlt,
  FaUsers,
} from 'react-icons/fa';
import { FiChevronLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const DoctorsTopBar = ({ onAddDoctor }) => {
  return (
    <div className="w-full space-y-4 font-Vazirmatn-Regular">
      {/* ردیف اول: بردکرامب، عنوان صفحه و دکمه افزودن */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        {/* سمت راست */}
        <div className="flex flex-col gap-2">
          {/* Breadcrumb */}
          <nav className="inline-flex items-center gap-1.5 bg-White border border-Gray-200 rounded-full px-3.5 py-1 text-xs w-fit shadow-2xs">
            <span className="text-SecondaryText hover:text-Primary-Blue cursor-pointer transition-colors">
              خانه
            </span>
            <FiChevronLeft className="w-3.5 h-3.5 text-MutedText" />
            <span className="text-DarkText font-Vazirmatn-Medium">
              داکتران
            </span>
          </nav>

          {/* عنوان صفحه */}
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-Light-Blue/80 text-Primary-Blue">
              <FaUserPlus className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-Vazirmatn-Bold text-DarkText">
              مدیریت داکتران
            </h1>
          </div>
        </div>

        {/* سمت چپ: دکمه افزودن داکتر جدید */}
        <button
          onClick={onAddDoctor}
          className="inline-flex items-center gap-2 bg-Primary-Blue hover:bg-Secondary-Blue text-White font-Vazirmatn-Medium text-sm px-5 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
        >
          <FaUserPlus className="w-4 h-4" />
          <Link to='/doctores/create'>+ افزودن داکتر جدید</Link>
        </button>
      </div>

      {/* ردیف دوم: ۴ کارت آماری با تناسب اصلی */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* کارت ۱: متخصص مختلف */}
        <div className="bg-[#EEF4FF] border border-[#DCE8FF] rounded-2xl py-4 px-5 flex flex-col items-center justify-center text-center shadow-2xs">
          <FaStethoscope className="w-6 h-6 text-Primary-Blue mb-1.5" />
          <span className="text-xl font-Vazirmatn-Bold text-DarkText">
            ۴
          </span>
          <span className="text-[13px] font-Vazirmatn-Medium text-DarkText mt-0.5">
            متخصص مختلف
          </span>
        </div>

        {/* کارت ۲: مجموع داکتران */}
        <div className="bg-[#EEF4FF] border border-[#DCE8FF] rounded-2xl py-4 px-5 flex flex-col items-center justify-center text-center shadow-2xs">
          <FaUserMd className="w-6 h-6 text-Primary-Blue mb-1.5" />
          <span className="text-xl font-Vazirmatn-Bold text-DarkText">
            ۶
          </span>
          <span className="text-[13px] font-Vazirmatn-Medium text-DarkText mt-0.5">
            مجموع داکتران
          </span>
        </div>

        {/* کارت ۳: داکتر فعال */}
        <div className="bg-[#DCFCE7]/80 border border-[#BBF7D0] rounded-2xl py-4 px-5 flex flex-col items-center justify-center text-center shadow-2xs">
          <FaCalendarAlt className="w-6 h-6 text-Success mb-1.5" />
          <span className="text-xl font-Vazirmatn-Bold text-DarkText">
            ۸
          </span>
          <span className="text-[13px] font-Vazirmatn-Medium text-DarkText mt-0.5">
            داکتر فعال
          </span>
        </div>

        {/* کارت ۴: تعداد کل بیماران مراجعه‌کننده */}
        <div className="bg-[#EDE9FE]/80 border border-[#DDD6FE] rounded-2xl py-4 px-5 flex flex-col items-center justify-center text-center shadow-2xs">
          <FaUsers className="w-6 h-6 text-Primary-Blue mb-1.5" />
          <span className="text-xl font-Vazirmatn-Bold text-DarkText">
            ۵۰
          </span>
          <span className="text-[13px] font-Vazirmatn-Medium text-DarkText mt-0.5">
            تعداد کل بیماران مراجعه‌کننده
          </span>
        </div>
      </div>
    </div>
  );
};

export default DoctorsTopBar;
