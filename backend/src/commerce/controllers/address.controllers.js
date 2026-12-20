import mongoose from "mongoose"
import addressModel from "../models/address.model.js"

const createAddress = async (req, res) => {

    console.log(req.body)

    try {
        const address = await addressModel.create({ ...req.body, userId: req.user?._id })

        return res.status(201).json({
            message: "Address created sucrsfully",
            success: true,
        })

    } catch (err) {
        console.log(err.message)
        return res.status(404).json({
            message: err.message,
            sucess: false
        })
    }

}

const fetchAddress = async (req, res) => {

    try {
        const address = await addressModel.find().select("-__v")

        if (!address) {
            return res.status(404).json({
                message: "Address not found",
                success: false
            })
        }

        return res.status(200).json({
            message: "Address fetched sucessfull",
            success: true,
            address
        })
    } catch (err) {
        return res.status(404).json({
            message: err.message,
            sucess: false
        })
    }
}

const updateAddress = async (req, res) => {
   
    const {fullName, phone, address, city, state, pinCode } = req.body;
    const { userId } = req.user._id
    try {
        const updateAddress = await addressModel.findOneAndUpdate(
            { _id: req.params.id },
            { userId: userId },
            { $set: { fullName, phone, address, city, state, pinCode }},
            { new: true, runValidations: true }).select("-__v")

        if (!updateAddress) {
            return res.status(404).json({
                message: "Address not found",
                success: true
            })
        }

        return res.status(201).json({
            message: "Address Updated Sucessfully",
            success: true
        })

    } catch (err) {
        return res.status(400).json({
            message: "Somthing went wrong",
            sucess: false
        })
    }
}

const deleteAddress = async (req, res) => {

    console.log("first", req.params?.id)

    try {
        const address = await addressModel.find(
            {_id: req?.params?.id},
            {userId: req?.user._id})

        if (!address) {
            return res.status(404).json({
                message: "Address not found",
                success: true
            })
        }
        const deletAddress = await addressModel.findByIdAndDelete({_id: req?.params?.id},
            {userId: req?.user._id})

        return res.status(200).json({
            message: "Address deleted sucessfully",
            success: true
        })

    } catch (err) {
        return res.status(404).json({
            message: err.message,
            sucess: false
        })
    }
}

export {
    createAddress,
    fetchAddress,
    updateAddress,
    deleteAddress,
}