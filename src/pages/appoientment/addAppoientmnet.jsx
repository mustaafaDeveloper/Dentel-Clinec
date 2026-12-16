import React from 'react'
import BreadcrumbAppoientmnet from '../../components/appoientment/addAppoientmnet/BreadcrumbAppoientmnet'
import CreateAppointmentForm from '../../components/appoientment/addAppoientmnet/createAppointmentForm'
import FormActionsApooientmnet from '../../components/appoientment/addAppoientmnet/formActionsApooientmnet'
import StatusLegendAppointment from '../../components/appoientment/addAppoientmnet/statusLegendAppointment'


const AddAppoientmnet = () => {
  return (
    <div className='w-full bg-Background '>
      <BreadcrumbAppoientmnet />
      <CreateAppointmentForm />
      <FormActionsApooientmnet />
      <StatusLegendAppointment />
    </div>
  )
}

export default AddAppoientmnet