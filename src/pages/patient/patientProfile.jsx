import React from 'react'
import { useParams } from 'react-router-dom';

import { patientsData } from '../../components/patient/json/listPatientJson';
import PatientOverview from '../../components/patient/patientDeatiles/patientOverview';
import PatientDetailHeader from '../../components/patient/patientDeatiles/patientDetailHeader';
import PatientBottomBar from '../../components/patient/patientDeatiles/patientBottomBar';

const PatientProfile = () => {
  const { id } = useParams();
  const item = patientsData.find((p) => p.id === Number(id));


  if (!item) {
    return <div className='p-6 text-center text-red-500 font-Vazirmatn-Bold'>بیمار یافت نشد!</div>;
  }
  return (
    <div className='w-full flex flex-col gap-4' dir='rtl'>
      <PatientDetailHeader item={item} />
      <PatientOverview item={item} />
      <PatientBottomBar item={item} />
    </div>
  )
}

export default PatientProfile