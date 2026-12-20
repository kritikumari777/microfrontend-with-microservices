import React, { useState } from 'react'
import { FormComp } from '../../../../shared/ui/Form'
import { contactData } from '../constants/contact.constant'
import { onChangeObj } from '../../../../shared/action/EventAct'

const Contact = () => {

    const [contactFields, setContectFields] = useState({ name: "", email: "", phone: "", message: "" })
    const { getInTouchText, header, fields, btnFields } = contactData

    const onSubmit = (e) => {
        e.preventDefault()
        setContectFields("")
    }

    return (
        <div>
            <h2>{getInTouchText?.getInTouch}</h2>
            <div>{getInTouchText?.email}</div>
            <div>{getInTouchText?.location}</div>

            <nav className='my-2 bg-amber-50'>
                <p className='text-emerald-800 text-2xl'>{header}</p>
                <FormComp
                    fields={fields}
                    formData={contactFields}
                    btnText={btnFields?.btnText}
                    btnType={btnFields?.btnType}
                    onChange={(e) => onChangeObj(e, setContectFields)}
                    onSubmit={onSubmit} />
            </nav>
        </div>
    )
}

export default Contact