import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/model/api/CategoryApi";
import "./ui/Home.css";

export default function Home(){
    const [categories, setCategories] = useState<ICategory[]>([]);
    
    useEffect(() => {
        CategoryApi.getAll().then(setCategories);
    }, []);

    return <>
     <h1>Вітаємо у крамниці</h1>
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