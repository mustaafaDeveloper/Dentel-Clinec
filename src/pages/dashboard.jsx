import React from 'react'
import Dashboardstats from '../components/dashboard/dashboardstats'
import Todayappointment from '../components/dashboard/todayappointment'
import Statistex from '../components/dashboard/statistex'

const Dashboard = () => {
  return (
    <div>
      <Dashboardstats/>
      <Todayappointment/>
      <Statistex/>
    </div>
  )
}

export default Dashboard