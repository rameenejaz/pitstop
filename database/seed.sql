USE commerce_app;

-- Demo password for all seeded users: DemoPassword1 (replace accounts/seeds in production).
INSERT INTO users (id, email, password_hash, first_name, last_name, phone, role, status, email_verified_at) VALUES
  (1, 'sara.ahmed@example.com', '$2b$12$0A3g8CO155U0ayISnl8q.eMSEyzgKLHT0KDjB6SWLTyu7mlSfUzhy', 'Sara', 'Ahmed', '+923001112233', 'customer', 'active', '2026-01-01 10:00:00'),
  (2, 'omar.khan@example.com', '$2b$12$0A3g8CO155U0ayISnl8q.eMSEyzgKLHT0KDjB6SWLTyu7mlSfUzhy', 'Omar', 'Khan', '+923004445566', 'admin', 'active', '2026-01-02 10:00:00'),
  (3, 'aisha.driver@example.com', '$2b$12$0A3g8CO155U0ayISnl8q.eMSEyzgKLHT0KDjB6SWLTyu7mlSfUzhy', 'Aisha', 'Malik', '+923007778899', 'customer', 'active', '2026-01-02 10:00:00');

INSERT INTO teams (id, manager_user_id, name, code, phone) VALUES
  (1, 2, 'Central Fulfilment', 'CENTRAL-01', '+92211112233');

INSERT INTO categories (id, parent_id, name, slug, description, sort_order) VALUES
  (1, NULL, 'Electronics', 'electronics', 'Devices and accessories', 1),
  (2, 1, 'Audio', 'audio', 'Headphones and speakers', 1),
  (3, NULL, 'Home & Living', 'home-living', 'Everyday home essentials', 2);

INSERT INTO products (id, category_id, team_id, sku, name, slug, description, price, compare_at_price, stock_quantity) VALUES
  (1, 2, 1, 'AUR-BUDS-001', 'Aurora Wireless Earbuds', 'aurora-wireless-earbuds', 'Noise-isolating wireless earbuds with charging case.', 79.99, 99.99, 42),
  (2, 3, 1, 'LUM-DESK-001', 'Lumen Desk Lamp', 'lumen-desk-lamp', 'Dimmable LED desk lamp with USB-C charging port.', 34.50, NULL, 18),
  (3, 2, 1, 'AUR-SPKR-001', 'Aurora Mini Speaker', 'aurora-mini-speaker', 'Portable Bluetooth speaker.', 49.00, NULL, 25);

INSERT INTO product_images (product_id, url, alt_text, sort_order, is_primary) VALUES
  (1, 'https://cdn.example.com/products/aurora-buds-main.jpg', 'Aurora Wireless Earbuds and case', 1, TRUE),
  (1, 'https://cdn.example.com/products/aurora-buds-side.jpg', 'Aurora Wireless Earbuds side view', 2, FALSE),
  (2, 'https://cdn.example.com/products/lumen-lamp-main.jpg', 'Lumen Desk Lamp', 1, TRUE);

INSERT INTO drivers (id, user_id, team_id, license_number, vehicle_type, vehicle_plate, status) VALUES
  (1, 3, 1, 'PK-LHR-1234567', 'Motorcycle', 'LEA-2026', 'available');

INSERT INTO addresses (id, user_id, label, recipient_name, recipient_phone, line1, line2, city, state_region, postal_code, country_code, is_default) VALUES
  (1, 1, 'Home', 'Sara Ahmed', '+923001112233', '42 Garden Avenue', 'Apartment 8B', 'Lahore', 'Punjab', '54000', 'PK', TRUE),
  (2, 2, 'Office', 'Omar Khan', '+923004445566', '18 Commerce Road', NULL, 'Lahore', 'Punjab', '54000', 'PK', TRUE);

INSERT INTO coupons (id, code, description, discount_type, discount_value, minimum_order_amount, starts_at, expires_at, usage_limit, usage_count) VALUES
  (1, 'WELCOME10', 'Ten percent off a first order', 'percentage', 10.00, 50.00, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 1000, 1),
  (2, 'FREESHIP', 'Five dollars off shipping', 'fixed', 5.00, 30.00, '2026-01-01 00:00:00', '2026-08-31 23:59:59', NULL, 0);

INSERT INTO carts (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO wishlist (user_id, product_id) VALUES (1, 3);

INSERT INTO orders (id, order_number, user_id, shipping_address_id, driver_id, coupon_id, status, payment_status, currency, subtotal_amount, discount_amount, shipping_amount, tax_amount, total_amount, placed_at, delivered_at) VALUES
  (1, 'ORD-20260626-0001', 1, 1, 1, 1, 'delivered', 'paid', 'USD', 114.49, 11.45, 5.00, 0.00, 108.04, '2026-06-20 14:30:00', '2026-06-20 16:15:00');

INSERT INTO order_items (order_id, product_id, product_name, sku, unit_price, quantity, line_total) VALUES
  (1, 1, 'Aurora Wireless Earbuds', 'AUR-BUDS-001', 79.99, 1, 79.99),
  (1, 2, 'Lumen Desk Lamp', 'LUM-DESK-001', 34.50, 1, 34.50);

INSERT INTO payments (order_id, provider, provider_transaction_id, payment_method, status, amount, currency, paid_at) VALUES
  (1, 'stripe', 'pi_demo_000001', 'card', 'captured', 108.04, 'USD', '2026-06-20 14:31:12');

INSERT INTO reviews (user_id, product_id, rating, title, body, status) VALUES
  (1, 1, 5, 'Comfortable and clear', 'Great sound and the case lasts for days.', 'published');
