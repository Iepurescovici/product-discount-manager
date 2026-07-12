import { body } from "express-validator";

export const productValidation = [
    body("name").notEmpty().withMessage("Name is required"),
    body("sku").notEmpty().withMessage("SKU is required"),
    body("basePrice").isNumeric().withMessage("Value must be a number"),
    body("category").notEmpty().withMessage("Category is required")
];