-- Apply this once only when upgrading an existing commerce_app database that
-- was created from the pre-auth schema. Fresh installations should use schema.sql.
USE commerce_app;

ALTER TABLE users
  ADD COLUMN role ENUM('customer','admin') NOT NULL DEFAULT 'customer' AFTER phone,
  ADD COLUMN token_version INT UNSIGNED NOT NULL DEFAULT 0 AFTER deleted_at,
  ADD KEY idx_users_role_status (role, status);

-- Promote explicitly chosen staff accounts; do not expose this as a public API.
-- UPDATE users SET role = 'admin' WHERE email = 'your-admin@example.com';
