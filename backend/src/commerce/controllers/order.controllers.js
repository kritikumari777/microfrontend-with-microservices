import mongoose from "mongoose"
import cartModel from "../models/cart.model.js"
import orderModle from "../models/order.model.js"

const createOrder = async (req, res) => {

    try {

        const userId = req.user._id
        const {shippingAddress} = req.body;

        // 1. Validate ahipping address
        if(!shippingAddress){
            return res.status(400).json({
                success: false,
                message: "Shipping address is required"
            })
        }

         const requiredFields = ["fullName", "phone", "address", "city", "state", "pinCode"]

        const missingField = requiredFields.find(field => !shippingAddress[field]?.toString().trim())
        
        if(missingField){
            return req.status(400).json({
                success:false,
                message: `${missingField} is required`
            })
        }
       
         // 2. Fetch cart
        const cartItems = await cartModel.find({ userId }).populate('productId')

        if (!cartItems.length) {
            return res.status(400).json({
                success: false,
                message: "Cart  is empty",
            })
        }
        // 3. Build order item snapshots
        const items = cartItems.map((cardItem) => {
            const product = cardItem.productId;

            if (!product) {
                throw new Error("A product in your cart no longer exists");
            }
            
            const total = Number((product.price * cardItem.qty).toFixed(2))

            return {
                productId: product._id,
                name: product.title,
                price: product.price,
                qty: cardItem.qty,
                total
            }
        })

        // 4. Calculate subtotal
        const subTotal = Number(items.reduce((sum, item) => sum + item.total, 0))
        
        const deliveryFee = subTotal >=500 ? 0 : 50
        // Later can add shipping, tax, discount, etc.
        const totalAmount = Number(subTotal + deliveryFee).toFixed(2)
        
        // 5. Generate unique order number
        const orderNumber = `ORD-${randomUUID()}`

        // 6. Create order
        const order = await orderModle.create({
            orderNumber,
            user: userId,
            items,
            subTotal,
            totalAmount,
            deliveryFee,
            shippingAddress,
            orderStatus: "Pending",
            paymentStatus: "Pending"
        })

        // await cartModel.deleteMany({
        //     userId
        // })

        return res.status(201).json({
            success: true,
            message: "Order created sucessfully",
            order
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }

}

const fetchOrder = async (req, res) => {

    try {
        const page = Math.max(1, Number(req.query.page) || 1)

        const limit = Math.min(
            50, Math.max(1, Number(req.query.limit) || 10)
        )

        const skip = (page -1)* limit;

        const [orderList, totalOrders] = await Promise.all([orderModle
            .find({ user: req.user._id })
            .sort({ orderedDate: -1 })
            .skip(skip)
            .limit(limit)
            .select("-__v"),

            orderModle.countDocuments({user: req.user._id})
        ]);

        return res.status(200).json({
            success: true,
            message: "Orders Fetched sucessfully",
            orderList,
            pagination: {
                currentPage: page,
                totalPage: Math.cell(totalOrders / limit),
                totalOrder,
            }
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

const fetchOrderById = async (req, res) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order id"
            })
        }

        const order = await orderModle.findOne({ _id: req.params.id, user: req.user._id })
            .select("-__v")

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order Not Found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "A order fatched Sucessfully",
            order
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}
// Admin Order Managment

const fetchOrderList = async (req, res) => {

    try {

        const page = Meth.max(1, Number(req.query.page || 1))

        const limit = Math.min(50, Math.max(1, Number(req.query.limit || 10)))

        const skip = (page - 1) * limit;

        const [orderList, totalOrders] = await Promise.all([orderModle
            .find()
            .sort({ createAt: -1 })
            .skip(skip)
            .limit(limit)
            .select("-__v")
            .populate("user", "username email"),

            orderModle.countDocuments()
        ]);

        return res.status(200).json({
            success: true,
            message: "Orders Fetched sucessfully",
            orderList,
            pagination : {
                currentPage : page,
                totalPages: Math.ceil(totalOrders, limit),
                totalOrders,
            }
        })
    } catch (err) {
        console.log(req)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

const fetchAdminOrderById = async (req, res) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order id"
            })
        }

        const order = await orderModle.findById(req.params.id).populate("user", "username email")

        if (!order) {
            return res.status.json({
                success: false,
                message: "Order Not Found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "A order fatched Sucessfully",
            order
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

const updateOrder = async (req, res) => {

    try {
        const { orderStatus  } = req.body
    
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid order id"
        })
    }

    const allowedTransitions = {
        Pending : ["Confirmed", "Cancelled"],
        Confirmed : ["Processing", "Cancelled"],
        Processing: ["Shipped", "Cancelled"],
        Shipped: ["Delivered"],
        Delivered: [],
        Cancelled: []
    }


        const order = await orderModle.findById(req.params.id)
        
        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order Not Found"
            })
        }

        const allowedStatuses = allowedTransitions[order.orderStatus]

        if(!allowedStatuses.includes(orderStatus)){
            return res.status(400).json({
                success: false,
                message: `Connot change order status from ${order.orderStatus} to ${orderStatus}`
            })
        }

        // Don't ship or deliver an unpaid order.

        if(
            ["Shipped", "Delivered"].includes(orderStatus) &&
            order.paymentStatus !== "Paid"
        ){
            return res.status(400).json({
                success: false,
                message: "Cannot ship or deliver an unpaid order"
            })
        }
        order.orderStatus = orderStatus;

        await order.save()

        return res.status(200).json({
            success: true,
            message: "Order Updated Sucessfully",
            order
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }

}

// const cencleOrder = async (req, res) => {

//     if (!mongoose.isValidObjectId(req.params.id)) {
//         return res.status(400).json({
//             success: false,
//             message: "Invalid order Id"
//         })
//     }

//     try {

//         const order = await orderModle.findByIdAndDelete(req.params.id)

//         if (!order) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Order Not Found"
//             })
//         }

//         // Delete associated cart items
//         await Promise.all(
//             order.cartItems.map((cartItemId) =>
//                 cartModel.findByIdAndDelete(cartItemId)
//             )
//         )

//         return res.status(200).json({
//             success: true,
//             message: "Order deleted sucessfully",
//             order
//         })

//     } catch (err) {
//         return res.status(500).json({
//             success: false,
//             message: err.message
//         })
//     }

// }

const totalSales = async (req, res) => {

    try {

        const total = await orderModle.aggregate([
            {$match: {paymentStatus: "Paid"}},
            { $group: { _id: null, totalSales: { $sum: "$totalAmount" } } }
        ])

        return res.status(200).json({
            success: true,
            message: "Total sales calculated sucessfully",
            totalSales: total[0]?.totalSales ?? 0
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

const totalOrder = async (req, res) => {

    try {
        const totalOrder = await orderModle.countDocuments()

        return res.status(200).json({
            success: true,
            message: "Totle order calculated successfully",
            totalOrder
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

export {
    createOrder,
    fetchOrder,
    fetchOrderList,
    fetchOrderById,
    fetchAdminOrderById,
    updateOrder,
    totalSales,
    totalOrder
}