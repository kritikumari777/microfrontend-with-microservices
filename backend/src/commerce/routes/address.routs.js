import { Router } from "express"
import authMiddleware from "../../authMiddleware/authMiddleware.js"
import {createAddress, fetchAddress, updateAddress, deleteAddress} from "../controllers/address.controllers.js"
const addressRouter = Router()

addressRouter.post("/", authMiddleware, createAddress)
addressRouter.get("/", authMiddleware, fetchAddress)
addressRouter.patch("/:id", authMiddleware, updateAddress)
addressRouter.delete("/:id", authMiddleware, deleteAddress)

export default addressRouter