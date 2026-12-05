import { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import AdminDate from './adminDate';
import { GoSearch } from "react-icons/go";
import { FaRegBell, FaAngleDown } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

const Header = () => {
    const [showMobileSearch, setShowMobileSearch] = useState(false);

    return (
        <header className="relative w-full flex justify-between items-center px-3 sm:px-5 h-16 sm:h-17 bg-[#F4F7FE]">
            <div className="hidden md:flex items-center gap-2 font-Vazirmatn-SemiBold text-[12px] lg:text-[13px] shrink-0">
                <FaCalendarAlt className="text-gray-500 text-[16px]" />
                <AdminDate />
            </div>
            <div className="hidden sm:flex items-center bg-white justify-between px-4 w-[45%] md:w-[38%] lg:w-[40%] max-w-lg h-10 sm:h-11 rounded-full border border-gray-200">
                <input type="text" placeholder="جستجو در سیستم..." className="w-full bg-transparent outline-none font-Vazirmatn-SemiBold text-[12px] placeholder:text-MutedText" />
                <GoSearch className="text-[#64748b] text-[20px] shrink-0 mr-2 cursor-pointer" />
            </div>
            <div className="flex items-center justify-end w-full sm:w-auto gap-2.5 sm:gap-4 lg:gap-5">
                <button onClick={() => setShowMobileSearch(!showMobileSearch)} className="sm:hidden w-10 h-10 rounded-full bg-Light-Blue flex justify-center items-center cursor-pointer shrink-0">
                    <GoSearch className="text-[18px] text-gray-500" />
                </button>
                <button className="w-10 h-10 sm:w-11 sm:h-11 relative rounded-full bg-Light-Blue flex justify-center items-center cursor-pointer shrink-0">
                    <FaRegBell className="text-[18px] sm:text-[20px] text-gray-600" />
                    <span className="w-4 h-4 absolute -top-0.5 -right-0.5 bg-Danger text-white rounded-full text-[10px] font-bold flex items-center justify-center">0</span>
                </button>
                <div className="border-r border-gray-400 pr-2.5 sm:pr-4 lg:pr-5 flex items-center gap-2 sm:gap-4 cursor-pointer">
                    <FaAngleDown className="text-[14px] sm:text-[18px] text-gray-600 shrink-0" />
                    <div className="hidden sm:flex flex-col text-left">
                        <strong className="text-[12px] font-Vazirmatn-Bold max-w-27.5 sm:max-w-none"> دکتر احمد محمدی</strong>
                        <p className="text-[10px] sm:text-[11px] font-Vazirmatn-SemiBold text-gray-400 mt-0.5 sm:mt-1"> مدیر سیستم</p>
                    </div>
                    <div className="w-10 h-10 sm:w-13 sm:h-13 rounded-full bg-[#dbe4f3] overflow-hidden flex items-end justify-center shrink-0">
                        <img src="88f4da4c83d158ab63e030f4d9877fba.png" className="object-cover w-full h-full" alt="دکتر احمد محمدی" />
                    </div>
                </div>
            </div>

            {showMobileSearch && (
                <div className="sm:hidden absolute inset-x-0 top-0 h-16 bg-[#f4f7fc] px-3 flex items-center gap-2 z-20">
                    <div className="flex items-center bg-white justify-between px-3.5 w-full h-10 rounded-full border border-gray-300">
                        <input type="text" placeholder="جستجو در سیستم..." className="w-full bg-transparent outline-none font-Vazirmatn-SemiBold text-[12px] text-gray-600"/>
                        <GoSearch className="text-gray-600 text-[18px] shrink-0 mr-2" />
                    </div>
                    <button onClick={() => setShowMobileSearch(false)} className="w-9 h-9 rounded-full bg-slate-200/80 flex items-center justify-center text-slate-700 shrink-0">
                        <IoClose className="text-[20px]" />
                    </button>
                </div>
            )}

        </header>
    );
};

export default Header;
