import React from 'react'
import {
    FaIdCard,
    FaFileInvoice,
    FaGift,
    FaPrint,
    FaCreditCard,
    FaLanguage,
    FaMoneyBillWave,
    FaCog,
    FaChevronLeft,
    FaChevronDown,
} from 'react-icons/fa';

const OptionSettings = () => {
    return (
        <div>
            <div className="w-full max-w-6xl mx-auto font-Vazirmatn-Regular">
                <div className="bg-Background border border-Gray-200 rounded-2xl p-6 shadow-sm">

                    {/* گرید ۳ ستونه کارت‌های تنظیمات */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                        {/* ۱. تنظیمات شماره پرونده */}
                        <div className="bg-White border border-Gray-200 rounded-xl p-4 flex items-center justify-between gap-3 hover:border-Secondary-Blue transition cursor-pointer">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 rounded-xl bg-InfoLight text-Primary-Blue flex items-center justify-center shrink-0">
                                    <FaIdCard className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-Vazirmatn-Bold text-Gray-800">
                                        تنظیمات شماره پرونده
                                    </h3>
                                    <p className="text-xs text-Gray-500 mt-1">
                                        تنظیم فرمت و الگوی شماره پرونده بیماران
                                    </p>
                                </div>
                            </div>
                            <FaChevronLeft className="text-Primary-Blue text-xs shrink-0" />
                        </div>

                        {/* ۲. تنظیمات شماره فاکتور */}
                        <div className="bg-White border border-Gray-200 rounded-xl p-4 flex items-center justify-between gap-3 hover:border-Secondary-Blue transition cursor-pointer">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 rounded-xl bg-InfoLight text-Primary-Blue flex items-center justify-center shrink-0">
                                    <FaFileInvoice className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-Vazirmatn-Bold text-Gray-800">
                                        تنظیمات شماره فاکتور
                                    </h3>
                                    <p className="text-xs text-Gray-500 mt-1">
                                        تنظیم فرمت و الگوی شماره فاکتورها
                                    </p>
                                </div>
                            </div>
                            <FaChevronLeft className="text-Primary-Blue text-xs shrink-0" />
                        </div>

                        {/* ۳. تنظیمات تخفیف */}
                        <div className="bg-White border border-Gray-200 rounded-xl p-4 flex items-center justify-between gap-3 hover:border-Secondary-Blue transition cursor-pointer">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 rounded-xl bg-InfoLight text-Primary-Blue flex items-center justify-center shrink-0">
                                    <FaGift className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-Vazirmatn-Bold text-Gray-800">
                                        تنظیمات تخفیف
                                    </h3>
                                    <p className="text-xs text-Gray-500 mt-1">
                                        تنظیم قوانین و درصد تخفیف‌ها
                                    </p>
                                </div>
                            </div>
                            <FaChevronLeft className="text-Primary-Blue text-xs shrink-0" />
                        </div>

                        {/* ۴. چاپ فاکتور و نسخه */}
                        <div className="bg-White border border-Gray-200 rounded-xl p-4 flex items-center justify-between gap-3 hover:border-Secondary-Blue transition cursor-pointer">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 rounded-xl bg-InfoLight text-Primary-Blue flex items-center justify-center shrink-0">
                                    <FaPrint className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-Vazirmatn-Bold text-Gray-800">
                                        چاپ فاکتور و نسخه
                                    </h3>
                                    <p className="text-xs text-Gray-500 mt-1">
                                        تنظیم قالب‌های چاپ و تنظیمات چاپ
                                    </p>
                                </div>
                            </div>
                            <FaChevronLeft className="text-Primary-Blue text-xs shrink-0" />
                        </div>

                        {/* ۵. مدیریت روش‌های پرداخت */}
                        <div className="bg-White border border-Gray-200 rounded-xl p-4 flex items-center justify-between gap-3 hover:border-Secondary-Blue transition cursor-pointer">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 rounded-xl bg-InfoLight text-Primary-Blue flex items-center justify-center shrink-0">
                                    <FaCreditCard className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-Vazirmatn-Bold text-Gray-800">
                                        مدیریت روش‌های پرداخت
                                    </h3>
                                    <p className="text-xs text-Gray-500 mt-1">
                                        مدیریت روش‌های دریافت وجه
                                    </p>
                                </div>
                            </div>
                            <FaChevronLeft className="text-Primary-Blue text-xs shrink-0" />
                        </div>

                        {/* فضای خالی ردیف دوم در نمایشگرهای بزرگ */}
                        <div className="hidden lg:block"></div>

                        {/* ۶. زبان سیستم */}
                        <div className="bg-White border border-Gray-200 rounded-xl p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 rounded-xl bg-InfoLight text-Primary-Blue flex items-center justify-center shrink-0">
                                    <FaLanguage className="text-2xl" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-Vazirmatn-Bold text-Gray-800">
                                        زبان سیستم
                                    </h3>
                                    <p className="text-xs text-Gray-500 mt-1">
                                        انتخاب زبان پیش‌فرض
                                    </p>
                                </div>
                            </div>

                            <div className="relative shrink-0">
                                <select
                                    defaultValue="fa"
                                    className="appearance-none bg-Gray-100 border border-Gray-200 rounded-lg pr-3 pl-8 py-1.5 text-xs font-Vazirmatn-SemiBold text-Gray-700 focus:outline-none focus:border-Primary-Blue cursor-pointer"
                                >
                                    <option value="fa">فارسی</option>
                                    <option value="ps">پشتو</option>
                                    <option value="en">انگلیسی</option>
                                </select>
                                <FaChevronDown className="text-Gray-600 text-[10px] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                        </div>

                        {/* ۷. واحد پول پیش‌فرض */}
                        <div className="bg-White border border-Gray-200 rounded-xl p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 rounded-xl bg-SuccessLight text-Success flex items-center justify-center shrink-0">
                                    <FaMoneyBillWave className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-Vazirmatn-Bold text-Gray-800">
                                        واحد پول پیش‌فرض
                                    </h3>
                                    <p className="text-xs text-Gray-500 mt-1">
                                        انتخاب واحد پول سیستم
                                    </p>
                                </div>
                            </div>

                            <div className="relative shrink-0">
                                <select
                                    defaultValue="AFN"
                                    className="appearance-none bg-Gray-100 border border-Gray-200 rounded-lg pr-3 pl-8 py-1.5 text-xs font-Vazirmatn-SemiBold text-Gray-700 focus:outline-none focus:border-Primary-Blue cursor-pointer"
                                >
                                    <option value="AFN">افغانی (AFN)</option>
                                    <option value="USD">دالر (USD)</option>
                                </select>
                                <FaChevronDown className="text-Gray-600 text-[10px] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                        </div>

                        {/* ۸. تنظیمات پیشرفته */}
                        <div className="bg-White border border-Gray-200 rounded-xl p-4 flex items-center justify-between gap-3 hover:border-Secondary-Blue transition cursor-pointer">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 rounded-xl bg-InfoLight text-Primary-Blue flex items-center justify-center shrink-0">
                                    <FaCog className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-Vazirmatn-Bold text-Gray-800">
                                        تنظیمات پیشرفته
                                    </h3>
                                    <p className="text-xs text-Gray-500 mt-1">
                                        تنظیمات پیشرفته سیستم
                                    </p>
                                </div>
                            </div>
                            <FaChevronLeft className="text-Primary-Blue text-xs shrink-0" />
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default OptionSettings