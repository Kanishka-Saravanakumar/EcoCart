<?php
/**
 * EcoCart — One-Click WooCommerce Catalog Seeder (MySQL via WooCommerce CRUD)
 * Inserts the 6 sustainable categories, 12 INR products with images, and
 * coupons GREEN10 & ECO100 into your real WooCommerce database.
 * Triggered manually from WP Admin → EcoCart SQL.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Copy a theme image into the WordPress Media Library (once) and return attachment ID
 */
function ecocart_import_theme_image( $filename, $title ) {
    $existing = get_posts( array(
        'post_type'      => 'attachment',
        'meta_key'       => '_ecocart_source_file',
        'meta_value'     => $filename,
        'posts_per_page' => 1,
        'fields'         => 'ids',
    ) );
    if ( ! empty( $existing ) ) {
        return (int) $existing[0];
    }

    $source = ECOCART_THEME_DIR . '/assets/images/' . $filename;
    if ( ! file_exists( $source ) ) {
        return 0;
    }

    $upload = wp_upload_bits( $filename, null, file_get_contents( $source ) );
    if ( ! empty( $upload['error'] ) ) {
        return 0;
    }

    $filetype   = wp_check_filetype( $upload['file'], null );
    $attachment = array(
        'post_mime_type' => $filetype['type'],
        'post_title'     => sanitize_text_field( $title ),
        'post_content'   => '',
        'post_status'    => 'inherit',
    );

    $attach_id = wp_insert_attachment( $attachment, $upload['file'] );
    if ( is_wp_error( $attach_id ) || ! $attach_id ) {
        return 0;
    }

    require_once ABSPATH . 'wp-admin/includes/image.php';
    $attach_data = wp_generate_attachment_metadata( $attach_id, $upload['file'] );
    wp_update_attachment_metadata( $attach_id, $attach_data );
    update_post_meta( $attach_id, '_ecocart_source_file', $filename );

    return (int) $attach_id;
}

