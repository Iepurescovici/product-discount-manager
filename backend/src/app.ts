import express from "express";
import cors from "cors";

import productRoutes from "./routes/productRoutes";
import discountRoutes from "./routes/discountRoutes";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/products", productRoutes);

app.use("/discounts", discountRoutes);

app.get("/", (req, res) => {
    res.send("Product Discount API");
});

export default app;