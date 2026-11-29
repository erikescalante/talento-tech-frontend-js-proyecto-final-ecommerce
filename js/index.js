import { getCart } from "./storage.js";
import { updateCounter, renderFooter, fetchJSON, createCard } from "./ui.js";
import { addToCart, isProductInCart } from "./shopping-cart-functions.js";

const renderSection = (titleText, items, container, cart) => {
    if (!items || items.length === 0) return;

    const title = document.createElement("h2");
    title.textContent = titleText;
    container.appendChild(title);   

    const section = document.createElement("section");
    section.classList.add("products");

    const fragment = document.createDocumentFragment();
    for (const item of items) {
        const inCart = isProductInCart(cart, item);
        const card = createCard(
            item,
            "./",
            inCart ? "in cart" : "add to cart",
            inCart ? "btn-in-cart" : "",
            (event) => {
                const btn = event.target;
                if (addToCart(item)) {
                    btn.textContent = "in cart";
                    btn.classList.add("btn-in-cart");
                    btn.disabled = true;
                }
            }
        );
        fragment.appendChild(card);
    }

    section.appendChild(fragment);
    container.appendChild(section);
};

const renderHome = async (cart) => {
    const mainContainer = document.getElementById("main-grid-index");
    if (!mainContainer) return;

    const [drinks, desserts, combos] = await Promise.all([
        fetchJSON("./data/drinks.json"),
        fetchJSON("./data/desserts.json"),
        fetchJSON("./data/combos.json")
    ]);

    renderSection("Our Drinks", drinks, mainContainer, cart);
    renderSection("Our Desserts", desserts, mainContainer, cart);
    renderSection("Kitten Combos", combos, mainContainer, cart);
};

document.addEventListener("DOMContentLoaded", () => {
    const cart = getCart();
    updateCounter(cart);
    renderHome(cart);
    renderFooter("footer-home", "./data/footer-links.json", "./");
});
