import React from 'react'
import LaboratoryHeader from '../../components/laboratory/labratory/laboratoryHeader'
import BannerLaboratory from '../../components/laboratory/labratory/bannerLaboratory'
import LabOrdersFilters from '../../components/laboratory/labratory/labOrdersFilters'
import LabOrdersTable from '../../components/laboratory/labratory/labOrdersTable'
import LabOrderStatusChart from '../../components/laboratory/labratory/labOrderStatusChart'
import RecentLabOrders from '../../components/laboratory/labratory/recentLabOrders'
import LabStatsChart from '../../components/laboratory/labratory/labStatsChart'

const Laboratory = () => {
  return (
    <div className='w-full bg-Background'>
      <LaboratoryHeader />
      <BannerLaboratory />
      <LabOrdersFilters />
      <LabOrdersTable />
      <div className='flex flex-wrap justify-between my-4'>
        <LabOrderStatusChart />
        <RecentLabOrders />
        <LabStatsChart />
      </div>
    </div>
  )
}

export default Laboratory