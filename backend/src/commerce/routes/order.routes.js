import { Router } from "express";
import authMiddleware from "../../authMiddleware/authMiddleware.js"
import {
    createOrder,
    fetchOrder,
    fetchOrderById,
    fetchOrderList,
    totalOrder,
    totalSales,
    updateOrder
} from "../controllers/order.controllers.js";

const orderRouter = Router();

// Customer
orderRouter.post("/", authMiddleware, createOrder);
orderRouter.get("/",authMiddleware, fetchOrder);

// Admin
orderRouter.get("/orderList", authMiddleware, fetchOrderList);
orderRouter.get("/totalSales", authMiddleware, totalSales);
orderRouter.get("/totalOrder", authMiddleware, totalOrder);

// Customer order detail
orderRouter.get("/:id", fetchOrderById);

// Admin update
orderRouter.patch("/:id", updateOrder);

export default orderRouter;