import React from 'react';
import { FaTooth, FaChevronDown, FaCoins } from 'react-icons/fa';

const OrderWorkDetails = () => {
    return (
        <div className="w-full lg:flex-1 font-Vazirmatn-Regular">
            <div className="bg-White border border-Gray-200 rounded-2xl shadow-sm overflow-hidden">

                <div className="px-6 py-3 border-b border-Gray-200 flex items-center gap-2.5">
                    <FaTooth className="text-Primary-Blue text-lg" />
                    <h2 className="text-base font-Vazirmatn-Bold text-DarkText">
                        جزئیات کار
                    </h2>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">

                    {/* ۱. دندان موردنظر */}
                    <div>
                        <label className="block text-sm font-Vazirmatn-Bold text-DarkText mb-2">
                            دندان موردنظر <span className="text-Danger">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="انتخاب دندان"
                            required
                            className="w-full bg-White border border-Gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-Gray-700 placeholder:text-MutedText focus:outline-none focus:border-Primary-Blue"
                        />
                    </div>

                    {/* ۲. شماره دندان */}
                    <div>
                        <label className="block text-sm font-Vazirmatn-Bold text-DarkText mb-2">
                            شماره دندان <span className="text-Danger">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="مثال: ۱۱"
                            required
                            className="w-full bg-White border border-Gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-Gray-700 placeholder:text-MutedText focus:outline-none focus:border-Primary-Blue"
                        />
                    </div>

                    {/* ۳. جنس مواد */}
                    <div>
                        <label className="block text-sm font-Vazirmatn-Bold text-DarkText mb-2">
                            جنس مواد <span className="text-Danger">*</span>
                        </label>
                        <div className="relative flex items-center">
                            <select
                                defaultValue=""
                                required
                                className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-4 pl-9 py-2.5 text-xs sm:text-sm font-Vazirmatn-Medium text-Gray-700 focus:outline-none focus:border-Primary-Blue cursor-pointer"
                            >
                                <option value="" disabled>
                                    انتخاب جنس مواد
                                </option>
                                <option value="zirconia">زیرکونیا (Zirconia)</option>
                                <option value="pfm">PFM (فلز و سرامیک)</option>
                                <option value="emax">ایمکس (E-max)</option>
                                <option value="acrylic">اکریلیک</option>
                            </select>
                            <FaChevronDown className="absolute left-3.5 text-Gray-700 text-[10px] pointer-events-none" />
                        </div>
                    </div>

                    {/* ۴. رنگ دندان (Shade) */}
                    <div>
                        <label className="block text-sm font-Vazirmatn-Bold text-DarkText mb-2">
                            رنگ دندان (Shade) <span className="text-Danger">*</span>
                        </label>
                        <div className="relative flex items-center">
                            <select
                                defaultValue=""
                                required
                                className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-4 pl-9 py-2.5 text-xs sm:text-sm font-Vazirmatn-Medium text-Gray-700 focus:outline-none focus:border-Primary-Blue cursor-pointer"
                            >
                                <option value="" disabled>
                                    انتخاب رنگ
                                </option>
                                <option value="A1">A1</option>
                                <option value="A2">A2</option>
                                <option value="A3">A3</option>
                                <option value="B1">B1</option>
                                <option value="B2">B2</option>
                            </select>
                            <FaChevronDown className="absolute left-3.5 text-Gray-700 text-[10px] pointer-events-none" />
                        </div>
                    </div>

                    {/* ۵. هزینه تخمینی (AFN) */}
                    <div>
                        <label className="block text-sm font-Vazirmatn-Bold text-DarkText mb-2">
                            هزینه تخمینی (AFN) <span className="text-Danger">*</span>
                        </label>
                        <div className="relative flex items-center">
                            <FaCoins className="absolute right-3.5 text-DarkText text-base pointer-events-none" />
                            <input
                                type="number"
                                defaultValue="0"
                                min="0"
                                required
                                className="w-full bg-White border border-Gray-200 rounded-xl pr-10 pl-4 py-2.5 text-xs sm:text-sm font-Vazirmatn-Bold text-DarkText focus:outline-none focus:border-Primary-Blue"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default OrderWorkDetails;
