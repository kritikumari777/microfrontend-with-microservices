import React from 'react'

const OrderSummary = (props) => {
    const { isPanding, data, error } = props

    if (isPanding) return <p>Loading ...</p>
    if (error) return <p>Somtning Went Wrong - {error.message}</p>
    // if (!data?.length) return <p>No Orders available</p>

    console.log("order", data)


    return (
        <div>OrderSummary</div>
    )
}

export default OrderSummary