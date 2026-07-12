import { Request, Response } from "express";
import Product from "../models/Product";
import Discount from "../models/Discount";
import { calculatePrice } from "../services/pricingService";
import { validationResult } from "express-validator/lib/validation-result";

export const getProducts = async (req: Request,res: Response) => {
    try {
        const products = await Product.find();
        const discounts = await Discount.find({isActive: true});

        const result = products.map(product => ({
            product,
            price: calculatePrice(product, discounts)
        }));
        res.json(result);
    }
    catch {
        res.status(500).json({
            message: "Failed to fetch products"
        });
    }
};

export const getProduct = async (req: Request, res: Response) => {
    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const discounts = await Discount.find();

        res.json({
            product,
            price: calculatePrice(product, discounts)
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching product"
        });
    }
};


export const createProduct = async (req: Request, res: Response) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }
        
        // const product = await Product.create(req.body);
        const { name, sku, basePrice, category } = req.body;
        const product = await Product.create({
            name,
            sku,
            basePrice,
            category,
        });

        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({
            message: "Could not create product",
        });
    }
};

export const updateProduct = async (req: Request, res: Response) => {

    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (error: any) {

        res.status(400).json({
            message: error.message
        });

    }

};