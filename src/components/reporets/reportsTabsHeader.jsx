import React from 'react';
import {
    FaChartLine,
    FaMoneyCheckAlt,
    FaUserInjured,
    FaCalendarCheck,
    FaUserMd,
    FaTooth,
    FaChevronDown,
} from 'react-icons/fa';

const ReportsTabsHeader = () => {
    return (
        <div className="w-full font-Vazirmatn-Regular">
            {/* عنوان صفحه */}
            <div className="flex items-center gap-2.5 mb-5">
                <FaChartLine className="text-Primary-Blue text-2xl" />
                <h1 className="text-xl font-Vazirmatn-ExtraBold text-DarkText">
                    گزارش‌ها
                </h1>
            </div>

            {/* تب‌های دسته‌بندی گزارش‌ها */}
            <div className="flex flex-wrap items-center gap-3">

                {/* تب فعال: گزارش مالی */}
                <button
                    type="button"
                    className="flex items-center gap-2 bg-Primary-Blue text-White font-Vazirmatn-Bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-sm cursor-pointer"
                >
                    <FaMoneyCheckAlt className="text-base" />
                    <span>گزارش مالی</span>
                </button>

                {/* تب ۲: گزارش بیماران */}
                <button
                    type="button"
                    className="flex items-center gap-2 bg-White hover:bg-Gray-50 border border-Gray-200 text-DarkText font-Vazirmatn-Bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition cursor-pointer"
                >
                    <FaUserInjured className="text-Primary-Blue text-base" />
                    <span>گزارش بیماران</span>
                    <FaChevronDown className="text-Gray-600 text-[10px] mr-1" />
                </button>

                {/* تب ۳: گزارش نوبت‌ها */}
                <button
                    type="button"
                    className="flex items-center gap-2 bg-White hover:bg-Gray-50 border border-Gray-200 text-DarkText font-Vazirmatn-Bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition cursor-pointer"
                >
                    <FaCalendarCheck className="text-Primary-Blue text-base" />
                    <span>گزارش نوبت‌ها</span>
                </button>

                {/* تب ۴: گزارش داکتران */}
                <button
                    type="button"
                    className="flex items-center gap-2 bg-White hover:bg-Gray-50 border border-Gray-200 text-DarkText font-Vazirmatn-Bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition cursor-pointer"
                >
                    <FaUserMd className="text-Primary-Blue text-base" />
                    <span>گزارش داکتران</span>
                </button>

                {/* تب ۵: گزارش خدمات */}
                <button
                    type="button"
                    className="flex items-center gap-2 bg-White hover:bg-Gray-50 border border-Gray-200 text-DarkText font-Vazirmatn-Bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition cursor-pointer"
                >
                    <FaTooth className="text-Primary-Blue text-base" />
                    <span>گزارش خدمات</span>
                </button>

            </div>
        </div>
    );
};

export default ReportsTabsHeader;
