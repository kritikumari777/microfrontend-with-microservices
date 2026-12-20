import React from 'react'
import { CustomerAddress } from '../../../address/components/CustomerAddress'
import {cartItemData } from '../constants/cart.constant'
import { Button } from '../../../../shared/ui/Button'
import CheckoutSummary from './CheckoutSummary'

const CheckoutPage = (props) => {

  const {orderBtn} = cartItemData

  return (
    <div>
      <div className='flex justify-around gap-5'>
        <CustomerAddress />
        <CheckoutSummary {...props}/>
      </div>
      <Button className='btn btn-success m-2' type='button' text={orderBtn?.btnOrderText} />
    </div>

  )
}

export default CheckoutPage