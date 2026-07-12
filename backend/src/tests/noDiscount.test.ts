import { calculatePrice } from "../services/pricingService";

describe("No discounts", () => {

    test("returns original price", () => {

        const product = {
            _id: "1",
            category: "Food",
            basePrice: 1000
        };

        const result =
            calculatePrice(product, []);

        expect(result.finalPrice)
            .toBe(1000);

        expect(result.appliedDiscount)
            .toBeNull();

    });

});