import { useNavigate, useParams } from 'react-router-dom';
import './ui/Product.css';
import { useContext, useEffect, useState } from 'react';
import type IProduct from '../../entities/section/model/IProduct';
import type IProductVersion from '../../entities/section/model/IProductVersion';
import type ICart from '../../entities/cart/model/ICart';
import ProductApi from '../../entities/product/api/ProductApi';
import AppContext from '../../features/context/model/lib/AppContext';
import CartService from '../../entities/cart/lib/CartService';
import { ButtonTypes, SiteButton } from '../../features/site_button/SiteButton';

export default function Product() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState<IProduct | undefined>();

    const { isBusy, setBusy, activeCart, setActiveCart, addToast, cartService } = useContext(AppContext);
    const [selectedVersion, setSelectedVersion] = useState(0);

    useEffect(() => {
        if (!slug) return;
        setBusy(true);
        ProductApi.getBySlugOrId(slug)
            .then((data) => {
                setProduct(data);
                setSelectedVersion(0);
            })
            .finally(() => setBusy(false));
    }, [slug]);

    const buyClick = (pv: IProductVersion) => {
        if (!product) return;

        const existingItem = activeCart.items.find(
            (ci) => ci.productVersion.id === pv.id
        );

        let newCart: ICart;

        if (existingItem) {
            if (existingItem.quantity >= pv.stock) {
                addToast({ message: 'Немає достатньо товару на складі', interval: 2 });
                return;
            }
            newCart = {
                ...activeCart,
                items: activeCart.items.map((ci) =>
                    ci.productVersion.id === pv.id
                        ? { ...ci, quantity: ci.quantity + 1 }
                        : ci
                ),
            };
        } else {
            newCart = {
                ...activeCart,
                items: [
                    ...activeCart.items,
                    {
                        id: crypto.randomUUID(),
                        productVersion: {
                            ...pv,
                            product: {
                                id: product.id,
                                title: product.title,
                                description: product.description,
                                imageUrl: product.imageUrl,
                            } as IProduct,
                        },
                        quantity: 1,
                        price: pv.price,
                    },
                ],
            };
        }

        CartService.calcPrices(newCart);
        setActiveCart(newCart);
        addToast({
            message: `Додано до кошику: ${product.title}${pv.titleAddon ? ' ' + pv.titleAddon : ''}`,
            interval: 2,
        });
    };

    if (isBusy) {
        return <div className='product-status'>Завантажуємо дані...</div>;
    }

    if (!product) {
        return <div className='product-status'>Товар не знайдено</div>;
    }

    const singleVersion = product.versions.length === 1 ? product.versions[0] : undefined;

    return (
        <div className='product-page-container'>
            <div className='product-page-left'>
                <img
                    src={'/mock/' + (product.versions[selectedVersion]?.imageUrl || product.imageUrl)}
                    alt={product.id}
                />
            </div>

            <div className='product-page-right'>
                <h2 className='product-title'>{product.title}</h2>
                <p className='product-description'>{product.description}</p>

                {singleVersion ? (
                    <div className='product-single-buy'>
                        <b className='product-single-price'>{singleVersion.price} грн</b>
                        {cartService.isInCart(singleVersion) ? (
                            <SiteButton
                                buttonType={ButtonTypes.secondary}
                                title='У кошик'
                                className='product-single-button'
                                action={() => navigate('/cart')}
                            />
                        ) : (
                            <SiteButton
                                title='Купити'
                                className='product-single-button'
                                buttonType={ButtonTypes.primary}
                                action={() => buyClick(singleVersion)}
                            />
                        )}
                    </div>
                ) : product.versions.length > 1 && (
                    <div className='pv-container'>
                        {product.versions.map((pv, i) => (
                            <div
                                className={'pv-card' + (i === selectedVersion ? ' pv-card-selected' : '')}
                                key={pv.id}
                                onClick={() => setSelectedVersion(i)}
                            >
                                <img src={'/mock/' + pv.imageUrl} alt={pv.id} />
                                <p>{pv.titleAddon}</p>
                                <b>{pv.price} грн</b>
                                <div onClick={(e) => e.stopPropagation()}>
                                    {cartService.isInCart(pv) ? (
                                        <SiteButton
                                            buttonType={ButtonTypes.secondary}
                                            title='У кошик'
                                            className='pv-button'
                                            action={() => navigate('/cart')}
                                        />
                                    ) : (
                                        <SiteButton
                                            title='Купити'
                                            className='pv-button'
                                            buttonType={ButtonTypes.primary}
                                            action={() => buyClick(pv)}
                                        />
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
