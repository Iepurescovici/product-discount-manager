export function calculatePrice(product: any,discounts: any[]) {
    const now = new Date();
    let bestDiscount = null;
    let bestPrice = product.basePrice;

    for (const discount of discounts) {
        if (!discount.isActive)
            continue;

        if (discount.startsAt && now < discount.startsAt)
            continue;

        if (discount.endsAt && now > discount.endsAt)
            continue;

        if (discount.appliesTo === "category" && discount.target !== product.category)
            continue;

        if (discount.appliesTo === "product" && discount.target !== product.sku)
            continue;

        let newPrice = product.basePrice;
        if (discount.type === "percentage") {
            newPrice = product.basePrice * (1 - discount.value / 100);
        }

        if (discount.type === "fixed_amount") {
            newPrice = product.basePrice - discount.value;
        }

        newPrice = Math.max(0, newPrice);
        if (newPrice < bestPrice) {
            bestPrice = newPrice;
            bestDiscount = discount;
        }
    }

    return {
        originalPrice: product.basePrice,
        finalPrice: bestPrice,
        appliedDiscount: bestDiscount
    };
}