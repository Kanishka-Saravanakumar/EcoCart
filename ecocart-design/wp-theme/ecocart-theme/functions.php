<?php
/**
 * EcoCart Store Theme — functions.php
 * Connects the custom minimalist EcoCart design with real WordPress,
 * WooCommerce products/cart/checkout/orders, and MySQL ($wpdb).
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'ECOCART_THEME_VERSION', '1.0.0' );
define( 'ECOCART_THEME_DIR', get_template_directory() );
define( 'ECOCART_THEME_URI', get_template_directory_uri() );

require_once ECOCART_THEME_DIR . '/inc/database-setup.php';
require_once ECOCART_THEME_DIR . '/inc/ajax-handlers.php';
require_once ECOCART_THEME_DIR . '/inc/seed-products.php';

/**
 * Theme supports & navigation menus
 */
function ecocart_theme_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );

    // WooCommerce integration support
    add_theme_support( 'woocommerce', array(
        'thumbnail_image_width' => 640,
        'single_image_width'    => 900,
        'product_grid'          => array(
            'default_rows'    => 4,
            'min_rows'        => 1,
            'default_columns' => 3,
            'min_columns'     => 2,
            'max_columns'     => 4,
        ),
    ) );
    add_theme_support( 'wc-product-gallery-zoom' );
    add_theme_support( 'wc-product-gallery-lightbox' );
    add_theme_support( 'wc-product-gallery-slider' );

    register_nav_menus( array(
        'primary' => __( 'Primary Header Menu', 'ecocart-theme' ),
        'footer'  => __( 'Footer Links Menu', 'ecocart-theme' ),
    ) );
}
add_action( 'after_setup_theme', 'ecocart_theme_setup' );

/**
 * Enqueue Google Fonts, EcoCart Design System CSS, WooCommerce Overrides & JS
 */
function ecocart_enqueue_assets() {
    wp_enqueue_style(
        'ecocart-fonts',
        'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
        array(),
        null
    );

    wp_enqueue_style(
        'ecocart-core',
        ECOCART_THEME_URI . '/assets/css/style.css',
        array( 'ecocart-fonts' ),
        ECOCART_THEME_VERSION
    );

    wp_enqueue_style(
        'ecocart-pages',
        ECOCART_THEME_URI . '/assets/css/pages.css',
        array( 'ecocart-core' ),
        ECOCART_THEME_VERSION
    );

    wp_enqueue_style(
        'ecocart-woo',
        ECOCART_THEME_URI . '/assets/css/woocommerce-overrides.css',
        array( 'ecocart-pages' ),
        ECOCART_THEME_VERSION
    );

    wp_enqueue_script(
        'ecocart-wp-app',
        ECOCART_THEME_URI . '/assets/js/wp-app.js',
        array(),
        ECOCART_THEME_VERSION,
        true
    );

    wp_localize_script( 'ecocart-wp-app', 'EcoCartWP', array(
        'ajaxUrl'    => admin_url( 'admin-ajax.php' ),
        'nonce'      => wp_create_nonce( 'ecocart_nonce' ),
        'shopUrl'    => class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' ),
        'cartUrl'    => class_exists( 'WooCommerce' ) ? wc_get_cart_url() : home_url( '/cart/' ),
        'restUrl'    => esc_url_raw( rest_url( 'ecocart/v1/' ) ),
        'currency'   => 'INR',
    ) );
}
add_action( 'wp_enqueue_scripts', 'ecocart_enqueue_assets' );

/**
 * Default WooCommerce currency to Indian Rupee (INR) if still unset or USD on fresh setup
 */
function ecocart_default_wc_currency( $currency ) {
    return $currency ? $currency : 'INR';
}
add_filter( 'woocommerce_currency', 'ecocart_default_wc_currency' );

/**
 * Update header cart count automatically via WooCommerce AJAX cart fragments
 */
function ecocart_cart_count_fragment( $fragments ) {
    $count = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
    ob_start();
    ?>
    <span class="cart-badge" id="headerCartBadge" data-count="<?php echo esc_attr( $count ); ?>"><?php echo esc_html( $count ); ?></span>
    <?php
    $fragments['#headerCartBadge'] = ob_get_clean();
    return $fragments;
}
add_filter( 'woocommerce_add_to_cart_fragments', 'ecocart_cart_count_fragment' );

/**
 * Configure WooCommerce checkout fields cleanly (INR / India friendly)
 */
