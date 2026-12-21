import React from 'react'
import Topheader from '../../components/medical_Servises/topheader'
import Midiclestutus from '../../components/medical_Servises/midiclestutus'
import FilterBar from '../../components/medical_Servises/filterBar'
import Servicemanagementtable from '../../components/medical_Servises/servicemanagementtable'
import Servise from '../../components/medical_Servises/servise'

const Medical_Servises = () => {
  return (
    <div className='pt-2 pr-5 pl-6'>
      <Topheader />
      <Midiclestutus/>
      <FilterBar />
      <Servicemanagementtable />
      <Servise />
    </div>
  )
}

export default Medical_Servises