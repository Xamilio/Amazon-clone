import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/model/api/CategoryApi";
import "./ui/Home.css";
import AppContext from "../../features/context/model/lib/AppContext";

export default function Home(){
    
   const {setBusy, addToast} = useContext(AppContext); 
   const navigate = useNavigate(); 
   const [categories, setCategories] = useState<ICategory[]>([]);
    
    useEffect(() => {
        setBusy(true);
        CategoryApi.getAll()
        .then(setCategories)
        .finally(() => setBusy(false));
        
        
    }, []);

   
    const showTestToast = () => {
        addToast({
            message: "Натисніть на повідомлення, щоб перейти в кабінет!",
            interval: 10, 
            onClick: () => navigate("/profile"), 
        });
    };

    return <>
   
     <h1 onClick={showTestToast} style={{ cursor: "pointer" }}>
        <span className="material-symbols-outlined">home</span>
        Вітаємо у крамниці! 
     </h1>
     <div className="category-container">
     {categories.map((ctg) => <div key={ctg.id} className="category-block">
        <div className="category-header">
            <h2>{ctg.title}</h2>
            <Link to="">&gt;</Link>
        </div>
        <div className="category-items">
            {ctg.items.map(item => <div key={item.id} className="category-item">
                <Link to={`/section/${item.href}`}>
                   <img src={item.imageUrl} />
                   <span>{item.subtitle}</span>
                </Link>
            </div>)}
        </div>
     </div>)}
     </div>
    </>;
}
