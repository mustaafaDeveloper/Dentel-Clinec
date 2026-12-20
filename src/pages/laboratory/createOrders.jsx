import React from 'react'
import CreateHeader from '../../components/laboratory/createOrders/createHeader'
import OrderBasicInfo from '../../components/laboratory/createOrders/orderBasicInfo'
import OrderDatesAndNotes from '../../components/laboratory/createOrders/orderDatesAndNotes'
import OrderWorkDetails from '../../components/laboratory/createOrders/orderWorkDetails'
import OrderStatusSelector from '../../components/laboratory/createOrders/orderStatusSelector'
import OrderAttachments from '../../components/laboratory/createOrders/orderAttachments'
import OrderSubmitFooter from '../../components/laboratory/createOrders/orderSubmitFooter'

const CreateOrders = () => {
  return (
    <div>
      <CreateHeader />
      <OrderBasicInfo />
      <div className="w-full max-w-6xl mx-auto py-4 flex flex-col lg:flex-row gap-3 items-stretch">
        <OrderDatesAndNotes />
        <OrderWorkDetails />
      </div>
      <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-3 items-start">
        <OrderStatusSelector />
        <OrderAttachments />
      </div>
      <OrderSubmitFooter />
    </div>
  )
}

export default CreateOrders