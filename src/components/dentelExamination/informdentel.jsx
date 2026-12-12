import React, { useState } from 'react'
import { FaChevronDown } from "react-icons/fa";
import { MdArrowRightAlt } from "react-icons/md";
import { FaTooth } from "react-icons/fa";

const Informdentel = () => {

    const [status, setStatus] = useState(null)

    const handelclick = (e) => {
        setStatus((prev) => (prev === e ? null : e))
    }

    const faqdata = [
        {
            title: 'وضیعت دندان ها',
            des: 'منینتبصتکخ'
        },
        {
            title: 'وضیعت لثه',
            des: 'حسنبشنیبخهتص'
        },
        {
            title: 'وضیعت دهان',
            des: 'خشسینبخهضتب'
        },
        {
            title: 'پوسیدگی',
            des: 'شمنینبتخه'
        },
        {
            title: 'عفونت',
            des: 'شخبیتخ'
        },
        {
            title: 'شکستگی',
            des: 'شمنیبنتخه'
        },
    ]

    return (
        <div className="w-full px-3 mt-4 mb-2.5 flex flex-col lg:flex-row gap-3">

            <div className="w-full lg:w-[25%] bg-white flex flex-wrap items-center gap-4 border-2 border-gray-100 rounded-lg px-2 py-3">
                <span className="w-5 h-5 flex items-center justify-center font-Vazirmatn-Medium text-[14px] text-white bg-Info rounded-full shrink-0">4</span>

                <h2 className="text-gray-900 font-Vazirmatn-Black text-[15px]">معاینه بالینی</h2>

                <div className="w-full px-1">
                    <ul className="w-full flex flex-wrap gap-1">
                        {faqdata.map((item, index) => {
                            const isOpen = status === index;

                            return (
                                <li key={index} className="w-full">
                                    <h3
                                        onClick={() => handelclick(index)}
                                        className="text-[13px] flex justify-between text-gray-800 border-2 pl-2 border-gray-100 w-full min-h-9 items-center pr-3 capitalize rounded-lg font-Vazirmatn-Medium cursor-pointer"
                                    >
                                        {item.title}
                                        <FaChevronDown className="text-[10px] text-gray-800 shrink-0" />
                                    </h3>

                                    <section className={`px-3 sm:px-5 font-bold text-justify grid duration-200 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                                        <div className="overflow-hidden">
                                            <p className="mt-2 text-sm">{item.des}</p>
                                        </div>
                                    </section>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="w-full relative mt-2">
                        <span className="font-Vazirmatn-Medium absolute top-2 text-[11px] bg-white pl-3">
                            سایر یافته ها
                        </span>

                        <textarea
                            className="w-full border-2 mt-4 border-gray-100 rounded-lg min-h-12 pr-4 py-2 text-sm font-Vazirmatn-Medium placeholder:text-[10px]"
                            name=""
                            placeholder="توضیحات تکمیلی معاینه..."
                        />
                    </div>
                </div>
            </div>

            <div className="w-full lg:w-[74%] flex flex-col md:flex-row flex-wrap">

                <div className="w-full md:w-[60%] bg-white border-2 rounded-lg border-gray-100 py-3 px-3 sm:px-4">

                    <div className="w-full flex items-center flex-wrap gap-2">
                        <span className="w-5 h-5 flex items-center justify-center font-Vazirmatn-Medium text-[14px] text-white bg-Info rounded-full shrink-0">3</span>

                        <h3 className="font-Vazirmatn-Bold text-gray-900 text-[14px] sm:text-[15px]">
                            نمودار دندان (Dental Chart)
                        </h3>

                        <MdArrowRightAlt className="text-Info bg-InfoLight w-5 rounded-full" />
                    </div>

                    <div className="w-full flex justify-end">
                        <div className="w-full sm:w-[90%] flex justify-between bg-InfoLight mt-3 rounded-full overflow-hidden">
                            <div className="w-1/2 flex justify-center gap-2 text-white font-Vazirmatn-Regular text-[10px] items-center h-8 bg-Info rounded-full">
                                <FaTooth className="text-[14px]" />
                                دندان های دایمی
                            </div>

                            <span className="w-1/2 flex justify-center items-center gap-2 text-gray-400 text-[10px] sm:text-[13px] font-Vazirmatn-Regular">
                                <FaTooth className="text-[14px] text-white" />
                                دندان های شیری
                            </span>
                        </div>
                    </div>

                    <div className="w-full sm:w-[65%] md:w-[40%] mt-3 border-2 border-gray-100 rounded-lg">
                        <h2 className="w-full flex justify-center items-center text-[14px] font-Vazirmatn-Bold text-gray-900 h-8 bg-gray-100">
                            وضعیت دندان ها
                        </h2>

                        <ul className="w-full px-3 py-2">
                            <li className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-Success shrink-0"></span>
                                <span className="font-Vazirmatn-Bold text-gray-800 text-[12px]">سالم</span>
                            </li>

                            <li className="flex mt-2 items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-Danger shrink-0"></span>
                                <span className="font-Vazirmatn-Bold text-gray-800 text-[12px]">پوسیده</span>
                            </li>

                            <li className="flex mt-2 items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-Info shrink-0"></span>
                                <span className="font-Vazirmatn-Bold text-gray-800 text-[12px]">پرشده</span>
                            </li>

                            <li className="flex mt-2 items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-MutedText shrink-0"></span>
                                <span className="font-Vazirmatn-Bold text-gray-800 text-[12px]">کشیده شده</span>
                            </li>

                            <li className="flex mt-2 items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-Warning shrink-0"></span>
                                <span className="font-Vazirmatn-Bold text-gray-800 text-[12px]">نیازمند عصب کشی</span>
                            </li>

                            <li className="flex mt-2 items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-amber-200 shrink-0"></span>
                                <span className="font-Vazirmatn-Bold text-gray-800 text-[12px]">دارای شکستگی</span>
                            </li>

                            <li className="flex mt-2 items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-Teal shrink-0"></span>
                                <span className="font-Vazirmatn-Bold text-gray-800 text-[12px]">دارای ایمپلنت</span>
                            </li>

                            <li className="flex mt-2 items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-DarkText shrink-0"></span>
                                <span className="font-Vazirmatn-Bold text-gray-800 text-[12px]">نیازمند بررسی بیشتر</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="w-full md:w-[40%] border-2 md:border-r-0 border-gray-100 rounded-lg px-3 py-3 bg-white mt-3 md:mt-0">

                    <div className="w-full flex items-center pr-1 sm:pr-5">
                        <span className="w-5 h-5 flex items-center justify-center font-Vazirmatn-Medium text-[14px] text-white bg-Info rounded-full shrink-0">2</span>

                        <h3 className="font-Vazirmatn-Black mr-3 text-gray-900 text-[14px] sm:text-[15px]">
                            علایم و شکایت بیمار
                        </h3>
                    </div>

                    <form action="" className="w-full gap-2 flex flex-wrap mt-3">

                        <div className="w-full sm:w-[54%] flex-1 min-w-0 p-2 bg-InfoLight rounded-xl">
                            <div className="w-full flex items-center gap-2">
                                <input type="checkbox" />
                                <label className="font-Vazirmatn-Medium text-[12px] text-gray-900">درد دندان</label>
                            </div>

                            <div className="w-full flex items-center gap-2 mt-3">
                                <input type="checkbox" />
                                <label className="font-Vazirmatn-Medium text-[12px] text-gray-900">حساسیت به سردی</label>
                            </div>

                            <div className="w-full flex items-center gap-2 mt-3">
                                <input type="checkbox" />
                                <label className="font-Vazirmatn-Medium text-[12px] text-gray-900">حساسیت به گرمی</label>
                            </div>

                            <div className="w-full flex items-center gap-2 mt-3">
                                <input type="checkbox" />
                                <label className="font-Vazirmatn-Medium text-[12px] text-gray-900">خونریزی لثه</label>
                            </div>
                        </div>

                        <div className="w-full sm:w-[43%] flex-1 min-w-0 p-2 bg-InfoLight rounded-xl">
                            <div className="w-full flex items-center gap-2">
                                <input type="checkbox" />
                                <label className="font-Vazirmatn-Medium text-[12px] text-gray-900">تورم</label>
                            </div>

                            <div className="w-full flex items-center gap-2 mt-3">
                                <input type="checkbox" />
                                <label className="font-Vazirmatn-Medium text-[12px] text-gray-900">شکستگی دندان</label>
                            </div>

                            <div className="w-full flex items-center gap-2 mt-3">
                                <input type="checkbox" />
                                <label className="font-Vazirmatn-Medium text-[12px] text-gray-900">سایر علایم</label>
                            </div>
                        </div>

                        <div className="w-full flex justify-end">
                            <textarea name="" id="" className="border-2 border-gray-100 w-full sm:w-[90%] rounded-xl px-3 py-2 min-h-12 font-Vazirmatn-Bold text-[12px] text-gray-500" placeholder="توضیحات علایم..."/>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    )
}

export default Informdentel