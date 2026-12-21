import React from 'react'
import Topheader from '../../components/prescriptions/topheader'
import Prescriptstutus from '../../components/prescriptions/prescriptstutus'
import FilterBar from '../../components/prescriptions/filterbar'
import Prscriptiontable from '../../components/prescriptions/prscriptiontable'
import Prescriptioninfo from '../../components/prescriptions/prescriptioninfo'

const Prescriptions = () => {
  return (
    <div className='pt-1 pr-5 pl-6'>
      <Topheader />
      <Prescriptstutus/>
      <FilterBar/>
      <Prscriptiontable/>
      <Prescriptioninfo />
    </div>
  )
}

export default Prescriptions