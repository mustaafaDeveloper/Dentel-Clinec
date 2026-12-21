import { BsCapsule } from "react-icons/bs";


const Detailtable = () => {
  const medicines = [
    {
      id: 1,
      name: "آموکسی‌سیلین",
      amount: "1 کپسول",
      dose: "500mg",
      frequency: "3 بار در روز",
      duration: "7 روز",
      instruction: "بعد از غذا",
      description: "—",
    },
    {
      id: 2,
      name: "متفورمین",
      amount: "1 قرص",
      dose: "500mg",
      frequency: "2 بار در روز",
      duration: "30 روز",
      instruction: "بعد از غذا",
      description: "برای قند خون",
    },
    {
      id: 3,
      name: "ویتامین D",
      amount: "1 کپسول",
      dose: "1000IU",
      frequency: "1 بار در روز",
      duration: "30 روز",
      instruction: "بعد از غذا",
      description: "تقویت استخوان‌ها",
    },
  ];

  return (

    <div className="w-full mt-4 mb-4">
      <div className="w-full overflow-hidden rounded-2xl border border-blue-100 bg-white">

        <div className="flex px-2 mt-2">
          <div className="flex items-center gap-3 rounded-full bg-blue-50 border border-blue-100 px-3 py-1">
            <BsCapsule className="text-Info text-[18px]" />
            <h2 className="text-[16px] font-Vazirmatn-Bold text-Primary-Blue">
              لیست داروها
            </h2>
          </div>
        </div>

        <div className="p-3 w-full overflow-x-auto">
          <table className="w-full min-w-237.5 text-center">

            <thead>
              <tr className="bg-InfoLight font-Vazirmatn-Regular">
                <th className="py-2 border border-gray-300 px-2 text-[14px]">#</th>
                <th className="py-2 border border-gray-300 px-2 text-[14px]">نام داره</th>
                <th className="py-2 border border-gray-300 px-2 text-[14px]">مقدار مصرف</th>
                <th className="py-2 border border-gray-300 px-2 text-[14px]">دوز دارو</th>
                <th className="py-2 border border-gray-300 px-2 text-[14px]">تعداد دفعات مصرف</th>
                <th className="py-2 border border-gray-300 px-2 text-[14px]">مدت مصرف</th>
                <th className="py-2 border border-gray-300 px-2 text-[14px]">دستور مصرف</th>
                <th className="py-2 border border-gray-300 px-2 text-[14px]">توضیحات</th>
              </tr>
            </thead>

            <tbody>
              {medicines.map((medicine, index) => (
                <tr key={medicine.id}>
                  <td className="border border-gray-200 px-3 py-2 font-Vazirmatn-Medium">
                    {medicine.id}
                  </td>

                  <td className="border border-gray-200 px-3 py-2 font-Vazirmatn-Bold whitespace-nowrap">
                    {medicine.name}
                  </td>

                  <td className="border border-gray-200 px-3 py-2 font-Vazirmatn-Bold whitespace-nowrap">
                    {medicine.amount}
                  </td>

                  <td
                    dir="ltr"
                    className="border border-gray-200 px-3 py-2 font-Vazirmatn-Bold whitespace-nowrap"
                  >
                    {medicine.dose}
                  </td>

                  <td className="border border-gray-200 px-3 py-2 font-Vazirmatn-Bold whitespace-nowrap">
                    {medicine.frequency}
                  </td>

                  <td className="border border-gray-200 px-3 py-2 font-Vazirmatn-Bold whitespace-nowrap">
                    {medicine.duration}
                  </td>

                  <td className="border border-gray-200 px-3 py-2 font-Vazirmatn-Bold whitespace-nowrap">
                    {medicine.instruction}
                  </td>

                  <td className="border border-gray-200 px-3 py-2 font-Vazirmatn-Bold whitespace-nowrap">
                    {medicine.description}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default Detailtable;
