import express from "express";
import { getUserSubscriptions } from "../controllers/userController.js";

const router = express.Router();
router.get("/:id/subscriptions", getUserSubscriptions);

export default router;
