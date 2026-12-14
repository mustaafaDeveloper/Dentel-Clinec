import React from 'react';
import { FaLocationDot, FaPhone, FaRegCalendarCheck, FaUserGroup, FaWallet } from 'react-icons/fa6';
import userPhoto from '../../../assets/imges/patient/male user.jpg';

const PatientDetailHeader = ({ item }) => {
    if (!item) return null;

    return (
        <section className='w-full p-2' dir='rtl'>
            <div className='w-full bg-white rounded-3xl p-3 shadow-xs border border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch'>
                
                <div className='lg:col-span-5 bg-[#F8FAFC] rounded-2xl p-3 flex items-center gap-3.5 border border-slate-100'>
                    <div className='relative w-24 h-24 sm:w-28 sm:h-28 shrink-0'>
                        <img
                            className='w-full h-full rounded-2xl object-cover border border-slate-200 shadow-xs'
                            src={userPhoto}
                            alt={item.CompleteName}
                        />
                    </div>

                    <div className='flex-1 flex flex-col justify-between gap-2'>
                        <div className='flex items-center justify-between gap-2 flex-wrap'>
                            <h1 className='font-Vazirmatn-Black text-lg sm:text-xl text-slate-800'>
                                {item.CompleteName}
                            </h1>
                            <span
                                className={`px-3.5 py-0.5 rounded-full text-xs font-Vazirmatn-Bold text-white ${
                                    item.isActive ? 'bg-[#007BFF]' : 'bg-slate-400'
                                }`}
                            >
                                {item.state}
                            </span>
                        </div>

                        <p className='font-Vazirmatn-Medium text-xs sm:text-sm text-slate-500'>
                            شماره پرونده: <span className='font-Vazirmatn-Bold text-slate-700'>{item.PrivateNumber}</span>
                        </p>

                        <div className='flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-600 font-Vazirmatn-Medium'>
                            <div className='flex items-center gap-1.5'>
                                <span className='w-6 h-6 rounded-full bg-blue-100 text-[#007BFF] flex items-center justify-center'>
                                    <FaPhone className='text-[10px]' />
                                </span>
                                <span dir='ltr'>{item.PhoneNumber}</span>
                            </div>

                            <div className='flex items-center gap-1.5'>
                                <span className='w-6 h-6 rounded-full bg-blue-100 text-[#007BFF] flex items-center justify-center'>
                                    <FaLocationDot className='text-[11px]' />
                                </span>
                                <span>{item.Address || 'کابل، افغانستان'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5'>
                    <div className='bg-[#EBF4FF] rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-center'>
                        <div className='w-11 h-11 rounded-xl bg-white/80 text-[#007BFF] flex items-center justify-center text-xl shadow-2xs'>
                            <FaUserGroup />
                        </div>
                        <span className='font-Vazirmatn-Medium text-xs sm:text-sm text-slate-600'>تعداد مراجعات</span>
                        <span className='font-Vazirmatn-Black text-xl sm:text-2xl text-slate-800'>{item.visitTimes}</span>
                    </div>

                    <div className='bg-[#E6F9F0] rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-center'>
                        <div className='w-11 h-11 rounded-xl bg-white/80 text-[#10B981] flex items-center justify-center text-xl shadow-2xs'>
                            <FaRegCalendarCheck />
                        </div>
                        <span className='font-Vazirmatn-Medium text-xs sm:text-sm text-slate-600'>آخرین مراجعه</span>
                        <span className='font-Vazirmatn-Black text-lg sm:text-xl text-slate-800'>{item.LastVisit}</span>
                    </div>

                    <div className='bg-[#F2ECFF] rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-center'>
                        <div className='w-11 h-11 rounded-xl bg-white/80 text-[#6366F1] flex items-center justify-center text-xl shadow-2xs'>
                            <FaWallet />
                        </div>
                        <span className='font-Vazirmatn-Medium text-xs sm:text-sm text-slate-600'>بدهکاری</span>
                        <span className='font-Vazirmatn-Black text-lg sm:text-xl text-slate-800' dir='ltr'>
                            {item.Debt}
                        </span>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default PatientDetailHeader;
