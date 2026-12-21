import React from 'react'
import { LuRefreshCcw } from "react-icons/lu";
import { FaFileAlt } from "react-icons/fa";
import { ImPrinter } from "react-icons/im";
import { FaFileDownload } from "react-icons/fa";
import { LiaSignalSolid } from "react-icons/lia";

const Prescriptioninfo = () => {
  return (

    <div className='w-full flex flex-wrap gap-2 mt-3 mb-10'>
      <div className='w-full md:w-[calc(50%-4px)] lg:w-[25%] p-2 bg-white rounded-lg border-2 border-InfoLight'>
        <div className='w-full flex items-center gap-3'>
          <LuRefreshCcw className='text-[20px] text-Primary-Blue' />
          <h3 className='font-Vazirmatn-Bold text-[16px]'>نسخه های اخیر</h3>
        </div>
        <div className='w-full mt-4 flex justify-end'>
          <div className='w-[95%] flex items-center gap-3'>
            <ul className='w-full border-2 mb-6 border-gray-100 border-l-0'>
              <li className='font-Vazirmatn-Bold text-[12px] border-b-2 p-3 border-gray-100 flex flex-wrap gap-2'>
                <span>اموکسلین</span>
                <span>-</span>
                <span>1404/08/20</span>
              </li>
              <li className='font-Vazirmatn-Bold text-[12px] border-b-2 p-3 border-gray-100 flex flex-wrap gap-2'>
                <span>متفرومین</span>
                <span>-</span>
                <span>1404/08/18</span>
              </li>
              <li className='font-Vazirmatn-Bold text-[12px] border-b-2 p-3 border-gray-100 flex flex-wrap gap-2'>
                <span>ویتامین D</span>
                <span>-</span>
                <span>1404/08/15</span>
              </li>
              <li className='font-Vazirmatn-Bold text-[12px] p-3 flex flex-wrap gap-2'>
                <span>امپروفن</span>
                <span>-</span>
                <span>1404/08/12</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className='w-full md:w-full lg:w-[calc(45%-8px)] p-2 bg-white rounded-lg border-2 border-InfoLight min-w-0'>
        <div className='w-full flex items-center gap-3'>
          <FaFileAlt className='text-[20px] text-Primary-Blue' />
          <h3 className='font-Vazirmatn-Bold text-[16px]'>جزیات نسخه انتخاب شده</h3>
        </div>
        <div className='w-full mt-1 flex'>
          <div className='w-full min-w-0'>
            <table className='w-full flex'>
              <thead className='w-[30%] pr-2'>
                <tr className='w-full font-Vazirmatn-Regular text-[12px] flex flex-wrap'>
                  <th className='w-full border-y border-gray-100 p-1 flex'>شماره نسخه:</th>
                  <th className='w-full border-b border-gray-100 p-1 flex'>بیمار:</th>
                  <th className='w-full border-b border-gray-100 p-1 flex'>داکتر:</th>
                  <th className='w-full border-b border-gray-100 p-1 flex'>تاریخ نسخه:</th>
                  <th className='w-full border-b border-gray-100 p-1 flex'>داروها:</th>
                  <th className='w-full border-b border-gray-100 p-1 flex'>دستور مصرف:</th>
                </tr>
              </thead>
              <tbody className='w-[40%]'>
                <tr className='w-full flex flex-wrap'>
                  <td className='w-full flex'><span className='border-2 font-Vazirmatn-Medium px-2 text-[12px] py-1 w-full border-gray-100 rounded-md wrap-break-word'>- p-2024-0897</span></td>
                  <td className='w-full flex'><span className='border-2 font-Vazirmatn-Medium px-2 text-[12px] border-t-0 py-1 w-full border-gray-100 rounded-md wrap-break-word'>- احمد محمدی</span></td>
                  <td className='w-full flex'><span className='border-2 font-Vazirmatn-Medium px-2 text-[12px] border-t-0 py-1 w-full border-gray-100 rounded-md wrap-break-word'>- داکتر احمد محمدی</span></td>
                  <td className='w-full flex'><span className='border-2 font-Vazirmatn-Medium px-2 text-[12px] border-t-0 py-1 w-full border-gray-100 rounded-md wrap-break-word'>- 1404-8-20</span></td>
                  <td className='w-full flex'><span className='border-2 font-Vazirmatn-Medium px-2 text-[12px] border-t-0 py-1 w-full border-gray-100 rounded-md wrap-break-word'>- اموکسلین+پرستامول</span></td>
                  <td className='w-full flex'><span className='border-2 font-Vazirmatn-Medium px-2 text-[12px] border-t-0 py-1 w-full border-gray-100 rounded-md wrap-break-word'>- روزانه دو بار بعد از غذا</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className='w-full mt-4 flex flex-col sm:flex-row justify-center items-center gap-3'>
          <button className='w-full sm:w-auto px-5 py-2 bg-Primary-Blue rounded-lg flex justify-center items-center gap-2 text-white font-Vazirmatn-Regular text-[12px]'>
            <FaFileDownload className='text-[16px]' /> دانلود PDF
          </button>
          <button className='w-full sm:w-auto px-5 py-2 bg-Primary-Blue rounded-lg flex justify-center items-center gap-2 text-white font-Vazirmatn-Regular text-[12px]'>
            <ImPrinter className='text-[16px]' /> چاپ نسخه
          </button>
        </div>
      </div>

      <div className='w-full md:w-[calc(50%-4px)] lg:w-[calc(28%-4px)] p-2 bg-white rounded-lg border-2 border-InfoLight'>
        <div className='w-full flex items-center gap-3'>
          <LiaSignalSolid className='text-[24px] text-Primary-Blue' />
          <h3 className='font-Vazirmatn-Bold text-[14px]'>آمار نسخه ها</h3>
        </div>
        <div className='w-full h-55 flex items-center p-3'>
          <div className='w-[40%]'>
            <p className='w-full flex items-center gap-2 flex-wrap'>
              <span className='w-3 h-3 bg-Success rounded-full'></span>
              <span className='font-Vazirmatn-Bold text-[12px]'>88%</span>
              <span className='font-Vazirmatn-Bold text-[12px]'>فعال</span>
            </p>
            <p className='w-full flex items-center gap-2 mt-5 flex-wrap'>
              <span className='w-3 h-3 bg-Warning rounded-full'></span>
              <span className='font-Vazirmatn-Bold text-[12px]'>8%</span>
              <span className='font-Vazirmatn-Bold text-[12px]'>منقضی</span>
            </p>
            <p className='w-full flex items-center gap-2 mt-5 flex-wrap'>
              <span className='w-3 h-3 bg-Danger rounded-full'></span>
              <span className='font-Vazirmatn-Bold text-[12px]'>4%</span>
              <span className='font-Vazirmatn-Bold text-[12px]'>لغو شد</span>
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Prescriptioninfo