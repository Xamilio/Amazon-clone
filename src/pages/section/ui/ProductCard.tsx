import { useContext, useState } from "react";
import type IProduct from "../../../entities/section/model/IProduct";
import type IProductVersion from "../../../entities/section/model/IProductVersion";
import './ProductCard.css';
import { Link, useNavigate } from "react-router-dom";
import AppContext from "../../../features/context/model/lib/AppContext";
import { ButtonTypes, SiteButton } from "../../../features/site_button/SiteButton";

export default function ProductCard({ product }: { product: IProduct }) {
    const { cartService, addToast } = useContext(AppContext);
    const navigate = useNavigate();

    const [selectedVersion, setSelectedVersion] = useState<IProductVersion | undefined>(
        product.versions.length === 1 ? product.versions[0] : undefined
    );

    const activeVersion = selectedVersion ?? product.versions[0];

    const isInCart: boolean = cartService.isInCart(activeVersion);

    const toOptionsClick = () => {
        navigate(`/product/${product.slug || product.id}`);
    };

    const renderPrice = () => {
        if (selectedVersion) {
            return `${selectedVersion.price} грн`;
        }
        if (product.versions.length === 1) {
            return `${product.versions[0].price} грн`;
        }
        const prices = product.versions.map(v => v.price);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        return minPrice === maxPrice
            ? `${minPrice} грн`
            : `${minPrice} - ${maxPrice} грн`;
    };

    const toCartClick = () => {
        if (isInCart) {
            navigate('/cart');
        }
        else {
            cartService.addProductVersion({
                ...activeVersion,
                product
            });
            addToast({
                message: `Товар "${product.title}" додано до кошика`,
                interval: 1.2,
            });
        }
    };

    const currentImage = selectedVersion?.imageUrl || product.imageUrl;

    return <div className="product-card">
        <div className="product-card-banner">
            {product.banner && <span>{product.banner}</span>}
        </div>
        <Link to={`/product/${product.slug || product.id}`} className="product-card-img">
            <img src={`/mock/${currentImage}`} alt={product.title} />
        </Link>
        <div className="product-card-versions">
            <b><strong>{renderPrice()}</strong></b>

            {product.versions.length > 1 && (
                !product.versions[0].color
                    ? <i>({product.versions.length} options)</i>
                    : <div className="product-card-colors">
                        {product.versions.map(v => <div
                            key={v.id}
                            className={"color-version" + (selectedVersion?.id === v.id ? " active" : "")}
                            style={{ backgroundColor: v.color || 'transparent' }}
                            title={v.titleAddon ? `${v.titleAddon} — ${v.price} грн` : `${v.price} грн`}
                            onClick={() => setSelectedVersion(v)}
                        ></div>)}
                    </div>
            )}
        </div>

        <h3>{product.title}</h3>
        {product.description && <p>{product.description}</p>}

        <div className="product-card-rating">
            <span>{product.rating.toFixed(1)}</span>
            <span className="stars">
                {[1, 2, 3, 4, 5].map((star) => {
                    const fillPercent = Math.max(0, Math.min(100, (product.rating - (star - 1)) * 100));
                    const gradId = `star-${product.id}-${star}`;

                    return (
                        <svg key={star} width="16" height="16" viewBox="0 0 24 24">
                            <defs>
                                <linearGradient id={gradId}>
                                    <stop offset={`${fillPercent}%`} stopColor="#de7921" />
                                    <stop offset={`${fillPercent}%`} stopColor="#e0e0e0" />
                                </linearGradient>
                            </defs>
                            <path
                                fill={`url(#${gradId})`}
                                d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                            />
                        </svg>
                    );
                })}
            </span>
            <span className="rating-cnt">
                ({product.ratingCnt >= 1000 ? `${(product.ratingCnt / 1000).toFixed(1)}K` : product.ratingCnt})
            </span>
        </div>

        {isInCart
            ? <SiteButton title="До кошику" action={toCartClick} className="product-card-button" buttonType={ButtonTypes.secondary} />
            : selectedVersion
                ? <SiteButton title="Придбати" action={toCartClick} className="product-card-button" />
                : <SiteButton title="До опцій" action={toOptionsClick} className="product-card-button" buttonType={ButtonTypes.danger} />
        }
    </div>;
}
