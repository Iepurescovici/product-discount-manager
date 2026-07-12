import { calculatePrice } from "../services/pricingService";

describe("Priority", () => {

    test("lowest priority number wins", () => {

        const product = {
            _id: "1",
            category: "Food",
            basePrice: 1000
        };

        const discounts = [
            {
                _id: "1",
                isActive: true,
                startsAt: new Date("2024-01-01"),
                endsAt: null,
                appliesTo: "all",
                type: "percentage",
                value: 50,
                priority: 3
            },
            {
                _id: "2",
                isActive: true,
                startsAt: new Date("2024-01-01"),
                endsAt: null,
                appliesTo: "all",
                type: "fixed_amount",
                value: 100,
                priority: 1
            }

        ];

        const result = calculatePrice(product, discounts);

        expect(result.finalPrice).toBe(900);

    });

});