import React from 'react'
import PatientsTopBar from '../../components/patient/patientList/patientsTopBar'
import PatientList from '../../components/patient/patientList/patientList'
import ClinicOverview from '../../components/patient/patientList/clinicOverview'

const Patient = () => {
  return (
    <main className='w-full flex flex-wrap justify-center content-center'>
      <PatientsTopBar/>
      <PatientList/>
      <ClinicOverview/>
    </main>
  )
}

export default Patient