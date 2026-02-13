# Specification

## Summary
**Goal:** Add a cart-style experience with product photos and a demo “Place Order” (inquiry) flow, backed by seeded demo clothing products.

**Planned changes:**
- Add a new Cart page/route (e.g., `/cart`) linked from main navigation that shows selected items with thumbnail image, name, and display-only price.
- Enable adding products to the cart from at least the Product Detail page; support removing items, clearing the cart, and persisting cart state across reloads.
- Add a “Place Demo Order” action that requires Internet Identity sign-in and submits an inquiry containing cart item details (names and IDs) plus an optional note; clear cart and show success after submit.
- Add an admin-only, idempotent backend method to seed demo clothing products with realistic fields and image URLs pointing to static assets under `/assets/generated/...`.
- Add new generated demo clothing product images as static frontend assets and reference them from the seeded products; ensure catalogue/product detail/cart render images with placeholder fallback.

**User-visible outcome:** Users can browse seeded demo clothing products, add them to a persistent cart with photos, and submit a signed-in demo order that appears as an inquiry in the Admin → Inquiries view.
