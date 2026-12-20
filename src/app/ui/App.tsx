import { useEffect, useState } from "react";
import type IUser from "../../entities/user/model/IUser";
import Router from "./Router";
import UserService from "../../entities/user/lib/UserService";
import type IToast from "../../features/toast/model/IToast";
import type ICart from "../../entities/cart/model/ICart";
import CartService from "../../entities/cart/lib/CartService";
import AppContext from "../../features/context/model/lib/AppContext";

export default function App() {
  const [user, setUser] = useState<IUser | undefined>(() => {
    try {
      return UserService.loadLocal();
    }
    catch {
      UserService.deleteLocal();
      return undefined;
    }
  });

  const [isBusy, setBusy] = useState<boolean>(false);

  const [cart, setCart] = useState<ICart>(() => {
    try {
      return CartService.loadLocal() || CartService.emptyCart;
    }
    catch {
      CartService.deleteLocal();
      return CartService.emptyCart;
    }
  });

  const [toastQueue, setToastQueue] = useState<IToast[]>([]);

  const addToast = (toast: IToast): void => {
    if (!toast.id) {
      toast.id = Math.random();
    }
    if (toast.isUrgent) {
      setToastQueue([toast, ...toastQueue]);
    }
    else {
      setToastQueue([...toastQueue, toast]);
    }
  };

  useEffect(() => {
    CartService.saveLocal(cart);
  }, [cart]);

  const cartService = new CartService(cart, setCart);

  return (
    <AppContext.Provider value={{ cartService, activeCart: cart, setActiveCart: setCart, addToast, isBusy, setBusy, user, setUser }}>
      <Router toastQueue={toastQueue} setToastQueue={setToastQueue} />
    </AppContext.Provider>
  );
}
