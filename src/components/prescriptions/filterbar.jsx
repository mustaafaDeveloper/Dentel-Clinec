import React from 'react'
import { FaCalendarAlt } from 'react-icons/fa';
import { IoSearch } from "react-icons/io5";
import { VscFilter } from "react-icons/vsc";

const FilterBar = () => {
    return (
        <div className='w-full mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2'>
            <div className='col-span-1 sm:col-span-2 lg:col-span-3 flex items-center h-9 border-2 rounded-lg border-gray-200 px-2 bg-white'>
                <span className='flex justify-center items-center ml-1.5 shrink-0'>
                    <IoSearch className='text-[18px] text-Gray-600' />
                </span>
                <input
                    type='text'
                    className='w-full h-full outline-0 text-[12px] placeholder:text-[10px] sm:placeholder:text-[11px] font-Vazirmatn-Bold bg-transparent'
                    placeholder='جستجو بر اساس نام بیمار یا دارو...'
                />
            </div>

            <div className='col-span-1 lg:col-span-2 flex items-center h-9 border-2 rounded-lg border-gray-200 px-2 bg-white'>
                <span className='flex justify-center items-center ml-1.5 shrink-0'>
                    <FaCalendarAlt className='text-[15px] text-Gray-600' />
                </span>
                <input
                    type='text'
                    className='w-full h-full outline-0 font-Vazirmatn-Regular text-[11px] sm:text-[12px] bg-transparent'
                    placeholder='از تاریخ... تا تاریخ...'
                />
            </div>

            <select
                className='col-span-1 lg:col-span-2 h-9 text-[11px] sm:text-[12px] border-2 px-2 rounded-lg border-gray-200 font-Vazirmatn-Bold bg-white outline-0'
                name=''
                id=''
            >
                <option value=''>بیمار</option>
            </select>

            <select
                className='col-span-1 lg:col-span-2 h-9 text-[11px] sm:text-[12px] border-2 px-2 rounded-lg border-gray-200 font-Vazirmatn-Bold bg-white outline-0'
                name=''
                id=''
            >
                <option value=''>داکتر</option>
            </select>

            <select
                className='col-span-1 lg:col-span-1.5 lg:col-span-1 h-9 text-[11px] sm:text-[12px] border-2 px-1.5 rounded-lg border-gray-200 font-Vazirmatn-Bold bg-white outline-0'
                name=''
                id=''
            >
                <option value=''>وضیعت نسخه</option>
            </select>

            <button className='col-span-1 sm:col-span-2 lg:col-span-2 h-9 flex items-center justify-center gap-1.5 border bg-Primary-Blue text-white font-Vazirmatn-Regular text-[11px] sm:text-[12px] rounded-lg px-2 whitespace-nowrap hover:opacity-90 transition cursor-pointer'>
                <VscFilter className='shrink-0' />
                <span>فیلتر پیشرفته</span>
            </button>
        </div>

    )
}

export default FilterBar