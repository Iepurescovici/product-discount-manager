import { body } from "express-validator";

export const discountValidation = [

    body("name")
        .notEmpty()
        .withMessage("Name is required"),

    body("type")
        .isIn(["percentage", "fixed_amount"])
        .withMessage("Invalid discount type"),

    body("value")
        .isNumeric()
        .withMessage("Value must be a number"),

    body("appliesTo")
        .isIn(["all", "category", "product"]),

    body("priority")
        .isInt({ min: 1 }),

    body("startsAt")
        .isISO8601(),

    body("isActive")
        .isBoolean()

];