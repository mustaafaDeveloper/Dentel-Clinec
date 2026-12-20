import React from 'react'

import {
  FaClipboardList,
  FaClock,
  FaCheck,
  FaCoins,
} from 'react-icons/fa';

const BannerLaboratory = () => {
  return (
    <div>
      <div className="font-Vazirmatn-Regular mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* ۱. مجموع سفارش‌ها */}
        <div className="bg-White border border-Gray-200 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="block text-2xl font-Vazirmatn-ExtraBold text-DarkText">
              ۱۸
            </span>
            <span className="block text-xs text-Gray-500 mt-1">
              مجموع سفارش‌ها
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-InfoLight text-Primary-Blue flex items-center justify-center shrink-0">
            <FaClipboardList className="text-xl" />
          </div>
        </div>

        {/* ۲. در حال انجام */}
        <div className="bg-White border border-Gray-200 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="block text-2xl font-Vazirmatn-ExtraBold text-DarkText">
              ۵
            </span>
            <span className="block text-xs text-Gray-500 mt-1">
              در حال انجام
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-WarningLight text-Warning flex items-center justify-center shrink-0">
            <FaClock className="text-xl" />
          </div>
        </div>

        {/* ۳. سفارش تکمیل‌شده */}
        <div className="bg-White border border-Gray-200 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="block text-2xl font-Vazirmatn-ExtraBold text-DarkText">
              ۱۲
            </span>
            <span className="block text-xs text-Gray-500 mt-1">
              سفارش تکمیل‌شده
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-Success text-White flex items-center justify-center shrink-0">
            <FaCheck className="text-lg" />
          </div>
        </div>

        {/* ۴. مجموع هزینه لابراتوار */}
        <div className="bg-White border border-Gray-200 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="block text-xl font-Vazirmatn-ExtraBold text-DarkText">
              ۵,۲۰۰ افغانی
            </span>
            <span className="block text-xs text-Gray-500 mt-1">
              مجموع هزینه لابراتوار
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-PurpleLight text-Indigo flex items-center justify-center shrink-0">
            <FaCoins className="text-xl" />
          </div>
        </div>

      </div>
    </div>
  )
}

export default BannerLaboratory