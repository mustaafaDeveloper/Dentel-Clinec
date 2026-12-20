import React from 'react'

import { FaRegCalendarAlt } from 'react-icons/fa';
const RecentLabOrders = () => {
  return (
    <div>
      <div className="w-fit font-Vazirmatn-Regular">
        <div className="bg-White border border-Gray-200 rounded-2xl p-5 shadow-sm">

          {/* عنوان کارت */}
          <h3 className="text-base font-Vazirmatn-Bold text-DarkText mb-4">
            آخرین سفارش‌های لابراتوار
          </h3>

          {/* لیست سفارش‌ها */}
          <div className="divide-y divide-Gray-200 text-xs">

            {/* ردیف ۱ */}
            <div className="py-3.5 flex items-center justify-between gap-6">
              <div className="flex items-center gap-2 text-Gray-700 font-Vazirmatn-Medium">
                <FaRegCalendarAlt className="text-Primary-Blue text-sm shrink-0" />
                <span dir="ltr">LAB-00125</span>
              </div>

              <span className="font-Vazirmatn-Medium text-Gray-800">
                محمد احمدی
              </span>

              <span className="bg-SuccessLight text-Success font-Vazirmatn-Bold px-3.5 py-1 rounded-full shrink-0">
                تکمیل‌شده
              </span>
            </div>

            {/* ردیف ۲ */}
            <div className="py-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-Gray-700 font-Vazirmatn-Medium">
                <FaRegCalendarAlt className="text-Primary-Blue text-sm shrink-0" />
                <span>۱۴۰۴/۰۲/۰۸</span>
              </div>

              <span className="font-Vazirmatn-Medium text-Gray-800">
                فاطمه رضایی
              </span>

              <span className="bg-InfoLight text-Primary-Blue font-Vazirmatn-Bold px-3.5 py-1 rounded-full shrink-0">
                در حال انجام
              </span>
            </div>

            {/* ردیف ۳ */}
            <div className="pt-3.5 pb-1 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-Gray-700 font-Vazirmatn-Medium">
                <FaRegCalendarAlt className="text-Primary-Blue text-sm shrink-0" />
                <span>۱۴۰۴/۰۲/۰۵</span>
              </div>

              <span className="font-Vazirmatn-Medium text-Gray-800">
                علی محمدی
              </span>

              <span className="bg-WarningLight text-Warning font-Vazirmatn-Bold px-3 py-1 rounded-full shrink-0">
                در انتظار تحویل
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default RecentLabOrders