<?php
/**
 * Template Name: EcoCart Contact Page
 * Saves inquiries directly into MySQL wp_ecocart_contact_messages.
 */
get_header();
?>

<section class="page-banner">
    <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a>
            <span aria-hidden="true">/</span>
            <span>Contact Us</span>
        </nav>
        <h1>We'd love to hear from you</h1>
        <p>Questions about materials, gifting, or your order? Messages are saved directly to our store database.</p>
    </div>
</section>

<section class="section">
    <div class="container contact-grid">
        <div class="card-panel">
            <h2 style="font-size:1.55rem;margin-bottom:1.25rem;">Send a Message</h2>
            <form data-wp-contact style="display:flex;flex-direction:column;gap:1.1rem;">
                <div class="form-grid-2">
                    <div class="form-group">
                        <label class="form-label" for="wpContactName">Full Name *</label>
                        <input type="text" id="wpContactName" name="name" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label" for="wpContactEmail">Email Address *</label>
                        <input type="email" id="wpContactEmail" name="email" class="form-control" required>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label" for="wpContactSubject">Subject *</label>
                    <input type="text" id="wpContactSubject" name="subject" class="form-control" required>
                </div>
                <div class="form-group">
                    <label class="form-label" for="wpContactMessage">Message *</label>
                    <textarea id="wpContactMessage" name="message" rows="5" class="form-control" required minlength="12"></textarea>
                </div>
                <button type="submit" class="btn btn--primary btn--lg" style="align-self:flex-start;">Send Message</button>
            </form>
        </div>

        <aside class="card-panel">
            <h2 style="font-size:1.45rem;margin-bottom:1.25rem;">Store Details</h2>
            <div class="contact-info-stack">
                <div class="contact-item">
                    <div>
                        <h3>Email</h3>
                        <p>hello@ecocart.in</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div>
                        <h3>Phone</h3>
                        <p>+91 80 4123 0000 (Mon–Sat, 10 AM–6 PM IST)</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div>
                        <h3>Address</h3>
                        <p>42 Greenview Lane, Indiranagar<br>Bengaluru, Karnataka 560038</p>
                    </div>
                </div>
            </div>
        </aside>
    </div>
</section>

<?php get_footer(); ?>
