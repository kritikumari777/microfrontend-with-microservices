import mongoose from "mongoose";
import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";

// Add a product or update its quantity
const createCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const { productId, qty, } = req.body
        //validate input
        if (!mongoose.isValidObjectId(productId) || !Number.isInteger(qty) || qty < 1) {
            return res.status(404).json(
                {
                    succuss: false,
                    message: "Valid ProductId and positive integer qty are required",
                }
            )
        }

        // Check whather the product exists

        const product = await productModel.findById(productId)
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        //Create a cart item or update the existing item's quantity
        const cartItem = await cartModel.findOneAndUpdate(
            { userId, productId },
            { $set: { qty } },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        )

        return res.status(201).json({
            succuss: true,
            message: "Item added to Cart successfully",
            cartItem
        })

    } catch (err) {
        return res.status(500).json({
            succuss: false,
            message: err.message,
        })
    }
}

const fetchCarts = async (req, res) => {
    try {
        const cartItems = await cartModel.find({ userId: req.user._id }).populate("userId", "username email").populate("productId").select("-__v");

        return res.status(200).json({
            succuss: true,
            message: "cart items fatched successfully",
            cartItems
        })
    } catch (err) {
        return res.status(500).json({
            succuss: false,
            message: "Internal server error"
        })
    }
}

const updateQuantity = async (req, res) => {
    const { userId } = req.user._id
    const { qty } = req.body
    const { cartId } = req.params

    if (!mongoose.isValidObjectId(cartId) || !Number.isInteger(qty) || qty < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid product id"
        })
    }

    try {
        const productQty = await cartModel.findByIdAndUpdate(
            { _id: cartId, userId },
            { $set: { qty } },
            { new: true, runValidators: true }).select("-__v")

        if (!productQty) {
            res.status(404).json({
                message: "cart item not found to update",
                success: false
            })
        }

        return res.status(200).json({
            message: "Quantity is updated successfully",
            success: true
        })

    } catch (err) {
        res.status(404).json({
            message: err.message,
            success: false
        })
    }


}

const removeCart = async (req, res) => {
    const userId = req.user._id
    const { cartId } = req.params

    try {
        if (!mongoose.isValidObjectId(cartId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product Id"
            })
        }
        const cartItem = await cartModel.findOneAndDelete({ _id: cartId, userId })
        if (!cartItem) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found",
            })
        }
        return res.status(200).json({
            succuss: true,
            message: "Item removed successfully",
            cartItem
        })

    } catch (err) {
        return res.status(500).json({
            succuss: false,
            message: "Internal server error"
        })
    }
}

export {
    createCart,
    fetchCarts,
    removeCart,
    updateQuantity
}