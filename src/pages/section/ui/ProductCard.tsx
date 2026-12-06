import type IProduct from "../../../entities/section/model/IProduct";
import './ProductCard.css';

function formatSales(count: number): string {
    if (count >= 1_000_000) {
        return `${Math.floor(count / 1_000_000)}M+`;
    }
    if (count >= 1_000) {
        return `${Math.floor(count / 1_000)}K+`;
    }
    if (count >= 100) {
        return `${Math.floor(count / 100) * 100}+`;
    }
    if (count >= 50) {
        return "50+";
    }
    return `${count}`;
}

function formatRatingCount(count: number): string {
    if (count >= 1_000_000) {
        return `${(count / 1_000_000).toFixed(1)}M`;
    }
    if (count >= 1_000) {
        return `${(count / 1_000).toFixed(1)}K`;
    }
    return `${count}`;
}

export default function ProductCard({product}:{product:IProduct}) {
    return <div className="product-card">
        <div className="product-card-banner">
            {product.banner && <span>{product.banner}</span>}
        </div>
        <div className="product-card-img">
            <img src={`/mock/${product.imageUrl}`} />
        </div>
        {product.versions.length > 1 && 
       (!product.versions[0].color
       ? <span> {product.versions.length} options </span>
       : <div className="product-card-versions">
            {product.versions.map(v => <div 
                key={v.id} 
                className="color-version" 
                style={{backgroundColor: v.color || 'transparent'}}
            ></div>)}
        </div>)}
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        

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
                ({formatRatingCount(product.ratingCnt)})
            </span>
        </div>

        <div className="product-card-sales">
            {product.salesCnt > 0 && `${formatSales(product.salesCnt)} bought in past month`}
        </div>
        
    </div>
}
