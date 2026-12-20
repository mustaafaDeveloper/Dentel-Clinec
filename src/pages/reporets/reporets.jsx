import React from 'react'
import ReportsTabsHeader from '../../components/reporets/reportsTabsHeader'
import ReportsFilterBar from '../../components/reporets/reportsFilterBar'
import FinancialStatsCards from '../../components/reporets/financialStatsCards'
import IncomeExpenseLineChart from '../../components/reporets/incomeExpenseLineChart'
import ServicesIncomeDonut from '../../components/reporets/servicesIncomeDonut'
import ReportsBottomWidgets from '../../components/reporets/reportsBottomWidgets'

const Reporets = () => {
  return (
    <div className="w-full min-h-screen bg-Background space-y-5 font-Vazirmatn-Regular">

      {/* هدر و تب‌ها */}
      <ReportsTabsHeader />

      {/* نوار فیلتر و دانلود */}
      <ReportsFilterBar />

      {/* ۵ کارت آمار مالی */}
      <FinancialStatsCards />

      {/* ردیف نمودارها (خطی و حلقه‌ای کنار هم) */}
      <div className="w-full flex flex-col lg:flex-row gap-5 items-stretch">
        <IncomeExpenseLineChart />
        <ServicesIncomeDonut />
      </div>

      {/* سه کارت پایینی */}
      <ReportsBottomWidgets />

    </div>
  )
}

export default Reporets