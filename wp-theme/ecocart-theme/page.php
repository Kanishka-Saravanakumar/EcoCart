<?php
/**
 * EcoCart — Standard Page Template (renders WooCommerce Cart, Checkout, My Account & Contact pages)
 */
get_header();
?>

<section class="page-banner">
    <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a>
            <span aria-hidden="true">/</span>
            <span><?php the_title(); ?></span>
        </nav>
        <h1><?php the_title(); ?></h1>
    </div>
</section>

<section class="section">
    <div class="container ecocart-page-content">
        <?php
        while ( have_posts() ) :
            the_post();
            the_content();
        endwhile;
        ?>
    </div>
</section>

<?php get_footer(); ?>
