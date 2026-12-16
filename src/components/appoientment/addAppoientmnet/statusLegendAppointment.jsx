import React from 'react'
import { GoDotFill } from "react-icons/go";
import { FaCheckCircle } from "react-icons/fa";
import { FaUserInjured } from "react-icons/fa";
import { IoMdPlay } from "react-icons/io";
import { IoMdCloseCircle } from "react-icons/io";

const StatusLegendAppointment = () => {
    return (
        <div className='border-2 border-Light-Blue rounded-[10px] shadow-[0_0_20px_var(--color-Gray-200)] my-4 py-4  flex flex-wrap items-center'>
            <div className='w-[30%] md:w-[18%] flex md:flex-wrap justify-evenly'>
                <h4 className='text-Dark-Navy font-Vazirmatn-Bold text-[15px]'>وضعیت های نوبت:</h4>
                <span className='bg-Secondary-Blue w-0.5 h-6 block rounded-full'></span>
            </div>
            <div className='w-[70%] md:w-[82%] flex flex-wrap gap-2 justify-center '>
                <span className='bg-InfoLight text-Info rounded-[14px] text-[12px] font-Vazirmatn-Black px-3 py-1.5 flex flex-wrap gap-1 items-center'><GoDotFill className='text-[20px]' /> ثبت شده</span>
                <span className='bg-SuccessLight text-Success rounded-[14px] text-[12px] font-Vazirmatn-Black px-3 py-1.5 flex flex-wrap gap-1 items-center'><FaCheckCircle className='text-[15px]' /> ثبت شده</span>
                <span className='bg-Light-Blue text-Primary-Blue rounded-[14px] text-[12px] font-Vazirmatn-Black px-3 py-1.5 flex flex-wrap gap-1 items-center'><FaUserInjured className='text-[16px]' />بیمار مراجعه کرده</span>
                <span className='bg-WarningLight text-Warning rounded-[14px] text-[12px] font-Vazirmatn-Black px-3 py-1.5 flex flex-wrap gap-1 items-center'><IoMdPlay className='text-[16px]' />در حال انجام</span>
                <span className='bg-SuccessLight text-Success rounded-[14px] text-[12px] font-Vazirmatn-Black px-3 py-1.5 flex flex-wrap gap-1 items-center'><FaCheckCircle className='text-[15px]' /> تکمیل شده</span>
                <span className='bg-DangerLight text-Danger rounded-[14px] text-[12px] font-Vazirmatn-Black px-3 py-1.5 flex flex-wrap gap-1 items-center'><IoMdCloseCircle className='text-[18px]' />لغو شده</span>
                <span className='bg-PurpleLight text-Purple rounded-[14px] text-[12px] font-Vazirmatn-Black px-3 py-1.5 flex flex-wrap gap-1 items-center'><IoMdCloseCircle className='text-[18px]' />بیمار مراجعه نکرده</span>

            </div>
        </div>
    )
}

export default StatusLegendAppointment