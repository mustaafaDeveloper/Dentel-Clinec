import React from 'react'
import { FaAngleRight } from "react-icons/fa6";
import { RiCapsuleFill } from "react-icons/ri";
import { FaFileAlt } from "react-icons/fa";

const Topheader = () => {
    return (
        <div className='w-full flex justify-between'>
            <div>
                <div className='flex items-center'>
                    <div className='flex justify-center bg-InfoLight px-2.5 py-1 rounded-full items-center'>
                        <span className='text-[8px] text-Primary-Blue font-Vazirmatn-Medium'>خانه</span>
                    </div>
                    <FaAngleRight className='text-[10px] mr-2 text-gray-400' />
                    <div className='flex px-2.5 py-1 bg-InfoLight gap-1.5 rounded-full items-center'>
                        <span className='text-[8px] text-Primary-Blue font-Vazirmatn-Medium'>ثپت نسخه جدید</span>
                    </div>
                    <FaAngleRight className='text-[10px] mr-2 text-gray-400' />
                    <div className='flex px-2.5 py-1 gap-1.5 rounded-full items-center'>
                        <span className='text-[8px] text-Primary-Blue font-Vazirmatn-Medium'>ثپت نسخه جدید</span>
                    </div>
                </div>
                <div className='flex items-center gap-3 mt-2'>
                    <FaFileAlt className='text-[24px] text-Primary-Blue' />
                    <h2 className='font-Vazirmatn-Black text-DarkText text-[18px]'>ثپت نسخه جدید</h2>
                </div>
            </div>
        </div>
    )
}

export default Topheader