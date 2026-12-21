import React from 'react'
import { IoMdTime } from 'react-icons/io'

const Expensesinfo = () => {
    return (

        <div className='w-full mt-3 mb-10'>
            <div className='w-full sm:w-1/2 lg:w-[30%] p-2 rounded-lg bg-white'>
                <div className='w-full flex items-center gap-2'>
                    <IoMdTime className='text-Primary-Blue text-[20px]' />
                    <h3 className='font-Vazirmatn-Bold text-[14px]'>آخرین مصارف ثبت شده</h3>
                </div>
                <ul className='w-full p-2'>
                    <li className='flex flex-wrap border-t border-InfoLight w-full h-10 font-Vazirmatn-Medium items-center'>
                        <span className='w-2 h-2 ml-2 bg-Info rounded-full'></span>
                        <div className='flex justify-between w-[90%] items-center'>
                            <p className='text-[13px]'>خرید مواد دندان پزشکی</p>
                            <span className='text-[12px]'>2027/12/04</span>
                        </div>
                    </li>
                    <li className='flex flex-wrap border-t border-InfoLight w-full h-10 font-Vazirmatn-Medium items-center'>
                        <span className='w-2 h-2 ml-2 bg-Info rounded-full'></span>
                        <div className='flex justify-between w-[90%] items-center'>
                            <p className='text-[13px]'> کرایه ساختمان</p>
                            <span className='text-[12px]'>20,000 AFN</span>
                        </div>
                    </li>
                    <li className='flex flex-wrap border-y border-InfoLight w-full h-10 font-Vazirmatn-Medium items-center'>
                        <span className='w-2 h-2 ml-2 bg-Info rounded-full'></span>
                        <div className='flex justify-between w-[90%] items-center'>
                            <p className='text-[13px]'>پرداخت برق</p>
                            <span className='text-[12px]'>2027/11/28</span>
                        </div>
                    </li>
                </ul>
            </div>
        </div>

    )
}

export default Expensesinfo