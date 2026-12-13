import React from 'react'
import { Button } from './Button'

export const Cart = (props) => {
    const { id, title, description, price, icon, onClick, isBtn, onClose, isClose, panding } = props
    return (
        <div className='card bg-red-600 py-3'>
            {isClose && <Button type={"button"} text="✖️" onClick={onClose} className="absolute top-2 right-2 z-20" />}
            <div className='flex justify-around gap-4 my-2'>
                <div className='text-xl text-pink-800'>{title}</div>
                <div className='text-xl text-pink-800'>{price}$</div>
            </div>
            <div className='text-4xl text-amber-600 py-2'>{icon}</div>
            <div className='text-blue-900 text-lg'>{description}</div>
            {isBtn &&
                <Button type='button' text={panding ? "Loading" : "Add to Cart"} onClick={(e) => onClick(e, id)} className="btn btn-success my-3 mx-3" />
            }
        </div>
    )
}
