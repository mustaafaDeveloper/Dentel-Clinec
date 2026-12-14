import React, { useState } from 'react';
import { FaBan, FaPen, FaRegEye } from 'react-icons/fa6';
import { IoIosArrowDown } from 'react-icons/io';
import { IoManSharp, IoSearchSharp, IoWomanSharp } from 'react-icons/io5';
import { MdKeyboardArrowLeft, MdKeyboardArrowRight, MdKeyboardDoubleArrowLeft, MdKeyboardDoubleArrowRight } from 'react-icons/md';
import { TfiWrite } from 'react-icons/tfi';
import { Link } from 'react-router-dom';
import { patientsData } from '../json/listPatientJson';

const PatientList = () => {

    const [patient, setPatient] = useState(patientsData);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedGender, setSelectedGender] = useState('');
    const [selectedBloodType, setSelectedBloodType] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const filteredPatients = patient.filter((item) => {
        const query = searchTerm.toLowerCase().trim();
        const matchesSearch =
            item.CompleteName.toLowerCase().includes(query) ||
            item.PhoneNumber.includes(query) ||
            item.PrivateNumber.toLowerCase().includes(query);

        const matchesGender = selectedGender === '' || item.Gender === selectedGender;
        const matchesBlood = selectedBloodType === '' || item.BloodType === selectedBloodType;
        const matchesStatus =
            selectedStatus === '' ||
            (selectedStatus === 'active' && item.isActive === true) ||
            (selectedStatus === 'inactive' && item.isActive === false);

        return matchesSearch && matchesGender && matchesBlood && matchesStatus;
    });

    const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentPatients = filteredPatients.slice(indexOfFirstItem, indexOfLastItem);

    return (
        <section className="w-full bg-slate-50/70 font-sans">

            <div className="w-full bg-white border border-slate-200/80 rounded-2xl p-3 shadow-xs flex flex-wrap items-center justify-between gap-3">

                <div className="relative flex-1 min-w-[260px]">
                    <span className="absolute inset-y-0 right-3.5 flex items-center text-slate-400 pointer-events-none">
                        <IoSearchSharp />
                    </span>
                    <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="جستجو بر اساس نام، شماره تماس یا شماره اختصاصی..."
                        className="w-full h-11 pr-10 pl-3 text-xs text-slate-700 placeholder:text-slate-400 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500 transition"
                    />
                </div>

                <div className="relative min-w-[140px]">
                    <select
                        value={selectedGender}
                        onChange={(e) => setSelectedGender(e.target.value)}
                        className="w-full h-11 pr-4 pl-9 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-xl appearance-none cursor-pointer focus:outline-none focus:border-cyan-500 transition"
                    >
                        <option value="">همه جنسیت‌ها</option>
                        <option value="male">مرد</option>
                        <option value="female">زن</option>
                    </select>
                    <span className="absolute inset-y-0 left-3 flex items-center text-slate-500 pointer-events-none">
                        <IoIosArrowDown />
                    </span>
                </div>

                <div className="relative min-w-[160px]">
                    <select
                        value={selectedBloodType}
                        onChange={(e) => setSelectedBloodType(e.target.value)}
                        className="w-full h-11 pr-4 pl-9 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-xl appearance-none cursor-pointer focus:outline-none focus:border-cyan-500 transition"
                    >
                        <option value="">همه گروپ‌های خونی</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                    </select>
                    <span className="absolute inset-y-0 left-3 flex items-center text-slate-500 pointer-events-none">
                        <IoIosArrowDown />
                    </span>
                </div>

                <div className="relative min-w-[140px]">
                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="w-full h-11 pr-4 pl-9 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-xl appearance-none cursor-pointer focus:outline-none focus:border-cyan-500 transition"
                    >
                        <option value="">همه وضعیت‌ها</option>
                        <option value="active">فعال</option>
                        <option value="inactive">غیرفعال</option>
                    </select>
                    <span className="absolute inset-y-0 left-3 flex items-center text-slate-500 pointer-events-none">
                        <IoIosArrowDown />
                    </span>
                </div>

                <button className="h-11 px-4 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-3 hover:border-slate-300 transition min-w-[175px]">
                    <IoSearchSharp />
                    <span>انتخاب بازه زمانی...</span>
                </button>

            </div>

            <div className="w-full bg-white border border-slate-200/80 rounded-2xl mt-3 p-3 shadow-xs flex flex-wrap items-center justify-between gap-3">
                <div dir="rtl" className="w-full overflow-x-auto rounded-xl border border-slate-200/80 bg-white shadow-sm">
                    <table className="w-full text-center font-Vazirmatn-Light text-[14px]">

                        <thead>
                            <tr className="bg-[#EEF2FF] text-slate-800 border-b border-slate-200/70">
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">شماره اختصاصی</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">نام کامل</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">جنسیت</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">سن</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">شماره تماس</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">گروپ خون</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">آخرین مراجعه</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">تعداد مراجعات</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">بدهکاری</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">وضعیت</th>
                                <th className="py-3.5 px-4 font-Vazirmatn-SemiBold whitespace-nowrap">عملیات</th>
                            </tr>
                        </thead>

                        <tbody>
                            {currentPatients.length > 0 ? (
                                currentPatients.map((item) => (
                                    <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                                        <td className="py-3.5 px-4 whitespace-nowrap text-DarkText font-Vazirmatn-Bold">
                                            {item.PrivateNumber}
                                        </td>

                                        <td className="py-3.5 px-4 whitespace-nowrap text-DarkText font-Vazirmatn-Black">
                                            {item.CompleteName}
                                        </td>

                                        <td className="py-3.5 px-4 whitespace-nowrap">
                                            <div className="flex items-center justify-center">
                                                {item.Gender === 'male' ? (
                                                    <span className="text-[20px] bg-Light-Blue rounded-2xl text-Info p-1.5">
                                                        <IoManSharp />
                                                    </span>
                                                ) : (
                                                    <span className="text-[20px] bg-pink-100 rounded-2xl text-pink-600 p-1.5">
                                                        <IoWomanSharp />
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4 whitespace-nowrap text-DarkText font-Vazirmatn-Bold">
                                            {item.age}
                                        </td>

                                        <td className="py-3.5 px-4 whitespace-nowrap text-DarkText font-Vazirmatn-Bold" dir="ltr">
                                            {item.PhoneNumber}
                                        </td>

                                        <td className="py-3.5 px-4 whitespace-nowrap">
                                            <span className="px-3.5 py-1 rounded-full bg-DangerLight text-Danger font-Vazirmatn-Bold text-body">
                                                {item.BloodType}
                                            </span>
                                        </td>

                                        <td className="py-3.5 px-4 whitespace-nowrap text-DarkText font-Vazirmatn-Bold">
                                            {item.LastVisit}
                                        </td>

                                        <td className="py-3.5 px-4 whitespace-nowrap text-DarkText font-Vazirmatn-Bold">
                                            {item.visitTimes}
                                        </td>

                                        <td className={`py-3.5 px-4 whitespace-nowrap font-Vazirmatn-SemiBold ${item.Debt === '0 AFN' ? 'text-Success' : 'text-DarkText'}`}>
                                            {item.Debt}
                                        </td>

                                        <td className="py-3.5 px-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-Vazirmatn-Bold text-caption ${item.isActive
                                                ? 'bg-SuccessLight text-Success'
                                                : 'bg-slate-100 text-slate-500'
                                                }`}>
                                                {item.state} {item.isActive ? '✓' : '−'}
                                            </span>
                                        </td>

                                        <td className="py-3.5 px-4 whitespace-nowrap">
                                            <div className="flex items-center justify-center gap-2">
                                                <Link to={`/patients/${item.id}`} className="w-8 h-8 rounded-full bg-InfoLight text-Primary-Blue hover:bg-Light-Blue flex items-center justify-center transition">
                                                    <FaRegEye />
                                                </Link>
                                                <button className="w-8 h-8 rounded-full bg-InfoLight text-Primary-Blue hover:bg-Light-Blue flex items-center justify-center transition">
                                                    <FaPen />
                                                </button>
                                                <button className="w-8 h-8 rounded-full bg-InfoLight text-Primary-Blue hover:bg-Light-Blue flex items-center justify-center transition">
                                                    <TfiWrite />
                                                </button>
                                                <button className="w-8 h-8 rounded-full bg-DangerLight text-Danger hover:opacity-80 flex items-center justify-center transition">
                                                    <FaBan />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="11" className="py-8 text-center text-slate-400 font-Vazirmatn-Medium text-sm">
                                        هیچ بیماری با فیلترهای انتخاب‌شده یافت نشد.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                    <div
                        dir="rtl"
                        className="sticky right-0 left-0 w-full flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-3 border-t border-slate-100 bg-white"
                    >
                        <div className="text-slate-600 font-Vazirmatn-SemiBold text-sm whitespace-nowrap">
                            نمایش <span className="font-Vazirmatn-Bold text-slate-900">1</span> تا{" "}
                            <span className="font-Vazirmatn-Bold text-slate-900">5</span> از{" "}
                            <span className="font-Vazirmatn-Bold text-slate-900">245</span> بیمار
                        </div>

                        <div
                            dir="ltr"
                            className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-100 shrink-0"
                        >
                            <button type="button" className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#0066FF] hover:bg-blue-100 flex items-center justify-center transition">
                                <MdKeyboardDoubleArrowLeft className="text-lg" />
                            </button>
                            <button type="button" className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#0066FF] hover:bg-blue-100 flex items-center justify-center transition">
                                <MdKeyboardArrowLeft className="text-lg" />
                            </button>
                            <button type="button" className="w-8 h-8 rounded-lg bg-[#0066FF] text-white shadow-sm font-Vazirmatn-Bold text-sm flex items-center justify-center transition">
                                1
                            </button>
                            <button type="button" className="w-8 h-8 rounded-lg bg-[#F4F7FE] text-slate-700 hover:bg-slate-200 font-Vazirmatn-Bold text-sm flex items-center justify-center transition">
                                2
                            </button>
                            <button type="button" className="w-8 h-8 rounded-lg bg-[#F4F7FE] text-slate-700 hover:bg-slate-200 font-Vazirmatn-Bold text-sm flex items-center justify-center transition">
                                3
                            </button>
                            <span className="w-8 h-8 rounded-lg bg-[#F4F7FE] text-slate-500 font-Vazirmatn-Bold text-sm flex items-center justify-center">
                                ...
                            </span>
                            <button type="button" className="w-8 h-8 rounded-lg bg-[#F4F7FE] text-slate-700 hover:bg-slate-200 font-Vazirmatn-Bold text-sm flex items-center justify-center transition">
                                25
                            </button>
                            <button type="button" className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#0066FF] hover:bg-blue-100 flex items-center justify-center transition">
                                <MdKeyboardArrowRight className="text-lg" />
                            </button>
                            <button type="button" className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#0066FF] hover:bg-blue-100 flex items-center justify-center transition">
                                <MdKeyboardDoubleArrowRight className="text-lg" />
                            </button>
                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
};

export default PatientList;
