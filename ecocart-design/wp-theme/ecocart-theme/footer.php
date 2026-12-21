</main>

<footer class="site-footer">
    <div class="container">
        <div class="footer-grid">
            <div>
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand brand--light">
                    <span class="brand-mark">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
                    </span>
                    <span class="brand-name">EcoCart</span>
                </a>
                <p class="footer-bio">
                    Thoughtful, plastic-free everyday essentials designed for modern Indian homes. Crafted to replace disposables with objects worth keeping.
                </p>
                <p class="footer-tagline">Shop Green. Live Clean.</p>
            </div>

            <div>
                <h3 class="footer-heading">Shop</h3>
                <ul class="footer-links">
                    <li><a href="<?php echo esc_url( class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' ) ); ?>">All Products</a></li>
                    <li><a href="<?php echo esc_url( home_url( '/product-category/kitchen/' ) ); ?>">Kitchen Essentials</a></li>
                    <li><a href="<?php echo esc_url( home_url( '/product-category/personal-care/' ) ); ?>">Personal Care</a></li>
                    <li><a href="<?php echo esc_url( home_url( '/product-category/gifts/' ) ); ?>">Starter Kits &amp; Gifts</a></li>
                </ul>
            </div>

            <div>
                <h3 class="footer-heading">Account &amp; Store</h3>
                <ul class="footer-links">
                    <li><a href="<?php echo esc_url( class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/my-account/' ) ); ?>">My Account</a></li>
                    <li><a href="<?php echo esc_url( class_exists( 'WooCommerce' ) ? wc_get_cart_url() : home_url( '/cart/' ) ); ?>">Shopping Cart</a></li>
                    <li><a href="<?php echo esc_url( class_exists( 'WooCommerce' ) ? wc_get_checkout_url() : home_url( '/checkout/' ) ); ?>">Checkout</a></li>
                    <li><a href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>">Contact Us</a></li>
                </ul>
            </div>

            <div>
                <h3 class="footer-heading">Contact</h3>
                <div class="footer-contact-list">
                    <span>hello@ecocart.in</span>
                    <span>+91 80 4123 0000</span>
                    <span>Indiranagar, Bengaluru, India</span>
                </div>
            </div>
        </div>

        <div class="footer-bottom">
            <span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?> — Sustainable Shopping Store.</span>
            <span>Powered by WordPress, WooCommerce &amp; MySQL.</span>
        </div>
    </div>
</footer>

<div id="toastContainer" class="toast-container" aria-live="polite"></div>
<?php wp_footer(); ?>
</body>
</html>
