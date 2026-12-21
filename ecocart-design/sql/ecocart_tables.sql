-- ============================================================================
-- EcoCart — Custom MySQL / MariaDB Tables for WordPress + WooCommerce
-- Compatible with Laragon MySQL (default prefix: wp_)
--
-- Note: WooCommerce ALREADY creates and manages real tables for products,
-- categories, customers, coupons, and orders (wp_posts, wp_postmeta,
-- wp_terms, wp_wc_orders, wp_wc_order_product_lookup, etc.).
-- These two extra tables store EcoCart newsletter signups and contact form
-- inquiries in your existing WordPress SQL database.
--
-- Tip: When you activate the EcoCart theme in WordPress, inc/database-setup.php
-- automatically creates these tables for you using dbDelta(). You can also run
-- this file manually in phpMyAdmin or HeidiSQL if desired.
-- ============================================================================

CREATE TABLE IF NOT EXISTS `wp_ecocart_newsletter` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(191) NOT NULL,
  `source` VARCHAR(60) NOT NULL DEFAULT 'website',
  `status` VARCHAR(20) NOT NULL DEFAULT 'subscribed',
  `subscribed_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_ecocart_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `wp_ecocart_contact_messages` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `subject` VARCHAR(191) NOT NULL,
  `message` TEXT NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'new',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_ecocart_status` (`status`),
  KEY `idx_ecocart_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- Useful SQL Verification Queries (run in phpMyAdmin / HeidiSQL)
-- ----------------------------------------------------------------------------
-- Check custom tables exist:
--   SHOW TABLES LIKE 'wp_ecocart_%';
--
-- View latest newsletter subscribers:
--   SELECT * FROM wp_ecocart_newsletter ORDER BY subscribed_at DESC;
--
-- View latest contact messages:
--   SELECT * FROM wp_ecocart_contact_messages ORDER BY created_at DESC;
--
-- View real WooCommerce products (INR):
--   SELECT p.ID, p.post_title, pm.meta_value AS price_inr
--   FROM wp_posts p
--   LEFT JOIN wp_postmeta pm ON p.ID = pm.post_id AND pm.meta_key = '_price'
--   WHERE p.post_type = 'product' AND p.post_status = 'publish'
--   ORDER BY p.ID DESC;
--
-- View real WooCommerce orders (HPOS enabled):
--   SELECT id, status, currency, total_amount, billing_email, date_created_gmt
--   FROM wp_wc_orders ORDER BY id DESC LIMIT 20;
