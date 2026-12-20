import React from 'react'
import { addressData } from '../constants/address.constants'
import { Button } from '../../../shared/ui/Button'

const UserAddress = (props) => {

    const { data, onDelete, onEdit, onAddAddress } = props
    const { addressText, btnFields, header } = addressData

    return (
        <div>
            <h3>{header}</h3>
            {data?.address.length === 0 && <Button className='btn btn-success m-2' type='button' text={btnFields?.btnAddAddressText} onClick={onAddAddress} />}
            {data?.address?.map((item, i) => (
                <div key={item?._id}>
                    <div className='flex justify-around gap-5'>
                        <Button className='btn btn-success m-2' type='button' text={btnFields.changeBtnText} onClick={() => onEdit(item)} />
                        <Button className='btn btn-danger m-2' type='button' text={"Delete"} onClick={() => onDelete(item?._id)} />
                    </div>
                    <div>{addressText?.fullName} : {item?.fullName}</div>
                    <div>{addressText?.phone} : {item?.phone}</div>
                    <div>{addressText?.address} : {item?.address}</div>
                    <div>{addressText?.city} : {item?.city}</div>
                    <div>{addressText?.state} : {item?.state}</div>
                    <div>{addressText?.pinCode} : {item?.pinCode}</div>
                </div>
            ))}
        </div>
    )
}

export default UserAddress