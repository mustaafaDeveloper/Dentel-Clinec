import React from 'react';
import {
    FaCoins,
    FaCreditCard,
    FaUsers,
    FaWallet,
    FaChartLine,
    FaArrowUp,
    FaArrowDown,
} from 'react-icons/fa';

const FinancialStatsCards = () => {
    return (
        <div className="w-full font-Vazirmatn-Regular grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">

            {/* ۱. درآمد کل */}
            <div className="bg-InfoLight border border-Light-Blue rounded-2xl p-4 flex flex-col items-center text-center relative">
                <div className="w-full flex items-center justify-center relative mb-2">
                    <span className="text-sm font-Vazirmatn-Bold text-DarkText">درآمد کل</span>
                    <FaCoins className="text-Primary-Blue text-xl absolute right-0" />
                </div>
                <span dir="ltr" className="text-xl font-Vazirmatn-ExtraBold text-DarkText my-1">
                    85,250 AFN
                </span>
                <div className="flex items-center gap-1 text-xs font-Vazirmatn-Medium text-Gray-600 mt-1">
                    <span>نسبت به ماه قبل</span>
                    <span dir="ltr" className="text-Success font-Vazirmatn-Bold flex items-center gap-0.5">
                        12% <FaArrowUp className="text-[10px]" />
                    </span>
                </div>
            </div>

            {/* ۲. مجموع پرداخت‌ها */}
            <div className="bg-SuccessLight/70 border border-Success/20 rounded-2xl p-4 flex flex-col items-center text-center relative">
                <div className="w-full flex items-center justify-center relative mb-2">
                    <span className="text-sm font-Vazirmatn-Bold text-DarkText">مجموع پرداخت‌ها</span>
                    <FaCreditCard className="text-Success text-xl absolute right-0" />
                </div>
                <span dir="ltr" className="text-xl font-Vazirmatn-ExtraBold text-DarkText my-1">
                    76,500 AFN
                </span>
                <div className="flex items-center gap-1 text-xs font-Vazirmatn-Medium text-Gray-600 mt-1">
                    <span>نسبت به ماه قبل</span>
                    <span dir="ltr" className="text-Success font-Vazirmatn-Bold flex items-center gap-0.5">
                        10% <FaArrowUp className="text-[10px]" />
                    </span>
                </div>
            </div>

            {/* ۳. بدهکاری بیماران */}
            <div className="bg-DangerLight/70 border border-Danger/20 rounded-2xl p-4 flex flex-col items-center text-center relative">
                <div className="w-full flex items-center justify-center relative mb-2">
                    <span className="text-sm font-Vazirmatn-Bold text-DarkText">بدهکاری بیماران</span>
                    <FaUsers className="text-Danger text-xl absolute right-0" />
                </div>
                <span dir="ltr" className="text-xl font-Vazirmatn-ExtraBold text-Danger my-1">
                    24,750 AFN
                </span>
                <div className="flex items-center gap-1 text-xs font-Vazirmatn-Medium text-Gray-600 mt-1">
                    <span>نسبت به ماه قبل</span>
                    <span dir="ltr" className="text-Danger font-Vazirmatn-Bold flex items-center gap-0.5">
                        5% <FaArrowDown className="text-[10px]" />
                    </span>
                </div>
            </div>

            {/* ۴. مصارف کلینیک */}
            <div className="bg-PurpleLight/40 border border-Purple/20 rounded-2xl p-4 flex flex-col items-center text-center relative">
                <div className="w-full flex items-center justify-center relative mb-2">
                    <span className="text-sm font-Vazirmatn-Bold text-DarkText">مصارف کلینیک</span>
                    <FaWallet className="text-Purple text-xl absolute right-0" />
                </div>
                <span dir="ltr" className="text-xl font-Vazirmatn-ExtraBold text-DarkText my-1">
                    62,300 AFN
                </span>
                <div className="flex items-center gap-1 text-xs font-Vazirmatn-Medium text-Gray-600 mt-1">
                    <span>نسبت به ماه قبل</span>
                    <span dir="ltr" className="text-Purple font-Vazirmatn-Bold flex items-center gap-0.5">
                        8% <FaArrowUp className="text-[10px]" />
                    </span>
                </div>
            </div>

            {/* ۵. سود و زیان */}
            <div className="bg-SuccessLight/50 border border-Success/20 rounded-2xl p-4 flex flex-col items-center text-center relative">
                <div className="w-full flex items-center justify-center relative mb-2">
                    <span className="text-sm font-Vazirmatn-Bold text-DarkText">سود و زیان</span>
                    <FaChartLine className="text-Success text-xl absolute right-0" />
                </div>
                <span dir="ltr" className="text-xl font-Vazirmatn-ExtraBold text-DarkText my-1">
                    22,950 AFN
                </span>
                <div className="flex items-center gap-1 text-xs font-Vazirmatn-Medium text-Gray-600 mt-1">
                    <span>نسبت به ماه قبل</span>
                    <span dir="ltr" className="text-Success font-Vazirmatn-Bold flex items-center gap-0.5">
                        15% <FaArrowUp className="text-[10px]" />
                    </span>
                </div>
            </div>

        </div>
    );
};

export default FinancialStatsCards;
