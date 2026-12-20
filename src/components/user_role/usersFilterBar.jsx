import React from 'react';
import {
    FaSearch,
    FaRegCalendarAlt,
    FaChevronDown,
    FaPlus,
} from 'react-icons/fa';

const UsersFilterBar = () => {
    return (
        <div className="w-full my-4 font-Vazirmatn-Regular bg-White border border-Gray-200 rounded-2xl p-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2.5">

                {/* فیلترهای سمت راست */}
                <div className="flex flex-wrap items-center gap-2.5 flex-1">

                    {/* ۱. جستجو */}
                    <div className="w-full sm:w-50 relative flex items-center">
                        <FaSearch className="absolute left-3.5 text-Primary-Blue text-sm pointer-events-none" />
                        <input
                            type="text"
                            placeholder="جستجو بر اساس نام یا ایمیل..."
                            className="w-full bg-White border border-Gray-200 rounded-xl pr-3.5 pl-9 py-2.5 text-xs text-Gray-700 placeholder:text-MutedText focus:outline-none focus:border-Primary-Blue"
                        />
                    </div>

                    {/* ۲. تاریخ ثبت از */}
                    <div className="w-full sm:w-32 relative flex items-center">
                        <input
                            type="text"
                            placeholder="تاریخ ثبت از"
                            className="w-full bg-White border border-Gray-200 rounded-xl pr-3.5 pl-9 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-700 placeholder:text-Gray-700 focus:outline-none focus:border-Primary-Blue"
                        />
                        <FaRegCalendarAlt className="absolute left-3 text-Gray-700 text-sm pointer-events-none" />
                    </div>

                    {/* ۳. تاریخ ثبت تا */}
                    <div className="w-full sm:w-32 relative flex items-center">
                        <input
                            type="text"
                            placeholder="تاریخ ثبت تا"
                            className="w-full bg-White border border-Gray-200 rounded-xl pr-3.5 pl-9 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-700 placeholder:text-Gray-700 focus:outline-none focus:border-Primary-Blue"
                        />
                        <FaRegCalendarAlt className="absolute left-3 text-Gray-700 text-sm pointer-events-none" />
                    </div>

                    {/* ۴. نقش */}
                    <div className="w-full sm:w-32 relative flex items-center">
                        <select
                            defaultValue="all"
                            className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-3.5 pl-8 py-2.5 text-xs font-Vazirmatn-Bold text-DarkText focus:outline-none focus:border-Primary-Blue cursor-pointer"
                        >
                            <option value="all">نقش: همه</option>
                            <option value="doctor">داکتر</option>
                            <option value="admin">مدیر سیستم</option>
                            <option value="secretary">منشی</option>
                        </select>
                        <FaChevronDown className="absolute left-3 text-Gray-700 text-[10px] pointer-events-none" />
                    </div>

                    {/* ۵. وضعیت */}
                    <div className="w-full sm:w-32 relative flex items-center">
                        <select
                            defaultValue=""
                            className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-3.5 pl-8 py-2.5 text-xs font-Vazirmatn-Bold text-DarkText focus:outline-none focus:border-Primary-Blue cursor-pointer"
                        >
                            <option value="">وضعیت</option>
                            <option value="active">فعال</option>
                            <option value="inactive">غیرفعال</option>
                        </select>
                        <FaChevronDown className="absolute left-3 text-Gray-700 text-[10px] pointer-events-none" />
                    </div>

                </div>

                {/* دکمه افزودن کاربر (سمت چپ) */}
                <button
                    type="button"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-Primary-Blue hover:bg-Secondary-Blue text-White font-Vazirmatn-Bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
                >
                    <FaPlus className="text-xs" />
                    <span>افزودن کاربر</span>
                </button>

            </div>
        </div>
    );
};

export default UsersFilterBar;
