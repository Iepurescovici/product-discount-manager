export function calculatePrice(product: any, discounts: any[]) {

    const now = new Date();

    let selectedDiscount: any = null;

    // Find the winning discount
    for (const discount of discounts) {

        // Must be active
        if (!discount.isActive)
            continue;

        // Too early
        if (discount.startsAt && now < new Date(discount.startsAt))
            continue;

        // Expired
        if (discount.endsAt && now > new Date(discount.endsAt))
            continue;

        // Category discount
        if (discount.appliesTo === "category" && discount.target !== product.category)
            continue;

        // Product discount
        if (discount.appliesTo === "product" && discount.target !== product.sku)
            continue;

        // Global discount always matches
        // appliesTo === "all"

        // Choose the lowest priority number
        if (selectedDiscount === null || discount.priority < selectedDiscount.priority) {
            selectedDiscount = discount;
        }
    }

    // Calculate final price
    let finalPrice = product.basePrice;

    if (selectedDiscount) {

        if (selectedDiscount.type === "percentage") {
            finalPrice = product.basePrice * (1 - selectedDiscount.value / 100);
        }

        if (selectedDiscount.type === "fixed_amount") {
            finalPrice = product.basePrice - selectedDiscount.value;
        }

    }

    finalPrice = Math.max(0, finalPrice);

    return {
        originalPrice: product.basePrice,
        finalPrice,
        appliedDiscount: selectedDiscount
    };
}