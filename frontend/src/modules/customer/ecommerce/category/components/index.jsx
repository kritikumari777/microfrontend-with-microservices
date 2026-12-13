import React, { useState } from 'react'
import { getAuthHeader } from "../../../../../shared/services/api.services"
import { useApiQuery } from '../../../../../shared/custome-hook/useApiQuery'
import CategoryList from './CategoryList'

const FetchCategoryList = () => {

    const { isPanding, data, error } = useApiQuery(["category"], "/category", getAuthHeader)

    return (
        <CategoryList
            isPanding={isPanding}
            data={data?.categorys}
            error={error}
        />
    )
}

export default FetchCategoryList