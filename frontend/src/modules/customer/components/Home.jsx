import { useState } from 'react'
import { getAuthHeader } from "../../../shared/services/api.services.js"
import { useApiQuery } from '../../../shared/custome-hook/useApiQuery.js'
import ProductCart from './ProductCart.jsx'
import { useApiMutation } from '../../../shared/custome-hook/useApiMutation.jsx'

const Home = () => {

    const [isOpen, setIsOpen] = useState(null)

    const { isPanding: isCreatePanding, mutate: createCartMutate, error: createError } = useApiMutation("/cart", "POST", ["cart"], getAuthHeader)
    const { isPanding, data, isError, error, } = useApiQuery(['product'], "/product", getAuthHeader)

    const handleAddToCart = (e, id) => {
        e.stopPropagation()
        createCartMutate({ body: { productId: id, qty: 1 } })
    }

    const handlePopup = (id) => {
        setIsOpen(id)
    }

    const onClose = () => {
        setIsOpen(null)
    }

    return (
        <div>
            <ProductCart
                data={data?.products}
                isPanding={isPanding}
                isError={isError}
                error={error}
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                handleAddToCart={handleAddToCart}
                handlePopup={handlePopup}
                onClose={onClose}
                isCreatePanding={isCreatePanding}
            />
        </div>
    )
}

export default Home