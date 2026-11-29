export const updateCounter = (cart) => {
    const counter = document.getElementById("cart-counter");
    if (counter) counter.textContent = cart.length || "";
};

export const showMessage = (text) => {
    const existingToast = document.querySelector(".toast-message");
    if (existingToast) existingToast.remove();

    const toast = document.createElement("p");
    toast.classList.add("toast-message");
    toast.textContent = text;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2500);
};

export const dotsForNumber = (price) => {
    if (isNaN(price) || price === null || price === '') return price;

    return Number(price).toLocaleString('es-AR');
};

export const fetchJSON = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error(`Error loading ${url}:`, error);
        return [];
    }
};

export const createCard = (item, imgPath, btnText, btnClass, onClick) => {
    const card = document.createElement("article");
    card.classList.add("card");

    if (item.percentDiscount) {
        card.classList.add("combo-card");

        const badge = document.createElement("span");
        badge.classList.add("badge");
        badge.textContent = `${item.percentDiscount}% OFF`;
        card.appendChild(badge);
    }

    const image = document.createElement("img");
    image.src = `${imgPath}${item.img.link}`;
    image.alt = item.img.alt;

    const name = document.createElement("h3");
    name.textContent = item.name;

    let priceElement;
    if (item.oldPrice) {
        priceElement = document.createElement("div");
        priceElement.classList.add("price-container");

        const oldPrice = document.createElement("span");
        oldPrice.classList.add("old-price");
        oldPrice.textContent = `$${dotsForNumber(item.oldPrice)}`;

        const currentPrice = document.createElement("span");
        currentPrice.classList.add("product-price");
        currentPrice.textContent = `$${dotsForNumber(item.price)}`;

        priceElement.appendChild(oldPrice);
        priceElement.appendChild(currentPrice);
    } else {
        priceElement = document.createElement("p");
        priceElement.classList.add("product-price");
        priceElement.textContent = `$${dotsForNumber(item.price)}`;
    }

    const btn = document.createElement("button");
    btn.classList.add("btn");
    if (btnClass) btn.classList.add(btnClass);
    if (btnClass === "btn-in-cart") btn.disabled = true;
    btn.textContent = btnText;
    btn.addEventListener("click", onClick);

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(priceElement);
    card.appendChild(btn);

    return card;
};

export const renderFooter = async (footerId, jsonPath, imgPath) => {
    const footerContainer = document.getElementById(footerId);
    if (!footerContainer) return;

    try {
        const response = await fetch(jsonPath);
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        const links = await response.json();

        // Limpiar contenido previo si fuera necesario
        footerContainer.innerHTML = "";

        const parragraph = document.createElement("p");
        parragraph.textContent = "Website created by Erik Escalante for the Front-End JS course.";
        parragraph.classList.add("parragraph")

        const nav = document.createElement("nav");
        const ul = document.createElement("ul");
        ul.classList.add("footer-list");

        const fragment = document.createDocumentFragment();

        for (const link of links) {
            const li = document.createElement("li");
            const a = document.createElement("a");
            
            if(link.url){
                a.href = link.url;
                a.target = "_blank";
            }

            const img = document.createElement("img");
            img.src = `${imgPath}${link.img.src}`;
            img.alt = `${link.img.alt}`;
            img.classList.add("footer-icon");

            a.appendChild(img);
            li.appendChild(a);
            fragment.appendChild(li);
        }

        ul.appendChild(fragment);
        nav.appendChild(ul);
        footerContainer.appendChild(parragraph);
        footerContainer.appendChild(nav);

    } 
    catch (error) {
        console.error("Error rendering the footer:", error);
    }
}