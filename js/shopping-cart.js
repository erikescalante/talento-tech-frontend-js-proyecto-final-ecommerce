import { getCart, emptyCartStorage } from "./storage.js";
import { renderFooter, updateCounter, createCard, dotsForNumber, showMessage } from "./ui.js";
import { deleteProduct, emptyCart } from "./shopping-cart-functions.js";

const createSummaryRow = (label, value, className = "summary-row") => {
    const row = document.createElement("p");
    row.classList.add(className);

    const labelSpan = document.createElement("span");
    labelSpan.textContent = label;

    const valueSpan = document.createElement("span");
    valueSpan.textContent = value;

    row.appendChild(labelSpan);
    row.appendChild(valueSpan);

    return row;
};

const renderPurchaseSummary = (cart, summaryContainer) => {
    if (!summaryContainer || !cart.length) return;

    const title = document.createElement("h2");
    title.textContent = "Purchase Summary";

    const list = document.createElement("ul");
    list.classList.add("summary-list");

    let total = 0;
    let totalSavings = 0;

    const fragment = document.createDocumentFragment();
    for (const product of cart) {
        total += Number(product.price);
        if (product.oldPrice) {
            totalSavings += Number(product.oldPrice) - Number(product.price);
        }

        const li = document.createElement("li");
        li.classList.add("summary-item");

        const itemName = document.createElement("span");
        itemName.textContent = product.name;

        const itemPrice = document.createElement("span");
        itemPrice.textContent = `$${dotsForNumber(product.price)}`;

        li.appendChild(itemName);
        li.appendChild(itemPrice);
        fragment.appendChild(li);
    }
    list.appendChild(fragment);

    const totalsBox = document.createElement("div");
    totalsBox.classList.add("summary-totals");
    totalsBox.appendChild(createSummaryRow("Products:", String(cart.length)));

    if (totalSavings > 0) {
        totalsBox.appendChild(
            createSummaryRow("Combo savings:", `-$${dotsForNumber(totalSavings)}`, "summary-discount")
        );
    }

    totalsBox.appendChild(
        createSummaryRow("Total:", `$${dotsForNumber(total)}`, "summary-total")
    );

    const checkoutBtn = document.createElement("button");
    checkoutBtn.classList.add("btn", "btn-checkout");
    checkoutBtn.textContent = "Complete Purchase";
    checkoutBtn.addEventListener("click", () => {
        showMessage(`Thank you for your purchase at Kitten Café! Total: $${dotsForNumber(total)}`);
        emptyCartStorage();
        updateCounter([]);
        renderShoppingCart();
    });

    summaryContainer.appendChild(title);
    summaryContainer.appendChild(list);
    summaryContainer.appendChild(totalsBox);
    summaryContainer.appendChild(checkoutBtn);
};

const renderCartActions = (cart, actionsContainer) => {
    if (!actionsContainer) return;

    const menuLink = document.createElement("a");
    menuLink.href = "../index.html";
    menuLink.classList.add("btn", "cart-link-btn");
    menuLink.textContent = cart.length ? "Continue Shopping" : "Explore Menu";
    actionsContainer.appendChild(menuLink);

    if (!cart.length) return;

    const emptyBtn = document.createElement("button");
    emptyBtn.classList.add("btn", "btn-remove");
    emptyBtn.textContent = "Empty Cart";
    emptyBtn.addEventListener("click", () => {
        emptyCart();
        renderShoppingCart();
    });

    actionsContainer.appendChild(emptyBtn);
};

const renderShoppingCart = () => {
    const cart = getCart();
    updateCounter(cart);

    const container = document.getElementById("cart-container");
    const divActions = document.getElementById("cart-actions");
    const summaryContainer = document.getElementById("purchase-summary");

    // Limpiar contenedores antes de volver a renderizar
    container.innerHTML = "";
    divActions.innerHTML = "";
    summaryContainer.innerHTML = "";

    if (!cart.length) {
        const message = document.createElement("p");
        message.classList.add("empty-cart-message");
        message.textContent = "The shopping cart is empty";

        container.appendChild(message);
        renderCartActions(cart, divActions);
        return;
    }

    const fragment = document.createDocumentFragment();
    cart.forEach((product, index) => {
        const card = createCard(
            product,
            "../",
            "remove from cart",
            "btn-remove",
            () => {
                deleteProduct(index);
                renderShoppingCart();
            }
        );
        fragment.appendChild(card);
    });

    container.appendChild(fragment);
    renderCartActions(cart, divActions);
    renderPurchaseSummary(cart, summaryContainer);
};

document.addEventListener("DOMContentLoaded", () => {
    renderFooter("footer-shopping-cart", "../data/footer-links.json", "../");
    renderShoppingCart();
});
