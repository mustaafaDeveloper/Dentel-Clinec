import React from 'react'
import { ImUserPlus } from 'react-icons/im'
import { Link } from 'react-router-dom'

const Adddoctors = () => {
    return (
        <section className='w-full p-2'>
            <div className='w-full flex flex-wrap justify-between'>
                <div className='w-90 h-25 p-1 border'>
                    <div className='flex gap-2'>
                        <Link className='bg-Light-Blue px-7 rounded-2xl py-3 text-[12px]'>خانه</Link>
                        <Link className='bg-Light-Blue px-7 rounded-2xl py-3 text-[12px]'>داکتران</Link>
                        <Link className='bg-Light-Blue px-7 rounded-2xl py-3 text-[12px]'>ثبت داکتر جدید</Link>
                    </div>
                    <div className='flex items-center gap-1 text-Primary-Blue mt-6'>
                        <ImUserPlus className='w-6.5 h-6.5'/>
                        <h2 className='font-Vazirmatn-Bold'>ثبت داکتر جدید</h2>
                    </div>
                </div>
                <div className='w-90 h-25 p-1 border justify-end flex items-end'>
                    <Link className='w-35 text-center items-center font-Vazirmatn-Medium rounded-lg p-2 flex h-12 border-Primary-Blue border-2 text-Primary-Blue'>بازگشت به لیست</Link>
                </div>
            </div>
        </section>
    )
}

export default Adddoctors
