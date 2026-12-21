# EcoCart — Sustainable Shopping Store (Frontend + WooCommerce/MySQL Theme)

**Tagline:** Shop Green. Live Clean.

This package includes:
1. **Static HTML/CSS/JS Frontend** (9 pages in the root folder — preview directly in any browser).
2. **Real WordPress + WooCommerce Theme** (`wp-theme/ecocart-theme/`) — connects directly to your existing WordPress & MySQL database at `C:\laragon\www\ecocart` (`http://ecocart.test`).
3. **Standalone SQL Schema** (`sql/ecocart_tables.sql`) — custom MySQL/MariaDB tables for newsletter signups and contact inquiries, plus WooCommerce verification queries.

> **Important Note:**  
> Your existing installation at `C:\laragon\www\ecocart` was **not** modified by us.  
> - The static HTML pages (`checkout.html`, `cart.html`, etc.) run in the browser using `localStorage` for quick design preview.  
> - Real orders, real INR inventory, real coupons, real user accounts, and real MySQL storage run when you activate `wp-theme/ecocart-theme/` inside your WordPress + WooCommerce site (`http://ecocart.test`).

---

## Step-by-Step: Connect WooCommerce & MySQL in Laragon (Beginner Friendly)

### 1. Back up your existing site
Copy `C:\laragon\www\ecocart` somewhere safe, and export your database via **Laragon → Database (HeidiSQL / phpMyAdmin)**.

### 2. Copy the theme into WordPress
Copy the folder:
```text
ecocart-design\wp-theme\ecocart-theme
```
into:
```text
C:\laragon\www\ecocart\wp-content\themes\ecocart-theme
```
*(Do not delete your old theme — you can switch back anytime.)*

### 3. Activate WooCommerce & the EcoCart Theme
1. Start **Laragon** and open `http://ecocart.test/wp-admin`.
2. Go to **Plugins → Add New**, install & activate **WooCommerce** (if not already active).
3. Go to **Appearance → Themes** and activate **EcoCart Store Theme**.
   - On activation, `inc/database-setup.php` automatically runs `dbDelta()` against your WordPress MySQL database and creates:
     - `wp_ecocart_newsletter`
     - `wp_ecocart_contact_messages`
   - You can also inspect or run `sql/ecocart_tables.sql` manually inside HeidiSQL / phpMyAdmin.

### 4. Seed the 12 Products, 6 Categories & Coupons into MySQL
1. In WP Admin, click **EcoCart SQL** in the left sidebar.
2. Click **"Seed 12 EcoCart Products, 6 Categories & Coupons (GREEN10 / ECO100)"**.
   - Inserts real INR WooCommerce products with imported Media Library images, stock quantities, categories, and coupons directly into MySQL!
   - Safe to click again — existing SKUs/coupons are skipped.

### 5. Set up Pages & Real Checkout
1. WooCommerce creates **Shop**, **Cart**, **Checkout**, and **My Account** automatically (verify under **WooCommerce → Settings → Advanced → Page setup**).
2. Create a page titled **Contact Us** with slug `contact-us` and choose the template **EcoCart Contact Page** — submissions now save directly into MySQL (`wp_ecocart_contact_messages`) and appear inside **WP Admin → EcoCart SQL**.
3. Go to **Settings → Reading**, select **A static page → Homepage** if you want `front-page.php` as your landing page.
4. Go to **WooCommerce → Settings → Payments**:
   - Enable **Cash on Delivery** right away to place real test orders stored in MySQL (`wp_wc_orders`).
   - Install **Razorpay for WooCommerce** (or Cashfree / PhonePe) for real UPI, cards, and NetBanking — test in **Test Mode** first before enabling live keys.

---

## Verifying Your SQL Connection
Open **HeidiSQL** or **phpMyAdmin** from Laragon, select your `ecocart` database, and run:
```sql
SHOW TABLES LIKE 'wp_ecocart_%';
SELECT * FROM wp_ecocart_newsletter ORDER BY subscribed_at DESC;
SELECT * FROM wp_ecocart_contact_messages ORDER BY created_at DESC;
SELECT id, status, currency, total_amount, billing_email FROM wp_wc_orders ORDER BY id DESC LIMIT 10;
```
Or simply open **WP Admin → EcoCart SQL** to view records right inside WordPress.

---

## Folder Structure

```text
ecocart-design/
├── index.html, shop.html, product.html, categories.html,
│   about.html, contact.html, cart.html, checkout.html, account.html
├── assets/                          # Static preview CSS, JS & 17 cohesive images
├── sql/
│   └── ecocart_tables.sql           # Standalone MySQL/MariaDB schema & queries
└── wp-theme/
    └── ecocart-theme/               # Ready-to-activate WordPress + WooCommerce theme
        ├── style.css
        ├── functions.php
        ├── header.php, footer.php, front-page.php, page.php, page-contact.php, index.php
        ├── inc/
        │   ├── database-setup.php   # $wpdb + dbDelta() tables & WP Admin SQL dashboard
        │   ├── ajax-handlers.php    # Nonce-protected MySQL newsletter/contact & REST search
        │   └── seed-products.php    # One-click WooCommerce product/category/coupon importer
        ├── woocommerce/
        │   ├── archive-product.php
        │   └── single-product.php
        └── assets/                  # CSS, woo overrides, wp-app.js & images
```
