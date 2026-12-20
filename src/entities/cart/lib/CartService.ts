import type React from "react";
import type ICart from "../model/ICart";
import type IProductVersion from "../../section/model/IProductVersion";
import type IProduct from "../../section/model/IProduct";

export default class CartService {
    cart: ICart;
    setCart: React.Dispatch<React.SetStateAction<ICart>>;

    constructor(cart: ICart, setCart: React.Dispatch<React.SetStateAction<ICart>>) {
        this.cart = cart;
        this.setCart = setCart;
    }

    isInCart(pv: IProductVersion): boolean {
        return !!this.cart.items.find(i => i.productVersion.id == pv.id);
    }

    addProductVersion(pv: IProductVersion): boolean {
        if (this.isInCart(pv)) return false;
        const newCart: ICart = {
            ...this.cart,
            items: [
                ...this.cart.items,
                {
                    id: Math.random().toString(),
                    productVersion: pv,
                    quantity: 1,
                    price: pv.price,
                }
            ],
        };
        CartService.calcPrices(newCart);
        this.setCart(newCart);
        return true;
    }

    static #cartKey: string = "cart-241";

    static saveLocal(cart: ICart): void {
        window.localStorage.setItem(
            CartService.#cartKey,
            JSON.stringify(cart)
        );
    }

    static loadLocal(): ICart {
        const saved = window.localStorage.getItem(CartService.#cartKey);
        if (saved == null) return CartService.emptyCart;

        try {
            const cart: ICart = JSON.parse(saved);
            if (!cart || !Array.isArray(cart.items)) {
                return CartService.emptyCart;
            }
            CartService.calcPrices(cart);
            return cart;
        }
        catch {
            CartService.deleteLocal();
            return CartService.emptyCart;
        }
    }

    static deleteLocal(): void {
        window.localStorage.removeItem(CartService.#cartKey);
    }

    static calcPrices(cart: ICart): void {
        let cartPrice = 0;

        for (let ci of cart.items) {
            let ciPrice = 0;

            if (ci.quantity > 2) {
                ciPrice = Math.round(ci.productVersion.price * ci.quantity * 0.9);
            }
            else {
                ciPrice = ci.productVersion.price * ci.quantity;
            }

            ci.price = ciPrice;
            cartPrice += ciPrice;
        }

        cart.price = cartPrice;
    }

    static get emptyCart(): ICart {
        return {
            id: "0",
            closedAt: null,
            openedAt: "",
            closeStatus: null,
            items: [],
            price: 0,
        };
    }

    addItem(product: IProduct, pv: IProductVersion): boolean {
        const existingItem = this.cart.items.find(
            (ci) => ci.productVersion.id === pv.id
        );

        let newCart: ICart;

        if (existingItem) {
            if (existingItem.quantity >= pv.stock) {
                return false;
            }
            newCart = {
                ...this.cart,
                items: this.cart.items.map((ci) =>
                    ci.productVersion.id === pv.id
                        ? { ...ci, quantity: ci.quantity + 1 }
                        : ci
                ),
            };
        } else {
            newCart = {
                ...this.cart,
                items: [
                    ...this.cart.items,
                    {
                        id: crypto.randomUUID(),
                        productVersion: {
                            ...pv,
                            product: {
                                id: product.id,
                                title: product.title,
                                description: product.description,
                                imageUrl: product.imageUrl,
                            } as IProduct,
                        },
                        quantity: 1,
                        price: pv.price,
                    },
                ],
            };
        }

        CartService.calcPrices(newCart);
        this.setCart(newCart);
        return true;
    }

    changeQuantity(itemId: string, delta: number): boolean {
        const item = this.cart.items.find((ci) => ci.id === itemId);
        if (!item) return false;

        const newQty = item.quantity + delta;
        if (newQty <= 0) {
            this.removeItem(itemId);
            return true;
        }
        if (newQty > item.productVersion.stock) {
            return false;
        }

        const newCart: ICart = {
            ...this.cart,
            items: this.cart.items.map((ci) =>
                ci.id === itemId ? { ...ci, quantity: newQty } : ci
            ),
        };

        CartService.calcPrices(newCart);
        this.setCart(newCart);
        return true;
    }

    removeItem(itemId: string): void {
        const newCart: ICart = {
            ...this.cart,
            items: this.cart.items.filter((ci) => ci.id !== itemId),
        };

        CartService.calcPrices(newCart);
        this.setCart(newCart);
    }

    clearCart(): void {
        this.setCart(CartService.emptyCart);
    }
}
