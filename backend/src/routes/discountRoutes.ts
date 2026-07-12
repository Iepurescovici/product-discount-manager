import express from "express";

import {
    getDiscounts,
    createDiscount,
    deleteDiscount,
} from "../controllers/DiscountController";
import { discountValidation } from "../validation/discountValidation";

const router = express.Router();

router.get("/", getDiscounts);

router.post("/",discountValidation, createDiscount);

router.delete("/:id", deleteDiscount);

export default router;