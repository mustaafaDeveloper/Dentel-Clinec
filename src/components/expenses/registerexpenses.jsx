import React from 'react'
import { FaCirclePlus, FaFolderClosed } from 'react-icons/fa6'
import { IoCloudUploadOutline } from 'react-icons/io5'
import { LuRefreshCw } from 'react-icons/lu'

const Registerexpenses = () => {
    return (

        <div className='w-full flex flex-wrap bg-white rounded-lg p-2 mt-3'>

            <div className='w-full flex gap-2 items-center'>
                <FaCirclePlus className='text-Primary-Blue text-[20px]' />
                <h2 className='font-Vazirmatn-Black text-[14px]'>ثبت مصرف جدید</h2>
            </div>

            <div className='w-full flex flex-wrap mt-2 gap-y-2 items-center'>

                <div className='w-full sm:w-1/2 lg:w-1/5 border-l border-InfoLight px-2'>
                    <label htmlFor="" className='font-Vazirmatn-Medium text-[12px]'>عنوان مصرف <span className='text-Danger'>*</span></label>
                    <input placeholder='مثال: خرید مواد دندان پزشکی' className='w-full border-2 border-InfoLight font-Vazirmatn-Medium rounded-md h-9 pr-2 placeholder:text-[10px]' type="text" />
                </div>

                <div className='w-full sm:w-1/2 lg:w-1/5 border-l border-InfoLight px-2'>
                    <label htmlFor="" className='font-Vazirmatn-Medium text-[12px]'> دسته بندی <span className='text-Danger'>*</span></label>
                    <select className='w-full border-2 border-InfoLight font-Vazirmatn-Medium rounded-md h-9 pr-2 text-[12px]' name="" id="">
                        <option value="">انتخاب دسته بندی</option>
                    </select>
                </div>

                <div className='w-full sm:w-1/2 lg:w-1/5 border-l border-InfoLight px-2'>
                    <label htmlFor="" className='font-Vazirmatn-Medium text-[12px]'>مبلغ <span className='text-Danger'>*</span></label>
                    <input placeholder='0' className='w-full border-2 border-InfoLight font-Vazirmatn-Medium rounded-md h-9 pr-2 placeholder:text-[10px]' type="text" />
                </div>

                <div className='w-full sm:w-1/2 lg:w-1/5 border-l border-InfoLight px-2'>
                    <label htmlFor="" className='font-Vazirmatn-Medium text-[12px]'>واحد پول <span className='text-Danger'>*</span></label>
                    <input placeholder='افغانی (AFN)' className='w-full border-2 border-InfoLight font-Vazirmatn-Medium rounded-md h-9 pr-2 placeholder:text-[10px]' type="text" />
                </div>

                <div className='w-full sm:w-1/2 lg:w-1/5 px-2'>
                    <label htmlFor="" className='font-Vazirmatn-Medium text-[12px]'> تاریخ <span className='text-Danger'>*</span></label>
                    <select className='w-full border-2 border-InfoLight font-Vazirmatn-Medium rounded-md h-9 pr-2 text-[12px]' name="" id="">
                        <option value="">2027/12/05</option>
                    </select>
                </div>

            </div>

            <div className='w-full flex flex-wrap mt-2 gap-y-2 items-center'>

                <div className='w-full sm:w-1/2 lg:w-[24%] px-2'>
                    <label htmlFor="" className='font-Vazirmatn-Medium text-[12px]'>حصاب پرداخت کننده <span className='text-Danger'>*</span></label>
                    <select className='w-full border-2 border-InfoLight font-Vazirmatn-Medium rounded-md h-9 pr-2 text-[12px]' name="" id="">
                        <option value="">انتخاب حصاب</option>
                    </select>
                </div>

                <div className='w-full sm:w-1/2 lg:w-[24%] px-2'>
                    <label htmlFor="" className='font-Vazirmatn-Medium text-[12px]'>شخص ثبت کننده <span className='text-Danger'>*</span></label>
                    <input placeholder='داکتر احمد کریمی' className='w-full border-2 border-InfoLight font-Vazirmatn-Medium rounded-md h-9 pr-2 placeholder:text-[12px]' type="text" />
                </div>

                <div className='w-full sm:w-1/2 lg:w-[25%] px-2'>
                    <label htmlFor="" className='font-Vazirmatn-Medium text-[12px]'>اختیاری فایل (رسید)</label>
                    <div className='w-full border-2 bg-InfoLight flex flex-wrap justify-center items-center border-dashed p-2 border-gray-300 font-Vazirmatn-Medium rounded-md'>
                        <IoCloudUploadOutline className='text-Primary-Blue text-[16px]' />
                        <p className='text-[12px] w-full my-1 text-center font-Vazirmatn-Medium'>برای اپلود فایل اینجا کلیک کنید</p>
                        <p className='text-[10px] text-gray-400 font-Vazirmatn-Medium'>یا فایل را بکشید و رها کنید</p>
                    </div>
                </div>

                <div className='w-full sm:w-1/2 lg:w-[25%] px-2'>
                    <label htmlFor="" className='font-Vazirmatn-Medium text-[12px]'>توضیحات اختیاری <span className='text-Danger'>*</span></label>
                    <textarea placeholder='افغانی (AFN)' className='w-full p-2 border-2 border-InfoLight font-Vazirmatn-Medium rounded-md h-16 pr-2 placeholder:text-[10px]' name="" id=""></textarea>
                </div>

            </div>

            <div className='w-full flex flex-wrap gap-2 justify-end mt-5'>
                <button className='flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-InfoLight font-Vazirmatn-Medium text-[14px]'>
                    <LuRefreshCw className='text-[18px]' /> باز نشانی فرم
                </button>
                <button className='flex items-center gap-2 px-6 py-1 rounded-lg bg-Info text-white font-Vazirmatn-Medium text-[14px]'>
                    <FaFolderClosed className='text-[14px]' /> ثبت مصرف
                </button>
            </div>

        </div>
    )
}

export default Registerexpenses