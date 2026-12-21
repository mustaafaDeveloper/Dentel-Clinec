import React from 'react'
import Topheder from './topheder'
import Infodetail from './infodetail'
import Detailtable from './detailtable'
import Detailsumarry from './detailsumarry'

const PrescriptionsDetail = () => {
  return (
    <div className='pr-2 pl-4 pt-3'>
      <Topheder/>
      <Infodetail/>
      <Detailtable/>
      <Detailsumarry/>
    </div>
  )
}

export default PrescriptionsDetail