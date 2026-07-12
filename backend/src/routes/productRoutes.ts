import express from "express";

import {
    getProducts,
    getProduct,
    createProduct,
    updateProduct
} from "../controllers/ProductController";
import { productValidation } from "../validation/productValidation";

const router = express.Router();

router.get("/", getProducts);

router.get("/:id", getProduct);

router.post("/", productValidation, createProduct);

router.put("/:id", updateProduct);

export default router;