import React from 'react'

import { FaSearch, FaChevronDown, FaRegCalendarAlt } from 'react-icons/fa';

const LabOrdersFilters = () => {
  return (
    <div>
      <div className="w-full mx-auto my-4 font-Vazirmatn-Regular bg-Background border border-Gray-200 rounded-2xl p-3 shadow-sm flex flex-wrap items-center gap-2 sm:justify-center xl:justify-normal">

        <div className='w-full sm:w-fit '>
          {/* ۱. جستجو */}
          <div className="w-full sm:w-56 relative flex items-center">
            <FaSearch className="absolute right-3.5 text-Gray-600 text-sm pointer-events-none" />
            <input
              type="text"
              placeholder="جستجو شماره سفارش یا نام بیمار..."
              className="w-full bg-White border border-Gray-200 rounded-xl pr-10 pl-3 py-2.5 text-xs text-Gray-700 placeholder:text-MutedText focus:outline-none focus:border-Primary-Blue"
            />
          </div>
        </div>
        <div className='flex flex-wrap items-center gap-2.5 sm:justify-center xl:justify-normal'>
          {/* ۲. وضعیت سفارش */}
          <div className="w-full sm:w-35 relative flex items-center">
            <select
              defaultValue=""
              className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-3.5 pl-8 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-700 focus:outline-none focus:border-Primary-Blue cursor-pointer"
            >
              <option value="">وضعیت سفارش</option>
              <option value="pending">در حال انجام</option>
              <option value="completed">تکمیل‌شده</option>
              <option value="canceled">لغو شده</option>
            </select>
            <FaChevronDown className="absolute left-3 text-Gray-700 text-[10px] pointer-events-none" />
          </div>

          {/* ۳. لابراتوار */}
          <div className="w-full sm:w-35 relative flex items-center">
            <select
              defaultValue=""
              className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-3.5 pl-8 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-700 focus:outline-none focus:border-Primary-Blue cursor-pointer"
            >
              <option value="">لابراتوار</option>
              <option value="lab1">لابراتوار مرکزی امید</option>
              <option value="lab2">لابراتوار دنتال پلاس</option>
            </select>
            <FaChevronDown className="absolute left-3 text-Gray-700 text-[10px] pointer-events-none" />
          </div>

          {/* ۴. نوع سفارش */}
          <div className="w-full sm:w-35 relative flex items-center">
            <select
              defaultValue=""
              className="w-full appearance-none bg-White border border-Gray-200 rounded-xl pr-3.5 pl-8 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-700 focus:outline-none focus:border-Primary-Blue cursor-pointer"
            >
              <option value="">نوع سفارش</option>
              <option value="crown">روکش (Crown)</option>
              <option value="implant">ایمپلنت</option>
              <option value="denture">پروتز متحرک</option>
            </select>
            <FaChevronDown className="absolute left-3 text-Gray-700 text-[10px] pointer-events-none" />
          </div>

          {/* ۵. از تاریخ */}
          <div className="w-full sm:w-32 relative flex items-center">
            <input
              type="text"
              placeholder="از تاریخ"
              className="w-full bg-White border border-Gray-200 rounded-xl pr-3.5 pl-9 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-700 placeholder:text-Gray-700 focus:outline-none focus:border-Primary-Blue"
            />
            <FaRegCalendarAlt className="absolute left-3 text-Gray-700 text-sm pointer-events-none" />
          </div>

          {/* ۶. تا تاریخ */}
          <div className="w-full sm:w-32 relative flex items-center">
            <input
              type="text"
              placeholder="تا تاریخ"
              className="w-full bg-White border border-Gray-200 rounded-xl pr-3.5 pl-9 py-2.5 text-xs font-Vazirmatn-Medium text-Gray-700 placeholder:text-Gray-700 focus:outline-none focus:border-Primary-Blue"
            />
            <FaRegCalendarAlt className="absolute left-3 text-Gray-700 text-sm pointer-events-none" />
          </div>
        </div>

      </div>
    </div>
  )
}

export default LabOrdersFilters