function ecocart_seed_woocommerce_catalog() {
    if ( ! class_exists( 'WooCommerce' ) ) {
        return 'WooCommerce is not active. Please activate WooCommerce first.';
    }

    // Ensure INR currency & Indian defaults
    update_option( 'woocommerce_currency', 'INR' );
    update_option( 'woocommerce_default_country', 'IN:KA' );
    update_option( 'woocommerce_enable_coupons', 'yes' );

    $categories = array(
        'kitchen'       => array( 'Kitchen', 'Plastic-free food storage, reusable wraps, and everyday steel essentials.' ),
        'personal-care' => array( 'Personal Care', 'Biodegradable bamboo oral care and zero-waste bathroom staples.' ),
        'home-living'   => array( 'Home & Living', 'Calm matte ceramics, natural soap dishes, and timeless organisers.' ),
        'on-the-go'     => array( 'On The Go', 'Carry-everywhere market totes, stainless lunchboxes, and copper vessels.' ),
        'bath-soap'     => array( 'Bath & Soap', 'Cold-processed botanical soap bars wrapped in kraft paper and twine.' ),
        'gifts'         => array( 'Starter Kits & Gifts', 'Curated plastic-free bundles ready for gifting and beginners.' ),
    );

    $cat_ids = array();
    foreach ( $categories as $slug => $meta ) {
        $term = get_term_by( 'slug', $slug, 'product_cat' );
        if ( ! $term ) {
            $inserted = wp_insert_term( $meta[0], 'product_cat', array(
                'slug'        => $slug,
                'description' => $meta[1],
            ) );
            if ( ! is_wp_error( $inserted ) ) {
                $cat_ids[ $slug ] = (int) $inserted['term_id'];
            }
        } else {
            $cat_ids[ $slug ] = (int) $term->term_id;
        }
    }

    $products = array(
        array( 'sku' => 'ECO-BAMBOO-4', 'name' => 'Bamboo Toothbrush Set (Pack of 4)', 'cat' => 'personal-care', 'reg' => 399, 'sale' => 299, 'stock' => 42, 'featured' => true, 'img' => 'prod-bamboo-brushes.jpg', 'short' => 'Smooth Moso bamboo handles with BPA-free soft charcoal & natural bristles.' ),
        array( 'sku' => 'ECO-WRAP-3', 'name' => 'Organic Cotton Beeswax Wraps (Set of 3)', 'cat' => 'kitchen', 'reg' => 699, 'sale' => 549, 'stock' => 28, 'featured' => true, 'img' => 'prod-beeswax-wraps.jpg', 'short' => 'Washable breathable cotton wraps infused with pure beeswax, jojoba oil, and pine resin.' ),
        array( 'sku' => 'ECO-TOTE-JUTE', 'name' => 'Organic Cotton & Jute Market Tote', 'cat' => 'on-the-go', 'reg' => 799, 'sale' => 649, 'stock' => 35, 'featured' => true, 'img' => 'prod-jute-tote.jpg', 'short' => 'Heavy-duty everyday carry tote combining woven jute base and organic cotton canvas.' ),
        array( 'sku' => 'ECO-BENTO-800', 'name' => 'Leak-Resistant Steel Bento Lunchbox', 'cat' => 'kitchen', 'reg' => 1099, 'sale' => 899, 'stock' => 21, 'featured' => true, 'img' => 'prod-steel-lunchbox.jpg', 'short' => 'Food-grade 304 brushed stainless steel lunchbox with secure side latches.' ),
        array( 'sku' => 'ECO-COPPER-750', 'name' => 'Hand-Hammered Pure Copper Bottle (750 ml)', 'cat' => 'on-the-go', 'reg' => 1499, 'sale' => 1199, 'stock' => 18, 'featured' => true, 'img' => 'prod-copper-bottle.jpg', 'short' => 'Traditionally shaped pure copper water vessel with leakproof threaded cap.' ),
        array( 'sku' => 'ECO-KIT-ZW', 'name' => 'The Complete Zero-Waste Starter Kit', 'cat' => 'gifts', 'reg' => 2049, 'sale' => 1699, 'stock' => 15, 'featured' => true, 'img' => 'prod-starter-kit.jpg', 'short' => 'Five everyday plastic-free staples packed inside a reusable kraft gift box.' ),
        array( 'sku' => 'ECO-SOAP-OLIVE', 'name' => 'Cold-Processed Olive & Oat Soap Bar', 'cat' => 'bath-soap', 'reg' => 420, 'sale' => 349, 'stock' => 54, 'featured' => true, 'img' => 'prod-soap-bar.jpg', 'short' => 'Gentle palm-oil-free cleansing bar with olive oil, oats, and eucalyptus.' ),
        array( 'sku' => 'ECO-DISP-DUO', 'name' => 'Stoneware Refill Dispenser & Bamboo Cup', 'cat' => 'home-living', 'reg' => 950, 'sale' => 799, 'stock' => 19, 'featured' => true, 'img' => 'prod-ceramic-dispenser.jpg', 'short' => 'Minimalist matte speckled ceramic pump paired with a bamboo tumbler.' ),
        array( 'sku' => 'ECO-MESH-4', 'name' => 'Organic Cotton Mesh Produce Bags (Set of 4)', 'cat' => 'kitchen', 'reg' => 549, 'sale' => 449, 'stock' => 60, 'featured' => false, 'img' => 'prod-produce-bags.jpg', 'short' => 'Breathable drawstring cotton bags replacing single-use plastic pouches.' ),
        array( 'sku' => 'ECO-TOTE-LINEN', 'name' => 'Washed Olive Linen Foldaway Tote', 'cat' => 'on-the-go', 'reg' => 620, 'sale' => 499, 'stock' => 29, 'featured' => false, 'img' => 'prod-linen-tote.jpg', 'short' => 'Feather-light stonewashed linen shopper that folds flat into any bag.' ),
        array( 'sku' => 'ECO-DISH-SET', 'name' => 'Forest Glaze Ceramic Soap & Trinket Dishes', 'cat' => 'home-living', 'reg' => 749, 'sale' => 599, 'stock' => 24, 'featured' => false, 'img' => 'prod-ceramic-dishes.jpg', 'short' => 'Satin forest-green glazed stoneware trays for solid soap bars and sponges.' ),
        array( 'sku' => 'ECO-SOAP-GIFT', 'name' => 'Handcrafted Botanical Soap Gift Set', 'cat' => 'gifts', 'reg' => 899, 'sale' => 749, 'stock' => 27, 'featured' => false, 'img' => 'prod-gift-wrap-set.jpg', 'short' => 'Small-batch herbal olive soap bars hand-wrapped in kraft paper and twine.' ),
    );

    $created = 0;
    foreach ( $products as $item ) {
        if ( wc_get_product_id_by_sku( $item['sku'] ) ) {
            continue;
        }
        $product = new WC_Product_Simple();
        $product->set_name( $item['name'] );
        $product->set_sku( $item['sku'] );
        $product->set_status( 'publish' );
        $product->set_regular_price( (string) $item['reg'] );
        $product->set_sale_price( (string) $item['sale'] );
        $product->set_manage_stock( true );
        $product->set_stock_quantity( $item['stock'] );
        $product->set_stock_status( 'instock' );
        $product->set_featured( $item['featured'] );
        $product->set_short_description( $item['short'] );
        $product->set_description( $item['short'] . ' Ships in 100% plastic-free unbleached kraft packaging.' );

        if ( isset( $cat_ids[ $item['cat'] ] ) ) {
            $product->set_category_ids( array( $cat_ids[ $item['cat'] ] ) );
        }

        $img_id = ecocart_import_theme_image( $item['img'], $item['name'] );
        if ( $img_id ) {
            $product->set_image_id( $img_id );
        }

        $product->save();
        $created++;
    }

    // Create real WooCommerce Coupons
    $coupons_created = 0;
    $coupons_to_seed = array(
        'GREEN10' => array( 'type' => 'percent', 'amount' => '10', 'min' => '', 'desc' => '10% off your EcoCart order' ),
        'ECO100'  => array( 'type' => 'fixed_cart', 'amount' => '100', 'min' => '799', 'desc' => '₹100 off orders of ₹799 or more' ),
    );

    foreach ( $coupons_to_seed as $code => $meta ) {
        if ( wc_get_coupon_id_by_code( $code ) ) {
            continue;
        }
        $coupon = new WC_Coupon();
        $coupon->set_code( $code );
        $coupon->set_discount_type( $meta['type'] );
        $coupon->set_amount( $meta['amount'] );
        $coupon->set_description( $meta['desc'] );
        if ( $meta['min'] !== '' ) {
            $coupon->set_minimum_amount( $meta['min'] );
        }
        $coupon->save();
        $coupons_created++;
    }

    return sprintf( 'Catalog sync complete: %d new products and %d new WooCommerce coupons created in MySQL (%s).', $created, $coupons_created, DB_NAME );
}
