import { createContext } from "react";
import CartService from "../../../../entities/cart/lib/CartService";
import type IAppContext from "../IAppContext";


const AppContext = createContext<IAppContext>({
    user: undefined,
    setUser(_) {throw "setUser Not Implemented";},
    isBusy: false,
    setBusy(_) {throw "setBusy Not Implemented";},
    addToast(_) {throw "addToast Not Implemented";},
    activeCart: CartService.emptyCart,
    setActiveCart(_) {throw "setActiveCart Not Implemented";},
    cartService: null!,
});

export default AppContext;