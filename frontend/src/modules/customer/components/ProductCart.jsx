import { Cart } from '../../../shared/ui/Cart';
import ProductModal from './ProductModal ';

const ProductCart = (props) => {

  const { data, isPanding, isError, error, isOpen, handleAddToCart, handlePopup, onClose, isCreatePanding } = props

  if (isPanding) return <p>Loading....</p>
  if (isError) return <p>Somthing Went Wrong - {error?.message}</p>
  if (!data?.length) return <p>No Product available</p>

  return (
    <div className='grid grid-cols-2 m-5'>
      {data?.map((item) => (
        <div key={item?._id} >
          <div className='m-5' onClick={() => handlePopup(item?._id)}>
            <Cart
              id={item?._id}
              title={item?.title}
              icon={item?.categoryId?.icon}
              description={item?.description}
              price={item?.price} isBtn={true}
              onClick={handleAddToCart}
              onClose={onClose}
              panding={isCreatePanding}
            />
          </div>
          {isOpen === item?._id &&
            <ProductModal
              id={item?._id}
              item={item} onClose={onClose}
              onClick={handleAddToCart}
              isCreatePanding={isCreatePanding}
            />}
        </div>
      ))}

    </div>
  )
}

export default ProductCart