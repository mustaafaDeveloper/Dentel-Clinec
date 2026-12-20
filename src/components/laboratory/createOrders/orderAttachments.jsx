import React from 'react';
import { FaRegImage, FaCloudUploadAlt, FaTimes } from 'react-icons/fa';

const OrderAttachments = () => {
    return (
        <div className="w-full lg:w-[48%] font-Vazirmatn-Regular">
            <div className="bg-White border border-Gray-200 rounded-2xl shadow-sm overflow-hidden">

                {/* هدر بخش */}
                <div className="px-5 py-3 border-b border-Gray-200 flex items-center gap-2.5">
                    <FaRegImage className="text-Primary-Blue text-lg" />
                    <h2 className="text-base font-Vazirmatn-Bold text-DarkText">
                        تصاویر و فایل‌های مرتبط
                    </h2>
                </div>

                {/* بدنه بخش آپلود و پیش‌نمایش تصاویر */}
                <div className="p-3 space-y-4">

                    {/* باکس آپلود فایل */}
                    <label className="block border-2 border-dashed border-Gray-300 hover:border-Primary-Blue rounded-2xl text-center bg-Background/60 hover:bg-InfoLight/30 transition cursor-pointer">
                        <input type="file" multiple className="hidden" />

                        <div className="flex flex-col items-center justify-center">
                            <FaCloudUploadAlt className="text-3xl text-Primary-Blue mb-2" />
                            <p className="text-xs sm:text-sm font-Vazirmatn-Bold text-DarkText">
                                برای آپلود فایل‌ها اینجا کلیک کنید
                            </p>
                            <span className="text-[11px] font-Vazirmatn-Medium text-Gray-500 mt-1">
                                یا فایل‌ها را بکشید و رها کنید
                            </span>
                        </div>
                    </label>

                    {/* گرید پیش‌نمایش تصاویر آپلودشده */}
                    <div className="grid grid-cols-3 gap-3">

                        {/* تصویر ۱ */}
                        <div className="relative h-12 rounded-xl overflow-hidden border border-Gray-200 bg-Gray-100">
                            <input
                                type="file"
                                className="w-full h-full object-cover"
                            />
                            
                            <button
                                type="button"
                                title="حذف تصویر"
                                className="absolute top-2 left-2 w-5 h-5 rounded-full bg-White/90 hover:bg-White text-DarkText shadow-sm flex items-center justify-center text-[10px] cursor-pointer transition"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* تصویر ۲ */}
                        <div className="relative h-12 rounded-xl overflow-hidden border border-Gray-200 bg-Gray-100">
                            <input
                                type="file"
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button"
                                title="حذف تصویر"
                                className="absolute top-2 left-2 w-5 h-5 rounded-full bg-White/90 hover:bg-White text-DarkText shadow-sm flex items-center justify-center text-[10px] cursor-pointer transition"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* تصویر ۳ */}
                        <div className="relative h-12 rounded-xl overflow-hidden border border-Gray-200 bg-Gray-100">
                            <input
                                type="file"
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button"
                                title="حذف تصویر"
                                className="absolute top-2 left-2 w-5 h-5 rounded-full bg-White/90 hover:bg-White text-DarkText shadow-sm flex items-center justify-center text-[10px] cursor-pointer transition"
                            >
                                <FaTimes />
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default OrderAttachments;
