import React, { useState } from 'react'
import AddressForm from './AddressForm'
import { useApiQuery } from '../../../shared/custome-hook/useApiQuery'
import { getAuthHeader } from '../../../shared/services/api.services'
import { useApiMutation } from '../../../shared/custome-hook/useApiMutation'
import UserAddress from './UserAddress'

export const CustomerAddress = () => {

  const fields = {fullName: "", phone: "", address: "", city: "", state: "", pinCode: "" }

  const [addressFields, setAddressFields] = useState(fields)
  const [isEdit, setIsEdit] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  // const [addressId, setAddressId] = useState(null)
  const { isPanding, data, error } = useApiQuery(['address'], "/address", getAuthHeader)
  const { isPanding: createPanding, mutate: createMutate, error: createError } = useApiMutation("/address", "POST", ["address"], getAuthHeader)
  const { isPanding: updatePanding, mutate: updateMutate, error: updateError } = useApiMutation("/address", "PATCH", ["address"], getAuthHeader)
  const { isPanding: deletePanding, mutate: deleteMutate, error: deleteError } = useApiMutation("/address", "DELETE", ["address"], getAuthHeader)

  const onSubmit = (e) => {
    e.preventDefault()
    if (isEdit !== null) {
      updateMutate({ body: addressFields, urlParams: `/${isEdit}` })
    } else {
      createMutate({ body: addressFields })
    }
    setAddressFields(fields)
    setIsEdit(null)
    setIsOpen(!isOpen)

  }

  const onEdit = (item) => {
    setAddressFields({fullName: item?.fullName, phone: item?.phone, address: item?.address, city: item?.city, state: item?.state, pinCode: item?.pinCode })
    setIsOpen(!isOpen)
    setIsEdit(item?._id)
  }

  const onCencle = () => {
    setIsEdit(null)
    setIsOpen(!isOpen)
    setAddressFields(fields)
  }

  const onDelete = (id) => {
    deleteMutate({ urlParams: `/${id}` })
  }

  return (
    <div>
      <AddressForm
        data={data}
        addressFields={addressFields}
        setAddressFields={setAddressFields}
        onSubmit={onSubmit}
        onEdit={onEdit}
        onCencle={onCencle}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        onDelete={onDelete}
      />
      <UserAddress
        data={data}
        onAddAddress={() => setIsOpen(!isOpen)}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  )
}
