import React, { useState } from 'react';
import {
    FiSearch,
    FiUserCheck,
    FiCalendar,
    FiFilter,
    FiChevronDown,
    FiEye,
    FiEdit2,
    FiTrash2,
    FiPhone,
    FiMail,
    FiX,
} from 'react-icons/fi';
import { FaStethoscope } from 'react-icons/fa';
import { doctorsData } from './json/doctoresJson'

const normalizeText = (text) => {
    if (!text) return '';
    return text
        .toString()
        .toLowerCase()
        .replace(/ك/g, 'ک')
        .replace(/ي/g, 'ی')
        .trim();
};

const DoctoresList = () => {
    const [searchInput, setSearchInput] = useState('');
    const [statusInput, setStatusInput] = useState('all');
    const [specialtyInput, setSpecialtyInput] = useState('all');
    const [dateInput, setDateInput] = useState('');

    // پاک کردن تمام فیلترها
    const handleResetFilters = () => {
        setSearchInput('');
        setStatusInput('all');
        setSpecialtyInput('all');
        setDateInput('');
    };

    // فیلتر کردن آنی و هم‌زمان تمام موارد (جستجو، وضعیت، تخصص و تاریخ)
    const filteredDoctors = doctorsData.filter((doc) => {
        const query = normalizeText(searchInput);

        const matchesSearch =
            !query ||
            normalizeText(doc.name).includes(query) ||
            normalizeText(doc.specialty).includes(query) ||
            normalizeText(doc.email).includes(query) ||
            doc.phone.replace(/\s/g, '').includes(query.replace(/\s/g, ''));

        const matchesStatus =
            statusInput === 'all' || doc.status === statusInput;

        const matchesSpecialty =
            specialtyInput === 'all' || doc.specialty === specialtyInput;

        const matchesDate =
            !dateInput.trim() || doc.hireDate.includes(dateInput.trim());

        return matchesSearch && matchesStatus && matchesSpecialty && matchesDate;
    });

    const isAnyFilterActive =
        searchInput ||
        statusInput !== 'all' ||
        specialtyInput !== 'all' ||
        dateInput;

    return (
        <div dir="rtl" className="w-full space-y-4 mt-4">
            {/* نوار جستجو و فیلترها */}
            <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                    {/* کادر جستجو */}
                    <div className="md:col-span-4 flex flex-col gap-1">
                        <label className="text-[11px] font-semibold text-blue-600 pr-1">
                            جستجو
                        </label>
                        <div className="relative flex items-center">
                            <FiSearch className="w-3.5 h-3.5 text-slate-400 absolute right-3 pointer-events-none" />
                            <input
                                type="text"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                placeholder="جستجو بر اساس نام، تخصص یا شماره تماس..."
                                className="w-full h-10 pr-9 pl-3 bg-slate-50/70 border border-slate-200 rounded-xl text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                            />
                        </div>
                    </div>

                    {/* انتخاب وضعیت */}
                    <div className="md:col-span-2 flex flex-col gap-1">
                        <label className="text-[11px] font-semibold text-slate-700 pr-1">
                            وضعیت
                        </label>
                        <div className="relative flex items-center">
                            <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center absolute right-2 pointer-events-none">
                                <FiUserCheck className="w-3 h-3" />
                            </div>
                            <select
                                value={statusInput}
                                onChange={(e) => setStatusInput(e.target.value)}
                                className="w-full h-10 pr-8 pl-6 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 appearance-none focus:outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="all">همه وضعیت‌ها</option>
                                <option value="فعال">فعال</option>
                                <option value="غیرفعال">غیرفعال</option>
                            </select>
                            <FiChevronDown className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 pointer-events-none" />
                        </div>
                    </div>

                    {/* انتخاب تخصص */}
                    <div className="md:col-span-2 flex flex-col gap-1">
                        <label className="text-[11px] font-semibold text-slate-700 pr-1">
                            تخصص
                        </label>
                        <div className="relative flex items-center">
                            <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center absolute right-2 pointer-events-none">
                                <FaStethoscope className="w-2.5 h-2.5" />
                            </div>
                            <select
                                value={specialtyInput}
                                onChange={(e) => setSpecialtyInput(e.target.value)}
                                className="w-full h-10 pr-8 pl-6 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 appearance-none focus:outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="all">همه تخصص‌ها</option>
                                <option value="متخصص دندانپزشکی عمومی">دندانپزشکی عمومی</option>
                                <option value="متخصص ارتودنسی">ارتودنسی</option>
                                <option value="متخصص جراحی دندان">جراحی دندان</option>
                                <option value="متخصص دندانپزشکی کودکان">دندانپزشکی کودکان</option>
                                <option value="متخصص پروتز دندان">پروتز دندان</option>
                            </select>
                            <FiChevronDown className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 pointer-events-none" />
                        </div>
                    </div>

                    {/* تاریخ استخدام */}
                    <div className="md:col-span-2 flex flex-col gap-1">
                        <label className="text-[11px] font-semibold text-slate-700 pr-1">
                            تاریخ استخدام
                        </label>
                        <div className="relative flex items-center">
                            <div className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center absolute right-2 pointer-events-none">
                                <FiCalendar className="w-3.5 h-3.5" />
                            </div>
                            <input
                                type="text"
                                value={dateInput}
                                onChange={(e) => setDateInput(e.target.value)}
                                placeholder="انتخاب تاریخ..."
                                className="w-full h-10 pr-9 pl-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* دکمه فیلتر کردن */}
                    <div className="md:col-span-2 flex items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => { }}
                            className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                        >
                            <FiFilter className="w-3.5 h-3.5" />
                            <span>فیلتر کردن</span>
                        </button>

                        {isAnyFilterActive && (
                            <button
                                type="button"
                                onClick={handleResetFilters}
                                title="پاک کردن فیلترها"
                                className="h-10 px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <FiX className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* جدول نمایش داکتران */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-right border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 border-b border-slate-100 text-slate-600 text-[11px] font-semibold">
                                <th className="py-3 px-2.5 text-center">#</th>
                                <th className="py-3 px-2.5">نام داکتر</th>
                                <th className="py-3 px-2.5">تخصص</th>
                                <th className="py-3 px-2.5">شماره تماس</th>
                                <th className="py-3 px-2.5">ایمیل</th>
                                <th className="py-3 px-2.5 text-center">تاریخ استخدام</th>
                                <th className="py-3 px-2.5 text-center">ساعات کاری</th>
                                <th className="py-3 px-2.5 text-center">تعداد بیماران</th>
                                <th className="py-3 px-2.5 text-center">وضعیت فعالیت</th>
                                <th className="py-3 px-2.5 text-center">عملیات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-xs">
                            {filteredDoctors.length > 0 ? (
                                filteredDoctors.map((doctor, index) => (
                                    <tr
                                        key={doctor.id}
                                        className="hover:bg-slate-50/70 transition-colors"
                                    >
                                        <td className="py-2.5 px-2.5 text-center text-slate-500 font-medium">
                                            {index + 1}
                                        </td>
                                        <td className="py-2.5 px-2.5 font-semibold text-slate-800 whitespace-nowrap">
                                            {doctor.name}
                                        </td>
                                        <td className="py-2.5 px-2.5 text-slate-600 whitespace-nowrap">
                                            {doctor.specialty}
                                        </td>
                                        <td className="py-2.5 px-2.5 text-slate-600 whitespace-nowrap">
                                            <div className="flex items-center gap-1">
                                                <FiPhone className="w-3 h-3 text-blue-500 shrink-0" />
                                                <span dir="ltr">{doctor.phone}</span>
                                            </div>
                                        </td>
                                        <td className="py-2.5 px-2.5 text-slate-600 whitespace-nowrap">
                                            <div className="flex items-center gap-1">
                                                <FiMail className="w-3 h-3 text-blue-500 shrink-0" />
                                                <span>{doctor.email}</span>
                                            </div>
                                        </td>
                                        <td className="py-2.5 px-2.5 text-center text-slate-600 whitespace-nowrap">
                                            {doctor.hireDate}
                                        </td>
                                        <td className="py-2.5 px-2.5 text-center text-slate-600 whitespace-nowrap">
                                            <span dir="ltr">{doctor.workingHours}</span>
                                        </td>
                                        <td className="py-2.5 px-2.5 text-center font-semibold text-slate-700">
                                            {doctor.patientsCount}
                                        </td>
                                        <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                                            <span
                                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${doctor.status === 'فعال'
                                                        ? 'bg-emerald-50 text-emerald-600'
                                                        : 'bg-amber-50 text-amber-600'
                                                    }`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${doctor.status === 'فعال'
                                                            ? 'bg-emerald-500'
                                                            : 'bg-amber-500'
                                                        }`}
                                                ></span>
                                                {doctor.status}
                                            </span>
                                        </td>
                                        <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                                            <div className="flex items-center justify-center gap-1">
                                                <button
                                                    type="button"
                                                    title="مشاهده"
                                                    className="p-1 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                                                >
                                                    <FiEye className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    title="ویرایش"
                                                    className="p-1 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                                                >
                                                    <FiEdit2 className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    title="حذف"
                                                    className="p-1 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                                                >
                                                    <FiTrash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="10" className="py-6 text-center text-slate-400 text-xs">
                                        هیچ داکتری با این مشخصات یافت نشد!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DoctoresList;
