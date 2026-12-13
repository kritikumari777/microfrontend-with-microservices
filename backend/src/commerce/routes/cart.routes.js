import {Router} from "express"
import { createCart, fetchCarts, removeCart, updateQuantity } from "../controllers/cart.controllers.js"
import authMiddleware from "../../authMiddleware/authMiddleware.js"

const cartRouter = Router()

cartRouter.post("/",authMiddleware, createCart)
cartRouter.get("/", authMiddleware, fetchCarts)
cartRouter.patch("/:cartId", authMiddleware, updateQuantity)
cartRouter.delete("/:cartId", authMiddleware, removeCart)

export default cartRouter