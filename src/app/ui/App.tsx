import { useEffect, useState } from "react";
import type IUser from "../../entities/user/model/IUser";

import Router from "./Router";
import AppContext from "../../features/context/model/lib/AppContext";
import UserService from "../../entities/user/lib/UserService";
import type IToast from "../../features/toast/model/IToast";

export default function App() {
  const [user, setUser] = useState<IUser|undefined>();
  const [isBusy, setBusy] = useState<boolean>(false);
  const [toastQueue, setToastQueue] = useState<IToast[]>([]);
  const addToast = (toast:IToast):void => {
    if(!toast.id) {
      toast.id = Math.random();
    }
    if(toast.isUrgent){
        setToastQueue([toast,...toastQueue]);
    }
    else{
        setToastQueue([...toastQueue, toast]);
    }
    
  };
  

  useEffect(() => {
    try{
    setUser(UserService.loadLocal());
    }
    catch{
      UserService.deleteLocal();
    }
   
   
  }, []);

  return <AppContext.Provider value={{addToast, isBusy, setBusy, user, setUser, }}>
    <Router toastQueue={toastQueue} setToastQueue={setToastQueue}/>
    
  </AppContext.Provider>;
}
