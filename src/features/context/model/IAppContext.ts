import type IUser from "../../../entities/user/model/IUser";
import type IToast from "../../toast/model/IToast";


export default interface IAppContext {
    user?: IUser,
    setUser(_:IUser|undefined):void,
    isBusy: boolean,
    setBusy(_:boolean):void,
    addToast(_:IToast):void,
}