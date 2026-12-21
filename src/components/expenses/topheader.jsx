import React from 'react'
import { FaAngleRight, FaFileExport } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const Topheader = () => {
    return (
        <div className='w-full flex justify-between'>
            <div>
                <div className='flex items-center'>
                    <div className='flex justify-center rounded-full items-center'>
                        <span className='text-[8px] text-Primary-Blue font-Vazirmatn-Medium'>خانه</span>
                    </div>
                    <FaAngleRight className='text-[10px] mr-2 text-gray-400' />
                    <div className='flex gap-1.5 rounded-full items-center'>
                        <span className='text-[8px] mr-1 text-Primary-Blue font-Vazirmatn-Medium'>مصارف</span>
                    </div>
                </div>
                <div className='flex items-center gap-3 mt-1'>
                    <FaFileExport className='text-[24px] text-Secondary-Blue' />
                    <h2 className='font-Vazirmatn-Black text-DarkText text-[17px]'>مدریت مصارف</h2>
                </div>
            </div>
            <div>
                <Link className='flex items-center font-Vazirmatn-Regular text-[14px] text-white bg-Primary-Blue gap-2 rounded-lg px-5 py-2.5'><FaPlus className='text-[15px]' /> ثپت مصارف جدید</Link>
            </div>
        </div>
    )
}

export default Topheader