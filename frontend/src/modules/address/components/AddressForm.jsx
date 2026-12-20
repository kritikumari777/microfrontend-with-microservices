import React from 'react'
import { FormComp } from '../../../shared/ui/Form'
import { ToastContainer } from 'react-toastify'
import { addressData } from '../constants/address.constants'
import Modal from '../../../shared/ui/Modal'
import { onChangeObj } from '../../../shared/action/EventAct'

const AddressForm = (props) => {

    const { addressFields, setAddressFields,  isOpen, setIsOpen, data } = props
    const { header, fields, btnFields } = addressData

    return (
        <div>
            <Modal isOpen={isOpen} setIsOpen={() => setIsOpen(!isOpen)} className="w-95 h-98 m-auto">   
                <FormComp
                    formData={addressFields}
                    fields={fields}
                    btnType={btnFields?.saveBtnType}
                    btnText={data?.address?.length === 0 ? btnFields?.saveBtnText: btnFields.changeBtnText}
                    isCancle={true}
                    editBtnType={btnFields.changeBtnType}
                    isEdit={false}
                    onChange={(e) => onChangeObj(e, setAddressFields)}
                    {...props}
                />
            </Modal>
            <ToastContainer position='top-right' autoClose={3000} />
        </div>
    )
}

export default AddressForm