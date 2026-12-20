import React from 'react';
import { FaChartLine } from 'react-icons/fa';

const IncomeExpenseLineChart = () => {
    return (
        <div className="w-full lg:w-[52%] font-Vazirmatn-Regular">
            <div className="h-full bg-White border border-Gray-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">

                {/* هدر و راهنمای رنگ‌ها */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <FaChartLine className="text-Primary-Blue text-lg" />
                        <h2 className="text-base font-Vazirmatn-Bold text-DarkText">
                            روند درآمد و مصارف
                        </h2>
                    </div>

                    <div className="flex items-center justify-end gap-4 text-xs font-Vazirmatn-Bold text-Gray-700 mb-2">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-Warning"></span>
                            <span>مصارف</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-Primary-Blue"></span>
                            <span>درآمد</span>
                        </div>
                    </div>
                </div>

                {/* نمودار خطی SVG */}
                <div className="flex items-stretch gap-3 mt-2">

                    {/* ناحیه خطوط نمودار */}
                    <div className="flex-1 flex flex-col">
                        <div className="relative h-44 w-full">
                            <svg viewBox="0 0 400 160" className="w-full h-full overflow-visible">
                                {/* خطوط شبکه افقی */}
                                <line x1="0" y1="10" x2="400" y2="10" stroke="var(--color-Gray-200)" strokeWidth="1" />
                                <line x1="0" y1="47.5" x2="400" y2="47.5" stroke="var(--color-Gray-200)" strokeWidth="1" />
                                <line x1="0" y1="85" x2="400" y2="85" stroke="var(--color-Gray-200)" strokeWidth="1" />
                                <line x1="0" y1="122.5" x2="400" y2="122.5" stroke="var(--color-Gray-200)" strokeWidth="1" />
                                <line x1="0" y1="160" x2="400" y2="160" stroke="var(--color-Gray-300)" strokeWidth="1" />

                                {/* خط آبی: درآمد (از چپ به راست: حوت به عقرب) */}
                                <polyline
                                    fill="none"
                                    stroke="var(--color-Primary-Blue)"
                                    strokeWidth="2.5"
                                    points="20,30 110,38 200,52 290,72 380,88"
                                />
                                <circle cx="20" cy="30" r="4" fill="var(--color-Primary-Blue)" />
                                <circle cx="110" cy="38" r="4" fill="var(--color-Primary-Blue)" />
                                <circle cx="200" cy="52" r="4" fill="var(--color-Primary-Blue)" />
                                <circle cx="290" cy="72" r="4" fill="var(--color-Primary-Blue)" />
                                <circle cx="380" cy="88" r="4" fill="var(--color-Primary-Blue)" />

                                {/* خط نارنجی: مصارف */}
                                <polyline
                                    fill="none"
                                    stroke="var(--color-Warning)"
                                    strokeWidth="2.5"
                                    points="20,62 110,68 200,82 290,98 380,106"
                                />
                                <circle cx="20" cy="62" r="4" fill="var(--color-Warning)" />
                                <circle cx="110" cy="68" r="4" fill="var(--color-Warning)" />
                                <circle cx="200" cy="82" r="4" fill="var(--color-Warning)" />
                                <circle cx="290" cy="98" r="4" fill="var(--color-Warning)" />
                                <circle cx="380" cy="106" r="4" fill="var(--color-Warning)" />
                            </svg>
                        </div>

                        {/* ماه‌های سال (محور افقی) */}
                        <div className="flex items-center justify-between px-2 pt-3 text-xs font-Vazirmatn-Bold text-Gray-700">
                            <span>عقرب</span>
                            <span>قوس</span>
                            <span>جدی</span>
                            <span>دلو</span>
                            <span>حوت</span>
                        </div>
                    </div>

                    {/* اعداد محور عمودی (سمت چپ) */}
                    <div dir="ltr" className="h-44 flex flex-col justify-between items-end text-xs font-Vazirmatn-Bold text-Gray-700">
                        <span>100K</span>
                        <span>75K</span>
                        <span>50K</span>
                        <span>25K</span>
                        <span>0</span>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default IncomeExpenseLineChart;
