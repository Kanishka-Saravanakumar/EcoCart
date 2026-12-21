<?php
/**
 * EcoCart — WooCommerce Single Product Template
 */
get_header();
?>

<section class="section">
    <div class="container ecocart-single-product">
        <?php
        while ( have_posts() ) :
            the_post();
            wc_get_template_part( 'content', 'single-product' );
        endwhile;
        ?>
    </div>
</section>

<?php get_footer(); ?>
