import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppContext from "../../features/context/model/lib/AppContext";
import "./ui/Profile.css";
import UserService from "../../entities/user/lib/UserService";
import CartService from "../../entities/cart/lib/CartService";


export default function Profile() {
    const { user, setUser } = useContext(AppContext);
    const navigate = useNavigate();
    const { setActiveCart } = useContext(AppContext);


    useEffect(() => {
        if (!user) {
            navigate("/auth");
        }
    }, [user, navigate]);

    const onExitClick = () => {
        if (confirm("Підтверджуєте вихід та видалення кошику?")) {
            UserService.deleteLocal();
            setUser(undefined);
            CartService.deleteLocal();
            setActiveCart(CartService.emptyCart);
        }
    };

    if (!user) return null;

    return (
        <div className="profile-page-container">
            <h1>Мій кабінет</h1>
            
            <img 
                className="profile-avatar" 
                src={user.imageUrl} 
                alt={user.name} 
            />
            
            <h2 className="profile-name">{user.name}</h2>

            <div className="profile-info">
                <div className="profile-info-row">
                    <span className="profile-info-label">Email:</span>
                    <span className="profile-info-value">{user.email}</span>
                </div>
                
                <div className="profile-info-row">
                    <span className="profile-info-label">Телефон:</span>
                    <span className="profile-info-value">{user.phone}</span>
                </div>

                {user.gender && (
                    <div className="profile-info-row">
                        <span className="profile-info-label">Стать:</span>
                        <span className="profile-info-value">{user.gender}</span>
                    </div>
                )}

                <div className="profile-info-row">
                    <span className="profile-info-label">ID користувача:</span>
                    <span className="profile-info-value">{user.id}</span>
                </div>
            </div>

            <button 
                className="profile-exit-button" 
                onClick={onExitClick}
            >
                Вихід
            </button>
        </div>
    );
}

