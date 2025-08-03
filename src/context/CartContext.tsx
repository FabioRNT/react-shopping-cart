"use client";

import { createContext, useContext, useReducer, useEffect, ReactNode, Dispatch } from "react";
import { loadCart, saveCart } from "@/utils/cartStorage";

// --- Types ---
export interface CartProduct {
    id: number;
    title: string;
    price: number;
    image?: string;
    quantity: number;
}

export interface CartState {
    items: Record<number, CartProduct>;
    total: number;
}

type CartAction =
    | { type: "LOAD_CART"; payload: CartState }
    | { type: "ADD_ITEM"; payload: { product: CartProduct } }
    | { type: "REMOVE_ITEM"; payload: { productId: number } }
    | { type: "UPDATE_QUANTITY"; payload: { productId: number; quantity: number } }
    | { type: "CLEAR_CART" };

const initialState: CartState = {
    items: {},
    total: 0,
};

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case "LOAD_CART":
            return action.payload;
        case "ADD_ITEM": {
            const { product } = action.payload;
            const items = { ...state.items };
            if (items[product.id]) {
                items[product.id].quantity += 1;
            } else {
                items[product.id] = { ...product, quantity: 1 };
            }
            const total = Object.values(items).reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );
            return { items, total };
        }
        case "REMOVE_ITEM": {
            const { productId } = action.payload;
            const items = { ...state.items };
            if (items[productId]) {
                delete items[productId];
            }
            const total = Object.values(items).reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );
            return { items, total };
        }
        case "UPDATE_QUANTITY": {
            const { productId, quantity } = action.payload;
            const items = { ...state.items };
            if (items[productId]) {
                items[productId].quantity = quantity;
                if (quantity <= 0) {
                    delete items[productId];
                }
            }
            const total = Object.values(items).reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );
            return { items, total };
        }
        case "CLEAR_CART":
            return initialState;
        default:
            return state;
    }
}

// --- Context ---
interface CartContextProps {
    state: CartState;
    dispatch: Dispatch<CartAction>;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    // Load cart from localStorage
    useEffect(() => {
        const storedCart = loadCart();
        if (storedCart) {
            dispatch({ type: "LOAD_CART", payload: storedCart });
        }
    }, []);

    // Persist cart to localStorage
    useEffect(() => {
        saveCart(state);
    }, [state]);

    return (
        <CartContext.Provider value={{ state, dispatch }}>
            {children}
        </CartContext.Provider>
    );
};

export function useCartContext() {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error("useCartContext must be used within a CartProvider");
    }
    return ctx;
}
