import { getCart } from "./storage.js";
import { renderFooter, updateCounter } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const cart = getCart();
    updateCounter(cart);
    renderFooter("footer-about", "../data/footer-links.json", "../")
});
