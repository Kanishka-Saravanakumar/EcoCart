<?php
/**
 * EcoCart — Secure AJAX & REST API Handlers (MySQL via $wpdb)
 * Saves Newsletter signups and Contact Form inquiries into real SQL tables.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * AJAX: Newsletter Subscribe -> MySQL wp_ecocart_newsletter
 */
function ecocart_handle_newsletter_ajax() {
    check_ajax_referer( 'ecocart_nonce', 'nonce' );

    $email = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
    if ( ! is_email( $email ) ) {
        wp_send_json_error( array( 'message' => 'Please enter a valid email address.' ), 400 );
    }

    global $wpdb;
    $table  = $wpdb->prefix . 'ecocart_newsletter';
    $exists = $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $table WHERE email = %s", $email ) );

    if ( $exists ) {
        wp_send_json_success( array( 'message' => 'You are already subscribed to EcoCart updates.' ) );
    }

    $inserted = $wpdb->insert(
        $table,
        array(
            'email'         => $email,
            'source'        => 'website',
            'status'        => 'subscribed',
            'subscribed_at' => current_time( 'mysql' ),
        ),
        array( '%s', '%s', '%s', '%s' )
    );

    if ( false === $inserted ) {
        wp_send_json_error( array( 'message' => 'Could not save your subscription right now. Please try again.' ), 500 );
    }

    wp_send_json_success( array( 'message' => 'Thank you for subscribing to EcoCart!' ) );
}
add_action( 'wp_ajax_ecocart_newsletter', 'ecocart_handle_newsletter_ajax' );
add_action( 'wp_ajax_nopriv_ecocart_newsletter', 'ecocart_handle_newsletter_ajax' );

/**
 * AJAX: Contact Form Submission -> MySQL wp_ecocart_contact_messages
 */
function ecocart_handle_contact_ajax() {
    check_ajax_referer( 'ecocart_nonce', 'nonce' );

    $name    = isset( $_POST['name'] ) ? sanitize_text_field( wp_unslash( $_POST['name'] ) ) : '';
    $email   = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
    $subject = isset( $_POST['subject'] ) ? sanitize_text_field( wp_unslash( $_POST['subject'] ) ) : '';
    $message = isset( $_POST['message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['message'] ) ) : '';

    if ( strlen( $name ) < 2 || ! is_email( $email ) || strlen( $subject ) < 3 || strlen( $message ) < 12 ) {
        wp_send_json_error( array( 'message' => 'Please complete all required fields properly.' ), 400 );
    }

    global $wpdb;
    $table = $wpdb->prefix . 'ecocart_contact_messages';

    $inserted = $wpdb->insert(
        $table,
        array(
            'full_name'  => $name,
            'email'      => $email,
            'subject'    => $subject,
            'message'    => $message,
            'status'     => 'new',
            'created_at' => current_time( 'mysql' ),
        ),
        array( '%s', '%s', '%s', '%s', '%s', '%s' )
    );

    if ( false === $inserted ) {
        wp_send_json_error( array( 'message' => 'Unable to submit your message right now.' ), 500 );
    }

    // Optional: send admin email if SMTP is configured
    @wp_mail(
        get_option( 'admin_email' ),
        '[EcoCart Contact] ' . $subject,
        "From: $name <$email>\n\n$message"
    );

    wp_send_json_success( array( 'message' => 'Thanks, ' . $name . '! Your message has been received.' ) );
}
add_action( 'wp_ajax_ecocart_contact', 'ecocart_handle_contact_ajax' );
add_action( 'wp_ajax_nopriv_ecocart_contact', 'ecocart_handle_contact_ajax' );

/**
 * Public REST API endpoint for live product search in the header modal
 * GET /wp-json/ecocart/v1/search?q=copper
 */
function ecocart_register_rest_routes() {
    register_rest_route( 'ecocart/v1', '/search', array(
        'methods'             => 'GET',
        'permission_callback' => '__return_true',
        'callback'            => function ( WP_REST_Request $req ) {
            if ( ! class_exists( 'WooCommerce' ) ) {
                return rest_ensure_response( array() );
            }
            $query = sanitize_text_field( (string) $req->get_param( 'q' ) );
            $args  = array(
                'status' => 'publish',
                'limit'  => 6,
            );
            if ( $query !== '' ) {
                $args['s'] = $query;
            }
            $products = wc_get_products( $args );
            $results  = array();

            foreach ( $products as $p ) {
                $img   = get_the_post_thumbnail_url( $p->get_id(), 'thumbnail' );
                $terms = get_the_terms( $p->get_id(), 'product_cat' );
                $results[] = array(
                    'id'       => $p->get_id(),
                    'name'     => $p->get_name(),
                    'category' => ( $terms && ! is_wp_error( $terms ) ) ? $terms[0]->name : 'EcoCart',
                    'price'    => html_entity_decode( wp_strip_all_tags( wc_price( $p->get_price() ) ), ENT_QUOTES, 'UTF-8' ),
                    'url'      => get_permalink( $p->get_id() ),
                    'image'    => $img ? $img : ECOCART_THEME_URI . '/assets/images/hero-main.jpg',
                );
            }
            return rest_ensure_response( $results );
        },
    ) );
}
add_action( 'rest_api_init', 'ecocart_register_rest_routes' );
