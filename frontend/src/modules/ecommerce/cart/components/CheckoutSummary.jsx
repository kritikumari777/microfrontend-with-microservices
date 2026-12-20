import React from 'react'
import { checkoutData } from '../constants/cart.constant'

const CheckoutSummary = (props) => {

  const {data, isPanding, error} = props
  const {total, deliveryFree} = checkoutData

    if (isPanding) return <p>Loading ...</p>
    if (error) return <p>Something Went Wrong - {error.message}</p>
    if (!data?.items?.length) return <p>No items available</p>

  return (
    <div>
      <h3> Order Summary</h3>
      <div>{total} : {data?.total}</div>
      <div>{deliveryFree} : {data?.deliveryFree}</div>
    </div>
  )
}

export default CheckoutSummary