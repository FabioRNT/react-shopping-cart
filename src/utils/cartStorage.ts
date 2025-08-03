import { CartState } from "@/context/CartContext";

const CART_KEY = "shopping_cart";

export function loadCart(): CartState | null {
    if (typeof window === "undefined") return null;
    try {
        const data = localStorage.getItem(CART_KEY);
        return data ? (JSON.parse(data) as CartState) : null;
    } catch {
        return null;
    }
}

export function saveCart(cartState: CartState) {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cartState));
    } catch {}
}
