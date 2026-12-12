import React from 'react'

const Appointmentinfostep = () => {
    return (
        <div className='px-3 pt-1'>
            <div className='w-full flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap gap-3 lg:gap-0 p-2 rounded-xl bg-white'>

                <div className='w-full md:w-[48%] lg:w-[22%] flex items-center flex-wrap border border-gray-100 lg:border-0 lg:border-l lg:border-t rounded-lg p-2 lg:pl-2 lg:pr-1'>
                    <span className='w-5 h-5 flex items-center justify-center font-Vazirmatn-Medium text-[14px] text-white bg-Info rounded-full shrink-0'>1</span>
                    <label className='mr-2 font-Vazirmatn-Bold text-[13px] text-gray-900' htmlFor="patient-select"> انتخاب مراجعه</label>
                    <select name="patient" id="patient-select" className='w-full mt-1 border-2 border-gray-100 font-Vazirmatn-Medium text-[11px] sm:text-[10.5px] text-gray-900 rounded-lg pr-3 py-2 bg-[#f0f5ff] outline-none'>
                        <option value="ahmad">احمد محمدی</option>
                        <option value="mostafa">مصطفی</option>
                        <option value="marwa">مروه</option>
                        <option value="marjan">مرجان</option>
                    </select>
                </div>

                <div className='w-full md:w-[48%] lg:w-[20%] flex flex-wrap border border-gray-100 lg:border-0 lg:border-l lg:border-t rounded-lg p-2 lg:px-2'>
                    <label className='w-full font-Vazirmatn-Bold text-[12px] text-gray-800' htmlFor="doctor-select"> انتخاب داکتر</label>
                    <select name="doctor" id="doctor-select" className='w-full mt-1 border-2 border-gray-100 font-Vazirmatn-Medium text-[11px] sm:text-[10.5px] text-gray-900 rounded-lg pr-3 py-2 bg-[#f0f5ff] outline-none'>
                        <option value="ahmad">احمد محمدی</option>
                        <option value="mostafa">مصطفی</option>
                        <option value="marwa">مروه</option>
                        <option value="marjan">مرجان</option>
                    </select>
                </div>

                <div className='w-full md:w-[48%] lg:w-[22%] flex flex-wrap border border-gray-100 lg:border-0 lg:border-l lg:border-t rounded-lg p-2 lg:px-3'>
                    <label className='w-full font-Vazirmatn-Bold text-[12px] text-gray-800' htmlFor="appointment-select"> نوبت مرتب </label>
                    <select name="appointment" id="appointment-select" className='w-full mt-1 border-2 border-gray-100 font-Vazirmatn-Medium text-[11px] sm:text-[10.5px] text-gray-900 rounded-lg pr-3 py-2 bg-[#f0f5ff] outline-none'>
                        <option value="ahmad">احمد محمدی</option>
                        <option value="mostafa">مصطفی</option>
                        <option value="marwa">مروه</option>
                        <option value="marjan">مرجان</option>
                    </select>
                </div>

                <div className='w-full md:w-[48%] lg:w-[22%] flex flex-wrap border border-gray-100 lg:border-0 lg:border-l lg:border-t rounded-lg p-2 lg:px-3'>
                    <label className='w-full font-Vazirmatn-Bold text-[12px] text-gray-800' htmlFor="appointment-select"> تاریخ معاینه</label>
                    <select name="appointment" id="appointment-select" className='w-full mt-1 border-2 border-gray-100 font-Vazirmatn-Medium text-[11px] sm:text-[10.5px] text-gray-900 rounded-lg pr-3 py-2 bg-[#f0f5ff] outline-none'>
                        <option value="ahmad">احمد محمدی</option>
                        <option value="mostafa">مصطفی</option>
                        <option value="marwa">مروه</option>
                        <option value="marjan">مرجان</option>
                    </select>
                </div>

                <div className='w-full md:w-[48%] lg:w-[22%] flex flex-wrap border border-gray-100 lg:border-0 lg:border-l lg:border-t rounded-lg p-2 lg:px-3'>
                    <label className='w-full font-Vazirmatn-Bold text-[12px] text-gray-800' htmlFor="appointment-select"> دلیل مراجعه</label>
                    <select name="appointment" id="appointment-select" className='w-full mt-1 border-2 border-gray-100 font-Vazirmatn-Medium text-[11px] sm:text-[10.5px] text-gray-900 rounded-lg pr-3 py-2 bg-[#f0f5ff] outline-none'>
                        <option value="ahmad">احمد محمدی</option>
                        <option value="mostafa">مصطفی</option>
                        <option value="marwa">مروه</option>
                        <option value="marjan">مرجان</option>
                    </select>
                </div>

            </div>
        </div>

    )
}

export default Appointmentinfostep