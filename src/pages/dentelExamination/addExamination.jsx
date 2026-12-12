import React from 'react'
import Topheader from '../../components/dentelExamination/topheader'
import Appointmentinfostep from '../../components/dentelExamination/appointmentinfostep'
import Informdentel from '../../components/dentelExamination/informdentel'
import DentalTreatmentForm from '../../components/dentelExamination/DentalTreatmentForm'

const AddExamination = () => {
  return (
    <div>
      <Topheader />
      <Appointmentinfostep />
      <Informdentel />
      <DentalTreatmentForm/>
    </div>
  )
}

export default AddExamination