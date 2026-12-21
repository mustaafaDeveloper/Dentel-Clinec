import React from 'react'
import { IoIosCheckmarkCircle } from "react-icons/io";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { BiSolidPencil } from "react-icons/bi";
import { BiSolidShow } from "react-icons/bi";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { FaAngleDoubleRight } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Prscriptiontable = () => {
    return (
        <div className='w-full p-1 bg-white mt-3 rounded-md'>
            <div className='w-full overflow-x-auto rounded-t-md'>
                <table className='w-full min-w-205 border-collapse'>
                    <thead>
                        <tr className='bg-InfoLight font-Vazirmatn-Regular text-DarkText whitespace-nowrap'>
                            <th className='text-[12px] border-l border-b border-MutedText rounded-tr-md py-2 px-2'>#</th>
                            <th className='text-[13px] sm:text-[14px] border-l border-b border-MutedText py-2 px-3'>بیمار</th>
                            <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'>داکتر</th>
                            <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'>تاریخ نسخه</th>
                            <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'>داروها</th>
                            <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'>دستور مصارف</th>
                            <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'>وضیعت</th>
                            <th className='text-[12px] sm:text-[13px] border-b border-MutedText rounded-tl-md py-2 px-3'>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>1</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>احمد محمدی</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>داکتر احمد محمدی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>1404/08/20</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>اموکسلین+پرستامول</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>روزانه 2 بار بعد از غذا</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Success bg-SuccessLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> فعال
                                </span>
                            </td>
                            <td className='text-[12px] text-center border-b border-MutedText py-1 px-3'>
                                <div className='flex justify-center items-center gap-1.5'>
                                    <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                    <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    <Link to='/prescriptions/prescriptionsDetail' className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidShow /></Link>
                                </div>
                            </td>
                        </tr>

                        <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                            <td className='text-[13px] sm:text-[14px] text-center border-l border-b border-MutedText py-1 px-2'>2</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>فاطمه کریمی</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>داکتر سارا کریمی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>1404/08/18</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>متفرومین</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>روزانه 1 بار شب</td>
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
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>محمد رحیمی</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>داکتر احمد محمدی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>1404/08/15</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>ویتامین D</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>روزانه 1 بار بعد از غذا</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Warning bg-WarningLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> منقضی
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
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>زهرا احمدی</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>داکتر معصومه رضایی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>1404/08/12</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>امپروفن</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>روزانه 3 بار</td>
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
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>حسین محمدی</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>داکتر احمد محمدی</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>1404/08/10</td>
                            <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>انتیبیوتیک</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>در صورت نیاز</td>
                            <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>
                                <span className='inline-flex items-center justify-center gap-1.5 text-Danger bg-DangerLight rounded-full py-1 px-3'>
                                    <IoIosCheckmarkCircle /> لغو شد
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
                    <span>نمایش 1 تا 5</span>
                    <span>از 48 نسخه</span>
                </p>

                <div className='flex gap-1.5 items-center text-[12px] font-Vazirmatn-Bold'>
                    <button className='w-7 h-7 text-Primary-Blue flex justify-center items-center rounded-md bg-InfoLight cursor-pointer hover:opacity-80 transition'>
                        <FaAngleDoubleRight />
                    </button>
                    <button className='w-7 h-7 flex justify-center items-center rounded-md bg-InfoLight text-DarkText cursor-pointer hover:opacity-80 transition'>
                        3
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

export default Prscriptiontable