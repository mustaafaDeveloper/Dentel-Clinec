import React, { useState } from 'react';
import { FaArrowLeft, FaUser, FaUserMd, FaStethoscope, FaRegCalendarAlt, FaStar, FaTooth, FaCog, FaPlus, FaPen, FaTrashAlt, FaCheckCircle, FaPlayCircle, FaRegClock, FaSave, FaSyncAlt, FaFileMedical } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import thoot from '../../../assets/imges/treatments/thoot.png'
import { Link } from 'react-router-dom';

function AddTreatment() {
    // ۱. استیت‌های اطلاعات اصلی فرم
    const [patient, setPatient] = useState('احمد محمدی');
    const [doctor, setDoctor] = useState('دکتر احمد محمدی');
    const [exam, setExam] = useState('معاینه #EX-00125');
    const [startDate, setStartDate] = useState('1404/08/20');
    const [priority, setPriority] = useState('متوسط');

    // ۲. استیت جدول خدمات طرح درمان
    const [services, setServices] = useState([
        { id: 1, name: 'پرکردن دندان', tooth: 26, cost: '600', sessions: 2, priority: 'متوسط' },
        { id: 2, name: 'عصب‌کشی دندان', tooth: 36, cost: '1,200', sessions: 1, priority: 'بالا' },
        { id: 3, name: 'روکش دندان', tooth: 15, cost: '2,000', sessions: 1, priority: 'بالا' },
    ]);

    // ۳. استیت‌های بخش دندان‌ها، وضعیت و توضیحات
    const [toothTab, setToothTab] = useState('دندان‌های دائمی');
    const [planStatus, setPlanStatus] = useState('در حال انجام');
    const [totalSessions, setTotalSessions] = useState(3);
    const [notes, setNotes] = useState('');

    // تابع حذف یک خدمت از جدول
    function handleDeleteService(id) {
        const updatedList = services.filter(function (item) {
            return item.id !== id;
        });
        setServices(updatedList);
    }

    // تابع بازنشانی فرم
    function handleResetForm() {
        setPatient('احمد محمدی');
        setPriority('متوسط');
        setPlanStatus('در حال انجام');
        setTotalSessions(3);
        setNotes('');
    }

    // لیست راهنمای رنگ دندان‌ها
    const toothStatuses = [
        { label: 'سالم', color: 'bg-emerald-500' },
        { label: 'پوسیده', color: 'bg-red-500' },
        { label: 'پرشده', color: 'bg-blue-400' },
        { label: 'کشیده‌شده', color: 'bg-gray-400' },
        { label: 'نیازمند عصب‌کشی', color: 'bg-amber-400' },
        { label: 'نیازمند روکش', color: 'bg-purple-500' },
        { label: 'دارای شکستگی', color: 'bg-pink-500' },
        { label: 'دارای ایمپلنت', color: 'bg-teal-500' },
        { label: 'نیازمند بررسی بیشتر', color: 'bg-indigo-900' },
    ];

    // لیست نمونه برای نمایش دایره‌ای دندان‌ها
    const teethNumbers = [
        { num: 18, color: 'bg-white text-gray-600' },
        { num: 17, color: 'bg-white text-gray-600' },
        { num: 16, color: 'bg-white text-gray-600' },
        { num: 15, color: 'bg-white text-gray-600' },
        { num: 14, color: 'bg-white text-gray-600' },
        { num: 13, color: 'bg-red-400 text-white' },
        { num: 12, color: 'bg-gray-300 text-gray-700' },
        { num: 11, color: 'bg-white text-gray-600' },
        { num: 21, color: 'bg-amber-300 text-gray-800' },
        { num: 22, color: 'bg-white text-gray-600' },
        { num: 23, color: 'bg-white text-gray-600' },
        { num: 24, color: 'bg-white text-gray-600' },
        { num: 25, color: 'bg-white text-gray-600' },
        { num: 26, color: 'bg-white text-gray-600' },
        { num: 27, color: 'bg-white text-gray-600' },
        { num: 28, color: 'bg-white text-gray-600' },
    ];

    return (
        <div dir="rtl" className="w-full font-Vazirmatn-Regular text-Dark-Navy p-2">

            {/* هدر بالایی: عنوان و دکمه بازگشت */}
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 text-[#0066FF] flex items-center justify-center text-[19px]">
                        <FaFileMedical />
                    </div>
                    <h1 className="text-[20px] font-Vazirmatn-Bold text-Dark-Navy">طرح درمان جدید</h1>
                </div>

                <Link to='/treatments' className="bg-white hover:bg-gray-50 text-[#0066FF] border border-blue-100 font-Vazirmatn-Medium text-[13px] px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm cursor-pointer">
                    <span>بازگشت به لیست</span>
                    <FaArrowLeft className="text-[12px]" />
                </Link>
            </div>

            {/* کارت ۱: اطلاعات اصلی */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-5">
                <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-[#0066FF] flex items-center justify-center text-[12px]">✓</span>
                    <span>اطلاعات اصلی</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {/* بیمار */}
                    <div>
                        <label className="flex items-center gap-1.5 text-[12px] font-Vazirmatn-Bold mb-1.5">
                            <FaUser className="text-[#0066FF]" />
                            <span>بیمار <span className="text-red-500">*</span></span>
                        </label>
                        <div className="relative">
                            <select value={patient} onChange={function (e) { setPatient(e.target.value); }} className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF]">
                                <option>احمد محمدی</option>
                                <option>فاطمه کریمی</option>
                                <option>محمد رحیمی</option>
                                <option>فرخنده شروایی</option>
                                <option>زویا محمدی</option>
                                <option>نوشین عبدالغاضی</option>
                            </select>
                            <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* داکتر مسئول */}
                    <div>
                        <label className="flex items-center gap-1.5 text-[12px] font-Vazirmatn-Bold mb-1.5">
                            <FaUserMd className="text-[#0066FF]" />
                            <span>داکتر مسئول <span className="text-red-500">*</span></span>
                        </label>
                        <div className="relative">
                            <select value={doctor} onChange={function (e) { setDoctor(e.target.value); }} className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF]">
                                <option>دکتر احمد محمدی</option>
                                <option>دکتر سارا احمدی</option>
                            </select>
                            <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* معاینه مرتبط */}
                    <div>
                        <label className="flex items-center gap-1.5 text-[12px] font-Vazirmatn-Bold mb-1.5">
                            <FaStethoscope className="text-[#0066FF]" />
                            <span>معاینه مرتبط <span className="text-red-500">*</span></span>
                        </label>
                        <div className="relative">
                            <select value={exam} onChange={function (e) { setExam(e.target.value); }} className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF]">
                                <option>معاینه #EX-00125</option>
                                <option>معاینه #EX-00126</option>
                            </select>
                            <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* تاریخ شروع */}
                    <div>
                        <label className="flex items-center gap-1.5 text-[12px] font-Vazirmatn-Bold mb-1.5">
                            <FaRegCalendarAlt className="text-[#0066FF]" />
                            <span>تاریخ شروع <span className="text-red-500">*</span></span>
                        </label>
                        <input
                            type="text"
                            value={startDate}
                            onChange={function (e) { setStartDate(e.target.value); }}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF]"
                        />
                    </div>

                    {/* اولویت */}
                    <div>
                        <label className="flex items-center gap-1.5 text-[12px] font-Vazirmatn-Bold mb-1.5">
                            <FaStar className="text-[#0066FF]" />
                            <span>اولویت <span className="text-red-500">*</span></span>
                        </label>
                        <div className="relative">
                            <select value={priority} onChange={function (e) { setPriority(e.target.value); }} className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF]">
                                <option>متوسط</option>
                                <option>بالا</option>
                                <option>عادی</option>
                            </select>
                            <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* ردیف میانی: جزئیات طرح درمان (راست) و دندان‌های مربوطه (چپ) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">

                {/* ستون راست: جزئیات طرح درمان و جدول خدمات */}
                <div className="lg:col-span-7 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
                            <FaTooth className="text-[#0066FF] text-[18px]" />
                            <span>جزئیات طرح درمان</span>
                        </div>

                        {/* انتخاب خدمات موردنیاز */}
                        <div className="mb-4 max-w-xs">
                            <label className="flex items-center gap-1.5 text-[12px] font-Vazirmatn-Bold mb-1.5">
                                <FaCog className="text-[#0066FF]" />
                                <span>خدمات موردنیاز <span className="text-red-500">*</span></span>
                            </label>
                            <div className="relative">
                                <select className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] text-gray-500 focus:outline-none focus:border-[#0066FF]">
                                    <option>انتخاب خدمات...</option>
                                    <option>پرکردن دندان</option>
                                    <option>عصب‌کشی دندان</option>
                                    <option>روکش دندان</option>
                                </select>
                                <IoIosArrowDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                        </div>

                        {/* جدول خدمات */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-center text-[12.5px]">
                                <thead>
                                    <tr className="bg-[#EEF4FF] text-Dark-Navy font-Vazirmatn-Bold">
                                        <th className="py-2.5 px-2 rounded-r-lg">خدمت</th>
                                        <th className="py-2.5 px-2">دندان مربوطه</th>
                                        <th className="py-2.5 px-2">هزینه هر خدمت (AFN)</th>
                                        <th className="py-2.5 px-2">تعداد جلسات</th>
                                        <th className="py-2.5 px-2">اولویت</th>
                                        <th className="py-2.5 px-2 rounded-l-lg">عملیات</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {services.map(function (srv) {
                                        let badgeClass = 'bg-blue-50 text-[#0066FF]';
                                        if (srv.priority === 'بالا') {
                                            badgeClass = 'bg-red-50 text-red-500';
                                        }

                                        return (
                                            <tr key={srv.id} className="hover:bg-gray-50/70">
                                                <td className="py-3 px-2 font-Vazirmatn-Bold">{srv.name}</td>
                                                <td className="py-3 px-2 font-Vazirmatn-Medium">{srv.tooth}</td>
                                                <td className="py-3 px-2 font-Vazirmatn-Bold">{srv.cost}</td>
                                                <td className="py-3 px-2 font-Vazirmatn-Medium">{srv.sessions}</td>
                                                <td className="py-3 px-2">
                                                    <span className={`px-3 py-1 rounded-full text-[11px] font-Vazirmatn-Medium ${badgeClass}`}>
                                                        {srv.priority}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-2">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <button className="w-7 h-7 rounded-full bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer">
                                                            <FaPen className="text-[11px]" />
                                                        </button>
                                                        <button
                                                            onClick={function () { handleDeleteService(srv.id); }}
                                                            className="w-7 h-7 rounded-full bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center cursor-pointer"
                                                        >
                                                            <FaTrashAlt className="text-[11px]" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* دکمه افزودن خدمت بیشتر */}
                    <div className="mt-4">
                        <button className="border border-[#0066FF] text-[#0066FF] hover:bg-blue-50 font-Vazirmatn-Medium text-[12.5px] px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer transition-all">
                            <FaPlus className="text-[11px]" />
                            <span>افزودن خدمت بیشتر</span>
                        </button>
                    </div>
                </div>

                {/* ستون چپ: دندان‌های مربوطه */}
                <div className="lg:col-span-5 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
                        <FaTooth className="text-[#0066FF] text-[18px]" />
                        <span>دندان‌های مربوطه</span>
                    </div>

                    {/* تب دندان‌های دائمی و شیری */}
                    <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-xl mb-4">
                        <button
                            onClick={function () { setToothTab('دندان‌های دائمی'); }}
                            className={`py-2 rounded-lg text-[12.5px] font-Vazirmatn-Bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${toothTab === 'دندان‌های دائمی' ? 'bg-[#0066FF] text-white shadow-sm' : 'text-gray-600'}`}
                        >
                            <FaTooth />
                            <span>دندان‌های دائمی</span>
                        </button>
                        <button
                            onClick={function () { setToothTab('دندان‌های شیری'); }}
                            className={`py-2 rounded-lg text-[12.5px] font-Vazirmatn-Bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${toothTab === 'دندان‌های شیری' ? 'bg-[#0066FF] text-white shadow-sm' : 'text-gray-600'}`}
                        >
                            <FaTooth />
                            <span>دندان‌های شیری</span>
                        </button>
                    </div>

                    {/* نمایش راهنمای رنگ‌ها و قوس دندان‌ها */}
                    <div className="grid grid-cols-12 gap-3 items-center">
                        {/* لیست وضعیت‌ها */}
                        <div className="col-span-5 flex flex-col gap-2 text-[11.5px]">
                            {toothStatuses.map(function (st, idx) {
                                return (
                                    <div key={idx} className="flex items-center gap-2">
                                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${st.color}`}></span>
                                        <span className="text-gray-700 font-Vazirmatn-Medium">{st.label}</span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* نمایش ساده و شبیه‌سازی‌شده دندان‌ها */}
                        <div className="col-span-7 bg-gray-50/80 border border-gray-100 rounded-2xl p-4 flex flex-col items-center justify-center">
                            <img className='w-full h-full object-cover' src={thoot} alt={thoot} />
                        </div>
                    </div>
                </div>

            </div>

            {/* ردیف پایینی: ۳ کارت زمان‌بندی، وضعیت و توضیحات */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">

                {/* کارت ۱: تاریخ شروع و زمان‌بندی */}
                <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
                        <FaRegCalendarAlt className="text-[#0066FF] text-[18px]" />
                        <span>تاریخ شروع و زمان‌بندی</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-[12px] font-Vazirmatn-Bold mb-1.5">
                                تاریخ شروع <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={startDate}
                                onChange={function (e) { setStartDate(e.target.value); }}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] font-Vazirmatn-Medium focus:outline-none focus:border-[#0066FF]"
                            />
                        </div>

                        <div>
                            <label className="block text-[12px] font-Vazirmatn-Bold mb-1.5">
                                تعداد جلسات کل <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                value={totalSessions}
                                onChange={function (e) { setTotalSessions(e.target.value); }}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] font-Vazirmatn-Bold text-center focus:outline-none focus:border-[#0066FF]"
                            />
                        </div>
                    </div>
                </div>

                {/* کارت ۲: وضعیت طرح درمان */}
                <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4">
                        <FaCheckCircle className="text-[#00A859] text-[18px]" />
                        <span>وضعیت طرح درمان</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                        <button
                            onClick={function () { setPlanStatus('تأییدشده'); }}
                            className={`py-2 px-3 rounded-xl text-[12px] font-Vazirmatn-Bold flex items-center justify-center gap-1.5 border cursor-pointer transition-all ${planStatus === 'تأییدشده' ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}`}
                        >
                            <FaCheckCircle />
                            <span>تأییدشده</span>
                        </button>

                        <button
                            onClick={function () { setPlanStatus('در حال انجام'); }}
                            className={`py-2 px-3 rounded-xl text-[12px] font-Vazirmatn-Bold flex items-center justify-center gap-1.5 border cursor-pointer transition-all ${planStatus === 'در حال انجام' ? 'bg-[#0066FF] text-white border-[#0066FF]' : 'bg-blue-50 text-[#0066FF] border-blue-100'}`}
                        >
                            <FaPlayCircle />
                            <span>در حال انجام</span>
                        </button>

                        <button
                            onClick={function () { setPlanStatus('تکمیل‌شده'); }}
                            className={`py-2 px-3 rounded-xl text-[12px] font-Vazirmatn-Bold flex items-center justify-center gap-1.5 border cursor-pointer transition-all ${planStatus === 'تکمیل‌شده' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}`}
                        >
                            <FaCheckCircle />
                            <span>تکمیل‌شده</span>
                        </button>

                        <button
                            onClick={function () { setPlanStatus('برنامه‌ریزی‌شده'); }}
                            className={`py-2 px-3 rounded-xl text-[12px] font-Vazirmatn-Bold flex items-center justify-center gap-1.5 border cursor-pointer transition-all ${planStatus === 'برنامه‌ریزی‌شده' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-indigo-50 text-indigo-700 border-indigo-100'}`}
                        >
                            <FaRegClock />
                            <span>برنامه‌ریزی‌شده</span>
                        </button>
                    </div>
                </div>

                {/* کارت ۳: توضیحات تکمیلی */}
                <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-3">
                        <FaFileMedical className="text-[#0066FF] text-[18px]" />
                        <span>توضیحات تکمیلی</span>
                    </div>

                    <textarea
                        rows="3"
                        value={notes}
                        onChange={function (e) { setNotes(e.target.value); }}
                        placeholder="توضیحات و نکات تکمیلی طرح درمان..."
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-[12.5px] focus:outline-none focus:border-[#0066FF] resize-none"
                    ></textarea>
                </div>

            </div>

            {/* دکمه‌های نهایی پایین صفحه: ذخیره و بازنشانی */}
            <div className="flex flex-wrap items-center gap-3">
                <button
                    onClick={function () { alert('طرح درمان با موفقیت ذخیره شد!'); }}
                    className="bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[13.5px] px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-sm cursor-pointer transition-all"
                >
                    <FaSave />
                    <span>ذخیره طرح درمان</span>
                </button>

                <button
                    onClick={handleResetForm}
                    className="bg-white hover:bg-gray-50 text-[#0066FF] border border-blue-200 font-Vazirmatn-Medium text-[13.5px] px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-xs cursor-pointer transition-all"
                >
                    <FaSyncAlt />
                    <span>بازنشانی فرم</span>
                </button>
            </div>

        </div>
    );
}

export default AddTreatment;

