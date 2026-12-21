import React from 'react'
import { FaTableCells } from "react-icons/fa6";
import { RiStethoscopeFill } from "react-icons/ri";
import { TbDental } from "react-icons/tb";
import { GrCut } from "react-icons/gr";
import { LiaShoePrintsSolid } from "react-icons/lia";
import { FaArrowRight } from "react-icons/fa6";
import { MdOutlineSignalCellularAlt } from "react-icons/md";
import { FaPen } from "react-icons/fa";
import { FaFolder } from "react-icons/fa";
import { LuRefreshCcw } from "react-icons/lu";

const Servise = () => {
    return (
        <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 mt-3 mb-10'>
            {/* ستون اول: دسته بندی های خدمات */}
            <div className='col-span-1 lg:col-span-3 p-2 border-2 border-gray-200 rounded-lg flex flex-col justify-between bg-white'>
                <div>
                    <h2 className='w-full border-b-2 border-gray-200 flex items-center font-Vazirmatn-Black gap-2 text-[13px] text-DarkText pb-1.5'>
                        <FaTableCells className='text-[16px] text-Primary-Blue' /> دسته بندی های خدمات
                    </h2>
                    <div className='w-full border flex justify-between items-center border-Info bg-InfoLight p-2 mt-3 rounded-lg'>
                        <p className='flex items-center gap-2'>
                            <RiStethoscopeFill className='text-Primary-Blue' />
                            <span className='font-Vazirmatn-Medium text-[11px]'>تشخیص و معاینه</span>
                        </p>
                        <span className='font-Vazirmatn-Medium text-[11px]'>12 خدمت</span>
                    </div>
                    <div className='w-full border flex justify-between items-center border-Success bg-SuccessLight p-2 mt-1.5 rounded-lg'>
                        <p className='flex items-center gap-2'>
                            <TbDental className='text-Primary-Blue' />
                            <span className='font-Vazirmatn-Medium text-[11px]'>ترمیم</span>
                        </p>
                        <span className='font-Vazirmatn-Medium text-[11px]'>18 خدمت</span>
                    </div>
                    <div className='w-full border flex justify-between items-center border-Danger bg-DangerLight p-2 mt-1.5 rounded-lg'>
                        <p className='flex items-center gap-2'>
                            <GrCut className='text-Danger' />
                            <span className='font-Vazirmatn-Medium text-[11px]'>جراحی</span>
                        </p>
                        <span className='font-Vazirmatn-Medium text-[11px]'>10 خدمت</span>
                    </div>
                    <div className='w-full border flex justify-between items-center border-Info bg-InfoLight p-2 mt-1.5 rounded-lg'>
                        <p className='flex items-center gap-2'>
                            <LiaShoePrintsSolid className='text-Primary-Blue' />
                            <span className='font-Vazirmatn-Medium text-[11px]'>ارتودنسی</span>
                        </p>
                        <span className='font-Vazirmatn-Medium text-[11px]'>12 خدمت</span>
                    </div>
                </div>

                <button className='flex items-center font-Vazirmatn-Bold gap-1.5 text-[11px] w-full p-2.5 text-Primary-Blue bg-InfoLight border border-Info justify-center rounded-lg hover:opacity-90 transition cursor-pointer'>
                    مشاهده همه دسته بندی ها <FaArrowRight />
                </button>
            </div>
            <div className='col-span-1 lg:col-span-3 p-3 border-2 border-gray-200 rounded-lg bg-white flex flex-col'>
                <h2 className='w-full border-b-2 border-gray-200 flex items-center font-Vazirmatn-Black gap-2 text-[13px] text-DarkText pb-1.5'>
                    <MdOutlineSignalCellularAlt className='text-[16px] text-Primary-Blue' /> آمار خدمات
                </h2>
                <div className='w-full flex-1 min-h-45 flex items-center justify-between gap-2 pt-3'>
                    <div className='w-full sm:w-[45%] space-y-2'>
                        <p className='flex items-center gap-2'>
                            <span className='w-2.5 h-2.5 bg-Success rounded-full shrink-0'></span>
                            <span className='font-Vazirmatn-Medium text-[11px]'>34%</span>
                            <span className='font-Vazirmatn-Medium text-[10px]'>ترمیمی</span>
                        </p>
                        <p className='flex items-center gap-2'>
                            <span className='w-2.5 h-2.5 bg-Teal rounded-full shrink-0'></span>
                            <span className='font-Vazirmatn-Medium text-[11px]'>28%</span>
                            <span className='font-Vazirmatn-Medium text-[10px]'>جراحی</span>
                        </p>
                        <p className='flex items-center gap-2'>
                            <span className='w-2.5 h-2.5 bg-Danger rounded-full shrink-0'></span>
                            <span className='font-Vazirmatn-Medium text-[11px] text-Danger'>20%</span>
                            <span className='font-Vazirmatn-Medium text-[10px]'>پروتز</span>
                        </p>
                        <p className='flex items-center gap-2'>
                            <span className='w-2.5 h-2.5 bg-Info rounded-full shrink-0'></span>
                            <span className='font-Vazirmatn-Medium text-[11px] text-Info'>18%</span>
                            <span className='font-Vazirmatn-Medium text-[10px]'>سایر</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className='col-span-1 md:col-span-2 lg:col-span-6 p-3 border-2 border-gray-200 rounded-lg bg-white'>
                <h2 className='w-full flex items-center font-Vazirmatn-Black gap-2 text-[13px] text-DarkText pb-1.5 border-b-2 border-gray-200'>
                    <FaPen className='text-[16px] text-Primary-Blue' /> افزودن / ویرایش خدمت
                </h2>

                <div className='w-full grid grid-cols-1 sm:grid-cols-12 gap-3 pt-3'>
                    <div className='col-span-1 sm:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
                        <div className='border border-gray-200 rounded-lg overflow-hidden'>
                            <label className='font-Vazirmatn-Medium text-[10px] flex gap-1 px-2 py-1'>
                                نام خدمت <span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='text'
                                placeholder='مثال: پرکردن دندان'
                                className='font-Vazirmatn-Bold text-[11px] border-t border-gray-200 rounded-md w-full px-2 py-1.5 outline-0'
                            />
                            <label className='font-Vazirmatn-Medium text-[10px] flex gap-1 px-2 py-1 border-t border-gray-200 rounded-md'>
                                کد خدمت <span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='text'
                                placeholder='مثال: SVC-008'
                                className='font-Vazirmatn-Bold text-[11px] border-t border-gray-200 rounded-md w-full px-2 py-1.5 outline-0'
                            />
                        </div>

                        <div className='border border-gray-200 rounded-lg overflow-hidden'>
                            <label className='font-Vazirmatn-Medium text-[10px] flex gap-1 px-2 py-1'>
                                قیمت پیش فرض (AFN) <span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='text'
                                placeholder='مثال: 800'
                                className='font-Vazirmatn-Bold text-[11px] border-t rounded-md border-gray-200 w-full px-2 py-1.5 outline-0'
                            />
                            <label className='font-Vazirmatn-Medium text-[10px] flex gap-1 px-2 py-1 border-t border-gray-200 rounded-md'>
                                مدت زمان تخمینی (دقیقه) <span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='text'
                                placeholder='مثال: 30'
                                className='font-Vazirmatn-Bold text-[11px] border-t border-gray-200 rounded-md w-full px-2 py-1.5 outline-0'
                            />
                        </div>

                        <div>
                            <label className='font-Vazirmatn-Medium text-[10px] flex gap-1 px-1 mb-1'>
                                قیمت پیش فرض (AFN) <span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='text'
                                placeholder='مثال: 800'
                                className='font-Vazirmatn-Bold text-[11px] border border-gray-200 w-full rounded-lg px-2 py-1.5 outline-0'
                            />
                        </div>

                        <div>
                            <label className='font-Vazirmatn-Medium text-[10px] flex gap-1 px-1 mb-1'>
                                قیمت پیش فرض (AFN) <span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='text'
                                placeholder='مثال: 800'
                                className='font-Vazirmatn-Bold text-[11px] border border-gray-200 w-full rounded-lg px-2 py-1.5 outline-0'
                            />
                        </div>
                    </div>

                    <div className='col-span-1 sm:col-span-4 flex flex-col justify-between gap-2'>
                        <div className='w-full border border-gray-200 rounded-lg overflow-hidden flex-1 flex flex-col'>
                            <h4 className='font-Vazirmatn-Bold px-2 py-1 text-[11px] bg-gray-50'>توضیحات</h4>
                            <textarea
                                placeholder='توضیحات مربوط به خدمت'
                                className='w-full flex-1 min-h-22.5 font-Vazirmatn-Medium text-[11px] p-2 border-t border-gray-200 outline-0 resize-none'
                            ></textarea>
                        </div>
                        <div className='w-full py-1'>
                            <p className='font-Vazirmatn-Medium text-[11px]'>وضیعت خدمت:</p>
                        </div>
                    </div>

                    <div className='col-span-1 sm:col-span-12 flex flex-col sm:flex-row gap-2 justify-end pt-1'>
                        <button className='w-full sm:w-auto flex items-center justify-center gap-2 font-Vazirmatn-Regular text-[13px] text-white bg-Primary-Blue rounded-lg py-2 px-4 cursor-pointer hover:opacity-90 transition'>
                            <FaFolder /> ذخیره تغیرات
                        </button>
                        <button className='w-full sm:w-auto flex items-center justify-center gap-2 font-Vazirmatn-Medium text-[13px] bg-InfoLight rounded-lg py-2 px-5 cursor-pointer hover:opacity-90 transition'>
                            <LuRefreshCcw /> بازنشانی فرم
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Servise