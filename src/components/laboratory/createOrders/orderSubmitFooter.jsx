import React from 'react';
import { FaSave, FaUndo, FaCalculator } from 'react-icons/fa';

const OrderSubmitFooter = () => {
    return (
        <div className="w-full max-w-6xl mx-auto pt-4 font-Vazirmatn-Regular">
            <div className="bg-White border border-Gray-200 rounded-2xl px-6 py-4 shadow-sm flex flex-wrap items-center justify-between gap-4">

                {/* دکمه‌های عملیات (سمت راست) */}
                <div className="flex flex-wrap items-center gap-3">
                    <button
                        type="submit"
                        className="flex items-center gap-2 bg-Primary-Blue hover:bg-Secondary-Blue text-White font-Vazirmatn-Bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-sm transition cursor-pointer"
                    >
                        <FaSave className="text-base" />
                        <span>ثبت سفارش</span>
                    </button>

                    <button
                        type="reset"
                        className="flex items-center gap-2 bg-White hover:bg-Gray-100 border border-Gray-200 text-DarkText font-Vazirmatn-Bold text-xs sm:text-sm px-5 py-3 rounded-xl transition cursor-pointer"
                    >
                        <FaUndo className="text-xs" />
                        <span>بازنشانی فرم</span>
                    </button>
                </div>

                {/* نمایش مجموع هزینه (سمت چپ) */}
                <div className="flex items-center gap-3.5 mr-auto sm:mr-0">
                    <div className="text-left">
                        <span className="block text-xs font-Vazirmatn-Medium text-Gray-600">
                            مجموع هزینه:
                        </span>
                        <span dir="ltr" className="block text-lg font-Vazirmatn-ExtraBold text-Primary-Blue mt-0.5">
                            0 AFN
                        </span>
                    </div>

                    <div className="w-11 h-11 rounded-full bg-InfoLight text-Primary-Blue flex items-center justify-center shrink-0">
                        <FaCalculator className="text-lg" />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default OrderSubmitFooter;
