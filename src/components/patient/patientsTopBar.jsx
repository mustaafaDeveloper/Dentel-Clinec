import React from 'react'
import { FaUserPlus } from 'react-icons/fa';
import { FaSackDollar } from 'react-icons/fa6';
import { FcMoneyTransfer } from 'react-icons/fc';
import { FiUsers } from 'react-icons/fi';
import { LuMoveUp } from 'react-icons/lu';
import { Link } from 'react-router-dom';

const PatientsTopBar = () => {
  return (
    <section dir="rtl" className="w-full bg-slate-50 p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-600">
            <FiUsers />
          </div>
          <div>
            <h1 className="text-xl font-Vazirmatn-Black text-slate-800"> مدیریت بیماران</h1>
            <p className="text-xs sm:text-sm font-Vazirmatn-Regular text-slate-500 mt-1"> مشاهده و مدیریت اطلاعات بیماران کلینیک </p>
          </div>
        </div>
        <Link to='/patients/create' className="flex items-center gap-2 bg-Primary-Blue text-white font-medium text-sm px-5 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer">
          <span className="text-lg leading-none">+</span>
          <span>ثبت بیمار جدید</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="bg-orange-50/90 rounded-2xl p-5 flex items-center justify-between">
          <div className="flex flex-col items-start">
            <span className="text-2xl font-Vazirmatn-Black text-slate-900"> 218 </span>
            <span className="text-sm font-Vazirmatn-Regular text-slate-600 mt-1"> بیماران جدید</span>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold mt-2">
              <LuMoveUp />
              <span>+10%</span>
            </div>
          </div>
          <div className="text-orange-500 text-3xl">
            <FaUserPlus />
          </div>
        </div>

        <div className="bg-blue-50/90 rounded-2xl p-5 flex items-center justify-between">
          <div className="flex flex-col items-start">
            <span className="text-2xl font-Vazirmatn-Black text-slate-900"> 1,248 </span>
            <span className="text-sm font-Vazirmatn-Regular text-slate-600 mt-1">مجموعه بیماران</span>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold mt-2">
              <LuMoveUp />
              <span>+12%</span>
            </div>
          </div>

          <div className="text-Primary-Blue text-3xl">
            <FaUserPlus />
          </div>
        </div>

        <div className="bg-green-100 rounded-2xl p-5 flex items-center justify-between">
          <div className="flex flex-col items-start">
            <span className="text-2xl font-Vazirmatn-Black text-slate-900"> 245 </span>
            <span className="text-sm font-Vazirmatn-Regular text-slate-600 mt-1">مراجعه امروز</span>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold mt-2">
              <LuMoveUp />
              <span>+8%</span>
            </div>
          </div>

          <div className="text-green-400 text-3xl">
            <FaUserPlus />
          </div>
        </div>

        <div className="bg-purple-100 rounded-2xl p-5 flex items-center justify-between">
          <div className="flex flex-col items-start">
            <span className="text-2xl font-Vazirmatn-Black text-slate-900"> 12,500 $ </span>
            <span className="text-sm font-Vazirmatn-Regular text-slate-600 mt-1">بدهکاری بیماران</span>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold mt-2">
              <FaSackDollar />
              <span>+5%</span>
            </div>
          </div>

          <div className="text-purple-400 text-3xl">
            <FcMoneyTransfer />
          </div>
        </div>
      </div>


    </section>
  )
}

export default PatientsTopBar
