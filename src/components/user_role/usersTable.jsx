import React from 'react'
import { FaEye, FaPen, FaBan } from 'react-icons/fa';

const UsersTable = () => {
    return (
        <div className="w-full font-Vazirmatn-Regular bg-White border border-Gray-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[950px] whitespace-nowrap text-center border-collapse">
                    {/* هدر جدول */}
                    <thead>
                        <tr className="bg-InfoLight/60 border-b border-Gray-200 text-DarkText font-Vazirmatn-Bold text-xs">
                            <th className="py-3.5 px-4">#</th>
                            <th className="py-3.5 px-4 text-right">نام کاربر</th>
                            <th className="py-3.5 px-4">ایمیل</th>
                            <th className="py-3.5 px-4">نقش</th>
                            <th className="py-3.5 px-4">وضعیت</th>
                            <th className="py-3.5 px-4">آخرین ورود</th>
                            <th className="py-3.5 px-4">عملیات</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-Gray-200 text-xs text-Gray-700">
                        {/* ردیف ۱ */}
                        <tr className="hover:bg-Gray-50 transition">
                            <td className="py-3 px-4 font-Vazirmatn-Bold text-DarkText">1</td>
                            <td className="py-3 px-4">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="/images/user-1.jpg"
                                        alt="دکتر احمد رضایی"
                                        className="w-8 h-8 rounded-full object-cover border border-Gray-200"
                                    />
                                    <span className="font-Vazirmatn-Bold text-DarkText">دکتر احمد رضایی</span>
                                </div>
                            </td>
                            <td dir="ltr" className="py-3 px-4 font-Vazirmatn-Medium text-DarkText">
                                ahmad.razai@clinic.af
                            </td>
                            <td className="py-3 px-4">
                                <span className="inline-block bg-InfoLight text-Primary-Blue font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                                    داکتر
                                </span>
                            </td>
                            <td className="py-3 px-4">
                                <span className="inline-flex items-center gap-1.5 bg-SuccessLight text-Success font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                                    <span className="w-2 h-2 rounded-full bg-Success"></span>
                                    فعال
                                </span>
                            </td>
                            <td className="py-3 px-4 font-Vazirmatn-Medium text-DarkText">امروز، ۱۰:۳۰ صبح</td>
                            <td className="py-3 px-4">
                                <div className="flex items-center justify-center gap-4 text-xs font-Vazirmatn-Bold">
                                    <button type="button" className="flex items-center gap-1 text-Primary-Blue hover:text-Secondary-Blue cursor-pointer">
                                        <FaEye /> <span>مشاهده</span>
                                    </button>
                                    <button type="button" className="flex items-center gap-1 text-Primary-Blue hover:text-Secondary-Blue cursor-pointer">
                                        <FaPen /> <span>ویرایش</span>
                                    </button>
                                    <button type="button" className="flex items-center gap-1 text-Danger hover:opacity-80 cursor-pointer">
                                        <FaBan /> <span>غیرفعال‌سازی</span>
                                    </button>
                                </div>
                            </td>
                        </tr>

                        {/* ردیف ۲ */}
                        <tr className="hover:bg-Gray-50 transition">
                            <td className="py-3 px-4 font-Vazirmatn-Bold text-DarkText">2</td>
                            <td className="py-3 px-4">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="/images/user-2.jpg"
                                        alt="مریم محمدی"
                                        className="w-8 h-8 rounded-full object-cover border border-Gray-200"
                                    />
                                    <span className="font-Vazirmatn-Bold text-DarkText">مریم محمدی</span>
                                </div>
                            </td>
                            <td dir="ltr" className="py-3 px-4 font-Vazirmatn-Medium text-DarkText">
                                maryam.mohammadi@clinic.af
                            </td>
                            <td className="py-3 px-4">
                                <span className="inline-block bg-PurpleLight/60 text-Purple font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                                    مدیر سیستم
                                </span>
                            </td>
                            <td className="py-3 px-4">
                                <span className="inline-flex items-center gap-1.5 bg-SuccessLight text-Success font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                                    <span className="w-2 h-2 rounded-full bg-Success"></span>
                                    فعال
                                </span>
                            </td>
                            <td className="py-3 px-4 font-Vazirmatn-Medium text-DarkText">دیروز، ۴:۲۰ عصر</td>
                            <td className="py-3 px-4">
                                <div className="flex items-center justify-center gap-4 text-xs font-Vazirmatn-Bold">
                                    <button type="button" className="flex items-center gap-1 text-Primary-Blue hover:text-Secondary-Blue cursor-pointer">
                                        <FaEye /> <span>مشاهده</span>
                                    </button>
                                    <button type="button" className="flex items-center gap-1 text-Primary-Blue hover:text-Secondary-Blue cursor-pointer">
                                        <FaPen /> <span>ویرایش</span>
                                    </button>
                                    <button type="button" className="flex items-center gap-1 text-Danger hover:opacity-80 cursor-pointer">
                                        <FaBan /> <span>غیرفعال‌سازی</span>
                                    </button>
                                </div>
                            </td>
                        </tr>

                        {/* ردیف ۳ */}
                        <tr className="hover:bg-Gray-50 transition">
                            <td className="py-3 px-4 font-Vazirmatn-Bold text-DarkText">3</td>
                            <td className="py-3 px-4">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="/images/user-3.jpg"
                                        alt="احسان کریمی"
                                        className="w-8 h-8 rounded-full object-cover border border-Gray-200"
                                    />
                                    <span className="font-Vazirmatn-Bold text-DarkText">احسان کریمی</span>
                                </div>
                            </td>
                            <td dir="ltr" className="py-3 px-4 font-Vazirmatn-Medium text-DarkText">
                                ehsan.karimi@clinic.af
                            </td>
                            <td className="py-3 px-4">
                                <span className="inline-block bg-InfoLight text-Primary-Blue font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                                    پزشک عمومی
                                </span>
                            </td>
                            <td className="py-3 px-4">
                                <span className="inline-flex items-center gap-1.5 bg-SuccessLight text-Success font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                                    <span className="w-2 h-2 rounded-full bg-Success"></span>
                                    فعال
                                </span>
                            </td>
                            <td className="py-3 px-4 font-Vazirmatn-Medium text-DarkText">2 روز پیش</td>
                            <td className="py-3 px-4">
                                <div className="flex items-center justify-center gap-4 text-xs font-Vazirmatn-Bold">
                                    <button type="button" className="flex items-center gap-1 text-Primary-Blue hover:text-Secondary-Blue cursor-pointer">
                                        <FaEye /> <span>مشاهده</span>
                                    </button>
                                    <button type="button" className="flex items-center gap-1 text-Primary-Blue hover:text-Secondary-Blue cursor-pointer">
                                        <FaPen /> <span>ویرایش</span>
                                    </button>
                                    <button type="button" className="flex items-center gap-1 text-Danger hover:opacity-80 cursor-pointer">
                                        <FaBan /> <span>غیرفعال‌سازی</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default UsersTable



