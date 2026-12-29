import express from "express";
import { getProducts, createProduct } from "../controllers/products";
import { validateProductBody } from "../middlewares/validations";

const router = express.Router();

router.get("/", getProducts);
router.post("/", validateProductBody, createProduct);

export default router;
