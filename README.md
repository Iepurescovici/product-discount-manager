Overview
Build a small full-stack application that allows users to manage products and apply
discount rules. The system should calculate final prices based on active discounts and
display them on a simple UI.
Language: TypeScript (Node.js / Nest.js) or Kotlin (Ktor / Spring) — your choice
Time Estimate: 4–5 hours
Deliverable: GitHub repository link shared before the technical interview
Please do not spend more than 5 hours. We value quality over completeness. If you
run out of time, note what you would do next in your README.
Requirements
Backend — REST API
Products
• GET /products — List all products
• GET /products/:id — Get a single product (include its effective/discounted
price)
• POST /products — Create a product
• PUT /products/:id — Update a product
A Product:
{
 "id": string/uuid,
 "name": string,
 "sku": string (unique),
 "basePrice": number (cents),
 "category": string,
 "createdAt": datetime,
 "updatedAt": datetime
}
Discount Rules
• GET /discounts — List all discount rules
• POST /discounts — Create a discount rule
• DELETE /discounts/:id — Delete a discount rule
A Discount Rule:
{
 "id": string/uuid,
 "name": string,
 "type": "percentage" | "fixed_amount",
 "value": number,
 "appliesTo": "all" | "category" | "product",
 "target": string | null, // category name or product ID (null if
appliesTo = "all")
 "priority": number, // lower number = higher priority
 "startsAt": datetime,
 "endsAt": datetime | null, // null = no expiry
 "isActive": boolean
}
Price Calculation Logic
When fetching a product, calculate its effective price:
• Find all active discount rules that apply to the product (by product ID,
category, or "all")
• Only apply discounts where the current time is
between startsAt and endsAt (or endsAt is null)
• If multiple discounts apply, use the highest priority (lowest priority number)
only — do not stack
• Return the price breakdown alongside the product:
{
 "productId": string,
 "basePrice": number,
 "appliedDiscount": {
 "discountId": string,
 "name": string,
 "type": string,
 "value": number,
 "savedAmount": number
 } | null,
 "finalPrice": number
}
Frontend — Simple UI
Build a minimal web UI with:
1. Product List — Table showing products with name, category, base price, and
effective price. Show a visual cue when a discount is applied (e.g. strikethrough
on base price).
2. Add Product — A form to create a new product with basic validation.
3. Discount Rules List — View existing discount rules and create new ones.
Use any framework you like (Vue [preferred], React, vanilla JS). Styling does not
need to be polished — functional layout is enough.
Technical Expectations
Must Have
• Working REST API with the endpoints listed above
• Persistent storage (MongoDB [preferred], SQLite, PostgreSQL — your choice)
• Price calculation logic with discount priority handling
• Basic frontend that calls the API
• Input validation on API endpoints (reject bad data with proper error responses)
• Unit tests for the price calculation logic
• A README.md in your repo with:
o How to set up and run the project
o Any design decisions or trade-offs
o What you would improve given more time
Nice to Have (not required)
• Integration/API tests
• Seed data for quick demo
• Docker setup
• Consistent error response format
We Do NOT Expect
• Authentication / authorization
• Deployment to any cloud
• Polished UI / responsive design
• CI/CD pipeline
Evaluation Criteria
Area Weight What We Look For
Code Quality 25% Clean, readable, idiomatic code. Consistent
naming and structure.
Software
Design 25% Separation of concerns, proper layering
(controller/service/repo).
Correctness 20% Does it work? Are edge cases handled? Is the
price logic correct?
Testing 15% Meaningful tests that cover core logic, not just
boilerplate.
Communication 15% README quality, commit history, clarity of tradeoff explanations.
