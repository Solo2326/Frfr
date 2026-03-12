/**
 * Landa Analytics & Event Tracking
 * Simple, lightweight event tracking wrapper for GA4 / GTM
 */

document.addEventListener('DOMContentLoaded', () => {
    // Look for all elements with a data-track attribute
    const trackableElements = document.querySelectorAll('[data-track]');

    trackableElements.forEach(element => {
        element.addEventListener('click', (e) => {
            const trackAction = element.getAttribute('data-track');
            
            // Format for Google Tag Manager's dataLayer
            if (window.dataLayer) {
                window.dataLayer.push({
                    'event': 'cta_click',
                    'action_id': trackAction,
                    'location': window.location.pathname
                });
            }

            // Fallback / Direct for simple Google Analytics tags (gtag.js)
            if (typeof window.gtag !== 'undefined') {
                window.gtag('event', trackAction, {
                    'event_category': 'Engagement',
                    'event_label': 'CTA Click'
                });
            }

            // Optional: Log to console in development
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                console.log(`[Tracking] User clicked: ${trackAction}`);
            }
        });
    });
});
