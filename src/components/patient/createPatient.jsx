import React from 'react';
import { Link } from 'react-router-dom';
import { IoIosHome } from "react-icons/io";
import { MdKeyboardArrowRight, MdOutlineBloodtype } from "react-icons/md";
import { FaCirclePlus, FaHeartPulse, FaPrescriptionBottle, FaUserDoctor } from "react-icons/fa6";
import { FaCamera, FaUser, FaCalendarAlt, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaBriefcase, FaChevronDown, FaRegSave } from "react-icons/fa";
import { RiCapsuleFill, RiNewspaperLine } from "react-icons/ri";
import { IoAmericanFootballOutline, IoNewspaperOutline } from 'react-icons/io5';
import { ImScissors } from 'react-icons/im';
import { LuHandHeart, LuUsers } from 'react-icons/lu';
import { HiOutlineRefresh } from 'react-icons/hi';

const CreatePatient = () => {
    return (
        <form className='w-full flex flex-col gap-4' dir='rtl'>

            <section className='w-full p-4 bg-white rounded-2xl border border-gray-200 flex flex-col gap-6'>
                <div className='w-fit h-10 bg-blue-50 rounded-2xl flex gap-2 items-center px-3 py-1'>
                    <IoIosHome className='text-2xl text-blue-600' />
                    <Link to='/patients' className='px-3 h-7 flex items-center gap-1 bg-white text-gray-800 text-[14px] rounded-xl'>
                        <MdKeyboardArrowRight className='text-gray-500' /> بیماران
                    </Link>
                    <span className='text-[14px] text-gray-800 flex items-center gap-1 pl-1'>
                        <MdKeyboardArrowRight className='text-gray-500' /> ثبت بیمار جدید
                    </span>
                </div>
                <section className='w-full flex flex-col lg:flex-row gap-6 items-start'>
                    <div className="w-full flex-1 bg-white rounded-xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                            <div className="flex flex-col justify-end">
                                <h3 className="text-lg font-Vazirmatn-SemiBold text-gray-800 mb-3">الف) اطلاعات شخصی</h3>
                                <input type="text" placeholder="نام بیمار را وارد کنید" className="w-full h-11 px-4 border border-gray-200 font-Vazirmatn-Regular rounded-xl md:text-[12px] text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col justify-end">
                                <label htmlFor="lastName" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2">
                                    نام خانوادگی
                                </label>
                                <input type="text" id="lastName" placeholder="نام خانوادگی را وارد کنید" className="w-full md:text-[12px] font-Vazirmatn-Regular h-11 px-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col justify-end">
                                <label htmlFor="fatherName" className="text-sm text-gray-700 mb-2 md:text-12 font-Vazirmatn-Light">
                                    نام پدر <span className="text-gray-600">(اختیاری)</span>
                                </label>
                                <input type="text" id="fatherName" placeholder="نام پدر را وارد کنید" className="w-full md:text-[12px] font-Vazirmatn-Regular h-11 px-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="gender" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2">
                                    جنسیت
                                </label>
                                <div className="relative flex items-center">
                                    <FaUser className="absolute right-3.5 text-blue-500 pointer-events-none" />
                                    <select id="gender" defaultValue="" className="md:text-[12px] w-full h-11 font-Vazirmatn-Regular pr-10 pl-10 border border-gray-200 rounded-xl text-sm text-gray-500 bg-white appearance-none focus:outline-none focus:border-blue-500">
                                        <option value="" disabled>انتخاب جنسیت</option>
                                        <option value="male">مرد</option>
                                        <option value="female">زن</option>
                                    </select>
                                    <FaChevronDown className="absolute left-3.5 text-gray-500 text-xs pointer-events-none" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="birthDate" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2">
                                    تاریخ تولد
                                </label>
                                <div className="relative flex items-center">
                                    <FaCalendarAlt className="absolute right-3.5 text-blue-500 pointer-events-none" />
                                    <input type="text" id="birthDate" placeholder="تاریخ تولد " className="md:text-[12px] w-full font-Vazirmatn-Regular h-11 pr-10 pl-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="secondaryPhone" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2">
                                    شماره تماس اصلی
                                </label>
                                <div className="relative flex items-center">
                                    <FaPhoneAlt className="absolute right-3.5 text-blue-500 pointer-events-none" />
                                    <input type="texl" id="secondaryPhone" placeholder="شماره تماس اصلی " className="md:text-[12px] w-full font-Vazirmatn-Regular h-11 pr-10 pl-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="secondaryPhone" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2">
                                    شماره تماس دوم
                                </label>
                                <div className="relative flex items-center">
                                    <FaPhoneAlt className="absolute right-3.5 text-blue-500 pointer-events-none" />
                                    <input type="texl" id="secondaryPhone" placeholder="شماره تماس دوم " className="md:text-[12px] w-full font-Vazirmatn-Regular h-11 pr-10 pl-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="email" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2">
                                    ایمیل <span className="text-gray-600 font-normal">(اختیاری)</span>
                                </label>
                                <div className="relative flex items-center">
                                    <FaEnvelope className="absolute right-3.5 text-blue-500 pointer-events-none" />
                                    <input type="email" id="email" placeholder="ایمیل را وارد کنید" className="md:text-[12px] w-full font-Vazirmatn-Regular h-11 pr-10 pl-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="address" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2">
                                    آدرس
                                </label>
                                <div className="relative flex items-center">
                                    <FaMapMarkerAlt className="absolute right-3.5 text-blue-500 pointer-events-none" />
                                    <input type="text" id="address" placeholder="آدرس کامل " className="md:text-[12px] w-full font-Vazirmatn-Regular h-11 pr-10 pl-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="job" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2">
                                    شغل <span className="text-gray-600 font-normal">(اختیاری)</span>
                                </label>
                                <div className="relative flex items-center">
                                    <FaBriefcase className="absolute right-3.5 text-blue-500 pointer-events-none" />
                                    <input type="text" id="job" placeholder="شغل بیمار " className="md:text-[12px] w-full font-Vazirmatn-Regular h-11 pr-10 pl-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                                </div>
                            </div>

                        </div>
                    </div>
                    <div className='w-full lg:w-64 shrink-0 flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50 gap-3'>
                        <label htmlFor="patientImage" className='relative cursor-pointer group'>
                            <div className='w-28 h-28 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500 group-hover:bg-blue-100 transition-colors'>
                                <FaCamera className='text-3xl' />
                            </div>
                            <span className='absolute bottom-1 right-1 bg-white rounded-full p-0.5 text-blue-600 shadow-sm'>
                                <FaCirclePlus className='text-xl' />
                            </span>
                            <input type="file" id="patientImage" accept="image/png, image/jpeg" className="hidden" />
                        </label>
                        <div className='text-center'>
                            <p className='text-sm font-bold text-gray-800'>انتخاب عکس بیمار</p>
                            <p className='text-xs text-gray-500 mt-1'>فرمت: PNG , JPG</p>
                            <p className='text-xs text-gray-500'>حداکثر حجم: 2 MB</p>
                        </div>
                    </div>
                </section>
            </section>

            <section className='w-full p-4 bg-white rounded-2xl border border-gray-200 flex flex-col gap-6 mt-5'>
                <div className="w-full flex-1 bg-white rounded-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                        <div className="flex flex-col">
                            <h3 className="text-lg font-Vazirmatn-SemiBold text-gray-800 mb-3">ب) اطلاعات پزشکی</h3>
                            <div className="relative flex items-center">
                                <MdOutlineBloodtype className="absolute right-3.5 text-blue-500 pointer-events-none" />
                                <select defaultValue="" className="font-Vazirmatn-Regular w-full h-11 pr-10 pl-10 border border-gray-200 rounded-xl text-sm text-gray-500 bg-white appearance-none focus:outline-none focus:border-blue-500">
                                    <option value="" disabled>انتخاب گروپ خون</option>
                                    <option value="">+A</option>
                                    <option value="">-A</option>
                                    <option value="">+B</option>
                                    <option value="">-B</option>
                                    <option value="">+O</option>
                                    <option value="">-O</option>
                                    <option value="">OH</option>
                                </select>
                                <FaChevronDown className="absolute left-3.5 text-gray-500 text-xs pointer-events-none" />
                            </div>
                        </div>
                        <div className="flex flex-col justify-end">
                            <label htmlFor="allergy" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex">
                                <RiCapsuleFill className='mt-1 ml-2' /> حساسیت هایی دارویی<span className="text-red-500">*</span>
                            </label>
                            <input type="text" id="allergy" placeholder="مثلاٌ پننسسلین ...." className="font-Vazirmatn-Regular w-full h-11 px-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />

                        </div>
                        <div className="flex flex-col justify-end">
                            <label htmlFor="sickness" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex">
                                <FaUserDoctor className='mt-1 ml-2' /> بیماری های زمینه ای<span className="text-gray-600 font-normal">(اختیاری)</span>
                            </label>
                            <input type="text" id="sickness" placeholder="مثلاٌ دیابت, آسم و ..." className="font-Vazirmatn-Regular w-full h-11 px-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="heartSickness" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex">
                                <FaHeartPulse className='mt-1 ml-2' /> سابقه بیماری قلبی
                            </label>
                            <div className="relative flex items-center ">
                                <select
                                    id="heartSickness"
                                    defaultValue=""
                                    className="font-Vazirmatn-Regular w-full h-11 pr-2 pl-10 border border-gray-200 rounded-xl text-sm text-gray-500 bg-white appearance-none focus:outline-none focus:border-blue-500"
                                >
                                    <option value="" disabled>انتخاب کنید</option>
                                    <option value="none">ندارد (سالم)</option>
                                    <option value="coronary_artery_disease">بیماری عروق کرونر (گرفتگی رگ‌ها)</option>
                                    <option value="myocardial_infarction">سابقه حمله یا سکته قلبی</option>
                                    <option value="arrhythmia">آریتمی (اختلال ریتم و تپش قلب)</option>
                                    <option value="heart_failure">نارسایی قلبی</option>
                                    <option value="valvular_heart_disease">بیماری‌های دریچه‌ای قلب</option>
                                    <option value="cardiomyopathy">کاردیومیوپاتی (بیماری عضله قلب)</option>
                                    <option value="congenital_heart_defect">نقص مادرزادی قلب</option>
                                    <option value="inflammatory_heart_disease">بیماری‌های التهابی و عفونی قلب</option>
                                    <option value="hypertension">فشار خون بالا</option>
                                    <option value="other">سایر موارد</option>
                                </select>
                                <FaChevronDown className="absolute left-3.5 text-gray-500 text-xs pointer-events-none" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="diabetesHistory" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex items-center gap-2">
                                <LuHandHeart />
                                سابقه بیماری دیابت <span className="text-red-500">*</span>
                            </label>
                            <div className="relative flex items-center">
                                <select
                                    id="diabetesHistory"
                                    defaultValue=""
                                    className="font-Vazirmatn-Regular w-full h-11 pr-2 pl-10 border border-gray-200 rounded-xl text-sm text-gray-500 bg-white appearance-none focus:outline-none focus:border-blue-500"
                                >
                                    <option value="" disabled>انتخاب کنید</option>
                                    <option value="none">ندارد (سالم)</option>
                                    <option value="prediabetes">پیش‌دیابت (قند خون لب مرز)</option>
                                    <option value="type_1">دیابت نوع ۱ (وابسته به انسولین)</option>
                                    <option value="type_2">دیابت نوع ۲ (غیروابسته به انسولین)</option>
                                    <option value="gestational">دیابت بارداری</option>
                                    <option value="lada">دیابت خودایمنی نهفته در بزرگسالان (LADA)</option>
                                    <option value="mody">دیابت تک‌ژنی (MODY)</option>
                                    <option value="secondary_diabetes">دیابت ثانویه (ناشی از دارو یا بیماری دیگر)</option>
                                    <option value="diabetes_insipidus">دیابت بی‌مزه</option>
                                    <option value="other">سایر موارد</option>
                                </select>
                                <FaChevronDown className="absolute left-3.5 text-gray-500 text-xs pointer-events-none" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="bloodPressureHistory" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex gap-2 items-center">
                                <IoAmericanFootballOutline />
                                سابقه بیماری فشار خون <span className="text-red-500">*</span>
                            </label>
                            <div className="relative flex items-center">
                                <select
                                    id="bloodPressureHistory"
                                    defaultValue=""
                                    className="font-Vazirmatn-Regular w-full h-11 pr-2 pl-10 border border-gray-200 rounded-xl text-sm text-gray-500 bg-white appearance-none focus:outline-none focus:border-blue-500"
                                >
                                    <option value="" disabled>انتخاب کنید</option>
                                    <option value="none">ندارد (نرمال)</option>
                                    <option value="prehypertension">پیش‌فشار خون (لب مرز)</option>
                                    <option value="primary_hypertension">فشار خون بالای اولیه (اساسی)</option>
                                    <option value="secondary_hypertension">فشار خون بالای ثانویه (ناشی از بیماری دیگر)</option>
                                    <option value="gestational_hypertension">فشار خون بارداری (پره اکلامپسی)</option>
                                    <option value="resistant_hypertension">فشار خون مقاوم به درمان</option>
                                    <option value="hypotension">فشار خون پایین (هیپوتانسیون)</option>
                                    <option value="orthostatic_hypotension">افت فشار خون وضعیتی (هنگام بلند شدن)</option>
                                    <option value="other">سایر موارد</option>
                                </select>
                                <FaChevronDown className="absolute left-3.5 text-gray-500 text-xs pointer-events-none" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="surgeryHistory" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex gap-2 items-center">
                                <ImScissors />
                                سابقه جراحی <span className="text-red-500">*</span>
                            </label>
                            <div className="relative flex items-center">
                                <select
                                    id="surgeryHistory"
                                    defaultValue=""
                                    className="font-Vazirmatn-Regular w-full h-11 pr-2 pl-10 border border-gray-200 rounded-xl text-sm text-gray-500 bg-white appearance-none focus:outline-none focus:border-blue-500"
                                >
                                    <option value="" disabled>انتخاب کنید</option>
                                    <option value="yes">دارد</option>
                                    <option value="no">ندارد</option>
                                </select>
                                <FaChevronDown className="absolute left-3.5 text-gray-500 text-xs pointer-events-none" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="tablate" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex gap-2 items-center">
                                <FaPrescriptionBottle />
                                دارو های مصرفی
                            </label>
                            <div className="relative flex items-center">
                                <input type="text" id="tablate" placeholder="نام دارو را مصرف کنید" className="font-Vazirmatn-Regular w-full h-11 pr-2 pl-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="address" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex gap-2 items-center">
                                <IoNewspaperOutline />
                                توضیحات پزشکی
                            </label>
                            <div className="relative flex items-center">
                                <textarea type="text" id="address" placeholder="توضیحات پزشکی را بنویسید" className="font-Vazirmatn-Regular w-full h-11 pr-2 pt-2 pl-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className='w-full p-4 bg-white rounded-2xl border border-gray-200 flex flex-col gap-6 mt-5'>
                <div className="w-full flex-1 bg-white rounded-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">

                        <div className="flex flex-col justify-end">
                            <h3 className="text-lg font-Vazirmatn-SemiBold text-gray-800 mb-3">ج) اطلاعات تکمیلی</h3>
                            <input type="text" placeholder="P-000123" className="w-full h-11 px-4 border font-Vazirmatn-Regular  border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="address" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex gap-2 items-center">
                                <LuUsers />
                                شخص تماس اضطراری
                            </label>
                            <div className="relative flex items-center">
                                <input type="text" id="address" placeholder="نام شماره تماس" className="font-Vazirmatn-Regular  w-full h-11 pr-2 pl-4 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="address" className="text-sm font-Vazirmatn-Light text-gray-700 mb-2 flex gap-2 items-center">
                                <RiNewspaperLine />
                                توضیحات
                            </label>
                            <div className="relative flex items-center">
                                <textarea type="text" id="address" placeholder="هر گونه توضیحات اصافی را وارد کنید" className="font-Vazirmatn-Regular pt-2 w-full h-11 pr-2 pl-4 border border-gray-200 rounded-xl sm:text-[12px] md:text-[14px] lg:text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500" />
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <div className="flex items-center justify-end gap-3 mt-6">
                <button type="button" className="flex items-center font-Vazirmatn-Medium  justify-center gap-2 px-5 py-2.5 bg-white text-slate-600 border border-slate-200 rounded-xl font-medium text-sm shadow-xs hover:bg-slate-50 transition-colors cursor-pointer">
                    <HiOutlineRefresh />
                    <span>بازنشانی فرم</span>
                </button>

                <button type="submit" className="flex items-center font-Vazirmatn-Medium justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium text-sm shadow-sm hover:bg-blue-700 transition-colors cursor-pointer">
                    <FaRegSave />
                    <span>ذخیره اطلاعات</span>
                </button>
            </div>

        </form>
    );
};

export default CreatePatient;
