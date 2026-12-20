import React from 'react'
import AppoientmentHeader from '../../components/appoientment/appoientment/appoientmentHeader'
import AppoientmentBanner from '../../components/appoientment/appoientment/appoientmentBanner'
import AppoientmentOfToday from '../../components/appoientment/appoientment/appoientmentOfToday'
import AppoientmentCalendar from '../../components/appoientment/appoientment/appoientmentCalendar'
import AppoientmentList from '../../components/appoientment/appoientment/appoientmentList'
import AppoientmentView from '../../components/appoientment/appoientment/appoientmentView'
import BreadcrumbAppoientmnet from '../../components/appoientment/appoientment/breadcrumbAppoientmnet'

const Appoientment = () => {
  return (
    <div className='min-h-screen bg-Background 2xl:container mx-auto'>
      <BreadcrumbAppoientmnet />
      <AppoientmentHeader />
      <AppoientmentBanner />
      <AppoientmentView />
      <div className='flex flex-wrap sm:justify-between justify-center'>
        <AppoientmentOfToday />
        <AppoientmentCalendar />
      </div>
      <AppoientmentList />
    </div>
  )
}

export default Appoientment