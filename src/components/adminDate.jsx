import React, { useState, useEffect } from 'react';

const AdminDate = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    useEffect(() => {
        // محاسبه زمان باقی‌مانده تا نیمه‌شب برای به‌روزرسانی خودکار روز بعد
        const now = new Date();
        const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const timeUntilMidnight = tomorrow - now;

        const timer = setTimeout(() => {
            setCurrentDate(new Date());
        }, timeUntilMidnight);

        return () => clearTimeout(timer);
    }, [currentDate]);

    // فرمت‌دهی تاریخ به صورت: روز هفته، روز ماه سال
    // برای نام ماه‌های افغانستان از 'fa-AF' و برای ایران از 'fa-IR' استفاده کنید
    const formattedDate = new Intl.DateTimeFormat('fa-AF', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(currentDate);

    return (
        <div style={{ fontWeight: 'bold', fontSize: '12px', font: 'Vazirmatn-SemiBold', color: '#334155' }}>
            امروز: {formattedDate}
        </div>
    );
};

export default AdminDate;
