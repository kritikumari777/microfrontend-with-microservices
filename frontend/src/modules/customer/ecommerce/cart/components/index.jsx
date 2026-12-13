import { getAuthHeader } from '../../../../../shared/services/api.services'
import { useApiQuery } from '../../../../../shared/custome-hook/useApiQuery'
import { useApiMutation } from '../../../../../shared/custome-hook/useApiMutation'
import CartItems from './CartItems'

const FetchCartItems = () => {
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
    <div>
      <CartItems
        isPanding={isPanding}
        data={data?.cartItems}
        error={error}
        onDelete={onDelete}
        onUpdateQty={onUpdateQty}
        isDeletePanding={isDeletePanding}
      />
    </div>
  )
}

export default FetchCartItems