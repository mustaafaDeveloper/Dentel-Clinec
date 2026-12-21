import React from 'react'
import { BsCapsule } from 'react-icons/bs'
import { FaArrowLeft, FaCalendarAlt, FaClipboardList, FaFolderOpen } from 'react-icons/fa'
import { FaCircleCheck } from 'react-icons/fa6'

const Detailsumarry = () => {
    return (

        <div className='w-full mb-4'>
            <div className='w-full flex flex-wrap gap-3 mb-5'>

                <div className='w-full lg:w-[48%] bg-white p-2 rounded-lg border-2 border-gray-200'>
                    <div className='w-full flex items-center gap-2'>
                        <FaClipboardList className='text-[22px] text-Info' />
                        <h2 className='text-[16px] font-Vazirmatn-Black text-Primary-Blue'>خلاصه نسخه</h2>
                    </div>

                    <div className='w-full flex flex-wrap mt-2 border-2 rounded-lg border-InfoLight'>
                        <div className='w-1/3 p-2 sm:p-4 flex flex-wrap items-center justify-center border-l-2 border-InfoLight'>
                            <h5 className='font-Vazirmatn-Medium text-[12px] sm:text-[14px] text-Primary-Blue text-center'>تعداد کل دارو ها</h5>
                            <span className='flex gap-2 items-center font-Vazirmatn-Medium text-[16px] sm:text-[18px] mt-3 text-Primary-Blue'><BsCapsule />3</span>
                        </div>

                        <div className='w-1/3 p-2 sm:p-4 flex flex-wrap items-center justify-center border-l-2 border-InfoLight'>
                            <h5 className='font-Vazirmatn-Medium text-[12px] sm:text-[14px] text-Primary-Blue text-center'> تاریخ تجویز</h5>
                            <span className='flex gap-2 items-center font-Vazirmatn-Medium text-[12px] sm:text-[16px] mt-3 text-Primary-Blue whitespace-nowrap'><FaCalendarAlt />1404/08/20</span>
                        </div>

                        <div className='w-1/3 p-2 sm:p-4 flex flex-wrap items-center justify-center'>
                            <h5 className='font-Vazirmatn-Medium text-[12px] sm:text-[14px] text-Primary-Blue text-center'> وضیعت</h5>
                            <span className='flex gap-1 sm:gap-3 bg-SuccessLight rounded-full px-2 sm:px-3 py-1 items-center font-Vazirmatn-Medium text-[14px] sm:text-[18px] mt-3 text-Success'><FaCircleCheck />فعال</span>
                        </div>
                    </div>
                </div>

                <div className='w-full lg:w-[50%] bg-white p-2 rounded-lg border-2 border-gray-200'>
                    <div className='w-full flex items-center gap-2'>
                        <FaClipboardList className='text-[22px] text-Info' />
                        <h2 className='text-[16px] font-Vazirmatn-Black text-Primary-Blue'>توضیحات و توصیه ها</h2>
                    </div>

                    <div className='w-full py-3 px-2 flex flex-wrap mt-2 border-2 rounded-lg border-InfoLight'>
                        <p className='font-Vazirmatn-Regular text-[14px] sm:text-[16px] leading-8'>مصرف دارو تبق دستور فوق باشد. در صورت بروز هر گونه عوارض جانبی با کلینیک تماس بگیرید.</p>
                    </div>
                </div>

            </div>

            <div className='w-full flex flex-col-reverse sm:flex-row justify-end gap-3 p-2'>
                <button className='w-full sm:w-auto justify-center bg-white rounded-lg px-4 sm:px-6 py-2.5 flex items-center gap-2 text-Info border-InfoLight border font-Vazirmatn-Medium text-[14px]'>
                    <FaArrowLeft /> باز گشت به لیست نسخه ها
                </button>

                <button className='w-full sm:w-auto justify-center bg-Primary-Blue rounded-lg px-6 py-2.5 flex items-center gap-2 text-white font-Vazirmatn-Bold'>
                    <FaFolderOpen />چاپ نسخه
                </button>
            </div>
        </div>
    )
}

export default Detailsumarry