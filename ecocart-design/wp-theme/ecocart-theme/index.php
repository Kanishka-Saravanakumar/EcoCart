<?php
get_header();
?>
<section class="section">
    <div class="container">
        <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
            <article style="margin-bottom:2rem;">
                <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                <div><?php the_excerpt(); ?></div>
            </article>
        <?php endwhile; else : ?>
            <p>No content found.</p>
        <?php endif; ?>
    </div>
</section>
<?php get_footer(); ?>
