import React from 'react'

import {
    FaPhoneAlt,
    FaEnvelope,
    FaGlobe,
    FaMapMarkerAlt,
    FaBuilding,
    FaSave,
    FaUndo,
    FaTooth,
} from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';

const InformationSettings = () => {
    return (
        <div>
            <div className="w-full max-w-6xl mx-auto py-4 font-Vazirmatn-Regular">
                <div className="bg-Background border border-Gray-200 rounded-2xl p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

                    {/* بخش فرم اطلاعات (سمت راست) */}
                    <form className="lg:col-span-8 flex flex-col justify-between">
                        <div>
                            {/* عنوان بخش */}
                            <div className="flex items-center gap-2 text-Gray-800 font-Vazirmatn-Bold text-lg mb-6">
                                <FaBuilding className="text-Primary-Blue text-xl" />
                                <h2>اطلاعات اصلی کلینیک</h2>
                            </div>

                            {/* گرید فیلدهای ورودی */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">

                                {/* ستون راست فرم */}
                                <div className="space-y-5">
                                    {/* نام کلینیک */}
                                    <div>
                                        <label className="block text-sm font-Vazirmatn-SemiBold text-Gray-700 mb-1.5">
                                            نام کلینیک <span className="text-Danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            defaultValue="کلینیک دندانپزشکی امید"
                                            required
                                            className="w-full bg-White border border-Gray-200 rounded-xl px-4 py-2.5 text-sm text-Gray-700 focus:outline-none focus:border-Primary-Blue"
                                        />
                                    </div>

                                    {/* آدرس کلینیک */}
                                    <div>
                                        <label className="block text-sm font-Vazirmatn-SemiBold text-Gray-700 mb-1.5">
                                            آدرس کلینیک <span className="text-Danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            defaultValue="کابل، سرک جمال مینه، تعمیر کلینیک امید"
                                            required
                                            className="w-full bg-White border border-Gray-200 rounded-xl px-4 py-2.5 text-sm text-Gray-700 focus:outline-none focus:border-Primary-Blue"
                                        />
                                    </div>

                                    {/* توضیحات کوتاه */}
                                    <div>
                                        <label className="block text-sm font-Vazirmatn-SemiBold text-Gray-700 mb-1.5">
                                            توضیحات کوتاه
                                        </label>
                                        <textarea
                                            rows="2"
                                            defaultValue="لبخند سالم، زندگی بهتر"
                                            className="w-full bg-White border border-Gray-200 rounded-xl px-4 py-2.5 text-sm text-Gray-700 focus:outline-none focus:border-Primary-Blue resize-y"
                                        />
                                    </div>
                                </div>

                                {/* ستون چپ فرم */}
                                <div className="space-y-5">
                                    {/* شماره تماس اصلی */}
                                    <div>
                                        <label className="block text-sm font-Vazirmatn-SemiBold text-Gray-700 mb-1.5">
                                            شماره تماس اصلی <span className="text-Danger">*</span>
                                        </label>
                                        <div className="relative flex items-center">
                                            <input
                                                type="text"
                                                dir="ltr"
                                                defaultValue="+93 700 123 456"
                                                required
                                                className="w-full bg-White border border-Gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-right text-Gray-700 focus:outline-none focus:border-Primary-Blue"
                                            />
                                            <FaPhoneAlt className="absolute left-3.5 text-Primary-Blue text-sm" />
                                        </div>
                                    </div>

                                    {/* ایمیل رسمی */}
                                    <div>
                                        <label className="block text-sm font-Vazirmatn-SemiBold text-Gray-700 mb-1.5">
                                            ایمیل رسمی <span className="text-Danger">*</span>
                                        </label>
                                        <div className="relative flex items-center">
                                            <input
                                                type="email"
                                                dir="ltr"
                                                defaultValue="info@clinic.af"
                                                required
                                                className="w-full bg-White border border-Gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-right text-Gray-700 focus:outline-none focus:border-Primary-Blue"
                                            />
                                            <FaEnvelope className="absolute left-3.5 text-Primary-Blue text-sm" />
                                        </div>
                                    </div>

                                    {/* وب‌سایت */}
                                    <div>
                                        <label className="block text-sm font-Vazirmatn-SemiBold text-Gray-700 mb-1.5">
                                            وب‌سایت
                                        </label>
                                        <div className="relative flex items-center">
                                            <input
                                                type="url"
                                                dir="ltr"
                                                defaultValue="https://clinic.af"
                                                className="w-full bg-White border border-Gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-right text-Gray-700 focus:outline-none focus:border-Primary-Blue"
                                            />
                                            <FaGlobe className="absolute left-3.5 text-Primary-Blue text-base" />
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* دکمه‌های عملیات پایین فرم */}
                        <div className="flex flex-wrap items-center justify-start gap-3 mt-8 pt-2">
                            <button
                                type="submit"
                                className="flex items-center gap-2 bg-Primary-Blue hover:bg-Secondary-Blue text-White font-Vazirmatn-Medium text-sm px-6 py-2.5 rounded-xl cursor-pointer transition"
                            >
                                <FaSave />
                                <span>ذخیره تغییرات</span>
                            </button>

                            <button
                                type="reset"
                                className="flex items-center gap-2 bg-Gray-200 hover:bg-Gray-300 text-Gray-700 font-Vazirmatn-Medium text-sm px-5 py-2.5 rounded-xl cursor-pointer transition"
                            >
                                <FaUndo className="text-xs" />
                                <span>بازنشانی</span>
                            </button>
                        </div>
                    </form>

                    {/* کارت پیش‌نمایش اطلاعات کلینیک (سمت چپ) */}
                    <div className="lg:col-span-4 relative overflow-hidden rounded-2xl bg-gradient-to-b from-InfoLight via-InfoLight to-Light-Blue border border-Light-Blue p-6 flex flex-col items-center justify-between text-center min-h-[340px]">

                        <h3 className="text-sm font-Vazirmatn-Bold text-Gray-800 z-10">
                            پیش‌نمایش اطلاعات کلینیک
                        </h3>

                        {/* لوگو و نام کلینیک */}
                        <div className="my-4 flex flex-col items-center z-10">
                            <div className="relative mb-4">
                                <FaTooth className="text-6xl text-Primary-Blue" />
                                <HiSparkles className="text-2xl text-Secondary-Blue absolute -top-2 -left-4" />
                            </div>

                            <h4 className="text-xl font-Vazirmatn-ExtraBold text-DarkText mb-1">
                                کلینیک دندانپزشکی امید
                            </h4>
                            <p className="text-xs font-Vazirmatn-Medium text-SecondaryText">
                                لبخند سالم، زندگی بهتر
                            </p>
                        </div>

                        {/* اطلاعات تماس پایین کارت */}
                        <div className="w-full max-w-[220px] space-y-2.5 text-xs font-Vazirmatn-Medium text-Gray-700 z-10 mb-2">
                            <div className="flex items-center justify-end gap-2.5">
                                <span dir="ltr">+93 700 123 456</span>
                                <FaPhoneAlt className="text-DarkText text-xs shrink-0" />
                            </div>

                            <div className="flex items-center justify-end gap-2.5">
                                <span dir="ltr">info@clinic.af</span>
                                <FaEnvelope className="text-DarkText text-xs shrink-0" />
                            </div>

                            <div className="flex items-center justify-end gap-2.5">
                                <span>کابل، افغانستان</span>
                                <FaMapMarkerAlt className="text-DarkText text-xs shrink-0" />
                            </div>
                        </div>

                        {/* موج تزئینی پایین کارت */}
                        <svg
                            className="absolute bottom-0 left-0 w-full h-16 text-Secondary-Blue/20 pointer-events-none"
                            viewBox="0 0 1440 320"
                            preserveAspectRatio="none"
                        >
                            <path
                                fill="currentColor"
                                d="M0,192L80,186.7C160,181,320,171,480,181.3C640,192,800,224,960,224C1120,224,1280,192,1360,176L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
                            />
                        </svg>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default InformationSettings