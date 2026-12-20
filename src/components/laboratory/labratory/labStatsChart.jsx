import React from 'react'

const LabStatsChart = () => {
    return (
        <div>
            <div className="w-fit font-Vazirmatn-Regular">
                <div className="bg-White border border-Gray-200 rounded-2xl p-5 shadow-sm">

                    {/* عنوان کارت */}
                    <h3 className="text-base font-Vazirmatn-Bold text-DarkText pb-3.5 border-b border-Gray-200">
                        وضعیت سفارش‌های لابراتوار
                    </h3>

                    {/* بدنه کارت: لیست وضعیت‌ها و نمودار حلقه‌ای */}
                    <div className="pt-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-10">

                        {/* لیست وضعیت‌ها (سمت راست) */}
                        <div className="flex-1 w-full space-y-3 text-xs font-Vazirmatn-Bold text-Gray-700">

                            {/* ۱. تکمیل‌شده */}
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-Success shrink-0"></span>
                                    <span>تکمیل‌شده</span>
                                </div>
                                <span className="text-DarkText">۱۰</span>
                            </div>

                            {/* ۲. در حال انجام */}
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-Primary-Blue shrink-0"></span>
                                    <span>در حال انجام</span>
                                </div>
                                <span className="text-DarkText">۵</span>
                            </div>

                            {/* ۳. در انتظار تحویل */}
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-Warning shrink-0"></span>
                                    <span>در انتظار تحویل</span>
                                </div>
                                <span className="text-DarkText">۲</span>
                            </div>

                            {/* ۴. لغوشده */}
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-Danger shrink-0"></span>
                                    <span>لغوشده</span>
                                </div>
                                <span className="text-DarkText">۱</span>
                            </div>

                        </div>

                        {/* نمودار حلقه‌ای (سمت چپ) */}
                        <div className="relative w-32 h-32 mx-auto sm:mx-0 flex items-center justify-center shrink-0">
                            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                                {/* تکمیل‌شده: ۱۰ از ۱۸ (۵۵.۵٪) */}
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="14"
                                    fill="none"
                                    stroke="var(--color-Success)"
                                    strokeWidth="5.5"
                                    strokeDasharray="48.8 88"
                                    strokeDashoffset="0"
                                />
                                {/* در حال انجام: ۵ از ۱۸ (۲۷.۸٪) */}
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="14"
                                    fill="none"
                                    stroke="var(--color-Primary-Blue)"
                                    strokeWidth="5.5"
                                    strokeDasharray="24.5 88"
                                    strokeDashoffset="-48.8"
                                />
                                {/* در انتظار تحویل: ۲ از ۱۸ (۱۱.۱٪) */}
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="14"
                                    fill="none"
                                    stroke="var(--color-Warning)"
                                    strokeWidth="5.5"
                                    strokeDasharray="9.8 88"
                                    strokeDashoffset="-73.3"
                                />
                                {/* لغوشده: ۱ از ۱۸ (۵.۶٪) */}
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="14"
                                    fill="none"
                                    stroke="var(--color-Danger)"
                                    strokeWidth="5.5"
                                    strokeDasharray="4.9 88"
                                    strokeDashoffset="-83.1"
                                />
                            </svg>

                            {/* متن وسط حلقه */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                <span className="text-lg font-Vazirmatn-ExtraBold text-DarkText leading-none">
                                    ۱۸
                                </span>
                                <span className="text-[11px] font-Vazirmatn-Medium text-Gray-600 mt-1">
                                    مجموع
                                </span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default LabStatsChart