import type IUser from "../model/IUser";

export default class UserApi {
    static authenticate(login:string, password:string):Promise<IUser|undefined> {
        return new Promise((resolve, reject) => {
            /* За вимогами безпеки процедура автентифікації повинна бути
               достатньо тривалою щоб ускладнити задачу перебору (brute force)
               Традиційно, тривалість автентифікаторів близько 1 секунди.
            */
            setTimeout(() => {
                if(login.length == 0 || password.length == 0) {
                    reject("Invalid credentials");
                }
                else if(login == 'user' && password == '123456789Bebe)') {
                    const now = new Date().getTime();
                    resolve({
                        id: 'user-1',
                        name: "Mock User",
                        email: "mock@ukr.net",
                        phone: "+380987654321",
                        imageUrl: "/mock/w10.jpg",
                        gender: "m",
                        token: {
                            jti: "mock-token-1",
                            iat: now.toString(),
                            exp: (now + 1000*60*10).toString()
                        }
                    });
                }
                else {
                    resolve(undefined);
                }
            }, 1100);
        });
    }
}