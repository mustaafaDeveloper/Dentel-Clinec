import React from 'react'
import {
  FaPlusCircle,
  FaChevronDown,
  FaSave,
  FaSyncAlt,
} from 'react-icons/fa';

const UsersForm = () => {
    return (
        <div>
            <form className="lg:col-span-5 my-4 bg-White border border-Gray-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                <div>
                    {/* هدر فرم */}
                    <div className="flex items-center gap-2 mb-5">
                        <FaPlusCircle className="text-Primary-Blue text-lg" />
                        <h3 className="text-base font-Vazirmatn-Bold text-DarkText">
                            فرم ثبت کاربر جدید
                        </h3>
                    </div>

                    {/* فیلدهای فرم (۲ ستونه) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {/* نام و نام خانوادگی */}
                        <div>
                            <label className="block text-xs font-Vazirmatn-Bold text-DarkText mb-2">
                                نام و نام خانوادگی <span className="text-Danger">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="نام کاربر را وارد کنید"
                                required
                                className="w-full bg-White border border-Gray-200 rounded-xl px-3.5 py-2.5 text-xs text-Gray-700 placeholder:text-MutedText focus:outline-none focus:border-Primary-Blue"
                            />
                        </div>

                        {/* ایمیل */}
                        <div>
                            <label className="block text-xs font-Vazirmatn-Bold text-DarkText mb-2">
                                ایمیل <span className="text-Danger">*</span>
                            </label>
                            <input
                                type="email"
                                dir="ltr"
                                placeholder="example@domain.com"
                                required
                                className="w-full bg-White border border-Gray-200 rounded-xl px-3.5 py-2.5 text-xs text-left text-Gray-700 placeholder:text-MutedText focus:outline-none focus:border-Primary-Blue"
                            />
                        </div>

                        {/* نقش */}
                        <div>
                            <label className="block text-xs font-Vazirmatn-Bold text-DarkText mb-2">
                                نقش <span className="text-Danger">*</span>
                            </label>
                            <div className="relative flex items-center">
                                <select
                                    defaultValue=""
                                    required
                                    className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-3.5 pl-8 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-600 focus:outline-none focus:border-Primary-Blue cursor-pointer"
                                >
                                    <option value="" disabled>انتخاب نقش</option>
                                    <option value="doctor">داکتر</option>
                                    <option value="admin">مدیر سیستم</option>
                                    <option value="secretary">منشی</option>
                                </select>
                                <FaChevronDown className="absolute left-3 text-Gray-700 text-[10px] pointer-events-none" />
                            </div>
                        </div>

                        {/* وضعیت */}
                        <div>
                            <label className="block text-xs font-Vazirmatn-Bold text-DarkText mb-2">
                                وضعیت
                            </label>
                            <div className="w-full bg-Background border border-Gray-200 rounded-xl px-3.5 py-2 flex items-center justify-between">
                                <label className="inline-flex items-center gap-2.5 cursor-pointer">
                                    <input type="checkbox" defaultChecked className="sr-only peer" />
                                    <div className="w-9 h-5 bg-Gray-300 peer-checked:bg-Success rounded-full relative transition after:content-[''] after:absolute after:top-0.5 after:right-0.5 peer-checked:after:right-auto peer-checked:after:left-0.5 after:bg-White after:w-4 after:h-4 after:rounded-full after:transition-all"></div>
                                    <span className="text-xs font-Vazirmatn-Bold text-DarkText">فعال</span>
                                </label>
                                <FaChevronDown className="text-Gray-700 text-[10px]" />
                            </div>
                        </div>

                    </div>
                </div>

                {/* دکمه‌های ذخیره و بازنشانی */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 bg-Primary-Blue hover:bg-Secondary-Blue text-White font-Vazirmatn-Bold text-xs py-2.5 rounded-xl transition cursor-pointer"
                    >
                        <FaSave />
                        <span>ذخیره کاربر</span>
                    </button>

                    <button
                        type="reset"
                        className="flex items-center justify-center gap-2 bg-Gray-200 hover:bg-Gray-300 text-DarkText font-Vazirmatn-Bold text-xs py-2.5 rounded-xl transition cursor-pointer"
                    >
                        <FaSyncAlt className="text-[11px]" />
                        <span>بازنشانی</span>
                    </button>
                </div>
            </form>
        </div>
    )
}

export default UsersForm