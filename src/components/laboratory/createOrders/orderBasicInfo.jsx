import React from 'react';
import {
    FaFileAlt,
    FaUser,
    FaUserMd,
    FaTooth,
    FaBuilding,
    FaSearch,
    FaChevronDown,
} from 'react-icons/fa';

const OrderBasicInfo = () => {
    return (
        <div className="w-full max-w-6xl mx-auto font-Vazirmatn-Regular">
            <div className="bg-White border border-Gray-200 rounded-2xl shadow-sm overflow-hidden">

                <div className="px-6 py-4 border-b border-Gray-200 flex items-center gap-2.5">
                    <FaFileAlt className="text-Primary-Blue text-lg" />
                    <h2 className="text-base font-Vazirmatn-Bold text-DarkText">
                        اطلاعات اصلی سفارش
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-1 divide-Gray-200">

                    {/* ۱. بیمار */}
                    <div className="p-5">
                        <label className="flex items-center gap-2 text-sm font-Vazirmatn-Bold text-DarkText mb-3">
                            <FaUser className="text-Primary-Blue text-sm" />
                            <span>
                                بیمار <span className="text-Danger">*</span>
                            </span>
                        </label>

                        <div className="relative flex items-center">
                            <FaSearch className="absolute right-3.5 text-Gray-600 text-xs pointer-events-none" />
                            <select
                                defaultValue=""
                                required
                                className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-9 pl-8 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-600 focus:outline-none focus:border-Primary-Blue cursor-pointer"
                            >
                                <option value="" disabled>
                                    انتخاب بیمار
                                </option>
                                <option value="1">محمد احمدی</option>
                                <option value="2">فاطمه رضایی</option>
                                <option value="3">علی محمدی</option>
                            </select>
                            <FaChevronDown className="absolute left-3.5 text-Gray-700 text-[10px] pointer-events-none" />
                        </div>
                    </div>

                    {/* ۲. داکتر */}
                    <div className="p-5">
                        <label className="flex items-center gap-2 text-sm font-Vazirmatn-Bold text-DarkText mb-3">
                            <FaUserMd className="text-Primary-Blue text-sm" />
                            <span>
                                داکتر <span className="text-Danger">*</span>
                            </span>
                        </label>

                        <div className="relative flex items-center">
                            <select
                                defaultValue=""
                                required
                                className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-3.5 pl-8 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-600 focus:outline-none focus:border-Primary-Blue cursor-pointer"
                            >
                                <option value="" disabled>
                                    انتخاب داکتر
                                </option>
                                <option value="1">دکتر کریمی</option>
                                <option value="2">دکتر احمدی</option>
                            </select>
                            <FaChevronDown className="absolute left-3.5 text-Gray-700 text-[10px] pointer-events-none" />
                        </div>
                    </div>

                    {/* ۳. نوع کار */}
                    <div className="p-5">
                        <label className="flex items-center gap-2 text-sm font-Vazirmatn-Bold text-DarkText mb-3">
                            <FaTooth className="text-Primary-Blue text-sm" />
                            <span>
                                نوع کار <span className="text-Danger">*</span>
                            </span>
                        </label>

                        <div className="relative flex items-center">
                            <select
                                defaultValue=""
                                required
                                className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-3.5 pl-8 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-600 focus:outline-none focus:border-Primary-Blue cursor-pointer"
                            >
                                <option value="" disabled>
                                    انتخاب نوع کار
                                </option>
                                <option value="crown">روکش دندان</option>
                                <option value="denture">دندان مصنوعی</option>
                                <option value="bridge">پروتز ثابت</option>
                                <option value="veneer">ونیر زیبایی</option>
                            </select>
                            <FaChevronDown className="absolute left-3.5 text-Gray-700 text-[10px] pointer-events-none" />
                        </div>
                    </div>

                    {/* ۴. لابراتوار */}
                    <div className="p-5">
                        <label className="flex items-center gap-2 text-sm font-Vazirmatn-Bold text-DarkText mb-3">
                            <FaBuilding className="text-Primary-Blue text-sm" />
                            <span>
                                لابراتوار <span className="text-Danger">*</span>
                            </span>
                        </label>

                        <div className="relative flex items-center">
                            <select
                                defaultValue=""
                                required
                                className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-3.5 pl-8 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-600 focus:outline-none focus:border-Primary-Blue cursor-pointer"
                            >
                                <option value="" disabled>
                                    انتخاب لابراتوار
                                </option>
                                <option value="lab1">لابراتوار زرین</option>
                                <option value="lab2">لابراتوار سلامت</option>
                                <option value="lab3">لابراتوار پیشرفته</option>
                            </select>
                            <FaChevronDown className="absolute left-3.5 text-Gray-700 text-[10px] pointer-events-none" />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default OrderBasicInfo;
