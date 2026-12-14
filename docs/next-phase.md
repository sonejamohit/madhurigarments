# Madhuri Garments — Phase 2 Integration Roadmap

This document outlines how to extend the Foundation Storefront into a full retail + wholesale ecommerce application without rewriting UI components.

---

## 1. Architecture Readiness

The foundation separates presentation from data and side effects:

- `src/types/store.ts` defines canonical domain types (`Product`, `Category`, `CartItem`, `WholesaleEnquiryPayload`, `ContactEnquiryPayload`).
- `src/services/catalogService.ts` encapsulates all product/category reads and filtering.
- `src/services/enquiryService.ts` encapsulates wholesale and contact form submissions.
- `src/hooks/useCart.tsx` manages bag state locally in `localStorage` and can later sync authenticated carts to Supabase.

---

## 2. Planned Supabase Integration

1. **Install Client:** `npm install @supabase/supabase-js` and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` (never committed).
2. **Database Tables:**
   - `categories` (`id`, `slug`, `name`, `subtitle`, `description`, `image_url`, `sort_order`)
   - `products` (`id`, `slug`, `sku`, `name`, `category_id`, `price_inr`, `compare_at_price_inr`, `color_name`, `color_hex`, `fabric_weight`, `fit`, `description`, `care_instructions`, `is_new_arrival`, `is_bestseller`, `is_active`)
   - `product_variants` (`id`, `product_id`, `size`, `stock_quantity`)
   - `wholesale_enquiries` (`id`, `business_name`, `contact_name`, `email`, `phone`, `city`, `estimated_quantity`, `categories_of_interest`, `message`, `status`, `created_at`)
   - `contact_enquiries` (`id`, `name`, `email`, `phone`, `subject`, `message`, `created_at`)
   - `orders` & `order_items` (for Phase 2 checkout)
3. **Storage Bucket:** Host high-res product lookbook photography in a public `catalog-media` bucket and update `src/config/media.ts` / database URLs.

---

## 3. Checkout, Payments & Wholesale Accounts (Phase 2+)

- **Payments:** Add Razorpay / UPI checkout via Supabase Edge Functions for order verification and webhook signature validation.
- **Auth & Accounts:** Enable Supabase Auth (magic link / phone OTP) for retail order history and verified wholesale partner rate cards.
- **Inventory & Admin:** Connect real-time stock per size (`S–XXL`) and a protected admin workspace for order dispatch from Indore.
