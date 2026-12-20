import React from 'react'
import {
    FaUsers,
    FaUserPlus,
    FaShieldAlt,
    FaUserTimes,
} from 'react-icons/fa';

const UsersBanner = () => {
    return (
        <div>
            {/* ۴ کارت آمار کاربران */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                {/* ۱. کاربر جدید */}
                <div className="bg-PurpleLight/40 border border-Purple/20 rounded-2xl p-5 flex items-center justify-between">
                    <FaUserPlus className="text-Purple text-3xl shrink-0" />
                    <div className="text-left">
                        <span className="block text-2xl font-Vazirmatn-ExtraBold text-DarkText leading-none">
                            +
                        </span>
                        <span className="block text-xs font-Vazirmatn-Bold text-Gray-700 mt-2">
                            کاربر جدید
                        </span>
                    </div>
                </div>

                {/* ۲. مجموع کاربران */}
                <div className="bg-InfoLight border border-Light-Blue rounded-2xl p-5 flex items-center justify-between">
                    <FaUsers className="text-Primary-Blue text-3xl shrink-0" />
                    <div className="text-left">
                        <span className="block text-2xl font-Vazirmatn-ExtraBold text-DarkText leading-none">
                            ۱۴
                        </span>
                        <span className="block text-xs font-Vazirmatn-Bold text-Gray-700 mt-2">
                            مجموع کاربران
                        </span>
                    </div>
                </div>

                {/* ۳. کاربران فعال */}
                <div className="bg-SuccessLight/70 border border-Success/20 rounded-2xl p-5 flex items-center justify-between">
                    <FaShieldAlt className="text-Success text-3xl shrink-0" />
                    <div className="text-left">
                        <span className="block text-2xl font-Vazirmatn-ExtraBold text-DarkText leading-none">
                            ۱۲
                        </span>
                        <span className="block text-xs font-Vazirmatn-Bold text-Gray-700 mt-2">
                            کاربران فعال
                        </span>
                    </div>
                </div>

                {/* ۴. کاربران غیرفعال */}
                <div className="bg-DangerLight/70 border border-Danger/20 rounded-2xl p-5 flex items-center justify-between">
                    <FaUserTimes className="text-Danger text-3xl shrink-0" />
                    <div className="text-left">
                        <span className="block text-2xl font-Vazirmatn-ExtraBold text-DarkText leading-none">
                            ۲
                        </span>
                        <span className="block text-xs font-Vazirmatn-Bold text-Gray-700 mt-2">
                            کاربران غیرفعال
                        </span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default UsersBanner