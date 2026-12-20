import React from 'react'

const LabOrderStatusChart = () => {
  return (
    <div>
      <div className="w-fit font-Vazirmatn-Regular">
        <div className="bg-White border border-Gray-200 rounded-2xl px-5 py-3 shadow-sm">

          {/* عنوان کارت */}
          <h3 className="text-base font-Vazirmatn-Bold text-DarkText mb-2">
            آمار لابراتوارها
          </h3>

          {/* محفظه نمودار */}
          <div className="flex items-stretch gap-3">

            {/* ستون‌های نمودار و خطوط راهنما */}
            <div className="flex-1 flex flex-col">

              {/* ناحیه رسم میله‌ها */}
              <div className="relative h-36 border-b border-l border-Gray-300 flex items-end justify-around px-4">

                {/* خطوط افقی راهنما (۱۰، ۵، ۰) */}
                <div className="absolute inset-x-0 top-0 border-t border-dashed border-Gray-200 pointer-events-none"></div>
                <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-Gray-200 pointer-events-none"></div>

                {/* میله ۱: لابراتوار پیشرفته (مقدار تقریبی ۶ از ۱۰ -> ۶۰٪ ارتفاع) */}
                <div className="w-12 sm:w-14 h-[60%] bg-Primary-Blue rounded-t-md z-10 hover:bg-Secondary-Blue transition"></div>

                {/* میله ۲: لابراتوار سلامت (مقدار تقریبی ۷ از ۱۰ -> ۷۰٪ ارتفاع) */}
                <div className="w-12 sm:w-14 h-[70%] bg-Primary-Blue rounded-t-md z-10 hover:bg-Secondary-Blue transition"></div>

                {/* میله ۳: لابراتوار زرین (مقدار تقریبی ۷ از ۱۰ -> ۷۰٪ ارتفاع) */}
                <div className="w-12 sm:w-14 h-[70%] bg-Primary-Blue rounded-t-md z-10 hover:bg-Secondary-Blue transition"></div>

              </div>

              {/* برچسب‌های محور افقی (نام لابراتوارها) */}
              <div className="flex items-center justify-around px-2 pt-3 text-xs font-Vazirmatn-Medium text-Gray-700 text-center">
                <span className="w-20">لابراتوار پیشرفته</span>
                <span className="w-20">لابراتوار سلامت</span>
                <span className="w-20">لابراتوار زرین</span>
              </div>

            </div>

            {/* اعداد محور عمودی (سمت چپ) */}
            <div className="h-36 flex flex-col justify-between items-start text-xs font-Vazirmatn-Bold text-Gray-700 -mt-1.5">
              <span>۱۰</span>
              <span>۵</span>
              <span>۰</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default LabOrderStatusChart