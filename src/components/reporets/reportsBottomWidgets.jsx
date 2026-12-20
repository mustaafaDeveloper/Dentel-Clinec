import React from 'react';
import { FaStar, FaTooth, FaUserMd, FaHistory, FaEye } from 'react-icons/fa';

const ReportsBottomWidgets = () => {
    return (
        <div className="w-full font-Vazirmatn-Regular grid grid-cols-1 lg:grid-cols-3 gap-5">

            {/* کارت ۱: محبوب‌ترین خدمات */}
            <div className="bg-White border border-Gray-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <FaStar className="text-Primary-Blue text-lg" />
                    <h3 className="text-base font-Vazirmatn-Bold text-DarkText">
                        محبوب‌ترین خدمات
                    </h3>
                </div>

                <div className="divide-y divide-Gray-200 text-xs">
                    <div className="py-3 flex items-center justify-between">
                        <div className="flex items-center gap-2.5 font-Vazirmatn-Bold text-DarkText">
                            <FaTooth className="text-Primary-Blue text-base" />
                            <span>پرکردن دندان</span>
                        </div>
                        <span className="font-Vazirmatn-Bold text-Gray-700">1,250 بار</span>
                    </div>

                    <div className="py-3 flex items-center justify-between">
                        <div className="flex items-center gap-2.5 font-Vazirmatn-Bold text-DarkText">
                            <FaTooth className="text-Primary-Blue text-base" />
                            <span>عصب‌کشی</span>
                        </div>
                        <span className="font-Vazirmatn-Bold text-Gray-700">980 بار</span>
                    </div>

                    <div className="pt-3 pb-1 flex items-center justify-between">
                        <div className="flex items-center gap-2.5 font-Vazirmatn-Bold text-DarkText">
                            <FaTooth className="text-Primary-Blue text-base" />
                            <span>جراحی دندان</span>
                        </div>
                        <span className="font-Vazirmatn-Bold text-Gray-700">720 بار</span>
                    </div>
                </div>
            </div>

            {/* کارت ۲: درآمد بر اساس داکتران */}
            <div className="bg-White border border-Gray-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <FaUserMd className="text-Primary-Blue text-lg" />
                    <h3 className="text-base font-Vazirmatn-Bold text-DarkText">
                        درآمد بر اساس داکتران
                    </h3>
                </div>

                <div className="space-y-4 text-xs">
                    {/* داکتر ۱ */}
                    <div className="flex items-center justify-between gap-3">
                        <span className="w-28 font-Vazirmatn-Bold text-DarkText truncate shrink-0">
                            دکتر احمد کریمی
                        </span>
                        <div className="flex-1 bg-Gray-100 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-Primary-Blue h-full rounded-full w-[90%]"></div>
                        </div>
                        <span dir="ltr" className="w-20 text-left font-Vazirmatn-Bold text-DarkText shrink-0">
                            28,500 AFN
                        </span>
                    </div>

                    {/* داکتر ۲ */}
                    <div className="flex items-center justify-between gap-3">
                        <span className="w-28 font-Vazirmatn-Bold text-DarkText truncate shrink-0">
                            دکتر سمیرا محمدی
                        </span>
                        <div className="flex-1 bg-Gray-100 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-Secondary-Blue h-full rounded-full w-[78%]"></div>
                        </div>
                        <span dir="ltr" className="w-20 text-left font-Vazirmatn-Bold text-DarkText shrink-0">
                            24,200 AFN
                        </span>
                    </div>

                    {/* داکتر ۳ */}
                    <div className="flex items-center justify-between gap-3">
                        <span className="w-28 font-Vazirmatn-Bold text-DarkText truncate shrink-0">
                            دکتر علی رحیمی
                        </span>
                        <div className="flex-1 bg-Gray-100 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-Info h-full rounded-full w-[62%]"></div>
                        </div>
                        <span dir="ltr" className="w-20 text-left font-Vazirmatn-Bold text-DarkText shrink-0">
                            18,550 AFN
                        </span>
                    </div>

                    {/* سایر داکتران */}
                    <div className="flex items-center justify-between gap-3">
                        <span className="w-28 font-Vazirmatn-Bold text-DarkText truncate shrink-0">
                            سایر داکتران
                        </span>
                        <div className="flex-1 bg-Gray-100 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-Light-Blue h-full rounded-full w-[45%]"></div>
                        </div>
                        <span dir="ltr" className="w-20 text-left font-Vazirmatn-Bold text-DarkText shrink-0">
                            14,000 AFN
                        </span>
                    </div>
                </div>
            </div>

            {/* کارت ۳: آخرین گزارش‌ها */}
            <div className="bg-White border border-Gray-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <FaHistory className="text-Primary-Blue text-lg" />
                    <h3 className="text-base font-Vazirmatn-Bold text-DarkText">
                        آخرین گزارش‌ها
                    </h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-center border-collapse text-xs">
                        <thead>
                            <tr className="bg-InfoLight text-DarkText font-Vazirmatn-Bold">
                                <th className="py-2 px-2 rounded-r-lg">تاریخ گزارش</th>
                                <th className="py-2 px-2">نوع گزارش</th>
                                <th className="py-2 px-2">دوره</th>
                                <th className="py-2 px-2 rounded-l-lg">عملیات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-Gray-200 font-Vazirmatn-Medium text-Gray-700">
                            <tr>
                                <td dir="ltr" className="py-2.5 px-2">2027/12/31</td>
                                <td className="py-2.5 px-2">گزارش مالی</td>
                                <td className="py-2.5 px-2">ماهانه</td>
                                <td className="py-2.5 px-2">
                                    <button
                                        type="button"
                                        className="inline-flex items-center gap-1 bg-InfoLight hover:bg-Light-Blue text-Primary-Blue font-Vazirmatn-Bold px-2.5 py-1 rounded-full transition cursor-pointer"
                                    >
                                        <FaEye className="text-[11px]" />
                                        <span>مشاهده</span>
                                    </button>
                                </td>
                            </tr>

                            <tr>
                                <td dir="ltr" className="py-2.5 px-2">2027/12/30</td>
                                <td className="py-2.5 px-2">گزارش بیماران</td>
                                <td className="py-2.5 px-2">ماهانه</td>
                                <td className="py-2.5 px-2">
                                    <button
                                        type="button"
                                        className="inline-flex items-center gap-1 bg-InfoLight hover:bg-Light-Blue text-Primary-Blue font-Vazirmatn-Bold px-2.5 py-1 rounded-full transition cursor-pointer"
                                    >
                                        <FaEye className="text-[11px]" />
                                        <span>مشاهده</span>
                                    </button>
                                </td>
                            </tr>

                            <tr>
                                <td dir="ltr" className="py-2.5 px-2">2027/12/29</td>
                                <td className="py-2.5 px-2">گزارش خدمات</td>
                                <td className="py-2.5 px-2">ماهانه</td>
                                <td className="py-2.5 px-2">
                                    <button
                                        type="button"
                                        className="inline-flex items-center gap-1 bg-InfoLight hover:bg-Light-Blue text-Primary-Blue font-Vazirmatn-Bold px-2.5 py-1 rounded-full transition cursor-pointer"
                                    >
                                        <FaEye className="text-[11px]" />
                                        <span>مشاهده</span>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default ReportsBottomWidgets;
