import { getCart } from "./storage.js";
import { renderFooter, updateCounter, fetchJSON } from "./ui.js";

const createStatCard = (count, label, description) => {
    const card = document.createElement("article");
    card.classList.add("info-card", "stat-card");

    const number = document.createElement("p");
    number.classList.add("stat-number");
    number.textContent = String(count);

    const title = document.createElement("h3");
    title.textContent = label;

    const text = document.createElement("p");
    text.textContent = description;

    const link = document.createElement("a");
    link.href = "../index.html";
    link.classList.add("btn", "cart-link-btn");
    link.textContent = "View Menu";

    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(text);
    card.appendChild(link);

    return card;
};

const renderAboutStats = async () => {
    const statsContainer = document.getElementById("about-stats");
    if (!statsContainer) return;

    const [drinks, desserts, combos] = await Promise.all([
        fetchJSON("../data/drinks.json"),
        fetchJSON("../data/desserts.json"),
        fetchJSON("../data/combos.json")
    ]);

    const fragment = document.createDocumentFragment();
    fragment.appendChild(
        createStatCard(drinks.length, "Drinks", "Hot coffees, teas, and comforting chocolate beverages.")
    );
    fragment.appendChild(
        createStatCard(desserts.length, "Desserts", "Freshly prepared cakes, brownies, flan, and churros.")
    );
    fragment.appendChild(
        createStatCard(combos.length, "Kitten Combos", "Special discounted pairings ready for your coffee break.")
    );

    statsContainer.appendChild(fragment);
};

const renderFaq = async () => {
    const faqContainer = document.getElementById("faq-container");
    if (!faqContainer) return;

    const faqs = await fetchJSON("../data/faqs.json");
    if (!faqs || faqs.length === 0) return;

    const fragment = document.createDocumentFragment();

    for (const item of faqs) {
        const faqItem = document.createElement("article");
        faqItem.classList.add("faq-item");

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.classList.add("faq-question");

        const questionText = document.createElement("span");
        questionText.textContent = item.question;

        const indicator = document.createElement("span");
        indicator.classList.add("faq-indicator");
        indicator.textContent = "+";

        toggleBtn.appendChild(questionText);
        toggleBtn.appendChild(indicator);

        const answer = document.createElement("p");
        answer.classList.add("faq-answer");
        answer.textContent = item.answer;

        toggleBtn.addEventListener("click", () => {
            faqItem.classList.toggle("active");
            indicator.textContent = faqItem.classList.contains("active") ? "-" : "+";
        });

        faqItem.appendChild(toggleBtn);
        faqItem.appendChild(answer);
        fragment.appendChild(faqItem);
    }

    faqContainer.appendChild(fragment);
};

document.addEventListener("DOMContentLoaded", () => {
    const cart = getCart();
    updateCounter(cart);
    renderFooter("footer-about", "../data/footer-links.json", "../");
    renderAboutStats();
    renderFaq();
});
