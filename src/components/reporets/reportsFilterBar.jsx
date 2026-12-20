import React from 'react';
import {
    FaWallet,
    FaChevronDown,
    FaRegCalendarAlt,
    FaDownload,
} from 'react-icons/fa';

const ReportsFilterBar = () => {
    return (
        <div className="w-full font-Vazirmatn-Regular bg-White border border-Gray-200 rounded-2xl p-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">

                {/* فیلترهای سمت راست */}
                <div className="flex flex-wrap items-center gap-3 flex-1">

                    {/* ۱. انتخاب حساب‌ها */}
                    <div className="w-full sm:w-44 relative flex items-center">
                        <FaWallet className="absolute right-3.5 text-Primary-Blue text-sm pointer-events-none" />
                        <select
                            defaultValue="all"
                            className="w-full appearance-none bg-Background border border-Gray-200 rounded-xl pr-10 pl-8 py-2.5 text-xs font-Vazirmatn-Bold text-DarkText focus:outline-none focus:border-Primary-Blue cursor-pointer"
                        >
                            <option value="all">همه حساب‌ها</option>
                            <option value="cash">صندوق نقدی</option>
                            <option value="bank">حساب بانکی</option>
                        </select>
                        <FaChevronDown className="absolute left-3 text-Gray-600 text-[10px] pointer-events-none" />
                    </div>

                    {/* ۲. نوع گزارش */}
                    <div className="w-full sm:w-64 relative flex items-center bg-Background border border-Gray-200 rounded-xl px-3.5 py-2.5">
                        <span className="text-xs font-Vazirmatn-Bold text-Gray-600 ml-2 shrink-0">
                            نوع گزارش:
                        </span>
                        <select
                            defaultValue="income-expense"
                            className="w-full appearance-none bg-transparent pl-5 text-xs font-Vazirmatn-Bold text-DarkText focus:outline-none cursor-pointer"
                        >
                            <option value="income-expense">درآمد و مصارف</option>
                            <option value="income">فقط درآمدها</option>
                            <option value="expense">فقط مصارف</option>
                        </select>
                        <FaChevronDown className="absolute left-3 text-Gray-600 text-[10px] pointer-events-none" />
                    </div>

                    {/* ۳. بازه زمانی */}
                    <div className="w-full sm:w-60 relative flex items-center bg-Background border border-Gray-200 rounded-xl px-3.5 py-2.5">
                        <FaRegCalendarAlt className="text-Primary-Blue text-sm ml-2 shrink-0" />
                        <input
                            type="text"
                            dir="ltr"
                            defaultValue="2027/12/01 - 2027/12/31"
                            className="w-full bg-transparent text-xs font-Vazirmatn-Bold text-DarkText text-center pl-4 focus:outline-none"
                        />
                        <FaChevronDown className="absolute left-3 text-Gray-600 text-[10px] pointer-events-none" />
                    </div>

                </div>

                {/* دکمه دانلود گزارش (سمت چپ) */}
                <button
                    type="button"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-Primary-Blue hover:bg-Secondary-Blue text-White font-Vazirmatn-Bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
                >
                    <FaDownload className="text-xs" />
                    <span>دانلود گزارش</span>
                    <FaChevronDown className="text-[10px] mr-1" />
                </button>

            </div>
        </div>
    );
};

export default ReportsFilterBar;
