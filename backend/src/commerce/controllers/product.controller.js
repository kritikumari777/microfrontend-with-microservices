import productModel from "../models/product.model.js"
import categoryModel from "../models/category.model.js"
import mongoose from "mongoose"

const createProduct = async (req, res) => {
    const {categoryId} = req.body
    const category = await categoryModel.findById(categoryId)
    
    if(!category) return res.status(404).json({
        success: false,
        message:"Invalid Category"
    })
    try {
        const product = await productModel.create(req.body)
        return res.status(201).json({
            success: true,
            message: "Product created sucessfullf",
            product
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

const fetchProduct = async (req, res) => {
    
    try {
        const products = await productModel.find().populate("categoryId").select("-__v")
        return res.status(200).json({
            success: true,
            message: "product fetched sucessfully",
            products
        })
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            products
        })
    }
}
const fetchSelectedProduct = async (req, res) => {
    
    try {
        const products = await productModel.find().select("title")
        return res.status(200).json({
            success: true,
            message: "product fetched sucessfully",
            products
        })
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            products
        })
    }
}

const fetchProductById = async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id).populate("categoryId")

        if (!product) {
            return res.status(400).json({
                success: false,
                message: "Product not found"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Product is fetched",
            product
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal server Error",
        })
    }
}

const updateProduct = async (req, res) => {
    if(!mongoose.isValidObjectId(req.params.id)){
        return res.status(400).json({
            success:false,
            message:"Invalid product id"
        })
    }

    try {
        const product = await productModel.findByIdAndUpdate(req.params.id, req.body, {new: true})

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Product updated sucessfully",
            product
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

const deleteProduct = async (req, res) => {
    if(!mongoose.isValidObjectId(req.params.id)){
        res.status(400).json({
            success:false,
            message:"Invalid product id"
        })
    }

    try {
        const product = await productModel.findByIdAndDelete(req.params.id)

        if (!product) {
            return res.status(400).json({
                success: false,
                message: "Product not found",
            })
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            product
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

//lattar implement atomic stock updates or a stock-reservation mechanism

// const stockUpdate = await productModel.findOneAndUpdate(
//   {
//     _id: productId,
//     stock: { $gte: qty },
//     isActive: true
//   },
//   {
//     $inc: { stock: -qty }
//   },
//   {
//     new: true
//   }
// );

export {
    createProduct,
    fetchProduct,
    fetchSelectedProduct,
    fetchProductById,
    updateProduct,
    deleteProduct
}