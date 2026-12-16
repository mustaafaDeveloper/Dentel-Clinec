import React from 'react'
import DoctorsTopBar from '../../components/doctores/doctorsList/doctorsTopBar'
import DoctoresList from '../../components/doctores/doctorsList/doctoresList'
import DoctoresBottomBar from '../../components/doctores/doctorsList/doctoresBottomBar'
const Doctores = () => {
  return (
    <div className='w-full flex flex-wrap justify-center content-center'>
      <DoctorsTopBar/>
      <DoctoresList/>
      <DoctoresBottomBar/>
    </div>
  )
}

export default Doctores