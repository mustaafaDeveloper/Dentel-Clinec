import React from 'react'
import { FaClipboardList } from 'react-icons/fa';
import { FaAngleRight, FaArrowLeft } from "react-icons/fa6";
import { RiCapsuleFill } from "react-icons/ri";
import { Link } from 'react-router-dom';

const Topheder = () => {
    return (
        <div>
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
                        <FaAngleRight className='text-[10px] text-gray-400' />
                        <div className='flex px-2.5 py-1 gap-1.5 rounded-full items-center'>
                            <span className='text-[8px] text-Primary-Blue font-Vazirmatn-Medium'>جزیات نسخه ها</span>
                        </div>
                    </div>
                    <div className='flex items-center gap-3 mt-1'>
                        <FaClipboardList className='text-[24px] text-Secondary-Blue' />
                        <h2 className='font-Vazirmatn-Black text-DarkText text-[17px]'>جزیات نسخه ها</h2>
                    </div>
                </div>
                <div>
                    <Link to={'/prescriptions'} className='flex items-center font-Vazirmatn-Regular text-[14px] text-Info bg-white border-2 border-InfoLight gap-2 rounded-lg px-5 py-2.5'><FaArrowLeft className='text-[15px]' /> باز گشت به لیست</Link>
                </div>
            </div>
        </div>
    )
}

export default Topheder