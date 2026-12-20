import React from 'react';
import {
    FaCheck,
    FaCheckCircle,
    FaTimesCircle,
    FaRegCircle,
    FaCircle,
} from 'react-icons/fa';

const OrderStatusSelector = () => {
    return (
        <div className="w-full lg:w-[60%] font-Vazirmatn-Regular">
            <div className="bg-InfoLight/60 border border-Light-Blue rounded-2xl shadow-sm overflow-hidden">

                {/* هدر بخش */}
                <div className="px-5 py-3 border-b border-Light-Blue flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-Primary-Blue text-White flex items-center justify-center shrink-0">
                        <FaCheck className="text-xs" />
                    </span>
                    <h2 className="text-base font-Vazirmatn-Bold text-DarkText">
                        وضعیت سفارش
                    </h2>
                </div>

                {/* بدنه دکمه‌های انتخاب وضعیت */}
                <div className="py-4 flex flex-wrap items-center justify-center gap-1">

                    {/* ۱. Cancelled */}
                    <label className="cursor-pointer">
                        <input type="radio" name="orderStatus" value="cancelled" className="peer sr-only" />
                        <div className="min-w-[78px] bg-DangerLight border border-Danger/20 peer-checked:border-Danger rounded-full px-3 py-1.5 flex flex-col items-center justify-center gap-1 transition hover:opacity-90">
                            <FaTimesCircle className="text-Danger text-sm" />
                            <span dir="ltr" className="text-[11px] font-Vazirmatn-Bold text-Danger">
                                Cancelled
                            </span>
                        </div>
                    </label>

                    {/* ۲. Delivered */}
                    <label className="cursor-pointer">
                        <input type="radio" name="orderStatus" value="delivered" className="peer sr-only" />
                        <div className="min-w-[78px] bg-SuccessLight border border-Success/20 peer-checked:border-Success rounded-full px-3 py-1.5 flex flex-col items-center justify-center gap-1 transition hover:opacity-90">
                            <FaCheckCircle className="text-Success text-sm" />
                            <span dir="ltr" className="text-[11px] font-Vazirmatn-Bold text-Success">
                                Delivered
                            </span>
                        </div>
                    </label>

                    {/* ۳. Ready */}
                    <label className="cursor-pointer">
                        <input type="radio" name="orderStatus" value="ready" className="peer sr-only" />
                        <div className="min-w-[78px] bg-SuccessLight border border-Success/20 peer-checked:border-Success rounded-full px-3 py-1.5 flex flex-col items-center justify-center gap-1 transition hover:opacity-90">
                            <FaRegCircle className="text-Success text-sm" />
                            <span dir="ltr" className="text-[11px] font-Vazirmatn-Bold text-Success">
                                Ready
                            </span>
                        </div>
                    </label>

                    {/* ۴. In Progress */}
                    <label className="cursor-pointer">
                        <input type="radio" name="orderStatus" value="in-progress" className="peer sr-only" />
                        <div className="min-w-[78px] bg-WarningLight border border-Warning/20 peer-checked:border-Warning rounded-full px-3 py-1.5 flex flex-col items-center justify-center gap-1 transition hover:opacity-90">
                            <FaCircle className="text-Warning text-sm" />
                            <span dir="ltr" className="text-[11px] font-Vazirmatn-Bold text-Warning">
                                In Progress
                            </span>
                        </div>
                    </label>

                    {/* ۵. Sent to Lab */}
                    <label className="cursor-pointer">
                        <input type="radio" name="orderStatus" value="sent-to-lab" className="peer sr-only" />
                        <div className="min-w-[78px] bg-InfoLight border border-Teal/20 peer-checked:border-Teal rounded-full px-3 py-1.5 flex flex-col items-center justify-center gap-1 transition hover:opacity-90">
                            <FaRegCircle className="text-Teal text-sm" />
                            <span dir="ltr" className="text-[11px] font-Vazirmatn-Bold text-DarkText">
                                Sent to Lab
                            </span>
                        </div>
                    </label>

                    {/* ۶. Pending (انتخاب‌شده پیش‌فرض) */}
                    <label className="cursor-pointer">
                        <input
                            type="radio"
                            name="orderStatus"
                            value="pending"
                            defaultChecked
                            className="peer sr-only"
                        />
                        <div className="min-w-[78px] bg-PurpleLight border border-Purple/20 peer-checked:border-Purple rounded-full px-3 py-1.5 flex flex-col items-center justify-center gap-1 transition hover:opacity-90">
                            <FaRegCircle className="text-Purple text-sm" />
                            <span dir="ltr" className="text-[11px] font-Vazirmatn-Bold text-DarkText">
                                Pending
                            </span>
                        </div>
                    </label>

                </div>
            </div>
        </div>
    );
};

export default OrderStatusSelector;
