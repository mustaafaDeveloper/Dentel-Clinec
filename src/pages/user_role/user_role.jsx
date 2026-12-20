import React from 'react'
import UsersFilterBar from '../../components/user_role/usersFilterBar'
import UsersHeaderStats from '../../components/user_role/usersHeaderStats'
import UsersTable from '../../components/user_role/usersTable'
import UsersForm from '../../components/user_role/usersForm'
import UsersAction from '../../components/user_role/usersAction'
import UsersBanner from '../../components/user_role/usersBanner'

const User_role = () => {
  return (
    <div className='w-full bg-Background'>
      <UsersHeaderStats />
      <UsersBanner />
      <UsersFilterBar />
      <UsersTable />
      <div className="w-full flex flex-col lg:flex-row gap-5 items-center">
        <UsersForm />
        <UsersAction />
      </div>
    </div>
  )
}

export default User_role