import React from 'react'
import { IoSearch } from "react-icons/io5";
import { VscFilter } from "react-icons/vsc";

const FilterBar = () => {
    return (
        <div className='w-full mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2'>
            <div className='col-span-1 sm:col-span-2 lg:col-span-5 flex items-center h-9 border-2 rounded-lg border-gray-200 px-2'>
                <span className='flex justify-center items-center ml-1.5'>
                    <IoSearch className='text-[18px] text-Gray-600' />
                </span>
                <input
                    type='text'
                    className='w-full h-full outline-0 text-[12px] placeholder:text-[10px] sm:placeholder:text-[11px] font-Vazirmatn-Bold bg-transparent'
                    placeholder='جستجو بر اساس نام خدمت یا کد خدمت...'
                />
            </div>

            <select
                className='col-span-1 lg:col-span-2 h-9 text-[11px] border-2 px-2 rounded-lg border-gray-200 font-Vazirmatn-Bold bg-white outline-0'
                name=''
                id=''
            >
                <option value=''>دسته بندی ها</option>
            </select>

            <select
                className='col-span-1 lg:col-span-2 h-9 text-[11px] border-2 px-2 rounded-lg border-gray-200 font-Vazirmatn-Bold bg-white outline-0'
                name=''
                id=''
            >
                <option value=''>دسته بندی ها</option>
            </select>

            <select
                className='col-span-1 lg:col-span-2 h-9 text-[11px] border-2 px-2 rounded-lg border-gray-200 font-Vazirmatn-Bold bg-white outline-0'
                name=''
                id=''
            >
                <option value=''>همه وضیعت ها</option>
            </select>

            <button className='col-span-1 sm:col-span-2 lg:col-span-1 h-9 flex items-center justify-center gap-1.5 border bg-Primary-Blue text-white font-Vazirmatn-Regular text-[12px] rounded-lg hover:opacity-90 transition'>
                <VscFilter />
                <span>فیلتر</span>
            </button>
        </div>
    )
}

export default FilterBar