import React from 'react';
import { FaArrowLeft, FaPhoneAlt, FaMapMarkerAlt, FaCheckCircle, FaUserMd, FaStethoscope } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";

import patientPhoto from '../../../assets/imges/doctores/testPhoto.jpg';

function TreatmentProfileTopBar({ item, onBack }) {
    const treatmentData = item || {
        code: 'TR-001',
        patient: 'احمد محمدی',
        status: 'در حال انجام'
    };

    return (
        <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy mb-5">

            {/* ردیف اول: مسیر صفحه، عنوان و دکمه بازگشت */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">

                {/* سمت راست: بردکرامب و عنوان جزئیات درمان */}
                <div className="flex flex-col gap-2">
                    <div className="w-fit bg-Light-Blue rounded-full flex items-center gap-2 text-[12px] py-1 px-3.5 font-Vazirmatn-Medium">
                        <span onClick={onBack} className="text-Dark-Navy cursor-pointer hover:text-[#0066FF]">درمان‌ها</span>
                        <IoIosArrowForward className="rotate-180 text-gray-400" />
                        <span className="text-Secondary-Blue font-bold">جزئیات درمان</span>
                    </div>

                    <h1 className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy mt-0.5">
                        جزئیات درمان <span dir="ltr">#{treatmentData.code}</span>
                    </h1>
                </div>

                {/* سمت چپ: دکمه بازگشت به لیست */}
                <button
                    onClick={onBack}
                    className="bg-white hover:bg-gray-50 text-[#0066FF] border border-blue-100 font-Vazirmatn-Medium text-[13px] px-4 py-2 rounded-xl flex items-center gap-2 shadow-xs cursor-pointer transition-all"
                >
                    <span>بازگشت به لیست</span>
                    <FaArrowLeft className="text-[12px]" />
                </button>

            </div>
            {/* ردیف دوم: کارت بزرگ مشخصات بیمار و درمان */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">

                {/* ستون ۱: عکس و مشخصات بیمار */}
                <div className="lg:col-span-4 flex items-center gap-4">
                    <img
                        src={patientPhoto}
                        alt={treatmentData.patient}
                        className="w-20 h-24 rounded-xl object-cover bg-gray-100 shrink-0"
                    />

                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5">
                            <h2 className="text-[17px] font-Vazirmatn-Bold text-Dark-Navy">{treatmentData.patient}</h2>
                            <FaCheckCircle className="text-[#0066FF] text-[15px]" />
                        </div>

                        <span className="text-[12.5px] font-Vazirmatn-Bold text-gray-600" dir="ltr">
                            ID: P-00125
                        </span>

                        <div className="flex items-center gap-1.5 text-[12.5px] text-gray-600 mt-0.5">
                            <FaPhoneAlt className="text-[#0066FF] text-[12px]" />
                            <span dir="ltr">0701 234 567</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-[12.5px] text-gray-600">
                            <FaMapMarkerAlt className="text-[#0066FF] text-[13px]" />
                            <span>کابل، افغانستان</span>
                        </div>
                    </div>
                </div>

                {/* ستون ۲: داکتر مسئول */}
                <div className="lg:col-span-3 flex items-center gap-3 border-t lg:border-t-0 lg:border-r border-gray-100 pt-3 lg:pt-0 lg:pr-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center text-[18px] shrink-0">
                        <FaUserMd />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[12px] text-gray-500">داکتر مسئول:</span>
                        <span className="text-[14px] font-Vazirmatn-Bold text-Dark-Navy">دکتر احمد محمدی</span>
                    </div>
                </div>

                {/* ستون ۳: معاینه مرتبط */}
                <div className="lg:col-span-3 flex items-center gap-3 border-t lg:border-t-0 lg:border-r border-gray-100 pt-3 lg:pt-0 lg:pr-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center text-[18px] shrink-0">
                        <FaStethoscope />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[12px] text-gray-500">معاینه مرتبط:</span>
                        <span className="text-[14px] font-Vazirmatn-Bold text-Dark-Navy">دکتر امحمدی</span>
                    </div>
                </div>

                {/* ستون ۴: باکس وضعیت درمان */}
                <div className="lg:col-span-2 bg-[#E6F8EE] border border-[#C6EED8] rounded-xl p-3 flex items-center justify-between">
                    <div className="flex flex-col items-center mx-auto gap-1.5">
                        <span className="text-[12px] font-Vazirmatn-Bold text-[#008A43]">وضعیت درمان</span>
                        <span className="bg-[#C3EED6] text-[#007A3B] text-[12px] font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                            {treatmentData.status}
                        </span>
                    </div>
                    <div className="w-7 h-7 rounded-lg bg-[#00A859] text-white flex items-center justify-center text-[14px] shrink-0">
                        ✓
                    </div>
                </div>

            </div>
        </div>
    );
}

export default TreatmentProfileTopBar;
