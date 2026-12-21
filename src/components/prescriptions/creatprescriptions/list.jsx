import React from 'react'
import { BiSolidPencil, BiSolidShow } from 'react-icons/bi'
import { BsCapsule } from 'react-icons/bs'
import { FaPlus } from 'react-icons/fa6'
import { IoIosCheckmarkCircle } from 'react-icons/io'
import { RiDeleteBin6Fill } from 'react-icons/ri'

const List = () => {
    return (
        <div className='w-full p-2 mt-4 rounded-xl bg-white border border-InfoLight'>
            <div className='w-full flex flex-wrap justify-between px-2 mt-2'>
                <div className='flex gap-3 items-center'>
                    <BsCapsule className='text-[22px] text-Primary-Blue' />
                    <h3 className='font-Vazirmatn-Black text-[15px]'> لیست داروها</h3>
                </div>
                <div className='flex gap-3 items-center'>
                    <button className='px-3 py-2 text-white flex gap-2 font-Vazirmatn-Regular text-[14px] items-center bg-Primary-Blue rounded-lg'><FaPlus />افزودن دارو</button>
                </div>
                <div className='w-full mt-2 overflow-x-auto rounded-t-md'>
                    <table className='w-full min-w-205 border-collapse'>
                        <thead>
                            <tr className='bg-InfoLight font-Vazirmatn-Regular text-DarkText whitespace-nowrap'>
                                <th className='text-[12px] border-l border-b border-MutedText rounded-tr-md py-2 px-2'>#</th>
                                <th className='text-[13px] sm:text-[14px] border-l border-b border-MutedText py-2 px-3'>نام دارو</th>
                                <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'>مقدار مصرف</th>
                                <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'> دوز دارو</th>
                                <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'>تعداد دفعات مصرف</th>
                                <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'> مدت مصرف </th>
                                <th className='text-[12px] sm:text-[13px] border-l border-b border-MutedText py-2 px-3'>دستور مصرف</th>
                                <th className='text-[12px] sm:text-[13px] border-b border-MutedText rounded-tl-md py-2 px-3'>توضیحات</th>
                                <th className='text-[12px] sm:text-[13px] border-b border-MutedText rounded-tl-md py-2 px-3'>عملیات</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                                <td className='text-[13px] sm:text-[14px] text-center border border-MutedText py-1 px-2'>1</td>
                                <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'> اموکسلین</td>
                                <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>1 کپسول</td>
                                <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>500 mg</td>
                                <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'> 3 بار در روز</td>
                                <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>7 روز</td>
                                <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>بعد از غذا</td>
                                <td className='text-[12px] text-center border border-MutedText py-1 px-3'>در صورت لزوم</td>
                                <td className='text-[12px] text-center border border-MutedText py-1 px-3'>
                                    <div className='flex justify-center items-center gap-1.5'>
                                        <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                        <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    </div>
                                </td>
                            </tr>
                            <tr className='font-Vazirmatn-Bold text-DarkText whitespace-nowrap hover:bg-gray-50 transition'>
                                <td className='text-[13px] sm:text-[14px] text-center border border-MutedText py-1 px-2'>2</td>
                                <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'> متفرومین</td>
                                <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'>1 قرص</td>
                                <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>500 mg</td>
                                <td className='text-[12px] sm:text-[13px] text-center border-l border-b border-MutedText py-1 px-3'> 2 بار در روز</td>
                                <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'>30 روز</td>
                                <td className='text-[12px] text-center border-l border-b border-MutedText py-1 px-3'> برای قند خون</td>
                                <td className='text-[12px] text-center border border-MutedText py-1 px-3'>در صورت لزوم</td>
                                <td className='text-[12px] text-center border border-MutedText py-1 px-3'>
                                    <div className='flex justify-center items-center gap-1.5'>
                                        <button className='bg-DangerLight p-2 rounded-full cursor-pointer'><RiDeleteBin6Fill className='text-Danger' /></button>
                                        <button className='bg-InfoLight text-Primary-Blue p-2 rounded-full cursor-pointer'><BiSolidPencil /></button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default List