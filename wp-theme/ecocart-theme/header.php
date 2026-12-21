<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/svg+xml" href="<?php echo esc_url( ECOCART_THEME_URI . '/assets/images/favicon.svg' ); ?>">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<a class="skip-link" href="#main-content">Skip to main content</a>

<?php
$shop_url    = class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' );
$cart_url    = class_exists( 'WooCommerce' ) ? wc_get_cart_url() : home_url( '/cart/' );
$account_url = class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/my-account/' );
$cart_count  = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
?>

<div class="announcement-bar">
    Free plastic-free shipping on orders over <strong>₹999</strong> &nbsp;•&nbsp; Use code <strong>GREEN10</strong> for 10% off &nbsp;•&nbsp; <a href="<?php echo esc_url( $shop_url ); ?>">Shop essentials</a>
</div>

<header class="site-header" id="siteHeader">
    <div class="container header-inner">
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand" aria-label="EcoCart Home">
            <span class="brand-mark">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
            </span>
            <span class="brand-name">EcoCart</span>
        </a>

        <nav class="primary-nav" aria-label="Primary Navigation">
            <?php
            if ( has_nav_menu( 'primary' ) ) {
                wp_nav_menu( array(
                    'theme_location' => 'primary',
                    'container'      => false,
                    'menu_class'     => 'primary-nav',
                    'depth'          => 1,
                ) );
            } else {
                ?>
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="nav-link<?php echo is_front_page() ? ' is-active' : ''; ?>">Home</a>
                <a href="<?php echo esc_url( $shop_url ); ?>" class="nav-link<?php echo ( function_exists( 'is_shop' ) && is_shop() ) ? ' is-active' : ''; ?>">Shop</a>
                <a href="<?php echo esc_url( home_url( '/categories/' ) ); ?>" class="nav-link">Categories</a>
                <a href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>" class="nav-link">About Us</a>
                <a href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>" class="nav-link">Contact</a>
                <?php
            }
            ?>
        </nav>

        <div class="header-actions">
            <button type="button" class="icon-btn" id="openSearchBtn" aria-label="Search products">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            </button>
            <a href="<?php echo esc_url( $account_url ); ?>" class="icon-btn" aria-label="My Account">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M19 21a7 7 0 0 0-14 0"/><circle cx="12" cy="8" r="4"/></svg>
            </a>
            <a href="<?php echo esc_url( $cart_url ); ?>" class="icon-btn" aria-label="Shopping Cart">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
                <span class="cart-badge" id="headerCartBadge" data-count="<?php echo esc_attr( $cart_count ); ?>"><?php echo esc_html( $cart_count ); ?></span>
            </a>
            <button type="button" class="icon-btn menu-toggle" id="openMenuBtn" aria-label="Open menu" aria-expanded="false">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            </button>
        </div>
    </div>
</header>

<div class="drawer-backdrop" id="drawerBackdrop"></div>
<aside class="mobile-drawer" id="mobileDrawer" aria-label="Mobile Navigation" aria-hidden="true">
    <div class="mobile-drawer-head">
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand">
            <span class="brand-name">EcoCart</span>
        </a>
        <button type="button" class="icon-btn" id="closeMenuBtn" aria-label="Close menu">✕</button>
    </div>
    <nav class="mobile-nav-list">
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="mobile-nav-link"><span>Home</span><span>→</span></a>
        <a href="<?php echo esc_url( $shop_url ); ?>" class="mobile-nav-link"><span>Shop</span><span>→</span></a>
        <a href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>" class="mobile-nav-link"><span>About Us</span><span>→</span></a>
        <a href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>" class="mobile-nav-link"><span>Contact</span><span>→</span></a>
        <a href="<?php echo esc_url( $account_url ); ?>" class="mobile-nav-link"><span>My Account</span><span>→</span></a>
        <a href="<?php echo esc_url( $cart_url ); ?>" class="mobile-nav-link"><span>Shopping Cart</span><span>→</span></a>
    </nav>
</aside>

<div class="search-modal" id="searchModal" role="dialog" aria-modal="true" aria-label="Search EcoCart products" aria-hidden="true">
    <div class="search-modal-panel">
        <div class="search-input-row">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input type="search" id="globalSearchInput" placeholder="Search bamboo, copper bottle, soap, totes..." autocomplete="off">
            <button type="button" class="icon-btn" id="closeSearchBtn" aria-label="Close search">✕</button>
        </div>
        <div class="search-results" id="globalSearchResults"></div>
    </div>
</div>

<main id="main-content">
