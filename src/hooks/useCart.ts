import { useCartContext } from "@/context/CartContext";
import { CartProduct } from "@/context/CartContext";

export default function useCart() {
    const { state, dispatch } = useCartContext();

    const addItem = (product: CartProduct) => {
        dispatch({ type: "ADD_ITEM", payload: { product } });
    };

    const removeItem = (productId: number) => {
        dispatch({ type: "REMOVE_ITEM", payload: { productId } });
    };

    const updateQuantity = (productId: number, quantity: number) => {
        dispatch({ type: "UPDATE_QUANTITY", payload: { productId, quantity } });
    };

    const clearCart = () => {
        dispatch({ type: "CLEAR_CART" });
    };

    return {
        cart: state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
    };
}
