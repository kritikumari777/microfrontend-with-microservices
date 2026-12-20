import cartModel from "../models/cart.model.js";

const fetchCheckoutSummary = async (req, res) => {
    try {
        const userId = req.user._id;

        const cartItems = await cartModel.find({ userId }).populate("productId")

        if (!cartItems.length) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty"
            })
        }

        let subTotle = 0

        const items = cartItems.map((item) => {
            const product = item?.productId

            if (!product) {
                throw new Error("A product is your cart is unavailable")
            }

            const itemTotle = product.price * item?.qty

            subTotle += itemTotle

            return {
                productId: product._id,
                name: product.name,
                price: product.price,
                qty: item.qty,
                itemTotle
            }
        })

        // delivery free calculation

        const deliveryFree = subTotle >= 500 ? 0 : 50;

        const total = subTotle + deliveryFree;

        return res.status(200).json({
            subTotle: true,
            message: "Checkout summary fetched sucessfully",
            checkoutSummary: {
                items,
                subTotle,
                deliveryFree,
                total
            }
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

export {
    fetchCheckoutSummary
}