import React from 'react'
import { FaList } from "react-icons/fa6";
import { FaAngleDoubleRight } from "react-icons/fa";
import { FaAngleDoubleLeft } from "react-icons/fa";

const AppoientmentList = () => {
    return (
        <div className="w-full p-3 border-2 border-Light-Blue rounded-[10px] shadow-[0px_0px_10px_var(--color-Light-Blue)] bg-white">

            <div className="flex items-center gap-3 font-Vazirmatn-Medium pb-3 px-1">
                <FaList className="md:text-[18px] text-[15px] text-Secondary-Blue shrink-0" />
                <h3 className="font-Vazirmatn-SemiBold text-DarkText text-[16px]">
                    لیست تمام نوبت ها
                </h3>
            </div>

            <div className="w-full overflow-x-auto border-2 border-Light-Blue rounded-[10px] shadow-[0px_0px_10px_var(--color-Light-Blue)]">
                <table className="w-full border-collapse text-center font-Vazirmatn-Medium md:text-[14px] text-[13px] min-w-[750px]">

                    <thead className="bg-InfoLight text-DarkText">
                        <tr>
                            <th className="py-2.5 px-4 font-Vazirmatn-SemiBold w-12">#</th>
                            <th className="py-2.5 px-4 font-Vazirmatn-SemiBold border-x-2 border-Light-Blue">تاریخ و زمان</th>
                            <th className="py-2.5 px-4 font-Vazirmatn-SemiBold">بیمار</th>
                            <th className="py-2.5 px-4 font-Vazirmatn-SemiBold border-x-2 border-Light-Blue">داکتر</th>
                            <th className="py-2.5 px-4 font-Vazirmatn-SemiBold">نوع خدمات</th>
                            <th className="py-2.5 px-4 font-Vazirmatn-SemiBold border-x-2 border-Light-Blue">وضعیت</th>
                            <th className="py-2.5 px-4 font-Vazirmatn-SemiBold">عملیات</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y-2 divide-Light-Blue text-DarkText">
                        <tr className="hover:bg-InfoLight/40 transition-colors duration-150">
                            <td className="py-2 px-4 ">1</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">تاریخ و زمان</td>
                            <td className="py-2 px-4">بیمار</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">داکتر</td>
                            <td className="py-2 px-4">نوع خدمات</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">وضعیت</td>
                            <td className="py-2 px-4">عملیات</td>
                        </tr>
                        <tr className="hover:bg-InfoLight/40 transition-colors duration-150">
                            <td className="py-2 px-4 ">1</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">تاریخ و زمان</td>
                            <td className="py-2 px-4">بیمار</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">داکتر</td>
                            <td className="py-2 px-4">نوع خدمات</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">وضعیت</td>
                            <td className="py-2 px-4">عملیات</td>
                        </tr>
                        <tr className="hover:bg-InfoLight/40 transition-colors duration-150">
                            <td className="py-2 px-4 ">1</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">تاریخ و زمان</td>
                            <td className="py-2 px-4">بیمار</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">داکتر</td>
                            <td className="py-2 px-4">نوع خدمات</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">وضعیت</td>
                            <td className="py-2 px-4">عملیات</td>
                        </tr>
                        <tr className="hover:bg-InfoLight/40 transition-colors duration-150">
                            <td className="py-2 px-4 ">1</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">تاریخ و زمان</td>
                            <td className="py-2 px-4">بیمار</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">داکتر</td>
                            <td className="py-2 px-4">نوع خدمات</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">وضعیت</td>
                            <td className="py-2 px-4">عملیات</td>
                        </tr>
                        <tr className="hover:bg-InfoLight/40 transition-colors duration-150">
                            <td className="py-2 px-4 ">1</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">تاریخ و زمان</td>
                            <td className="py-2 px-4">بیمار</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">داکتر</td>
                            <td className="py-2 px-4">نوع خدمات</td>
                            <td className="py-2 px-4 border-x-2 border-Light-Blue">وضعیت</td>
                            <td className="py-2 px-4">عملیات</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="w-full flex flex-wrap items-center justify-between gap-4 pt-3 px-1">
                <div className="flex items-center gap-2 font-Vazirmatn-Medium text-DarkText text-[14px]">
                    <span>نمایش نوبت ها از</span>
                    <span className="font-Vazirmatn-SemiBold">۱ الی ۱۵</span>
                </div>

                <div className="flex items-center gap-1.5">
                    <button className="flex items-center justify-center bg-InfoLight border-2 border-Light-Blue text-[16px] p-1.5 text-Secondary-Blue rounded-[10px] hover:bg-Light-Blue/30 transition cursor-pointer">
                        <FaAngleDoubleRight />
                    </button>

                    <button className="bg-Secondary-Blue border-2 border-Secondary-Blue text-[14px] px-3 py-0.5 font-Vazirmatn-Medium text-Gray-50 rounded-[10px] cursor-pointer">
                        1
                    </button>
                    <button className="bg-InfoLight border-2 border-Light-Blue text-[14px] px-3 py-0.5 font-Vazirmatn-Medium text-DarkText rounded-[10px] hover:bg-Light-Blue/30 transition cursor-pointer">
                        2
                    </button>
                    <button className="bg-InfoLight border-2 border-Light-Blue text-[14px] px-3 py-0.5 font-Vazirmatn-Medium text-DarkText rounded-[10px] hover:bg-Light-Blue/30 transition cursor-pointer">
                        3
                    </button>

                    <button className="flex items-center justify-center bg-InfoLight border-2 border-Light-Blue text-[16px] p-1.5 text-Secondary-Blue rounded-[10px] hover:bg-Light-Blue/30 transition cursor-pointer">
                        <FaAngleDoubleLeft />
                    </button>
                </div>

            </div>

        </div>
    )
}

export default AppoientmentList