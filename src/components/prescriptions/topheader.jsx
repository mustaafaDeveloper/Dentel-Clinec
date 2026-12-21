import React from 'react'
import { FaAngleRight, FaPlus } from "react-icons/fa6";
import { RiCapsuleFill } from "react-icons/ri";
import { Link } from 'react-router-dom';

const Topheader = () => {
    return (
        <div className='w-full flex justify-between'>
            <div>
                <div className='flex items-center'>
                    <div className='flex justify-center px-2.5 py-1 rounded-full items-center'>
                        <span className='text-[8px] text-Primary-Blue font-Vazirmatn-Medium'>خانه</span>
                    </div>
                    <FaAngleRight className='text-[10px] text-gray-400' />
                    <div className='flex px-2.5 py-1 gap-1.5 rounded-full items-center'>
                        <span className='text-[8px] text-Primary-Blue font-Vazirmatn-Medium'>مدریت نسخه ها</span>
                    </div>
                </div>
                <div className='flex items-center gap-3 mt-1'>
                    <RiCapsuleFill className='text-[24px] text-Secondary-Blue' />
                    <h2 className='font-Vazirmatn-Black text-DarkText text-[17px]'>مدریت نسخه ها</h2>
                </div>
            </div>
            <div>
                <Link to={'/Createprescriptions'}className='flex items-center font-Vazirmatn-Regular text-[14px] text-white bg-Primary-Blue gap-2 rounded-lg px-5 py-2.5'><FaPlus className='text-[15px]' /> ثپت نسخه جدید</Link>
            </div>
        </div>
    )
}

export default Topheader