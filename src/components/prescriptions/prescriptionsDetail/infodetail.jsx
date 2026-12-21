import { BiCheckCircle } from "react-icons/bi";
import { CiStethoscope } from "react-icons/ci";
import { FaCalendarAlt, FaUserFriends } from "react-icons/fa";

const Infodetail = () => {
  const doctor = {
    name: "دکتر احمد محمدی",
    specialty: "دندان‌پزشکی عمومی",
    phone: "0701 234 567",
    image: "/doctor.jpg",
  };

  const patient = {
    name: "احمد محمدی",
    phone: "0789 987 654",
    address: "کابل، افغانستان",
    image: "/patient.jpg",
  };

  const date = {
    persian: "1404/08/20",
    english: "2025-11-10",
  };

  return (
    <div className="w-full mt-2">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-2 flex flex-col gap-3">

          <div className="flex-1 bg-InfoLight p-2 border border-Info rounded-lg flex flex-col justify-center">
            <div className="flex gap-3 mb-2">
              <FaCalendarAlt className="text-Primary-Blue text-[20px]" />
              <h2 className="text-[14px] font-Vazirmatn-Regular">
                تاریخ تجویز
              </h2>
            </div>

            <p className="text-[18px] w-full text-center text-Primary-Blue font-Vazirmatn-Black">
              {date.persian}
            </p>

            <p className="w-full text-center text-Primary-Blue text-[10px] font-Vazirmatn-Medium mt-1">({date.english})</p>
          </div>

          <div className="flex-1 bg-SuccessLight border border-Success rounded-lg p-4 flex flex-col items-center justify-center">
            <div className="flex items-center gap-3 mb-2">
              <BiCheckCircle className="text-Success text-[24px]"
              />
              <h2 className="text-[12px] font-Vazirmatn-Bold text-Success">
                وضعیت نسخه
              </h2>

            </div>

            <span className="text-Success font-Vazirmatn-Bold text-[16px]">
              فعال
            </span>
          </div>

        </div>

        <div className="lg:col-span-5 bg-white border border-InfoLight rounded-lg p-3 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-4 h-full">

            <div className="flex-1 w-full">
              <div className="w-full flex items-center gap-3 ">
                <FaUserFriends className="text-[28px] text-Primary-Blue"/>
                <h3 className="font-Vazirmatn-Bold">اطلاعات بیمار</h3>
              </div>
              <div className="w-full flex flex-wrap items-center mt-3 gap-3">
                <div className="w-[80%] font-Vazirmatn-Medium text-[13px] flex justify-between">
                    <span>نام بیمار:</span>
                    <span>احمد محمدی</span>
                </div>
                <div className="w-[80%] font-Vazirmatn-Medium text-[13px] flex justify-between">
                    <span> شماره تماس:</span>
                    <span>0799999999</span>
                </div>
                <div className="w-[80%] font-Vazirmatn-Medium text-[13px] flex justify-between">
                    <span>  آدرس:</span>
                    <span> کابل،افغانستان</span>
                </div>
              </div>
            </div>
            <div className="w-40 h-40 shrink-0 rounded-full p-1 border-4 border-blue-50">
              <img
                src={patient.image}
                alt="Patient"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-InfoLight rounded-lg p-3">
          <div className="flex flex-col sm:flex-row items-center gap-4 h-full">

            <div className="flex-1 w-full">
              <div className="w-full flex items-center gap-3 ">
                <FaUserFriends className="text-[28px] text-Primary-Blue"/>
                <h3 className="font-Vazirmatn-Bold">اطلاعات داکتر</h3>
              </div>
              <div className="w-full flex flex-wrap items-center mt-3 gap-3 ">
                <div className="w-[80%] font-Vazirmatn-Medium text-[13px] flex justify-between">
                    <span>نام داکتر:</span>
                    <span>احمد محمدی</span>
                </div>
                <div className="w-[80%] font-Vazirmatn-Medium text-[13px] flex justify-between">
                    <span>  تخضض:</span>
                    <span> دندان‌ پزشک عمومی</span>
                </div>
                <div className="w-[80%] font-Vazirmatn-Medium text-[13px] flex justify-between">
                    <span> شماره تماس:</span>
                    <span>0799999999</span>
                </div>
              </div>
            </div>
            <div className="w-40 h-40 shrink-0 rounded-full p-1 border-4 border-blue-50">
              <img
                src={patient.image}
                alt="Patient"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Infodetail;
