
import React from "react";
import { IoCloudUploadOutline } from "react-icons/io5";
import { TbRefresh } from "react-icons/tb";
import { FaCheck } from "react-icons/fa";



const DentalTreatmentForm = () => {
    return (
        <div className="w-full px-3 mb-4">
            <div className="grid bg-white grid-cols-1 lg:grid-cols-3 gap-3">

                <section className="border-2 flex flex-wrap border-gray-100 p-3 rounded-xl">
                    <span className="text-center content-center text-[14px] w-5 h-5 rounded-full font-Vazirmatn-Bold bg-Info text-white">7</span>
                    <h3 className="text-gray-900 mr-3 font-Vazirmatn-Black text-[13px]"> تشخیص</h3>

                    <div className="w-full flex gap-2 flex-wrap mt-2">
                        <div className="border-2 w-[59%] border-gray-100 rounded-lg">
                            <label htmlFor="" className="font-Vazirmatn-Medium text-[11px] flex gap-2 p-1.5">نوع بیماری<span className="text-red-500">*</span></label>
                            <select name="" id="" className="border-t-2 border-gray-100 font-Vazirmatn-Medium text-[11px] p-2 rounded-lg w-full">
                                <option value="">پوسیدگی دندان</option>
                            </select>
                        </div>
                        <div className="border-2 w-[38%] border-gray-100 rounded-lg">
                            <label htmlFor="" className="font-Vazirmatn-Medium text-[11px] flex gap-2 p-1.5">دندان مربوطه<span className="text-red-500">*</span></label>
                            <select name="" id="" className="border-t-2 border-gray-100 font-Vazirmatn-Medium text-[11px] p-2 rounded-lg w-full">
                                <option value="">۱</option>
                            </select>
                        </div>
                        <div className="border-2 w-[59%] border-gray-100 rounded-lg">
                            <label htmlFor="" className="font-Vazirmatn-Medium text-[11px] flex gap-2 p-1.5">شدت بیمار<span className="text-red-500">*</span></label>
                        </div>
                        <div className="border-2 w-[38%] border-gray-100 rounded-lg">
                            <select name="" id="" className="font-Vazirmatn-Medium text-[11px] p-2 rounded-lg w-full">
                                <option value="">متوسطه</option>
                            </select>
                        </div>
                        <div className="w-full relative -mt-3">
                            <span className="font-Vazirmatn-Medium absolute top-2 text-[11px] bg-white pl-3">
                                توضیحات داکتر
                            </span>

                            <textarea
                                className="w-full border-2 mt-4 border-gray-100 rounded-lg pr-4 text-sm font-Vazirmatn-Medium placeholder:text-[1px] content-center"
                                name=""
                                placeholder="توضیحات تشخیص..."
                            />
                        </div>
                    </div>
                </section>

                <section className="border-2 flex flex-wrap border-gray-100 p-3 rounded-xl">
                    <span className="text-center content-center text-[14px] w-5 h-5 rounded-full font-Vazirmatn-Bold bg-Info text-white">5</span>
                    <h3 className="text-gray-900 mr-3 font-Vazirmatn-Black text-[13px]"> طرح درمان</h3>

                    <div className="w-full flex gap-2 flex-wrap mt-2">
                        <div className="border-2 w-[49%] border-gray-100 rounded-lg">
                            <label htmlFor="" className="font-Vazirmatn-Medium text-[11px] flex gap-2 p-1.5">نوع درمان<span className="text-red-500">*</span></label>
                            <select name="" id="" className="border-t-2 border-gray-100 font-Vazirmatn-Medium text-[11px] p-2 rounded-lg w-full">
                                <option value="">پر کردن</option>
                            </select>
                        </div>
                        <div className="border-2 w-[48%] border-gray-100 rounded-lg">
                            <label htmlFor="" className="font-Vazirmatn-Medium text-[11px] flex gap-2 p-1.5">دندان مورد نظر<span className="text-red-500">*</span></label>
                            <select name="" id="" className="border-t-2 border-gray-100 font-Vazirmatn-Medium text-[11px] p-2 rounded-lg w-full">
                                <option value="">۱</option>
                            </select>
                        </div>
                        <div className="border-2 w-[48%] border-gray-100 rounded-lg">
                            <label htmlFor="" className="font-Vazirmatn-Medium text-[11px] flex gap-2 p-1.5">تعداد جلسات<span className="text-red-500">*</span></label>
                            <select name="" id="" className="border-t-2 border-gray-100 font-Vazirmatn-Medium text-[11px] p-2 rounded-lg w-full">
                                <option value="">۱ جلسه</option>
                            </select>
                        </div>
                        <div className="border-2 w-[48%] border-gray-100 rounded-lg">
                            <label htmlFor="" className="font-Vazirmatn-Medium text-[11px] flex gap-2 p-1.5">اولویت درمان<span className="text-red-500">*</span></label>
                            <select name="" id="" className="border-t-2 border-gray-100 font-Vazirmatn-Medium text-[11px] p-2 rounded-lg w-full">
                                <option value="">عادی</option>
                            </select>
                        </div>
                    </div>
                </section>

                <section className="bg-white border-2 flex flex-wrap border-gray-100 rounded-2xl px-3 py-2">
                    <span className="text-center content-center text-[14px] w-5 h-5 rounded-full font-Vazirmatn-Bold bg-Info text-white">6</span>
                    <h3 className="text-gray-900 mr-3 font-Vazirmatn-Black text-[13px]"> طرح درمان</h3>

                    <div className="w-full p-2 flex flex-wrap justify-center items-center bg-InfoLight border-dashed border border-gray-300 rounded-xl">
                        <IoCloudUploadOutline className="text-Primary-Blue text-[20px]"/>
                        <p className="w-full text-center font-Vazirmatn-Medium text-gray-900 text-[11px]">برای بارگزاری فایل کلیک کنید</p>
                        <p className="w-full text-center font-Vazirmatn-Medium text-gray-600 text-[11px]">(عکس دندان٬ رادیو گرافی و اسناد پزشکی)</p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mt-4">
                        <div className="relative h-20 rounded-xl border-2 border-blue-200 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=300"
                                className="w-full h-full object-cover"
                                alt="Dental image"
                            />
                            <button className="absolute -top-0.5 right-0.5 w-5 h-5 rounded-full bg-blue-200 text-blue-900">
                                ×
                            </button>
                        </div>

                        <div className="relative h-20 rounded-xl border-2 border-blue-200 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=300"
                                className="w-full h-full object-cover"
                                alt="Dental image"
                            />
                            <button className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-blue-200 text-blue-900">
                                ×
                            </button>
                        </div>

                        <div className="h-20 rounded-xl border-2 border-blue-300 bg-blue-50 flex items-center justify-center">
                            <svg
                                className="w-9 h-9 text-blue-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M7 3h7l5 5v13H7a2 2 0 01-2-2V5a2 2 0 012-2zm7 0v5h5M9 13h6m-6 4h6"
                                />
                            </svg>
                        </div>
                    </div>
                </section>

            </div>
            <div dir="ltr" className="flex gap-3 w-full p-2 mt-2">
                <div className="p-2 bg-white rounded-xl"><button className="flex text-[12px] items-center gap-3 text-white px-6 py-2 rounded-xl bg-Info font-Vazirmatn-Bold">بازنشانی فرم <FaCheck className="text-white text-[13px]"/></button></div>
                <button className="flex text-[12px] items-center gap-2 px-6 py-2 rounded-xl bg-white border-2 border-gray-200 font-Vazirmatn-Bold">بازنشانی فرم <TbRefresh className="text-Primary-Blue text-[24px]"/></button>
            </div>
        </div>
    );
};

export default DentalTreatmentForm;
