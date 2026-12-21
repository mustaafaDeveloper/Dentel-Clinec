import React, { useState } from 'react'
import { IoIosCheckmarkCircle } from "react-icons/io";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { BiSolidPencil } from "react-icons/bi";
import { BiSolidShow } from "react-icons/bi";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { FaAngleDoubleRight } from "react-icons/fa";

const Servicemanagementtable = () => {

    return (
        <div className='w-full p-1 flex flex-col bg-white mt-3 rounded-md'>
            <div className='w-full overflow-x-auto rounded-t-md'>
                <table className='w-full min-w-212.5 border-collapse'>
                    <thead>
                        <tr className='bg-InfoLight font-Vazirmatn-Regular text-DarkText whitespace-nowrap'>
                            <th className='text-[12px] border-l border-b border-MutedText rounded-tr-md py-2 px-2'>#</th>
                            <th className='text-[12px] border-l border-b border-MutedText py-1.5 px-2'>نام خدمت</th>
                            <th className='text-[12px] border-l border-b border-MutedText py-1.5 px-2'>کد خدمت</th>
                            <th className='text-[12px] border-l border-b border-MutedText py-1.5 px-2'>دسته بندی</th>
                            <th className='text-[12px] border-l border-b border-MutedText py-1.5 px-2'>قیمت پیش فرض</th>
                            <th className='text-[12px] border-l border-b border-MutedText py-1.5 px-2'>مدت زمان</th>
                            <th className='text-[12px] border-l border-b border-MutedText py-1.5 px-2'>تخصص مورد نیاز</th>
                            <th className='text-[12px] border-l border-b border-MutedText py-1.5 px-2'>وضیعت</th>
                            <th className='text-[12px] border-b border-MutedText rounded-tl-md py-1.5 px-2'>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>1</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>معاینه</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>SVC-001</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-block bg-InfoLight rounded-full text-Primary-Blue py-1 px-4'>تشخیص و معاینه</span>
                            </td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>200 AFN</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>15 دقیقه</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>عمومی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Success bg-SuccessLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> فعال
                                </span>
                            </td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-3'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></button>
                                </div>
                            </td>
                        </tr>

                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>2</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>کشیدن دندان</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>SVC-002</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-block bg-DangerLight rounded-full text-Danger py-1 px-4'>جراحی</span>
                            </td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>500 AFN</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>30 دقیقه</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>جراحی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Success bg-SuccessLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> فعال
                                </span>
                            </td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-3'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></button>
                                </div>
                            </td>
                        </tr>

                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>3</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>پرکردن</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>SVC-003</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-block bg-SuccessLight rounded-full text-Success py-1 px-4'>ترمیم</span>
                            </td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>800 AFN</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>30 دقیقه</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>عمومی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Success bg-SuccessLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> فعال
                                </span>
                            </td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-3'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></button>
                                </div>
                            </td>
                        </tr>

                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>4</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>عصب کشی</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>SVC-004</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-block bg-InfoLight rounded-full text-Primary-Blue py-1 px-4'>اندودانتیکس</span>
                            </td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>2500 AFN</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>60 دقیقه</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>اندودانتیکس</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Success bg-SuccessLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> فعال
                                </span>
                            </td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-3'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></button>
                                </div>
                            </td>
                        </tr>
                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>5</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>جرم گیری</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>SVC-005</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-block bg-InfoLight rounded-full text-Primary-Blue py-1 px-4'>پربودتولوژی</span>
                            </td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>1200 AFN</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>45 دقیقه</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>لثه و پربودنتال</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Success bg-SuccessLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> فعال
                                </span>
                            </td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-3'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></button>
                                </div>
                            </td>
                        </tr>
                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>6</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'> روکش دندان</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>SVC-006</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-block bg-InfoLight rounded-full text-Primary-Blue py-1 px-4'>پروتز</span>
                            </td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>5000 AFN</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>90 دقیقه</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>پروتز</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Success bg-SuccessLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> فعال
                                </span>
                            </td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-3'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></button>
                                </div>
                            </td>
                        </tr>
                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>7</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'> ایمپلنت</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>SVC-007</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-block bg-InfoLight rounded-full text-Primary-Blue py-1 px-4'>جراحی</span>
                            </td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-2 px-3'>25000 AFN</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>120 دقیقه</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>ایمپلنت</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Danger bg-DangerLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> غیر فعال
                                </span>
                            </td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-3'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className='w-full mt-2 bg-white rounded-b-md flex flex-col sm:flex-row justify-between items-center gap-2'>
                <p className='flex gap-1 font-Vazirmatn-Bold text-[11px] sm:text-[12px] text-DarkText'>
                    <span>نمایش 1 تا</span>
                    <span>از 7 خدمت</span>
                </p>

                <div className='flex gap-1.5 items-center text-[12px] font-Vazirmatn-Bold'>
                    <button className='w-7 h-7 text-Primary-Blue flex justify-center items-center rounded-md bg-InfoLight cursor-pointer hover:opacity-80 transition'>
                        <FaAngleDoubleRight />
                    </button>
                    <button className='w-7 h-7 flex justify-center items-center rounded-md bg-InfoLight text-DarkText cursor-pointer hover:opacity-80 transition'>
                        2
                    </button>
                    <button className='w-7 h-7 flex justify-center items-center rounded-md bg-Primary-Blue text-white cursor-pointer'>
                        1
                    </button>
                    <button className='w-7 h-7 text-Primary-Blue flex justify-center items-center rounded-md bg-InfoLight cursor-pointer hover:opacity-80 transition'>
                        <FaAngleDoubleLeft />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Servicemanagementtable