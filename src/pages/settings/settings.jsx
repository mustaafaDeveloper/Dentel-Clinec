import React from 'react'
import HeaderSettings from '../../components/settings/headerSettings'
import BannerSettings from '../../components/settings/bannerSettings'
import InformationSettings from '../../components/settings/informationSettings'
import OptionSettings from '../../components/settings/optionSettings'

const Settings = () => {
  return (
    <div className='w-full bg-Background'>
      <HeaderSettings />
      <BannerSettings />
      <InformationSettings />
      <OptionSettings />
    </div>
  )
}

export default Settings