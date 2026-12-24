import mongoose from "mongoose";

const orderItemsSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },

        // Product snapshot at purchase time
        name: {
            type: String,
            required: true,
            trim:true,
        },
        image: {
            type: String,
            default: null
        },
        price: {
            type: Number,
            required: true,
        },

        qty: {
            type: Number,
            required: true,
            min: 1,
            validate: {
                validator: Number.isInteger,
                message: "Quantity must be an integer",
            }
        },

        total: {
            type: Number,
            required: true,
            min: 0
        }
    },
    { _id: false }
)

const shippingAddressSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },

        phone: {
            type: String,
            required: true,
            trim: true,
        },

        address: {
            type: String,
            required: true,
            trim: true,
        },
        city: {
            type: String,
            required: true,
            trim: true
        },

        state: {
            type: String,
            required: true,
            trim: true,
        },

        pinCode: {
            type: String,
            required: true,
            trim: true,
        },
         country: { 
            type: String, 
            default: "India",
            required: true 
        },
    },
    { _id: false }
)

const orderSchema = new mongoose.Schema({
    // can have multiple orders so rap on array
    orderNumber: {
        type: String,
        required: true,
        unique: true,
        index:true,
    },

    user: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true,
        index:true,
    },

    items: {
        type: [orderItemsSchema],
        required: true,
        validate: {
            validator : (items) => items.length > 0, 
            message : "Order must contain at least one item"
        }
    },

      shippingAddress: {
      type: shippingAddressSchema,
      required: true,
    },

    subTotal: {
        type: Number,
        required: true,
        min: 0
    },

    deliveryFee: {
        type: Number,
        required: true,
        min: 0,
        default: 0
    },

    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },

    orderStatus: {
        type: String,
        enum: ["Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"],
        default: 'Pending'

    },

    paymentStatus: {
        type: String,
        enum: ["Pending", "Paid", "Failed", "Refunded"],
        default: "Pending"
    },
},

{timestamps: true}

)

// orderSchema.virtual("id").get( function(){
//     return this._id.toHexString();
// })

// orderSchema.set('toJSON', {
//     virtuals: true
// })

const orderModle = mongoose.model("Order", orderSchema)

export default orderModle