import React from 'react';
import { FaChartPie } from 'react-icons/fa';

const ServicesIncomeDonut = () => {
    return (
        <div className="w-full lg:w-[48%] font-Vazirmatn-Regular">
            <div className="h-full bg-White border border-Gray-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">

                {/* هدر کارت */}
                <div className="flex items-center gap-2 mb-4">
                    <FaChartPie className="text-Primary-Blue text-lg" />
                    <h2 className="text-base font-Vazirmatn-Bold text-DarkText">
                        توزیع درآمد بر اساس خدمات
                    </h2>
                </div>

                {/* بدنه نمودار حلقه‌ای و لیست درصدها */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-around gap-6 my-auto">

                    {/* لیست خدمات (سمت راست) */}
                    <div className="space-y-3.5 text-xs font-Vazirmatn-Bold text-DarkText min-w-[165px]">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5">
                                <span className="w-3 h-3 rounded-full bg-Primary-Blue shrink-0"></span>
                                <span>پرکردن دندان</span>
                            </div>
                            <span dir="ltr">35%</span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5">
                                <span className="w-3 h-3 rounded-full bg-Success shrink-0"></span>
                                <span>عصب‌کشی</span>
                            </div>
                            <span dir="ltr">30%</span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5">
                                <span className="w-3 h-3 rounded-full bg-Warning shrink-0"></span>
                                <span>جراحی</span>
                            </div>
                            <span dir="ltr">20%</span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5">
                                <span className="w-3 h-3 rounded-full bg-Purple shrink-0"></span>
                                <span>سایر خدمات</span>
                            </div>
                            <span dir="ltr">15%</span>
                        </div>
                    </div>

                    {/* نمودار حلقه‌ای (سمت چپ) */}
                    <div className="relative w-44 h-44 flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                            {/* پرکردن دندان: 35% */}
                            <circle
                                cx="18"
                                cy="18"
                                r="13.5"
                                fill="none"
                                stroke="var(--color-Primary-Blue)"
                                strokeWidth="5.5"
                                strokeDasharray="29.6 84.8"
                                strokeDashoffset="0"
                            />
                            {/* عصب‌کشی: 30% */}
                            <circle
                                cx="18"
                                cy="18"
                                r="13.5"
                                fill="none"
                                stroke="var(--color-Success)"
                                strokeWidth="5.5"
                                strokeDasharray="25.4 84.8"
                                strokeDashoffset="-29.6"
                            />
                            {/* جراحی: 20% */}
                            <circle
                                cx="18"
                                cy="18"
                                r="13.5"
                                fill="none"
                                stroke="var(--color-Warning)"
                                strokeWidth="5.5"
                                strokeDasharray="16.9 84.8"
                                strokeDashoffset="-55"
                            />
                            {/* سایر خدمات: 15% */}
                            <circle
                                cx="18"
                                cy="18"
                                r="13.5"
                                fill="none"
                                stroke="var(--color-Purple)"
                                strokeWidth="5.5"
                                strokeDasharray="12.9 84.8"
                                strokeDashoffset="-71.9"
                            />
                        </svg>

                        {/* عدد وسط حلقه */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span dir="ltr" className="text-lg font-Vazirmatn-ExtraBold text-DarkText leading-tight">
                                85,250
                            </span>
                            <span className="text-xs font-Vazirmatn-Bold text-Gray-600">
                                AFN
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ServicesIncomeDonut;
