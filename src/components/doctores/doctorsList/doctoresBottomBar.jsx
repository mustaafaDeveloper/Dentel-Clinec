import React from 'react';
import { MdBarChart } from 'react-icons/md';
import { CiClock1 } from 'react-icons/ci';
import { FaArrowLeft } from 'react-icons/fa';
import { CiEdit } from "react-icons/ci";
import { FaRegCalendarAlt } from "react-icons/fa";


const DoctoresBottomBar = () => {
    // داده‌های نمودار هفتگی
    const chartData = [
        { day: 'شنبه', value: 72 },
        { day: 'یکشنبه', value: 72 },
        { day: 'دوشنبه', value: 72 },
        { day: 'سه‌شنبه', value: 75 },
        { day: 'چهارشنبه', value: 82 },
        { day: 'پنجشنبه', value: 75 },
        { day: 'جمعه', value: 72 },
    ];

    // داده‌های لیست آخرین فعالیت‌ها
    const activities = [
        {
            id: 1,
            text: 'دکتر احمد محمدی برنامه کاری خود را به‌روزرسانی کرد',
            time: 'امروز 10:30',
            icon: FaRegCalendarAlt,
            bgColor: 'bg-blue-50',
            iconColor: 'text-blue-600',
        },
        {
            id: 2,
            text: 'دکتر فاطمه کریمی یک نوبت جدید ثبت کرد',
            time: 'امروز 09:45',
            icon: FaRegCalendarAlt,
            bgColor: 'bg-emerald-50',
            iconColor: 'text-emerald-600',
        },
        {
            id: 3,
            text: 'دکتر محمد رحیمی اطلاعات پروفایل خود را ویرایش کرد',
            time: 'امروز 08:20',
            icon: CiEdit,
            bgColor: 'bg-purple-50',
            iconColor: 'text-purple-600',
        },
    ];

    return (
        <div dir="rtl" className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mt-4">
            {/* کارت سمت راست: آمار داکتران */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between">
                {/* هدر کارت */}
                <div className="flex items-center gap-2 mb-6">
                    <MdBarChart className="w-5 h-5 text-blue-600" />
                    <h2 className="text-base font-bold text-gray-800">آمار داکتران</h2>
                </div>

                {/* بدنه نمودار */}
                <div className="flex items-end gap-4 h-44 pt-4">
                    {/* ستون‌ها و روزهای هفته */}
                    <div className="flex-1 flex items-end justify-between h-full px-2 sm:px-4">
                        {chartData.map((item, index) => (
                            <div key={index} className="flex flex-col items-center gap-3 h-full justify-end">
                                {/* فضای پس‌زمینه میله */}
                                <div className="w-3 sm:w-4 h-32 bg-blue-50/40 rounded-t-md flex items-end overflow-hidden">
                                    {/* میله آبی اصلی */}
                                    <div
                                        className="w-full bg-blue-600 rounded-t-md transition-all duration-500 hover:bg-blue-700"
                                        style={{ height: `${item.value}%` }}
                                        title={`${item.day}: ${item.value}`}
                                    />
                                </div>
                                <span className="text-xs font-medium text-gray-600">{item.day}</span>
                            </div>
                        ))}
                    </div>

                    {/* مقیاس اعداد سمت چپ نمودار (100, 50, 0) */}
                    <div className="flex flex-col justify-between h-32 mb-7 text-xs font-medium text-gray-500 text-left">
                        <span>100</span>
                        <span>50</span>
                        <span>0</span>
                    </div>
                </div>
            </div>

            {/* کارت سمت چپ: آخرین فعالیت‌ها */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between">
                {/* هدر کارت */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <CiClock1 className="w-5 h-5 text-blue-600" />
                        <h2 className="text-base font-bold text-gray-800">آخرین فعالیت‌ها</h2>
                    </div>
                    <button className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                        <span>مشاهده همه</span>
                        <FaArrowLeft className="w-3.5 h-3.5" />
                    </button>
                </div>

                {/* لیست فعالیت‌ها */}
                <div className="divide-y divide-gray-100">
                    {activities.map((activity) => {
                        const Icon = activity.icon;
                        return (
                            <div
                                key={activity.id}
                                className="flex items-center justify-between py-3.5 first:pt-1 last:pb-1 gap-4"
                            >
                                {/* متن و آیکون سمت راست */}
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg shrink-0 ${activity.bgColor} ${activity.iconColor}`}>
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <p className="text-xs sm:text-sm font-medium text-gray-700 leading-relaxed">
                                        {activity.text}
                                    </p>
                                </div>

                                {/* زمان در سمت چپ */}
                                <div className="flex items-center gap-1 text-gray-400 shrink-0">
                                    <span className="text-[11px] sm:text-xs font-medium">{activity.time}</span>
                                    <CiClock1 className="w-3.5 h-3.5" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default DoctoresBottomBar;
