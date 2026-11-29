import { saveCart, getCart, emptyCartStorage } from "./storage.js";
import { updateCounter } from "./ui.js";

export const isProductInCart = (cart, product) =>
    cart.some((item) => item.id === product.id && item.name === product.name);

export const addToCart = (product) => {
    const cart = getCart();

    // Solo permitimos agregar una unidad de cada producto
    if (isProductInCart(cart, product)) {
        return false;
    }

    cart.push(product);

    saveCart(cart);
    updateCounter(cart);
    return true;
};

export const deleteProduct = (index) => {
    const cart = getCart();
    cart.splice(index, 1);

    saveCart(cart);
    updateCounter(cart);
};

export const emptyCart = () => {
    emptyCartStorage();
    updateCounter([]);
};