<?php
/**
 * EcoCart — MySQL / MariaDB Database Setup ($wpdb + dbDelta)
 * Creates custom SQL tables for Newsletter Subscribers and Contact Messages
 * inside your existing WordPress database configured in wp-config.php.
 * Also adds a simple "EcoCart SQL" viewer page in WP Admin.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function ecocart_create_custom_tables() {
    global $wpdb;
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';

    $charset_collate = $wpdb->get_charset_collate();
    $newsletter_tbl  = $wpdb->prefix . 'ecocart_newsletter';
    $contact_tbl     = $wpdb->prefix . 'ecocart_contact_messages';

    $sql_newsletter = "CREATE TABLE $newsletter_tbl (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        email VARCHAR(191) NOT NULL,
        source VARCHAR(60) NOT NULL DEFAULT 'website',
        status VARCHAR(20) NOT NULL DEFAULT 'subscribed',
        subscribed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY  (id),
        UNIQUE KEY uniq_ecocart_email (email)
    ) $charset_collate;";

    $sql_contact = "CREATE TABLE $contact_tbl (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        full_name VARCHAR(120) NOT NULL,
        email VARCHAR(191) NOT NULL,
        subject VARCHAR(191) NOT NULL,
        message TEXT NOT NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'new',
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY  (id),
        KEY idx_ecocart_status (status),
        KEY idx_ecocart_created (created_at)
    ) $charset_collate;";

    dbDelta( $sql_newsletter );
    dbDelta( $sql_contact );

    update_option( 'ecocart_db_version', '1.0.0' );
}
add_action( 'after_switch_theme', 'ecocart_create_custom_tables' );

/**
 * Ensure tables exist even if theme files were updated in place
 */
function ecocart_maybe_install_tables() {
    if ( get_option( 'ecocart_db_version' ) !== '1.0.0' ) {
        ecocart_create_custom_tables();
    }
}
add_action( 'admin_init', 'ecocart_maybe_install_tables' );

/**
 * WP Admin page to view real SQL records & run one-click WooCommerce product seeding
 */
function ecocart_register_admin_page() {
    add_menu_page(
        'EcoCart Backend & SQL',
        'EcoCart SQL',
        'manage_options',
        'ecocart-sql-dashboard',
        'ecocart_render_admin_dashboard',
        'dashicons-store',
        56
    );
}
add_action( 'admin_menu', 'ecocart_register_admin_page' );

function ecocart_render_admin_dashboard() {
    if ( ! current_user_can( 'manage_options' ) ) {
        return;
    }

    global $wpdb;
    $newsletter_tbl = $wpdb->prefix . 'ecocart_newsletter';
    $contact_tbl    = $wpdb->prefix . 'ecocart_contact_messages';

    $seed_notice = '';
    if ( isset( $_POST['ecocart_seed_now'] ) && check_admin_referer( 'ecocart_seed_action' ) ) {
        if ( function_exists( 'ecocart_seed_woocommerce_catalog' ) ) {
            $result = ecocart_seed_woocommerce_catalog();
            $seed_notice = $result;
        }
    }

    $subscribers = $wpdb->get_results( "SELECT id, email, source, status, subscribed_at FROM $newsletter_tbl ORDER BY subscribed_at DESC LIMIT 50" );
    $messages    = $wpdb->get_results( "SELECT id, full_name, email, subject, message, status, created_at FROM $contact_tbl ORDER BY created_at DESC LIMIT 50" );
    $wc_active   = class_exists( 'WooCommerce' );
    $prod_count  = $wc_active ? (int) wp_count_posts( 'product' )->publish : 0;
    ?>
    <div class="wrap">
        <h1>EcoCart — WooCommerce &amp; MySQL Dashboard</h1>
        <p>Connected database: <code><?php echo esc_html( DB_NAME ); ?></code> (table prefix: <code><?php echo esc_html( $wpdb->prefix ); ?></code>)</p>

        <?php if ( $seed_notice ) : ?>
            <div class="notice notice-success is-dismissible"><p><?php echo esc_html( $seed_notice ); ?></p></div>
        <?php endif; ?>

        <div class="card" style="max-width:780px;padding:16px 20px;margin:16px 0;">
            <h2>WooCommerce Status &amp; Catalog Importer</h2>
            <p>
                <strong>WooCommerce plugin:</strong>
                <?php echo $wc_active ? '✅ Active' : '⚠️ Not Active — install &amp; activate WooCommerce from Plugins → Add New'; ?>
                &nbsp;|&nbsp;
                <strong>Published Products in SQL:</strong> <?php echo esc_html( $prod_count ); ?>
            </p>
            <?php if ( $wc_active ) : ?>
                <form method="post">
                    <?php wp_nonce_field( 'ecocart_seed_action' ); ?>
                    <button type="submit" name="ecocart_seed_now" class="button button-primary">
                        Seed 12 EcoCart Products, 6 Categories &amp; Coupons (GREEN10 / ECO100)
                    </button>
                    <p class="description" style="margin-top:8px;">Safe to click more than once — existing SKUs and coupon codes will not be duplicated.</p>
                </form>
            <?php endif; ?>
        </div>

        <h2 style="margin-top:24px;">Contact Form Inquiries (<code><?php echo esc_html( $contact_tbl ); ?></code>)</h2>
        <table class="widefat striped" style="max-width:1100px;">
            <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Received</th></tr></thead>
            <tbody>
                <?php if ( empty( $messages ) ) : ?>
                    <tr><td colspan="6">No contact messages yet.</td></tr>
                <?php else : foreach ( $messages as $row ) : ?>
                    <tr>
                        <td><?php echo esc_html( $row->id ); ?></td>
                        <td><?php echo esc_html( $row->full_name ); ?></td>
                        <td><?php echo esc_html( $row->email ); ?></td>
                        <td><?php echo esc_html( $row->subject ); ?></td>
                        <td><?php echo esc_html( wp_trim_words( $row->message, 18 ) ); ?></td>
                        <td><?php echo esc_html( $row->created_at ); ?></td>
                    </tr>
                <?php endforeach; endif; ?>
            </tbody>
        </table>

        <h2 style="margin-top:24px;">Newsletter Subscribers (<code><?php echo esc_html( $newsletter_tbl ); ?></code>)</h2>
        <table class="widefat striped" style="max-width:780px;">
            <thead><tr><th>ID</th><th>Email</th><th>Source</th><th>Status</th><th>Subscribed At</th></tr></thead>
            <tbody>
                <?php if ( empty( $subscribers ) ) : ?>
                    <tr><td colspan="5">No newsletter subscribers yet.</td></tr>
                <?php else : foreach ( $subscribers as $row ) : ?>
                    <tr>
                        <td><?php echo esc_html( $row->id ); ?></td>
                        <td><?php echo esc_html( $row->email ); ?></td>
                        <td><?php echo esc_html( $row->source ); ?></td>
                        <td><?php echo esc_html( $row->status ); ?></td>
                        <td><?php echo esc_html( $row->subscribed_at ); ?></td>
                    </tr>
                <?php endforeach; endif; ?>
            </tbody>
        </table>
    </div>
    <?php
}
