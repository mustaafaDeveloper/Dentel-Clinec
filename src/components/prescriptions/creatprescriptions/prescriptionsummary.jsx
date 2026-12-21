import React, { useState } from 'react';
import { FaClipboardList, FaFolderOpen } from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa6';
import { IoNewspaper } from 'react-icons/io5';
import { LuRefreshCw } from 'react-icons/lu';
import { PiWarningCircleFill } from 'react-icons/pi';
import { Link } from 'react-router-dom';

const Prescriptionsummary = () => {

  return (

    <div className="w-full">
      <div className="w-full flex flex-col lg:flex-row gap-4 bg-white rounded-lg mt-6">
        <div className="w-full lg:w-1/2 min-w-0 py-3 px-3 border-2 border-InfoLight rounded-lg">
          <div className="w-full flex items-center gap-2 mt-2 mb-3">
            <FaClipboardList className="text-Info text-[22px] shrink-0" />
            <h3 className="font-Vazirmatn-Black text-[16px] text-Primary-Blue"> خلاصه نسخه</h3>
          </div>
          <div className="w-full flex flex-wrap border-2 border-InfoLight rounded-lg overflow-hidden">
            <div className="w-1/2 flex font-Vazirmatn-Medium text-[13px] sm:text-[14px] items-center px-2 sm:px-3 py-2 border-l-2 border-b-2 border-InfoLight">
              <span>تعداد کل داروها:</span>
            </div>
            <div className="w-1/2 font-Vazirmatn-Medium text-[13px] sm:text-[14px] flex items-center px-2 sm:px-3 py-2 border-b-2 border-InfoLight">
              <span>2 قلم</span>
            </div>
            <div className="w-1/2 font-Vazirmatn-Medium text-[13px] sm:text-[14px] flex items-center px-2 sm:px-3 py-2 border-l-2 border-InfoLight">
              <span>تاریخ نسخه:</span>
            </div>
            <div className="w-1/2 font-Vazirmatn-Medium text-[13px] sm:text-[14px] flex items-center px-2 sm:px-3 py-2">
              <span>1404/08/20</span>
            </div>
          </div>
          <div className="w-full bg-InfoLight mt-3 border border-Info rounded-lg p-2">
            <p className="flex items-center gap-2 font-Vazirmatn-Medium text-[12px] sm:text-[14px]">
              <PiWarningCircleFill className="text-[24px] text-Info shrink-0" />
              لطفا اطلاعات را بررسی کرده و ثبت نمایید.
            </p>
          </div>
        </div>
        <div className="w-full lg:w-1/2 min-w-0 py-3 px-3 border-2 border-InfoLight rounded-lg">
          <div className="w-full flex items-center gap-2 mt-2 mb-3">
            <IoNewspaper className="text-Info text-[22px] shrink-0" />
            <h3 className="font-Vazirmatn-Black text-[16px] text-Primary-Blue">
              توضیحات تکمیلی
            </h3>
          </div>
          <div className="w-full border-2 border-InfoLight rounded-lg overflow-hidden">
            <textarea className="w-full min-h-32 px-3 py-2 outline-none resize-y font-Vazirmatn-Medium text-[14px]" name="description" placeholder="توضیحات تکمیلی را اینجا بنویسید..."/>
          </div>
        </div>

      </div>
      <div className="w-full flex flex-col-reverse sm:flex-row sm:justify-between gap-4 mt-8 mb-10 px-2">
        <Link to="/prescriptions" className="w-full sm:w-auto flex justify-center items-center gap-2 sm:gap-3 font-Vazirmatn-Bold text-[13px] sm:text-[14px] text-Primary-Blue px-4 sm:px-7 py-3 border-2 border-Info rounded-lg bg-white">
          <FaArrowRight className="text-[20px] shrink-0" />
          بازگشت به لیست نسخه‌ها
        </Link>
        <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3">
          <button className="w-full sm:w-auto flex justify-center items-center gap-2 sm:gap-3 font-Vazirmatn-Bold text-[13px] sm:text-[14px] text-Primary-Blue px-4 sm:px-7 py-3 border-2 border-InfoLight rounded-lg bg-white">
            <LuRefreshCw className="text-[20px] shrink-0" />
            بازنشانی فرم
          </button>
          <button className="w-full sm:w-auto flex justify-center items-center gap-2 sm:gap-3 font-Vazirmatn-Bold text-[13px] sm:text-[14px] text-white px-4 sm:px-7 py-3 bg-Primary-Blue rounded-lg">
            <FaFolderOpen className="text-[20px] shrink-0" />
            ذخیره نسخه
          </button>
        </div>
      </div>
    </div>
  )
}

export default Prescriptionsummary;
