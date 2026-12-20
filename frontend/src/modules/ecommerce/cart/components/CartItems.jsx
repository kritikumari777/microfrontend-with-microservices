import React from 'react'
import { Button } from '../../../../shared/ui/Button.jsx'
import { cartItemData } from '../constants/cart.constant.js'

const CartItems = (props) => {

    const { data, isPanding, error, isDeletPending, onDelete, onUpdateQty, onCheckout } = props
    const { increaseBtn, decreaseBtn, removeBtn, checkoutBtn } = cartItemData
    
    if (isPanding) return <p>Loading ...</p>
    if (error) return <p>Something Went Wrong - {error.message}</p>
    if (!data?.length) return <p>No items available</p>

    return (
        <div>
            {data?.map((item, i) => (
                <div className="flex gap-5 bg-amber-100 m-5 p-5" key={item?._id}>
                    <div> {item?.productId?.title} </div>
                    <div className='flex justify-between gap-5'>
                        <Button className='btn btn-success m-2' type='button' text={increaseBtn?.btnText} onClick={() => onUpdateQty(item?._id, (item?.qty + 1))} />
                        <div> {item?.qty} </div>
                        <Button className='btn btn-success m-2' type='button' text={decreaseBtn?.btnText} onClick={() => onUpdateQty(item?._id, (item?.qty - 1))} />
                    </div>
                    <Button className='btn btn-danger m-2' type='button' text={isDeletPending ? removeBtn?.btnLoadingText : removeBtn?.btnRemoveText} onClick={() => onDelete?.(item?._id)} />
                </div>

            ))}
            <Button className='btn btn-success m-2 mb-4' type='button' text={checkoutBtn?.btnCheckoutText} onClick={onCheckout} />

        </div>
    )
}

export default CartItems