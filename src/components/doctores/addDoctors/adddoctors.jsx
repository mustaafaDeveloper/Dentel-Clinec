import React, { useState } from 'react';
import {
  FaArrowLeft,
  FaUserPlus,
  FaUsers,
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaStethoscope,
  FaBriefcase,
  FaIdCard,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaUserCheck,
  FaCamera,
  FaCloudUploadAlt,
  FaSave,
  FaSyncAlt,
  FaChevronLeft,
  FaUserMd,
} from 'react-icons/fa';

const Adddoctors = () => {
  const initialFormState = {
    fullName: '',
    phone: '',
    email: '',
    specialty: '',
    licenseNumber: '',
    education: '',
    experience: '',
    address: '',
    username: '',
    isActive: true,
    photo: null,
  };

  const [formData, setFormData] = useState(initialFormState);
  const [photoPreview, setPhotoPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('حجم فایل نباید بیشتر از 2MB باشد.');
        return;
      }
      setFormData((prev) => ({ ...prev, photo: file }));
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setPhotoPreview(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('اطلاعات ثبت شده:', formData);
    alert('اطلاعات داکتر با موفقیت ذخیره شد!');
  };
  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 text-[#1E293B]">
      {/* هدر و مسیر صفحه */}
      <div className="max-w-7xl mx-auto mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <nav className="flex items-center gap-2 text-xs text-[#64748B] mb-3">
            <span className="hover:text-[#2563EB] cursor-pointer">خانه</span>
            <FaChevronLeft className="text-[10px]" />
            <span className="hover:text-[#2563EB] cursor-pointer">داکتران</span>
            <FaChevronLeft className="text-[10px]" />
            <span className="bg-[#DBEAFE] text-[#2563EB] font-semibold px-3 py-1 rounded-full">
              ثبت داکتر جدید
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center text-xl">
              <FaUserPlus />
            </div>
            <h1 className="text-2xl md:text-[28px] font-bold text-[#1E293B]">
              ثبت داکتر جدید
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="self-start sm:self-center flex items-center gap-2 bg-white text-[#2563EB] hover:bg-[#DBEAFE]/50 border border-[#CBD5E1] px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition"
        >
          <span>بازگشت به لیست</span>
          <FaArrowLeft />
        </button>
      </div>

      {/* کارت اصلی فرم */}
      <form
        onSubmit={handleSubmit}
        className="max-w-7xl mx-auto bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-6 md:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            {/* تب اطلاعات عمومی */}
            <div>
              <div className="flex items-center border-b border-[#E2E8F0] mb-6">
                <div className="flex items-center gap-2 bg-[#DBEAFE] text-[#2563EB] px-5 py-2.5 rounded-t-xl font-bold text-sm border-b-2 border-[#2563EB]">
                  <FaUsers className="text-lg" />
                  <span>اطلاعات عمومی</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-[#1E293B] mb-2">
                    <FaUser className="text-[#2563EB]" />
                    <span>
                      نام و نام خانوادگی <span className="text-[#EF4444]">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="نام کامل داکتر را وارد کنید..."
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-[#1E293B] mb-2">
                    <FaPhoneAlt className="text-[#2563EB]" />
                    <span>
                      شماره تماس <span className="text-[#EF4444]">*</span>
                    </span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="شماره تماس داکتر را وارد کنید..."
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:bg-white transition text-right"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-[#1E293B] mb-2">
                    <FaEnvelope className="text-[#2563EB]" />
                    <span>ایمیل</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ایمیل داکتر را وارد کنید..."
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-[#1E293B] mb-2">
                    <FaStethoscope className="text-[#2563EB]" />
                    <span>
                      تخصص <span className="text-[#EF4444]">*</span>
                    </span>
                  </label>
                  <select
                    name="specialty"
                    required
                    value={formData.specialty}
                    onChange={handleChange}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 text-sm text-[#64748B] focus:outline-none focus:border-[#2563EB] focus:bg-white transition"
                  >
                    <option value="">تخصص داکتر را انتخاب کنید...</option>
                    <option value="orthodontics">ارتودنسی</option>
                    <option value="endodontics">عصب‌کشی (اندودانتیکس)</option>
                    <option value="prosthodontics">پروتزهای دندانی</option>
                    <option value="pediatric">دندانپزشکی اطفال</option>
                    <option value="surgery">جراحی فک و صورت</option>
                    <option value="general">دندانپزشک عمومی</option>
                  </select>
                </div>
              </div>
            </div>
            {/* تب اطلاعات تکمیلی */}
            <div>
              <div className="flex items-center border-b border-[#E2E8F0] mb-6">
                <div className="flex items-center gap-2 bg-[#DBEAFE] text-[#2563EB] px-5 py-2.5 rounded-t-xl font-bold text-sm border-b-2 border-[#2563EB]">
                  <FaBriefcase className="text-base" />
                  <span>اطلاعات تکمیلی</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-[#1E293B] mb-2">
                    <FaIdCard className="text-[#2563EB]" />
                    <span>
                      شماره جواز طبابت <span className="text-[#EF4444]">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    name="licenseNumber"
                    required
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    placeholder="شماره جواز طبابت (در صورت نیاز)..."
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-[#1E293B] mb-2">
                    <FaGraduationCap className="text-[#2563EB] text-base" />
                    <span>
                      تحصیلات <span className="text-[#EF4444]">*</span>
                    </span>
                  </label>
                  <select
                    name="education"
                    required
                    value={formData.education}
                    onChange={handleChange}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 text-sm text-[#64748B] focus:outline-none focus:border-[#2563EB] focus:bg-white transition"
                  >
                    <option value="">مقطع تحصیلی را انتخاب کنید...</option>
                    <option value="md">دکترای حرفه‌ای (MD / DDS)</option>
                    <option value="specialist">تخصص</option>
                    <option value="fellowship">فوق تخصص / فلوشیپ</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-[#1E293B] mb-2">
                    <FaBriefcase className="text-[#2563EB]" />
                    <span>
                      تجربه کاری <span className="text-[#EF4444]">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    name="experience"
                    required
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="مثلاً: 5 سال ..."
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-[#1E293B] mb-2">
                    <FaMapMarkerAlt className="text-[#2563EB]" />
                    <span>
                      آدرس <span className="text-[#EF4444]">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="آدرس داکتر را وارد کنید..."
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:bg-white transition"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-[#1E293B] mb-2">
                    <FaUser className="text-[#2563EB]" />
                    <span>حساب کاربری سیستم</span>
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="نام کاربری برای ورود به سیستم..."
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:bg-white transition"
                  />
                </div>

                <div className="flex items-end">
                  <div className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
                      <FaUserCheck className="text-[#2563EB] text-lg" />
                      <span>وضعیت فعالیت:</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${
                          formData.isActive
                            ? 'bg-[#DCFCE7] text-[#10B981]'
                            : 'bg-[#E2E8F0] text-[#64748B]'
                        }`}
                      >
                        {formData.isActive ? 'فعال' : 'غیرفعال'}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            isActive: !prev.isActive,
                          }))
                        }
                        className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
                          formData.isActive ? 'bg-[#2563EB]' : 'bg-[#CBD5E1]'
                        }`}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                            formData.isActive ? '-translate-x-6' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ستون چپ: باکس آپلود عکس داکتر */}
          <div className="lg:col-span-4">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col items-center justify-between h-full">
              <div className="flex items-center gap-2 text-base font-bold text-[#1E293B] mb-4">
                <FaCamera className="text-[#2563EB] text-lg" />
                <span>عکس داکتر</span>
              </div>

              {/* کادر نمایش عکس داکتر */}
              <div className="w-36 h-40 rounded-2xl overflow-hidden bg-gradient-to-b from-[#DBEAFE] to-[#EFF6FF] border border-[#CBD5E1] shadow-sm mb-6 flex items-center justify-center">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="عکس داکتر"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#2563EB]">
                    <FaUserMd className="text-6xl mb-2 opacity-90" />
                    <span className="text-[11px] font-medium text-[#64748B]">
                      بدون تصویر
                    </span>
                  </div>
                )}
              </div>

              {/* باکس انتخاب فایل */}
              <label className="w-full cursor-pointer border-2 border-dashed border-[#3B82F6]/40 hover:border-[#2563EB] bg-white hover:bg-[#DBEAFE]/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center transition">
                <FaCloudUploadAlt className="text-3xl text-[#2563EB] mb-2" />
                <span className="text-xs font-bold text-[#1E293B] mb-1">
                  عکس را اینجا بکشید یا انتخاب کنید
                </span>
                <span className="text-[11px] text-[#64748B]">
                  (حداکثر 2MB)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* دکمه‌های پایین فرم */}
        <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm px-7 py-3 rounded-xl shadow-md shadow-[#2563EB]/20 transition"
          >
            <FaSave className="text-base" />
            <span>ذخیره اطلاعات</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#2563EB] border border-[#CBD5E1] font-bold text-sm px-7 py-3 rounded-xl transition"
          >
            <FaSyncAlt />
            <span>بازنشانی فرم</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default Adddoctors;
