/**
 * WhatsApp Floating Action Button & Interactive Pop-up Notification
 * Del Valle Construcciones
 * Aligned with docs/lifecycle/standards.md & jpvs-web reference
 */
document.addEventListener('DOMContentLoaded', () => {
    const popupCard = document.getElementById('wa-popup-card');
    const closeBtn = document.getElementById('wa-close-btn');
    const fabBtn = document.getElementById('wa-fab-btn');
    const unreadBadge = document.getElementById('wa-unread-badge');

    let isPopupOpen = false;

    function showPopup() {
        if (isPopupOpen || !popupCard) return;
        isPopupOpen = true;

        popupCard.classList.add('wa-card--active');

        if (fabBtn) {
            fabBtn.setAttribute('aria-expanded', 'true');
        }
        if (unreadBadge) {
            unreadBadge.style.display = 'none';
        }
    }

    function hidePopup() {
        if (!popupCard) return;
        isPopupOpen = false;

        popupCard.classList.remove('wa-card--active');

        if (fabBtn) {
            fabBtn.setAttribute('aria-expanded', 'false');
        }
    }

    function togglePopup() {
        if (isPopupOpen) {
            hidePopup();
        } else {
            showPopup();
        }
    }

    // Toggle card when clicking floating WhatsApp button
    if (fabBtn) {
        fabBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePopup();
        });
    }

    // Close button event with session persistence
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            try {
                sessionStorage.setItem('delvalle_wa_dismissed', 'true');
            } catch (err) {
                // Ignore storage errors in restricted contexts
            }
            hidePopup();
        });
    }

    // Close card when clicking outside
    document.addEventListener('click', (e) => {
        if (!isPopupOpen || !popupCard) return;
        const target = e.target;
        if (target && !popupCard.contains(target) && (!fabBtn || !fabBtn.contains(target))) {
            hidePopup();
        }
    });

    // Automatically deploy WhatsApp card and trigger Toastify notification after exactly 5 seconds
    setTimeout(() => {
        let isDismissed = false;
        try {
            isDismissed = sessionStorage.getItem('delvalle_wa_dismissed') === 'true';
        } catch (err) {
            isDismissed = false;
        }

        if (isDismissed) return;

        // Open the interactive popup card
        showPopup();

        // Trigger toast notification card via Toastify JS library
        if (typeof Toastify === 'function') {
            Toastify({
                text: "💬 ¿Tienes alguna consulta sobre tu proyecto o remodelación? ¡Escríbenos sin compromiso!",
                duration: 6500,
                newWindow: true,
                close: true,
                gravity: "bottom",
                position: "left",
                stopOnFocus: true,
                style: {
                    background: "linear-gradient(135deg, #1a1c1e 0%, #004d49 100%)",
                    color: "#ffffff",
                    border: "1px solid rgba(121, 247, 235, 0.45)",
                    borderRadius: "14px",
                    boxShadow: "0 12px 36px rgba(0, 0, 0, 0.45)",
                    padding: "14px 20px",
                    fontSize: "14px",
                    fontFamily: "'Work Sans', sans-serif",
                    fontWeight: "500",
                    lineHeight: "1.4",
                    cursor: "pointer",
                    maxWidth: "380px"
                },
                onClick: function () {
                    window.open(
                        "https://wa.me/56964475866?text=Hola%20Del%20Valle%20Construcciones%2C%20quisiera%20cotizar%20un%20proyecto.",
                        "_blank"
                    );
                }
            }).showToast();
        }
    }, 5000);
});
