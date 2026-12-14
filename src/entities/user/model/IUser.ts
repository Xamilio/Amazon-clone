import type IToken from "./IToken";

export default interface IUser {
    id:       string,
    name:     string,
    email:    string,
    gender?:  string,
    phone:    string,
    imageUrl: string,
    token:    IToken,
}
/*
Автентифікація - підтвердження "особи" (людину, мережевий вузол,
пристрій тощо) - процедура перевірки секретних даних як-то
логін та пароль. Результатом автентифікації є одержання 
"перепустки"-токена.

Авторизація - перевірка токена і прийняття рішення про
допущення чи недопущення користувача до даного ресурсу.
*/