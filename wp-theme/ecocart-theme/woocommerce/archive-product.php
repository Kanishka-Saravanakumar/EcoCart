<?php
/**
 * EcoCart — WooCommerce Shop & Category Archive Template
 */
get_header();
?>

<section class="page-banner">
    <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a>
            <span aria-hidden="true">/</span>
            <span><?php woocommerce_page_title(); ?></span>
        </nav>
        <h1><?php woocommerce_page_title(); ?></h1>
    </div>
</section>

<section class="section">
    <div class="container">
        <?php if ( woocommerce_product_loop() ) : ?>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem;">
                <?php do_action( 'woocommerce_before_shop_loop' ); ?>
            </div>
            <div class="product-grid">
                <?php
                while ( have_posts() ) :
                    the_post();
                    global $product;
                    ecocart_render_wc_product_card( $product );
                endwhile;
                ?>
            </div>
            <div style="margin-top:2.5rem;">
                <?php do_action( 'woocommerce_after_shop_loop' ); ?>
            </div>
        <?php else : ?>
            <?php do_action( 'woocommerce_no_products_found' ); ?>
        <?php endif; ?>
    </div>
</section>

<?php get_footer(); ?>
