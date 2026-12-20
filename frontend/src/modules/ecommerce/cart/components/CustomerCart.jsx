import { useState } from "react"
import { useApiMutation } from "../../../../shared/custome-hook/useApiMutation"
import { useApiQuery } from "../../../../shared/custome-hook/useApiQuery"
import { getAuthHeader } from "../../../../shared/services/api.services"
import CartItems from "./CartItems"
import CheckoutPage from "./CheckoutPage"

const CustomerCart = () => {

  const [openCheckout, setOpenCheckout] = useState(false)
  const { isPanding: isCartPanding , data: cartData, error: cartError } = useApiQuery(["cart"], "/cart", getAuthHeader)
  const { isPanding: isCheckoutPanding , data: checkoutData, error: checkoutError } = useApiQuery(["checkout"], "/checkout", getAuthHeader)
  const { isPanding, data, error } = useApiQuery(["cart"], "/cart", getAuthHeader)
  const { isPanding: isUpadatePanding, mutate: updateMutate, error: updateError } = useApiMutation("/cart", "PATCH", ["cart"], getAuthHeader)
  const { isPanding: isDeletePanding, mutate: deleteMutate, error: deleteError } = useApiMutation("/cart", "DELETE", ["cart"], getAuthHeader)

  const onUpdateQty = (id, qty) => {
    if (qty < 1) return;
    updateMutate({ body: { qty: qty }, urlParams: `/${id}` })
  }

  const onDelete = (id) => {
    deleteMutate({ urlParams: `/${id}` })
  }

  return (
    <>
      {
        openCheckout ?
          <CheckoutPage  
          cartData={cartData?.cartItems}
          data={checkoutData?.checkoutSummary}
          error={checkoutError}
          isPanding={isCheckoutPanding}
          /> :
          <CartItems
            isPanding={isCartPanding}
            data={cartData?.cartItems}
            error={cartError}
            onDelete={onDelete}
            onUpdateQty={onUpdateQty}
            isDeletePanding={isDeletePanding}
            onCheckout={() => setOpenCheckout(!openCheckout)}
          />
      }
    </>
  )
}

export default CustomerCart