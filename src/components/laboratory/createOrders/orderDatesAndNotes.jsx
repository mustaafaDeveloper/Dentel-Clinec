import React from 'react';
import { FaRegCalendarAlt, FaChevronDown } from 'react-icons/fa';

const OrderDatesAndNotes = () => {
    return (
        <div className="w-full lg:flex-1 font-Vazirmatn-Regular">
            <div className="bg-White border border-Gray-200 rounded-2xl shadow-sm overflow-hidden">

                <div className="px-6 py-3 border-b border-Gray-200 flex items-center gap-2.5">
                    <FaRegCalendarAlt className="text-Primary-Blue text-lg" />
                    <h2 className="text-base font-Vazirmatn-Bold text-DarkText">
                        تاریخ‌ها و توضیحات
                    </h2>
                </div>

                {/* ردیف تاریخ‌ها (دو ستونه در تبلت و دسکتاپ با جداکننده عمودی) */}
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-Gray-200 border-b border-Gray-200">

                    {/* تاریخ ارسال */}
                    <div className="px-5 py-3">
                        <label className="block text-sm font-Vazirmatn-Bold text-DarkText mb-2.5">
                            تاریخ ارسال <span className="text-Danger">*</span>
                        </label>

                        <div className="relative flex items-center">
                            <FaChevronDown className="absolute right-3.5 text-Gray-600 text-[10px] pointer-events-none" />
                            <input
                                type="text"
                                defaultValue="۱۴۰۴/۰۹/۰۱"
                                required
                                className="w-full bg-White border border-Gray-200 rounded-xl pr-9 pl-10 py-2.5 text-sm font-Vazirmatn-Medium text-Gray-700 focus:outline-none focus:border-Primary-Blue"
                            />
                            <FaRegCalendarAlt className="absolute left-3.5 text-Gray-700 text-base pointer-events-none" />
                        </div>
                    </div>

                    {/* تاریخ تحویل مورد انتظار */}
                    <div className="px-5 py-3">
                        <label className="block text-sm font-Vazirmatn-Bold text-DarkText mb-2.5">
                            تاریخ تحویل مورد انتظار <span className="text-Danger">*</span>
                        </label>

                        <div className="relative flex items-center">
                            <FaChevronDown className="absolute right-3.5 text-Gray-600 text-[10px] pointer-events-none" />
                            <input
                                type="text"
                                defaultValue="۱۴۰۴/۰۹/۱۵"
                                required
                                className="w-full bg-White border border-Gray-200 rounded-xl pr-9 pl-10 py-2.5 text-sm font-Vazirmatn-Medium text-Gray-700 focus:outline-none focus:border-Primary-Blue"
                            />
                            <FaRegCalendarAlt className="absolute left-3.5 text-Gray-700 text-base pointer-events-none" />
                        </div>
                    </div>

                </div>

                {/* بخش توضیحات اضافی */}
                <div className="px-5 pt-2">
                    <label className="block text-sm font-Vazirmatn-Bold text-DarkText mb-2.5">
                        توضیحات اضافی
                    </label>

                    <textarea
                        rows="4"
                        maxLength={500}
                        placeholder="توضیحات مربوط به سفارش را اینجا بنویسید..."
                        className="w-full bg-White border border-Gray-200 rounded-xl p-3.5 text-xs sm:text-sm text-Gray-700 placeholder:text-MutedText focus:outline-none focus:border-Primary-Blue resize-y"
                    />

                    {/* شمارنده کاراکتر پایین کادر */}
                    <div className="text-left">
                        <span dir="ltr" className="text-xs font-Vazirmatn-Medium text-Gray-500">
                            0/500
                        </span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default OrderDatesAndNotes;