function ecocart_customize_checkout_fields( $fields ) {
    if ( isset( $fields['billing']['billing_phone'] ) ) {
        $fields['billing']['billing_phone']['required']    = true;
        $fields['billing']['billing_phone']['placeholder'] = '+91 98765 43210';
    }
    if ( isset( $fields['billing']['billing_postcode'] ) ) {
        $fields['billing']['billing_postcode']['label']       = 'PIN Code';
        $fields['billing']['billing_postcode']['placeholder'] = '560038';
    }
    if ( isset( $fields['order']['order_comments'] ) ) {
        $fields['order']['order_comments']['placeholder'] = 'Delivery instructions, gate code, or gift note...';
    }
    return $fields;
}
add_filter( 'woocommerce_checkout_fields', 'ecocart_customize_checkout_fields' );

/**
 * Add subtle trust reassurance below the real WooCommerce Place Order button
 */
function ecocart_checkout_trust_notes() {
    echo '<div style="margin-top:0.85rem;font-size:0.82rem;color:#506156;display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;">';
    echo '<span>🔒 SSL Encrypted Checkout</span>';
    echo '<span>🌿 100% Plastic-Free Shipping</span>';
    echo '<span>↺ 7-Day Easy Replacement</span>';
    echo '</div>';
}
add_action( 'woocommerce_review_order_after_submit', 'ecocart_checkout_trust_notes' );

/**
 * Helper: render a consistent EcoCart product card from a real WC_Product object
 */
function ecocart_render_wc_product_card( $product ) {
    if ( ! $product || ! is_a( $product, 'WC_Product' ) ) {
        return;
    }

    $id        = $product->get_id();
    $permalink = get_permalink( $id );
    $image_url = get_the_post_thumbnail_url( $id, 'woocommerce_thumbnail' );
    if ( ! $image_url ) {
        $image_url = ECOCART_THEME_URI . '/assets/images/hero-main.jpg';
    }

    $terms    = get_the_terms( $id, 'product_cat' );
    $cat_name = ( $terms && ! is_wp_error( $terms ) ) ? $terms[0]->name : 'Sustainable';
    $avg      = (float) $product->get_average_rating();
    $rev_cnt  = (int) $product->get_review_count();
    $on_sale  = $product->is_on_sale();
    ?>
    <article class="product-card" data-product-id="<?php echo esc_attr( $id ); ?>">
        <div class="product-media">
            <div class="product-badges">
                <?php if ( $on_sale ) : ?>
                    <span class="badge badge--sale">Sale</span>
                <?php elseif ( $product->is_featured() ) : ?>
                    <span class="badge badge--forest">Featured</span>
                <?php else : ?>
                    <span class="badge badge--surface">Eco</span>
                <?php endif; ?>
            </div>
            <a href="<?php echo esc_url( $permalink ); ?>" aria-label="<?php echo esc_attr( $product->get_name() ); ?>">
                <img src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo esc_attr( $product->get_name() ); ?>" loading="lazy">
            </a>
            <?php if ( $product->is_purchasable() && $product->is_in_stock() ) : ?>
                <a href="<?php echo esc_url( $product->add_to_cart_url() ); ?>"
                   data-quantity="1"
                   data-product_id="<?php echo esc_attr( $id ); ?>"
                   class="product-quick-add add_to_cart_button ajax_add_to_cart"
                   rel="nofollow">
                    + Add to Cart
                </a>
            <?php endif; ?>
        </div>
        <div class="product-body">
            <div class="product-cat"><?php echo esc_html( $cat_name ); ?></div>
            <h3 class="product-title">
                <a href="<?php echo esc_url( $permalink ); ?>"><?php echo esc_html( $product->get_name() ); ?></a>
            </h3>
            <?php if ( $rev_cnt > 0 ) : ?>
                <div class="product-rating">
                    <span class="stars" aria-hidden="true"><?php echo esc_html( str_repeat( '★', (int) round( $avg ) ) . str_repeat( '☆', max( 0, 5 - (int) round( $avg ) ) ) ); ?></span>
                    <span><?php echo esc_html( number_format( $avg, 1 ) ); ?> (<?php echo esc_html( $rev_cnt ); ?>)</span>
                </div>
            <?php endif; ?>
            <div class="product-footer">
                <div class="price-group ecocart-wc-price">
                    <?php echo wp_kses_post( $product->get_price_html() ); ?>
                </div>
                <?php if ( $product->is_purchasable() && $product->is_in_stock() ) : ?>
                    <a href="<?php echo esc_url( $product->add_to_cart_url() ); ?>"
                       data-quantity="1"
                       data-product_id="<?php echo esc_attr( $id ); ?>"
                       class="product-add-mobile add_to_cart_button ajax_add_to_cart"
                       aria-label="Add <?php echo esc_attr( $product->get_name() ); ?> to cart"
                       rel="nofollow">+</a>
                <?php endif; ?>
            </div>
        </div>
    </article>
    <?php
}
