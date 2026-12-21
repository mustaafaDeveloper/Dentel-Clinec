import React from 'react'
import { IoIosCheckmarkCircle, IoMdListBox } from "react-icons/io";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { BiSolidPencil } from "react-icons/bi";
import { BiSolidShow } from "react-icons/bi";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { FaAngleDoubleRight } from "react-icons/fa";

const Expensetable = () => {
    return (
        <div className='w-full p-1 bg-white mt-3 rounded-md'>
            <div className='w-full overflow-x-auto rounded-t-md'>
                <div className='w-full'>
                    <h2 className='flex items-center gap-2 text-[12px] font-Vazirmatn-Bold'><IoMdListBox className='text-Primary-Blue text-[22px]'/> لیست مصارف</h2>
                </div>
                <table className='w-full min-w-205 border-collapse'>
                    <thead>
                        <tr className='bg-InfoLight font-Vazirmatn-Regular text-DarkText whitespace-nowrap'>
                            <th className='text-[12px] border-l border-b border-MutedText rounded-tr-md py-2 px-3'>#</th>
                            <th className='text-[13px] sm:text-[11px] border-l border-b border-MutedText py-2 px-2'>عنوان مصرف</th>
                            <th className='text-[13px] sm:text-[11px] border-l border-b border-MutedText py-2 px-2'>دسته بندی</th>
                            <th className='text-[13px] sm:text-[11px] border-l border-b border-MutedText py-2 px-2'> مبلغ</th>
                            <th className='text-[13px] sm:text-[11px] border-l border-b border-MutedText py-2 px-2'>واحد پول</th>
                            <th className='text-[12px] sm:text-[11px] border-l border-b border-MutedText py-2 px-2'>تاریخ</th>
                            <th className='text-[12px] sm:text-[11px] border-l border-b border-MutedText py-2 px-2'> حصاب پرداخت کننده</th>
                            <th className='text-[12px] sm:text-[11px] border-l border-b border-MutedText py-2 px-2'>شخص ثپت کننده</th>
                            <th className='text-[12px] sm:text-[11px] border-l border-b border-MutedText py-2 px-2'> فایل رسید</th>
                            <th className='text-[12px] sm:text-[11px] border-b border-MutedText rounded-tl-md py-2 px-2'>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>1</td>
                            <td className='text-[11px] text-center border-l border-b border-MutedText py-1 px-2'> خرید دستکش پزشکی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-2'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-DarkText bg-SuccessLight rounded-full py-1 px-2'> مواد مصرفی
                                </span>
                            </td>
                            <td className='text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>8,000</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>AFN</td>
                            <td className='text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>2027/12/24</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>صندوق کلینیک</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-2'>داکتر احمد کریمی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-2'></td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-2'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></button>
                                </div>
                            </td>
                        </tr>

                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>2</td>
                            <td className='text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>کرایه ساختمان</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-2'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-DarkText bg-Light-Blue rounded-full py-1 px-2'>کرایه و اجاره
                                </span>
                            </td>
                            <td className='text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>20,000</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>AFN</td>
                            <td className='text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>2027/12/01</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>بانک</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-2'>داکتر احمد کریمی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-2'></td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-2'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></button>
                                </div>
                            </td>
                        </tr>

                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>3</td>
                            <td className='text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>پرداخت برق</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-2'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-DarkText bg-Light-Blue rounded-full py-1 px-2'>برق و آب
                                </span>
                            </td>
                            <td className='text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>5,500</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>AFN</td>
                            <td className='text-[13px] text-center border-l border-b border-MutedText py-1 px-2'>2027/11/28</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>صندوق کلینیک</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-2'>مدیر مالی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-2'></td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-2'>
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
        </div>
    )
}

export default Expensetable