import Base64 from "../../../shared/base64/Base64";
import type IUser from "../model/IUser";

export default class UserService {
    static #userKey: string = "user-241";

    static saveLocal(user: IUser): void {
        window.localStorage.setItem(
            UserService.#userKey,
            Base64.encode(JSON.stringify(user))
        );
    }

    static loadLocal(): IUser | undefined {
        let saved = window.localStorage.getItem(UserService.#userKey);
        if (saved == null) return undefined;

        let user: IUser = JSON.parse(Base64.decode(saved));

        if (!user.token || !user.token.exp) {
            UserService.deleteLocal();
            return undefined;
        }

        let expNum = Number(user.token.exp);
        let expTime = isNaN(expNum)
            ? Date.parse(user.token.exp)
            : (expNum < 1e12 ? expNum * 1000 : expNum);
        if (isNaN(expTime) || expTime - Date.now() <= 60_000) {
            UserService.deleteLocal();
            return undefined;
        }

        return user;
    }

    static deleteLocal(): void {
        window.localStorage.removeItem(UserService.#userKey);
    }
}
