import { createContext } from "react";
import type IAppContext from "../IAppContext";


const AppContext = createContext<IAppContext>({
    user: undefined,
    setUser(_) {throw "setUser Not Implemented";},
    isBusy: false,
     setBusy(_) {throw "setBusy Not Implemented";},
     addToast(_) {throw "addToast Not Implemented";},
});

export default AppContext;
