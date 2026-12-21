<?php
/**
 * EcoCart — Dynamic Homepage (front-page.php)
 * Pulls REAL WooCommerce categories and products directly from MySQL.
 */

get_header();

$shop_url = class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' );
?>

<!-- Hero Section -->
<section class="hero">
    <div class="container hero-grid">
        <div>
            <p class="hero-eyebrow">EcoCart — Sustainable Living</p>
            <h1 class="hero-title">Shop Green.<br>Live Clean.</h1>
            <p class="hero-lead">
                Everyday plastic-free essentials designed to feel calm in your home and gentle on the planet—from bamboo oral care and beeswax wraps to lasting steel and copper staples.
            </p>
            <div class="hero-actions">
                <a href="<?php echo esc_url( $shop_url ); ?>" class="btn btn--primary btn--lg">Explore Shop</a>
                <a href="#categories" class="btn btn--outline btn--lg">Browse Categories</a>
            </div>
            <div class="hero-meta">
                <div class="hero-meta-item"><span>100% Plastic-Free Shipping</span></div>
                <div class="hero-meta-item"><span>Natural, Tested Materials</span></div>
                <div class="hero-meta-item"><span>INR Pricing &amp; Fast Dispatch</span></div>
            </div>
        </div>
        <div class="hero-visual">
            <div class="hero-image-frame">
                <img src="<?php echo esc_url( ECOCART_THEME_URI . '/assets/images/hero-main.jpg' ); ?>" alt="EcoCart sustainable essentials">
            </div>
        </div>
    </div>
</section>

<!-- Shop by Category (Live WooCommerce Terms) -->
<section class="section" id="categories">
    <div class="container">
        <div class="section-header">
            <div>
                <span class="eyebrow">Explore Departments</span>
                <h2 class="section-title">Shop by Category</h2>
            </div>
            <a href="<?php echo esc_url( $shop_url ); ?>" class="section-link">View all products →</a>
        </div>
        <div class="category-grid">
            <?php
            $cats = get_terms( array(
                'taxonomy'   => 'product_cat',
                'hide_empty' => false,
                'exclude'    => array( get_option( 'default_product_cat' ) ),
                'number'     => 6,
            ) );

            if ( ! is_wp_error( $cats ) && ! empty( $cats ) ) :
                foreach ( $cats as $cat ) :
                    $thumb_id = get_term_meta( $cat->term_id, 'thumbnail_id', true );
                    $img_url  = $thumb_id ? wp_get_attachment_image_url( $thumb_id, 'medium' ) : ECOCART_THEME_URI . '/assets/images/prod-beeswax-wraps.jpg';
                    $link     = get_term_link( $cat );
                    ?>
                    <a href="<?php echo esc_url( is_wp_error( $link ) ? $shop_url : $link ); ?>" class="category-card">
                        <div class="category-thumb">
                            <img src="<?php echo esc_url( $img_url ); ?>" alt="<?php echo esc_attr( $cat->name ); ?>" loading="lazy">
                        </div>
                        <div class="category-title"><span><?php echo esc_html( $cat->name ); ?></span><span>→</span></div>
                        <div class="category-count"><?php echo esc_html( $cat->count ); ?> <?php echo $cat->count === 1 ? 'item' : 'items'; ?></div>
                    </a>
                    <?php
                endforeach;
            else :
                echo '<p style="grid-column:1/-1;color:var(--text-muted);">Open <strong>WP Admin → EcoCart SQL</strong> to seed the 6 categories and 12 products into WooCommerce.</p>';
            endif;
            ?>
        </div>
    </div>
</section>

<!-- Featured Products (Live WooCommerce SQL Query) -->
<section class="section section--warm">
    <div class="container">
        <div class="section-header">
            <div>
                <span class="eyebrow">Curated Picks</span>
                <h2 class="section-title">Featured Products</h2>
            </div>
            <a href="<?php echo esc_url( $shop_url ); ?>" class="section-link">Shop all →</a>
        </div>
        <div class="product-grid">
            <?php
            if ( class_exists( 'WooCommerce' ) ) :
                $featured = wc_get_products( array(
                    'status'   => 'publish',
                    'limit'    => 8,
                    'featured' => true,
                ) );
                if ( empty( $featured ) ) {
                    $featured = wc_get_products( array( 'status' => 'publish', 'limit' => 8 ) );
                }
                foreach ( $featured as $wc_product ) {
                    ecocart_render_wc_product_card( $wc_product );
                }
            endif;
            ?>
        </div>
    </div>
</section>

<!-- Newsletter (Writes Directly to MySQL wp_ecocart_newsletter) -->
<section class="section">
    <div class="container">
        <div class="newsletter-box">
            <div>
                <span class="eyebrow">Stay Informed</span>
                <h2>Get calm living tips &amp; seasonal launches</h2>
                <p>Occasional notes on low-waste swaps, plastic-free kitchen care, and new artisan releases.</p>
            </div>
            <form class="newsletter-form" data-wp-newsletter novalidate>
                <label for="wpNewsletterEmail" class="sr-only">Email address</label>
                <input type="email" id="wpNewsletterEmail" name="email" class="newsletter-input" placeholder="you@example.com" required>
                <button type="submit" class="btn btn--primary">Subscribe</button>
                <p class="newsletter-feedback" aria-live="polite"></p>
            </form>
        </div>
    </div>
</section>

<?php get_footer(); ?>
