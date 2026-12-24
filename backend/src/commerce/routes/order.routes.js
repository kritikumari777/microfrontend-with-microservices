import { Router } from "express";
import authMiddleware from "../../authMiddleware/authMiddleware.js"
import {
    createOrder,
    fetchAdminOrderById,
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
orderRouter.get("/:id", fetchOrderById);

// Admin
orderRouter.get("/orderList", authMiddleware, fetchOrderList);
orderRouter.get("/totalSales", authMiddleware, totalSales);
orderRouter.get("/totalOrder", authMiddleware, totalOrder);
orderRouter.get("/:id", authMiddleware, fetchAdminOrderById);
orderRouter.patch("/:id", updateOrder);

export default orderRouter;