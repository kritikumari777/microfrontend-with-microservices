import authMiddleware from "../../authMiddleware/authMiddleware.js"
import { fetchCheckoutSummary } from "../controllers/checkout.controllers.js"
import { Router } from "express"
const checkoutroute = Router()

checkoutroute.get("/", authMiddleware, fetchCheckoutSummary)

export default checkoutroute