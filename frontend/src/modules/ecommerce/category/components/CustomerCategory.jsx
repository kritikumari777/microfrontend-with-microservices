import React, { useState } from 'react'
import { useApiQuery } from '../../../../shared/custome-hook/useApiQuery'
import CategoryList from './CategoryList'
import { getAuthHeader } from '../../../../shared/services/api.services'

const CustomerCategory = () => {

    const { isPanding, data, error } = useApiQuery(["category"], "/category", getAuthHeader)

    return (
        <CategoryList
            isPanding={isPanding}
            data={data?.categorys}
            error={error}
        />
    )
}

export default CustomerCategory