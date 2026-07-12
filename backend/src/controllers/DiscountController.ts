import { Request, Response } from "express";
import Discount from "../models/Discount";

export const getDiscounts = async (
    req: Request,
    res: Response
) => {
    try {
        const discounts = await Discount.find();

        res.json(discounts);
    } catch {
        res.status(500).json({
            message: "Failed to fetch discounts",
        });
    }
};

export const createDiscount = async (
    req: Request,
    res: Response
) => {
    try {
        const discount = await Discount.create(req.body);

        res.status(201).json(discount);
    } catch (error: any) {

        res.status(400).json({
            message: error.message
        });

    }
};

export const deleteDiscount = async (
    req: Request,
    res: Response
) => {

    try {

        const deleted = await Discount.findByIdAndDelete(req.params.id);

        if (!deleted) {

            return res.status(404).json({
                message: "Discount not found"
            });

        }

        res.json({
            message: "Discount deleted"
        });

    } catch {

        res.status(500).json({
            message: "Error deleting discount"
        });

    }

};

