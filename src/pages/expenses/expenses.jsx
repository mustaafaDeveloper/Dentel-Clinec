import React from 'react'
import Topheader from '../../components/expenses/topheader'
import Expensstutes from '../../components/expenses/expensstutes'
import Registerexpenses from '../../components/expenses/registerexpenses'
import Expensetable from '../../components/expenses/expensetable'
import Expensesinfo from '../../components/expenses/expensesinfo'


const Expenses = () => {
  return (
    <div className='pt-1 pr-5 pl-6'>
      <Topheader />
      <Expensstutes />
      <Registerexpenses />
      <Expensetable/>
      <Expensesinfo />
    </div>
  )
}

export default Expenses