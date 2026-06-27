# Commerce database design

`schema.sql` targets MySQL 8.0+ and `seed.sql` provides a small internally consistent demo dataset. Run the schema first, then the seed file:

```sh
mysql -u your_user -p < database/schema.sql
mysql -u your_user -p commerce_app < database/seed.sql
```

## ERD and relationships

```text
Users 1 ──< Addresses
Users 1 ──< Carts >── 1 Products >── 1 Categories
Users 1 ──< Wishlist >── 1 Products
Users 1 ──< Reviews >── 1 Products
Users 1 ──< Orders >── 1 Addresses
                     ├── 0..1 Drivers >── 0..1 Teams
                     ├── 0..1 Coupons
                     ├──< OrderItems >── 0..1 Products
                     └──< Payments

Users 0..1 ── manages ──< Teams
Users 1 ── 0..1 Drivers
Teams 1 ──< Products
Products 1 ──< ProductImages
Categories 0..1 ──< Categories  (parent / child hierarchy)
```

`carts` and `wishlist` are junction-like tables with a unique `(user_id, product_id)` key, preventing duplicate product entries per customer. `order_items` deliberately snapshots product name, SKU and unit price so an order remains auditable even when a product changes or is deleted. An order references the address selected at checkout; production applications should treat an address used by an order as immutable, or add an order-address snapshot table if customers may edit addresses in place.

## Deletion and integrity policy

- Ephemeral dependent data—cart rows, wishlist rows, reviews, addresses and product images—cascades from its owner where suitable.
- Products can be removed from an existing order without breaking history: `order_items.product_id` becomes `NULL` while its snapshot fields remain.
- Financial and order history is protected with `RESTRICT`; users, addresses, coupons and orders with historical references cannot be hard-deleted. Use `users.deleted_at` and `products.deleted_at` for normal retirement.
- `teams.manager_user_id`, `products.team_id` and `orders.driver_id` use `SET NULL` so removing an operational assignment does not erase commerce records.

Important lookup, uniqueness, foreign-key and reporting indexes are defined next to their tables. Application code should calculate order totals and coupon usage in the same database transaction that inserts the order and payment.
