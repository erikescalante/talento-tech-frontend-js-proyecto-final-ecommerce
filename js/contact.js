import { getCart } from "./storage.js";
import { renderFooter, updateCounter, showMessage } from "./ui.js";

const initContactForm = () => {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        const email = document.getElementById("email").value.trim();
        const fullname = document.getElementById("fullname").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!email || !fullname || !message) {
            event.preventDefault();
            showMessage("Please complete all required fields.");
        }
    });
};

document.addEventListener("DOMContentLoaded", () => {
    const cart = getCart();
    updateCounter(cart);
    renderFooter("footer-contact", "../data/footer-links.json", "../");
    initContactForm();
});
