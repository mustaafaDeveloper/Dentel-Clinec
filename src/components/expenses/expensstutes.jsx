import React from 'react'
import { FaCalendarAlt } from 'react-icons/fa'
import { FaFileLines, FaSackDollar } from 'react-icons/fa6'
import { RiSignalCellular3Fill } from 'react-icons/ri'

const Expensstutes = () => {
    return (
        <div className="w-full flex flex-wrap gap-2">

            <div className="w-full md:w-[24%] mt-2 border-gray-100 border-2 flex p-2 bg-white rounded-xl">
                <div className="w-[70%] px-2">
                    <span className="font-Vazirmatn-Bold text-[20px]">12,500 AFN</span>
                    <p className="font-Vazirmatn-Medium text-gray-400 text-[12px]">میانگین هر مصرف</p>
                </div>
                <div className="w-[30%] flex justify-center items-center">
                    <span className="bg-InfoLight px-3 py-3 rounded-full">
                        <FaCalendarAlt className="text-[30px] text-Info" />
                    </span>
                </div>
            </div>

            <div className="w-full md:w-[24%] mt-2 border-gray-100 border-2 flex p-2 bg-white rounded-xl">
                <div className="w-[70%] px-2">
                    <span className="font-Vazirmatn-Bold text-[20px]">24</span>
                    <p className="font-Vazirmatn-Medium text-gray-400 text-[12px]">تعداد مصارف</p>
                </div>
                <div className="w-[30%] flex justify-center items-center">
                    <span className="bg-WarningLight px-3 py-3 rounded-full">
                        <FaFileLines className="text-[30px] text-Warning" />
                    </span>
                </div>
            </div>

            <div className="w-full md:w-[24%] mt-2 border-gray-100 border-2 flex p-2 bg-white rounded-xl">
                <div className="w-[70%] px-2">
                    <span className="font-Vazirmatn-Bold text-[20px]">620,750 AFN</span>
                    <p className="font-Vazirmatn-Medium text-gray-400 text-[12px]">مجموعه مصارف کل</p>
                </div>
                <div className="w-[30%] flex justify-center items-center">
                    <span className="bg-SuccessLight px-3 py-3 rounded-full">
                        <RiSignalCellular3Fill className="text-[30px] text-Success" />
                    </span>
                </div>
            </div>

            <div className="w-full md:w-[25%] mt-2 border-gray-100 border-2 flex p-2 bg-white rounded-xl">
                <div className="w-[70%] px-2">
                    <span className="font-Vazirmatn-Bold text-[20px]">87,500 AFN</span>
                    <p className="font-Vazirmatn-Medium text-gray-400 text-[12px]">مجموعه مصارف این ماه</p>
                </div>
                <div className="w-[30%] flex justify-center items-center">
                    <span className="bg-InfoLight px-3 py-3 rounded-full">
                        <FaSackDollar className="text-[30px] text-Info" />
                    </span>
                </div>
            </div>

        </div>
    )
}

export default Expensstutes