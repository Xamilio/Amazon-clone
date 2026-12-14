import { useContext, useEffect, useState } from "react";
import './ui/Auth.css';
import UserApi from "../../entities/user/api/UserApi";
import { useNavigate } from "react-router-dom";
import AppContext from "../../features/context/model/lib/AppContext";
import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";
import UserService from "../../entities/user/lib/UserService";


function validateLogin(value: string): string {
    if (!value.trim()) return "Введіть логін";
    if (value.length < 3) return "Логін має містити мінімум 3 символи";
    if (/\s/.test(value)) return "Логін не повинен містити пробілів";
    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
        return "Логін не повинен містити спецсимволів (дозволені лише літери, цифри та _)";
    }
    return "";
}

function validatePassword(value: string): string {
    if (!value) return "Введіть пароль";
    if (value.length < 6) return "Пароль має містити мінімум 6 символів";
    if (!/[A-Z]/.test(value)) return "Пароль має містити хоча б одну велику літеру";
    if (!/[a-z]/.test(value)) return "Пароль має містити хоча б одну малу літеру";
    if (!/[0-9]/.test(value)) return "Пароль має містити хоча б одну цифру";
    if (!/[^a-zA-Z0-9]/.test(value)) return "Пароль має містити хоча б один спецсимвол";
    return "";
}

export default function Auth() {
    // вилучаємо дані з провайдера контексту (див. App.tsx)
    const {user, setUser, setBusy} = useContext(AppContext);
    
    const navigate = useNavigate();

    useEffect(() => {
        if(user) {
            navigate("/profile");
        }
    }, [user]);

    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [isRemember, setRemember] = useState(false);

    const [loginTouched, setLoginTouched] = useState(false);
    const [passwordTouched, setPasswordTouched] = useState(false);

    const loginError = validateLogin(login);
    const passwordError = validatePassword(password);

    const isFormValid = !loginError && !passwordError;

   const onAuthClick = () => {
        setBusy(true);
        UserApi.authenticate(login, password)
        .then((u) => {
            if(u) {
                if (isRemember) {
                    UserService.saveLocal(u);
                }
                setUser(u);
            }
            else {
                alert("У вході відмовлено. Перевірте введені дані");
            }
        })
        .catch((err) => {
            console.error(err);
            alert("Помилка передачі даних. Спробуйте пізніше");
        })
        .finally(() => setBusy(false));
    };

    return <div className="auth-page-container">
        <h1>Вхід&nbsp;до&nbsp;профілю</h1>

        <div className="auth-field">
            <input
                type="text"
                placeholder="Логін"
                className={`auth-input ${loginTouched ? (loginError ? "input-error" : "input-valid") : ""}`}
                value={login}
                onChange={e => setLogin(e.target.value)}
                onBlur={() => setLoginTouched(true)}
            />
            {loginTouched && (
                <span className={loginError ? "validation-error" : "validation-ok"}>
                    {loginError || "Логін коректний"}
                </span>
            )}
        </div>

        <div className="auth-field">
            <input
                type="password"
                placeholder="********"
                className={`auth-input ${passwordTouched ? (passwordError ? "input-error" : "input-valid") : ""}`}
                value={password}
                onChange={e => setPassword(e.target.value)}
                onBlur={() => setPasswordTouched(true)}
            />
            {passwordTouched && (
                <span className={passwordError ? "validation-error" : "validation-ok"}>
                    {passwordError || "Пароль відповідає вимогам"}
                </span>
            )}
        </div>

        <div className="auth-remember">
            <input
                type="checkbox"
                checked={isRemember}
                id="remember"
                onChange={e => setRemember(e.target.checked)}
            />
            <label htmlFor="remember">Запам'ятати мене</label>
        </div>

        <SiteButton 
            buttonType={isFormValid ? ButtonTypes.primary : ButtonTypes.disabled}
            title="Вхід"
            action={isFormValid ? onAuthClick : undefined} />
    </div>;
}