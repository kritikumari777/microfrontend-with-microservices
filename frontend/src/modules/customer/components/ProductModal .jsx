import { Cart } from '../../../shared/ui/Cart'

const ProductModal = (props) => {

    const { id, onClose, item, onClick, isCreatePanding } = props

    return (
        <div className='fixed inset-0 grid place-items-center z-20'>
            <div className='relative w-full max-w-md h-40 bg-amber-200 shadow-amber-50 shadow-2xs '>
                <Cart
                    id={id}
                    title={item?.title}
                    icon={item?.categoryId?.icon}
                    description={item?.description}
                    price={item?.price}
                    isBtn={true}
                    onClick={onClick}
                    onClose={onClose}
                    isClose={true}
                    panding={isCreatePanding}
                />
            </div>
        </div>
    )
}

export default ProductModal 