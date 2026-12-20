import React from 'react'

import {
  FaPrint,
  FaPen,
  FaEye,
  FaAngleDoubleRight,
  FaAngleDoubleLeft,
} from 'react-icons/fa';

const LabOrdersTable = () => {
  return (
    <div>
      <div className="w-full mx-auto font-Vazirmatn-Regular bg-White border border-Gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1100px] whitespace-nowrap text-center border-collapse">
            <thead>
              <tr className="bg-Light-Blue/50 border-b border-Gray-200 text-DarkText font-Vazirmatn-Bold text-xs">
                <th className="py-3 px-3">شماره سفارش</th>
                <th className="py-3 px-3">بیمار</th>
                <th className="py-3 px-3">داکتر</th>
                <th className="py-3 px-3">نوع سفارش</th>
                <th className="py-3 px-3">دندان مربوطه</th>
                <th className="py-3 px-3">لابراتوار</th>
                <th className="py-3 px-3">تاریخ ارسال</th>
                <th className="py-3 px-3">تاریخ تحویل مورد انتظار</th>
                <th className="py-3 px-3">وضعیت</th>
                <th className="py-3 px-3">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-Gray-200 text-xs text-Gray-700">

              {/* ردیف ۱ */}
              <tr className="hover:bg-Gray-50 transition">
                <td dir="ltr" className="py-2.5 px-3 font-Vazirmatn-Bold text-DarkText">
                  LAB-00125
                </td>
                <td className="py-2.5 px-3 font-Vazirmatn-Medium text-Gray-800">
                  محمد احمدی
                </td>
                <td className="py-2.5 px-3">دکتر کریمی</td>
                <td className="py-2.5 px-3">روکش دندان</td>
                <td className="py-2.5 px-3 font-Vazirmatn-Medium">۲۶</td>
                <td className="py-2.5 px-3">لابراتوار زرین</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۲/۱۰</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۲/۲۰</td>
                <td className="py-2.5 px-3">
                  <span className="inline-block bg-SuccessLight text-Success font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                    تکمیل‌شده
                  </span>
                </td>
                <td className="py-2.5 px-3">
                  <div className="flex items-center justify-center gap-3 text-Primary-Blue text-sm">
                    <button type="button" title="چاپ" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPrint />
                    </button>
                    <button type="button" title="ویرایش" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPen />
                    </button>
                    <button type="button" title="مشاهده" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaEye />
                    </button>
                  </div>
                </td>
              </tr>

              {/* ردیف ۲ */}
              <tr className="hover:bg-Gray-50 transition">
                <td dir="ltr" className="py-2.5 px-3 font-Vazirmatn-Bold text-DarkText">
                  LAB-00124
                </td>
                <td className="py-2.5 px-3 font-Vazirmatn-Medium text-Gray-800">
                  فاطمه رضایی
                </td>
                <td className="py-2.5 px-3">دکتر احمدی</td>
                <td className="py-2.5 px-3">دندان مصنوعی</td>
                <td className="py-2.5 px-3">—</td>
                <td className="py-2.5 px-3">لابراتوار سلامت</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۲/۰۸</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۲/۱۸</td>
                <td className="py-2.5 px-3">
                  <span className="inline-block bg-InfoLight text-Primary-Blue font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                    در حال انجام
                  </span>
                </td>
                <td className="py-2.5 px-3">
                  <div className="flex items-center justify-center gap-3 text-Primary-Blue text-sm">
                    <button type="button" title="چاپ" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPrint />
                    </button>
                    <button type="button" title="ویرایش" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPen />
                    </button>
                    <button type="button" title="مشاهده" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaEye />
                    </button>
                  </div>
                </td>
              </tr>

              {/* ردیف ۳ */}
              <tr className="hover:bg-Gray-50 transition">
                <td dir="ltr" className="py-2.5 px-3 font-Vazirmatn-Bold text-DarkText">
                  LAB-00123
                </td>
                <td className="py-2.5 px-3 font-Vazirmatn-Medium text-Gray-800">
                  علی محمدی
                </td>
                <td className="py-2.5 px-3">دکتر کریمی</td>
                <td className="py-2.5 px-3">پروتز ثابت</td>
                <td className="py-2.5 px-3 font-Vazirmatn-Medium">۱۶, ۱۷</td>
                <td className="py-2.5 px-3">لابراتوار پیشرفته</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۲/۰۵</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۲/۱۵</td>
                <td className="py-2.5 px-3">
                  <span className="inline-block bg-WarningLight text-Warning font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                    در انتظار تحویل
                  </span>
                </td>
                <td className="py-2.5 px-3">
                  <div className="flex items-center justify-center gap-3 text-Primary-Blue text-sm">
                    <button type="button" title="چاپ" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPrint />
                    </button>
                    <button type="button" title="ویرایش" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPen />
                    </button>
                    <button type="button" title="مشاهده" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaEye />
                    </button>
                  </div>
                </td>
              </tr>

              {/* ردیف ۴ */}
              <tr className="hover:bg-Gray-50 transition">
                <td dir="ltr" className="py-2.5 px-3 font-Vazirmatn-Bold text-DarkText">
                  LAB-00122
                </td>
                <td className="py-2.5 px-3 font-Vazirmatn-Medium text-Gray-800">
                  زهرا حسینی
                </td>
                <td className="py-2.5 px-3">دکتر احمدی</td>
                <td className="py-2.5 px-3">ونیر زیبایی</td>
                <td className="py-2.5 px-3 font-Vazirmatn-Medium">۱۲</td>
                <td className="py-2.5 px-3">لابراتوار زرین</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۲/۰۳</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۲/۱۲</td>
                <td className="py-2.5 px-3">
                  <span className="inline-block bg-SuccessLight text-Success font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                    تکمیل‌شده
                  </span>
                </td>
                <td className="py-2.5 px-3">
                  <div className="flex items-center justify-center gap-3 text-Primary-Blue text-sm">
                    <button type="button" title="چاپ" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPrint />
                    </button>
                    <button type="button" title="ویرایش" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPen />
                    </button>
                    <button type="button" title="مشاهده" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaEye />
                    </button>
                  </div>
                </td>
              </tr>

              {/* ردیف ۵ */}
              <tr className="hover:bg-Gray-50 transition">
                <td dir="ltr" className="py-2.5 px-3 font-Vazirmatn-Bold text-DarkText">
                  LAB-00121
                </td>
                <td className="py-2.5 px-3 font-Vazirmatn-Medium text-Gray-800">
                  رضا محمدی
                </td>
                <td className="py-2.5 px-3">دکتر کریمی</td>
                <td className="py-2.5 px-3">روکش دندان</td>
                <td className="py-2.5 px-3 font-Vazirmatn-Medium">۲۴</td>
                <td className="py-2.5 px-3">لابراتوار سلامت</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۱/۳۰</td>
                <td className="py-2.5 px-3">۱۴۰۴/۰۲/۰۹</td>
                <td className="py-2.5 px-3">
                  <span className="inline-block bg-DangerLight text-Danger font-Vazirmatn-Bold px-3.5 py-1 rounded-full">
                    لغوشده
                  </span>
                </td>
                <td className="py-2.5 px-3">
                  <div className="flex items-center justify-center gap-3 text-Primary-Blue text-sm">
                    <button type="button" title="چاپ" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPrint />
                    </button>
                    <button type="button" title="ویرایش" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaPen />
                    </button>
                    <button type="button" title="مشاهده" className="hover:text-Secondary-Blue cursor-pointer">
                      <FaEye />
                    </button>
                  </div>
                </td>
              </tr>

            </tbody>
          </table>
        </div>
        <div className="w-full flex flex-wrap items-center justify-between gap-4 py-3 px-4">
          <div className="flex items-center gap-2 font-Vazirmatn-Medium text-DarkText text-[14px]">
            <span>نمایش نوبت ها از</span>
            <span className="font-Vazirmatn-SemiBold">۱ الی ۱۵</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button className="flex items-center justify-center bg-InfoLight border-2 border-Light-Blue text-[16px] p-1.5 text-Secondary-Blue rounded-[10px] hover:bg-Light-Blue/30 transition cursor-pointer">
              <FaAngleDoubleRight />
            </button>

            <button className="bg-Secondary-Blue border-2 border-Secondary-Blue text-[14px] px-3 py-0.5 font-Vazirmatn-Medium text-Gray-50 rounded-[10px] cursor-pointer">
              1
            </button>
            <button className="bg-InfoLight border-2 border-Light-Blue text-[14px] px-3 py-0.5 font-Vazirmatn-Medium text-DarkText rounded-[10px] hover:bg-Light-Blue/30 transition cursor-pointer">
              2
            </button>
            <button className="bg-InfoLight border-2 border-Light-Blue text-[14px] px-3 py-0.5 font-Vazirmatn-Medium text-DarkText rounded-[10px] hover:bg-Light-Blue/30 transition cursor-pointer">
              3
            </button>

            <button className="flex items-center justify-center bg-InfoLight border-2 border-Light-Blue text-[16px] p-1.5 text-Secondary-Blue rounded-[10px] hover:bg-Light-Blue/30 transition cursor-pointer">
              <FaAngleDoubleLeft />
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default LabOrdersTable