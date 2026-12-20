import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
    FaArrowLeft, FaCheckCircle, FaEnvelope, FaPhoneAlt,
    FaBriefcase, FaCoins, FaUsers, FaUser, FaCalendarAlt,
    FaClock, FaHistory, FaTooth, FaChartLine, FaMapMarkerAlt,
    FaMars, FaChartBar
} from 'react-icons/fa';

// مسیر فایل را مطابق پروژه خودتان تنظیم کنید
import { doctorsData } from '../doctorsList/json/doctoresJson'
import testPhoto from "../../../assets/imges/doctores/testPhoto.jpg";

const DoctorProfile = () => {
    const [activeTab, setActiveTab] = useState('personal');
    const { id } = useParams();

    // پیدا کردن داکتر بر اساس id (اگر id در آدرس نبود، داکتر اول را نمایش می‌دهد)
    const selectedDoctor = doctorsData.find((doc) => doc.id === Number(id)) || doctorsData[0];

    if (!selectedDoctor) {
        return <div className="p-6 text-center font-Vazirmatn-Bold">داکتر مورد نظر یافت نشد!</div>;
    }

    const doctor = {
        ...selectedDoctor,
        income: selectedDoctor.income || '120,500 AFN',
        experience: selectedDoctor.experience || '5 سال',
        gender: selectedDoctor.gender || 'نامشخص',
        birthDate: selectedDoctor.birthDate || '1365/05/12',
        address: selectedDoctor.address || 'کابل، افغانستان',
        skills: selectedDoctor.skills || [selectedDoctor.specialty, 'معاینه و مشاوره']
    };

    const schedule = [
        { day: 'شنبه', time: doctor.workingHours, active: true },
        { day: 'یکشنبه', time: doctor.workingHours, active: true },
        { day: 'دوشنبه', time: doctor.workingHours, active: true },
        { day: 'سه شنبه', time: doctor.workingHours, active: true },
        { day: 'چهارشنبه', time: doctor.workingHours, active: true },
        { day: 'پنجشنبه', time: doctor.workingHours, active: true },
        { day: 'جمعه', time: 'تعطیل', active: false },
    ];

    const upcomingAppointments = [
        { name: 'احمد محمدی', service: 'معاینه عمومی', date: '1404/08/22', time: '09:00 AM' },
        { name: 'فاطمه کریمی', service: 'ارتودنسی', date: '1404/08/22', time: '10:30 AM' },
        { name: 'محمد رحیمی', service: 'پر کردن دندان', date: '1404/08/22', time: '01:00 PM' },
    ];

    const completedServices = [
        { title: 'پر کردن دندان', count: '65 مورد' },
        { title: 'عصب‌کشی دندان', count: '45 مورد' },
        { title: 'معاینه و مشاوره', count: '110 مورد' },
    ];

    const isActive = doctor.status === 'فعال';
    return (
        <section dir="rtl" className="w-full p-2">

            {/* بخش TopBar */}
            <div className="w-full flex flex-wrap justify-between items-center mb-6 gap-4">
                <div className="p-1">
                    <div className="flex gap-2">
                        <Link to="/doctores" className="bg-Light-Blue px-5 rounded-2xl py-2 text-[12px] text-Primary-Blue">داکتران</Link>
                        <Link to="#" className="bg-Light-Blue px-5 rounded-2xl py-2 text-[12px] text-Primary-Blue">جزئیات داکتر</Link>
                    </div>
                    <div className="flex items-center gap-2 text-Primary-Blue mt-4">
                        <h2 className="font-Vazirmatn-Bold text-2xl">جزئیات داکتر</h2>
                    </div>
                </div>

                <div className="p-1 flex items-center">
                    <Link to="/doctores" className="px-4 text-center items-center justify-center gap-2 font-Vazirmatn-Medium rounded-lg flex h-12 border-Primary-Blue border-2 text-Primary-Blue hover:bg-Light-Blue transition">
                        <span>بازگشت به لیست</span>
                        <FaArrowLeft />
                    </Link>
                </div>
            </div>

            {/* کارت مشخصات اصلی داکتر */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6 flex flex-col lg:flex-row justify-between gap-6">

                {/* اطلاعات تخصصی */}
                <div className="bg-Light-Blue rounded-2xl p-5 lg:w-72 flex flex-col justify-between">
                    <div className="flex items-center justify-between border-b border-blue-200/60 pb-3 mb-3">
                        <h3 className="font-Vazirmatn-Bold text-gray-800 text-sm">اطلاعات تخصصی</h3>
                        <div className="bg-Primary-Blue text-white p-2 rounded-lg">
                            <FaCalendarAlt className="text-sm" />
                        </div>
                    </div>
                    <ul className="space-y-3">
                        {doctor.skills.map((skill, idx) => (
                            <li key={idx} className="flex items-center justify-between text-sm text-gray-700 font-Vazirmatn-Medium">
                                <span>{skill}</span>
                                <FaCheckCircle className="text-Primary-Blue" />
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 flex-1">
                    <div className="flex-1 w-full">
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="text-xl font-Vazirmatn-Bold text-gray-800">{doctor.name}</h2>
                            <FaCheckCircle className="text-Primary-Blue text-lg" />
                        </div>
                        <p className="text-sm text-Primary-Blue mb-3">{doctor.specialty}</p>
                        
                        {/* وضعیت فعال / غیرفعال */}
                        <span className={`inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-Vazirmatn-Medium mb-5 ${
                            isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                        }`}>
                            <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                            {doctor.status}
                        </span>

                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 pt-4 border-t border-gray-100 text-center">
                            <div className="flex flex-col items-center">
                                <FaUsers className="text-Primary-Blue text-lg mb-1" />
                                <span className="font-Vazirmatn-Bold text-gray-800 text-sm">{doctor.patientsCount}</span>
                                <span className="text-[11px] text-gray-400">تعداد بیماران</span>
                            </div>
                            <div className="flex flex-col items-center border-r border-gray-100">
                                <FaCoins className="text-Primary-Blue text-lg mb-1" />
                                <span className="font-Vazirmatn-Bold text-gray-800 text-sm" dir="ltr">{doctor.income}</span>
                                <span className="text-[11px] text-gray-400">درآمد خدمات</span>
                            </div>
                            <div className="flex flex-col items-center border-r border-gray-100">
                                <FaBriefcase className="text-Primary-Blue text-lg mb-1" />
                                <span className="font-Vazirmatn-Bold text-gray-800 text-sm">{doctor.hireDate}</span>
                                <span className="text-[11px] text-gray-400">تاریخ استخدام</span>
                            </div>
                            <div className="flex flex-col items-center border-r border-gray-100">
                                <FaPhoneAlt className="text-Primary-Blue text-lg mb-1" />
                                <span className="font-Vazirmatn-Bold text-gray-800 text-sm" dir="ltr">{doctor.phone}</span>
                                <span className="text-[11px] text-gray-400">شماره تماس</span>
                            </div>
                            <div className="flex flex-col items-center border-r border-gray-100 col-span-2 sm:col-span-1">
                                <FaEnvelope className="text-Primary-Blue text-lg mb-1" />
                                <span className="font-Vazirmatn-Bold text-gray-800 text-xs">{doctor.email}</span>
                                <span className="text-[11px] text-gray-400">ایمیل</span>
                            </div>
                        </div>
                    </div>
                    <img
                        src={testPhoto}
                        alt={doctor.name}
                        className="w-32 h-36 object-cover rounded-2xl border-2 border-Light-Blue shadow-sm"
                    />
                </div>
            </div>
            {/* تب‌ها */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
                {[
                    { id: 'personal', label: 'اطلاعات شخصی', icon: <FaUser /> },
                    { id: 'schedule', label: 'برنامه کاری', icon: <FaCalendarAlt /> },
                    { id: 'upcoming', label: 'نوبت‌های آینده', icon: <FaClock /> },
                    { id: 'history', label: 'تاریخچه نوبت‌ها', icon: <FaHistory /> },
                    { id: 'services', label: 'خدمات انجام‌شده', icon: <FaTooth /> },
                    { id: 'performance', label: 'گزارش عملکرد', icon: <FaChartLine /> },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-Vazirmatn-Medium transition shadow-sm ${
                            activeTab === tab.id ? 'bg-Primary-Blue text-white' : 'bg-white text-gray-600 hover:bg-Light-Blue'
                        }`}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* ردیف اول کارت‌ها: اطلاعات شخصی، نوبت‌ها و برنامه کاری */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                        <h3 className="font-Vazirmatn-Bold text-gray-800">اطلاعات شخصی</h3>
                        <FaUser className="text-Primary-Blue" />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <img src={testPhoto} alt={doctor.name} className="w-24 h-32 object-cover rounded-2xl border border-gray-100" />
                        <div className="flex-1 space-y-3 w-full text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-400">نام کامل:</span>
                                <span className="font-Vazirmatn-Bold text-gray-800">{doctor.name}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">جنسیت:</span>
                                <span className="flex items-center gap-1 font-Vazirmatn-Medium"><FaMars className="text-Primary-Blue" /> {doctor.gender}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">تاریخ استخدام:</span>
                                <span className="flex items-center gap-1 font-Vazirmatn-Medium" dir="ltr">{doctor.hireDate} <FaCalendarAlt className="text-Primary-Blue" /></span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">شماره تماس:</span>
                                <span className="flex items-center gap-1 font-Vazirmatn-Medium" dir="ltr">{doctor.phone} <FaPhoneAlt className="text-Primary-Blue" /></span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">ایمیل:</span>
                                <span className="flex items-center gap-1 font-Vazirmatn-Medium text-xs">{doctor.email} <FaEnvelope className="text-Primary-Blue" /></span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">آدرس:</span>
                                <span className="flex items-center gap-1 font-Vazirmatn-Medium">{doctor.address} <FaMapMarkerAlt className="text-Primary-Blue" /></span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* کارت نوبت‌های آینده */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                        <div className="flex items-center gap-2">
                            <FaCalendarAlt className="text-Primary-Blue" />
                            <h3 className="font-Vazirmatn-Bold text-gray-800">نوبت‌های آینده</h3>
                        </div>
                        <button className="text-xs text-Primary-Blue hover:underline">مشاهده همه ◂</button>
                    </div>
                    <div className="space-y-3">
                        {upcomingAppointments.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-[#f8fafc] p-3 rounded-2xl border border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full bg-Light-Blue text-Primary-Blue flex items-center justify-center">
                                        <FaUser className="text-sm" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-Vazirmatn-Bold text-gray-800">{item.name}</h4>
                                        <p className="text-[11px] text-gray-400">{item.service}</p>
                                    </div>
                                </div>
                                <div className="text-left">
                                    <span className="block bg-Light-Blue text-Primary-Blue text-xs font-Vazirmatn-Bold px-2.5 py-1 rounded-lg mb-1" dir="ltr">
                                        {item.time}
                                    </span>
                                    <span className="text-[11px] text-gray-400 flex items-center justify-end gap-1">
                                        {item.date} <FaCalendarAlt className="text-Primary-Blue text-[10px]" />
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* کارت برنامه کاری */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                        <h3 className="font-Vazirmatn-Bold text-gray-800">برنامه کاری</h3>
                        <FaCalendarAlt className="text-Primary-Blue" />
                    </div>
                    <ul className="space-y-2.5 text-sm">
                        {schedule.map((slot, idx) => (
                            <li key={idx} className="flex items-center justify-between py-1 border-b border-gray-50 last:border-none">
                                <div className="flex items-center gap-2">
                                    <span className={`w-2.5 h-2.5 rounded-full ${slot.active ? 'bg-Primary-Blue' : 'bg-rose-500'}`}></span>
                                    <span className="font-Vazirmatn-Medium text-gray-700">{slot.day}</span>
                                </div>
                                <span className={`font-Vazirmatn-Bold text-xs ${slot.active ? 'text-gray-600' : 'text-rose-500'}`} dir="ltr">
                                    {slot.time}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            {/* ردیف دوم کارت‌ها: آمار کلی، خدمات و نمودار */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                        <h3 className="font-Vazirmatn-Bold text-gray-800">آمار کلی داکتر</h3>
                        <FaChartBar className="text-Primary-Blue" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center my-auto py-4">
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full border-[6px] border-Primary-Blue flex items-center justify-center mb-2">
                                <span className="font-Vazirmatn-Bold text-lg text-gray-800">{doctor.patientsCount}</span>
                            </div>
                            <span className="text-xs text-gray-500 font-Vazirmatn-Medium">مجموع بیماران</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full border-[6px] border-emerald-500 flex items-center justify-center mb-2">
                                <span className="font-Vazirmatn-Bold text-lg text-gray-800">85%</span>
                            </div>
                            <span className="text-xs text-gray-500 font-Vazirmatn-Medium">نرخ تکمیل نوبت‌ها</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full border-[6px] border-purple-600 flex items-center justify-center mb-2">
                                <span className="font-Vazirmatn-Bold text-lg text-gray-800">92%</span>
                            </div>
                            <span className="text-xs text-gray-500 font-Vazirmatn-Medium">رضایت بیماران</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                        <div className="flex items-center gap-2">
                            <FaTooth className="text-Primary-Blue" />
                            <h3 className="font-Vazirmatn-Bold text-gray-800">خدمات انجام‌شده</h3>
                        </div>
                        <button className="text-xs text-Primary-Blue hover:underline">مشاهده همه ◂</button>
                    </div>
                    <div className="space-y-3">
                        {completedServices.map((srv, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-[#f8fafc] p-3.5 rounded-2xl border border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-Light-Blue text-Primary-Blue flex items-center justify-center">
                                        <FaTooth />
                                    </div>
                                    <span className="font-Vazirmatn-Bold text-sm text-gray-800">{srv.title}</span>
                                </div>
                                <span className="font-Vazirmatn-Bold text-xs text-gray-600">{srv.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-2">
                        <div className="flex items-center gap-2">
                            <FaChartLine className="text-Primary-Blue" />
                            <h3 className="font-Vazirmatn-Bold text-gray-800">گزارش عملکرد</h3>
                        </div>
                        <select className="text-xs bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-gray-600 outline-none">
                            <option>امسال</option>
                            <option>ماه گذشته</option>
                        </select>
                    </div>

                    <div className="relative pt-6">
                        <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-[#1e293b] text-white text-[11px] px-2.5 py-1 rounded-md shadow">
                            {doctor.patientsCount} بیمار
                        </div>
                        <svg viewBox="0 0 300 100" className="w-full h-32 overflow-visible">
                            <defs>
                                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path d="M0,70 Q50,50 100,40 T200,35 T300,45 L300,100 L0,100 Z" fill="url(#chartGrad)" />
                            <path d="M0,70 Q50,50 100,40 T200,35 T300,45" fill="none" stroke="#2563eb" strokeWidth="3" />
                            <circle cx="0" cy="70" r="4" fill="#2563eb" />
                            <circle cx="60" cy="52" r="4" fill="#2563eb" />
                            <circle cx="120" cy="38" r="4" fill="#2563eb" />
                            <circle cx="180" cy="48" r="4" fill="#2563eb" />
                            <circle cx="240" cy="25" r="5" fill="#2563eb" stroke="#fff" strokeWidth="2" />
                            <circle cx="300" cy="45" r="4" fill="#2563eb" />
                        </svg>
                        <div className="flex justify-between text-[11px] text-gray-400 mt-2 px-1">
                            <span>حمل</span>
                            <span>ثور</span>
                            <span>جوزا</span>
                            <span>سرطان</span>
                            <span>اسد</span>
                            <span>سنبله</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DoctorProfile;
