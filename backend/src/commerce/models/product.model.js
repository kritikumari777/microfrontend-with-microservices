import { Schema, model } from "mongoose"

const productSchema = new Schema({
    image: {
        type: String,
        required: false
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    categoryId: {
        type: Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    discount: {
        type: Number,
        required: false
    },
    review: {
        type: String,
        required: false
    },
    rating: {
        type: Number,
        required: false
    },
    // stock: {
    //     type: Number,
    //     required: false,
    //     min: 0
    // },

    // isActive: {
    //     type: Boolean,
    //     default: true
    // }
})

// productSchema.virtual('id').get(function() {
//     return this._id.toHexString()
// })

// productSchema.set("toJSON",{
//     virtuals: true
// })

const productModel = model("Product", productSchema)
export default productModel