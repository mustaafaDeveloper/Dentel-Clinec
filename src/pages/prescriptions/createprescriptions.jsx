import React from 'react'
import Topheader from '../../components/prescriptions/creatprescriptions/topheader'
import Realinfo from '../../components/prescriptions/creatprescriptions/realinfo'
import List from '../../components/prescriptions/creatprescriptions/list'
import Prescriptionsummary from '../../components/prescriptions/creatprescriptions/prescriptionsummary'

const Createprescriptions = () => {
  return (
    <div className='pt-1 pr-4 pl-6'>
      <Topheader />
      <Realinfo />
      <List />
      <Prescriptionsummary />
    </div>
  )
}

export default Createprescriptions