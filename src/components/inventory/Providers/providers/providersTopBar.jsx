import React, { useState } from 'react';
import { FaPlus, FaHandshake, FaUsers, FaBoxOpen, FaShoppingCart, FaCoins, FaSearch, FaFilter, FaRegCalendarAlt } from "react-icons/fa";
import { IoIosArrowForward, IoIosArrowDown } from "react-icons/io";

function ProviderstTopBar() {
    const [searchText, setSearchText] = useState('');
    const [selectedSupplier, setSelectedSupplier] = useState('همه تأمین‌کنندگان');
    const [selectedProduct, setSelectedProduct] = useState('همه محصولات');

    // ذخیره مقادیر فیلتر در حافظه مرورگر تا جدول پایین هم به آن دسترسی داشته باشد
    function updateFilters(text, supplier, product) {
        localStorage.setItem('inv_search', text);
        localStorage.setItem('inv_supplier', supplier);
        localStorage.setItem('inv_product', product);
        window.dispatchEvent(new Event('storage'));
    }

    return (
        <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy mb-5">

            {/* ردیف اول: مسیر صفحه، عنوان و دکمه افزودن تأمین‌کننده */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 text-[11.5px] font-Vazirmatn-Medium text-gray-500">
                        <span className="cursor-pointer hover:text-[#0066FF]">داشبورد</span>
                        <IoIosArrowForward className="rotate-180 text-gray-400" />
                        <span className="cursor-pointer hover:text-[#0066FF]">انبار</span>
                        <IoIosArrowForward className="rotate-180 text-gray-400" />
                        <span className="text-[#0066FF] font-bold">تأمین‌کنندگان</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <FaHandshake className="text-[#0066FF] text-[26px]" />
                        <h1 className="text-[21px] font-Vazirmatn-Bold text-Dark-Navy">تأمین‌کنندگان</h1>
                    </div>
                </div>

                <button className="bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[13.5px] px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer">
                    <FaPlus className="text-[13px]" />
                    <span>افزودن تأمین‌کننده جدید</span>
                </button>
            </div>

            {/* ردیف دوم: ۴ کارت آمار */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0066FF] flex items-center justify-center text-[22px] shrink-0"><FaUsers /></div>
                    <div className="flex flex-col items-end">
                        <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">12</span>
                        <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">تأمین‌کننده فعال</span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center text-[22px] shrink-0"><FaBoxOpen /></div>
                    <div className="flex flex-col items-end">
                        <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">85</span>
                        <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">کل خریدها</span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-[22px] shrink-0"><FaShoppingCart /></div>
                    <div className="flex flex-col items-end">
                        <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">28</span>
                        <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">کل تأمین‌کنندگان</span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-[22px] shrink-0"><FaCoins /></div>
                    <div className="flex flex-col items-end">
                        <span className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy" dir="ltr">120,750 AFN</span>
                        <span className="text-[12.5px] font-Vazirmatn-Medium text-gray-500">مجموع بدهکاری‌ها</span>
                    </div>
                </div>
            </div>
            {/* ردیف سوم: نوار جستجو و فیلترها */}
            <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100">
                <div className="flex flex-wrap lg:flex-nowrap items-center gap-3">

                    {/* فیلد جستجو */}
                    <div className="w-full lg:flex-1">
                        <div className="relative">
                            <FaSearch className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[14px]" />
                            <input
                                type="text"
                                value={searchText}
                                onChange={function (e) {
                                    setSearchText(e.target.value);
                                    updateFilters(e.target.value, selectedSupplier, selectedProduct);
                                }}
                                placeholder="جستجو بر اساس نام یا شماره تماس..."
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl pr-10 pl-3 py-2 text-[12.5px] focus:outline-none focus:border-[#0066FF]"
                            />
                        </div>
                    </div>

                    {/* انتخاب همه تأمین‌کنندگان */}
                    <div className="w-full sm:w-auto lg:w-44 shrink-0">
                        <div className="relative">
                            <select
                                value={selectedSupplier}
                                onChange={function (e) {
                                    setSelectedSupplier(e.target.value);
                                    updateFilters(searchText, e.target.value, selectedProduct);
                                }}
                                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
                            >
                                <option>همه تأمین‌کنندگان</option>
                                <option>شرکت تجهیزات دندان</option>
                                <option>بازرگانی سلامت آریا</option>
                                <option>شرکت دارویی امید</option>
                                <option>تجارت پزشکی بهار</option>
                                <option>آرمان تجهیزات طبی</option>
                            </select>
                            <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* انتخاب همه محصولات */}
                    <div className="w-full sm:w-auto lg:w-40 shrink-0">
                        <div className="relative">
                            <select
                                value={selectedProduct}
                                onChange={function (e) {
                                    setSelectedProduct(e.target.value);
                                    updateFilters(searchText, selectedSupplier, e.target.value);
                                }}
                                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF] cursor-pointer"
                            >
                                <option>همه محصولات</option>
                                <option>مواد دندان‌پزشکی</option>
                                <option>کامپوزیت</option>
                                <option>ماسک</option>
                                <option>ابزار</option>
                            </select>
                            <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    {/* از تاریخ */}
                    <div className="w-full sm:w-auto lg:w-32 shrink-0">
                        <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] text-gray-500 cursor-pointer">
                            <span>از تاریخ</span>
                            <FaRegCalendarAlt className="text-gray-400" />
                        </div>
                    </div>

                    {/* تا تاریخ */}
                    <div className="w-full sm:w-auto lg:w-32 shrink-0">
                        <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12px] text-gray-500 cursor-pointer">
                            <span>تا تاریخ</span>
                            <FaRegCalendarAlt className="text-gray-400" />
                        </div>
                    </div>

                    {/* دکمه فیلترها */}
                    <div className="w-full sm:w-auto shrink-0">
                        <button
                            onClick={function () {
                                setSearchText('');
                                setSelectedSupplier('همه تأمین‌کنندگان');
                                setSelectedProduct('همه محصولات');
                                updateFilters('', 'همه تأمین‌کنندگان', 'همه محصولات');
                            }}
                            className="w-full bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[12.5px] py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                        >
                            <FaFilter className="text-[11px]" />
                            <span>فیلترها</span>
                        </button>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default ProviderstTopBar;