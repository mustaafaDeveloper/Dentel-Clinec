import React from 'react';
import {
    FaUsers,
    FaHome,
} from 'react-icons/fa';
import { IoIosArrowForward } from 'react-icons/io';

const UsersHeaderStats = () => {
    return (
        <div className="w-full font-Vazirmatn-Regular">

            {/* مسیر صفحه و عنوان */}
            <div className='w-fit bg-Light-Blue rounded-full flex flex-wrap gap-5 font-Vazirmatn-Medium text-[12.5px] py-2 px-4 text-Dark-Navy'>
                <span className='flex items-center gap-1.5'><FaHome className='text-[18px] text-Secondary-Blue ' /> خانه</span>
                <span className='flex items-center gap-1.5'><IoIosArrowForward />مدیریت کاربران</span>
            </div>
            <div className="flex items-center gap-2.5 my-4">
                <FaUsers className="text-Primary-Blue text-2xl" />
                <h1 className="text-xl font-Vazirmatn-ExtraBold text-DarkText">
                    مدیریت کاربران
                </h1>
            </div>

        </div>
    );
};

export default UsersHeaderStats;
