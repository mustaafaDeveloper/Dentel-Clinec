import React from 'react'
import { FaHistory } from 'react-icons/fa'

const UsersAction = () => {
    return (
        <div>
            <div className="lg:col-span-4 bg-White border border-Gray-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                    <FaHistory className="text-Primary-Blue text-lg" />
                    <h3 className="text-base font-Vazirmatn-Bold text-DarkText">
                        فعالیت‌های اخیر
                    </h3>
                </div>

                {/* لیست خط زمانی (Timeline) */}
                <div className="relative pr-4 border-r-2 border-Gray-200 space-y-11 text-xs">

                    <div className="relative flex items-center justify-between gap-6">
                        <span className="w-2.5 h-2.5 rounded-full bg-Primary-Blue absolute -right-[21px]"></span>
                        <span className="font-Vazirmatn-Bold text-DarkText">ورود کاربر دکتر احمد رضایی</span>
                        <span className="text-[11px] font-Vazirmatn-Medium text-Gray-600 shrink-0">۲ دقیقه پیش</span>
                    </div>

                    <div className="relative flex items-center justify-between gap-6">
                        <span className="w-2.5 h-2.5 rounded-full bg-Primary-Blue absolute -right-[21px]"></span>
                        <span className="font-Vazirmatn-Bold text-DarkText">ویرایش اطلاعات توسط مریم محمدی</span>
                        <span className="text-[11px] font-Vazirmatn-Medium text-Gray-600 shrink-0">۱ ساعت پیش</span>
                    </div>

                    <div className="relative flex items-center justify-between gap-6">
                        <span className="w-2.5 h-2.5 rounded-full bg-Primary-Blue absolute -right-[21px]"></span>
                        <span className="font-Vazirmatn-Bold text-DarkText">غیرفعال‌سازی کاربر علی محمدی</span>
                        <span className="text-[11px] font-Vazirmatn-Medium text-Gray-600 shrink-0">۲ ساعت پیش</span>
                    </div>

                    <div className="relative flex items-center justify-between gap-6">
                        <span className="w-2.5 h-2.5 rounded-full bg-Primary-Blue absolute -right-[21px]"></span>
                        <span className="font-Vazirmatn-Bold text-DarkText">افزودن کاربر جدید: زهرا نادری</span>
                        <span className="text-[11px] font-Vazirmatn-Medium text-Gray-600 shrink-0">۳ ساعت پیش</span>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default UsersAction