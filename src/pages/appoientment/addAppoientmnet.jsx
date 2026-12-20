import React from 'react'
import CreateAppointmentForm from '../../components/appoientment/addAppoientmnet/createAppointmentForm'
import FormActionsApooientmnet from '../../components/appoientment/addAppoientmnet/formActionsApooientmnet'
import StatusLegendAppointment from '../../components/appoientment/addAppoientmnet/statusLegendAppointment'
import BreadcrumbAddAppoientmnet from '../../components/appoientment/addAppoientmnet/breadcrumbAddAppoientmnet'


const AddAppoientmnet = () => {
  return (
    <div className='w-full bg-Background '>
      <BreadcrumbAddAppoientmnet />
      <CreateAppointmentForm />
      <FormActionsApooientmnet />
      <StatusLegendAppointment />
    </div>
  )
}

export default AddAppoientmnet