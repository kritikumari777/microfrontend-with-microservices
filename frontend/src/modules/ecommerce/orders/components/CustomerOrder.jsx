import { useApiQuery } from '../../../../shared/custome-hook/useApiQuery'
import { getAuthHeader } from '../../../../shared/services/api.services'
import OrderSummary from './OrderSummary'
const CustomerOrder = () => {

  const { isPanding: orderIsPanding, data: orderData, error: orderError } = useApiQuery(["customer-order"], "/order", getAuthHeader)

  return (
      <OrderSummary
        isPanding={orderIsPanding}
        data={orderData?.orderList}
        error={orderError}
      />
  )
}

export default CustomerOrder