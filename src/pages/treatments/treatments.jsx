import React from 'react'
import TreatmentsTopBar from '../../components/treatments/treatments/treatmentsTopBar'
import TreatmentsList from '../../components/treatments/treatments/treatmentsList'
import TreatmentBottomBar from '../../components/treatments/treatments/treatmentBottomBar'

const Treatments = () => {
  return (
    <div>
      <TreatmentsTopBar/>
      <TreatmentsList/>
      <TreatmentBottomBar/>
    </div>
  )
}

export default Treatments