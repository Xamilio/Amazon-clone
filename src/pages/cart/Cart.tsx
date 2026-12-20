import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import './ui/Cart.css';
import AppContext from '../../features/context/model/lib/AppContext';
import type ICart from '../../entities/cart/model/ICart';
import { ButtonTypes, SiteButton } from '../../features/site_button/SiteButton';
import type ICartItem from '../../entities/cart/model/ICartItem';
import CartService from '../../entities/cart/lib/CartService';

export default function Cart() {
    const { activeCart, setActiveCart, addToast, user } = useContext(AppContext);

    const [fullName, setFullName] = useState<string>('');
    const [phone, setPhone] = useState<string>('');
    const [address, setAddress] = useState<string>('');

    const phoneDigits = phone.replace(/[\s\-()]/g, '');
    const isPhoneValid = /^(\+?38)?0\d{9}$/.test(phoneDigits);

    const isGuestFormValid =
        fullName.trim().length >= 2 &&
        isPhoneValid &&
        address.trim().length >= 5;

    const canCheckout = Boolean(user) || isGuestFormValid;

    const decClick = (ci: ICartItem) => {
        if (ci.quantity <= 1) return;
        let newCart: ICart = {
            ...activeCart,
            items: activeCart.items.map(item =>
                item.id == ci.id ? { ...item, quantity: item.quantity - 1 } : item
            )
        };
        CartService.calcPrices(newCart);
        setActiveCart(newCart);
    };

    const incClick = (ci: ICartItem) => {
        if (ci.quantity >= ci.productVersion.stock) return;
        let newCart: ICart = {
            ...activeCart,
            items: activeCart.items.map(item =>
                item.id == ci.id ? { ...item, quantity: item.quantity + 1 } : item
            )
        };
        CartService.calcPrices(newCart);
        setActiveCart(newCart);
    };

    const delClick = (ci: ICartItem) => {
        if (confirm("Ви точно хочете видали з кошику цю позицію?")) {
            let newCart: ICart = {
                ...activeCart,
                items: activeCart.items.filter(item => item.id != ci.id)
            };
            CartService.calcPrices(newCart);
            setActiveCart(newCart);
        }
    };

    const checkoutClick = () => {
        if (!canCheckout) return;
        setActiveCart(CartService.emptyCart);
        setFullName('');
        setPhone('');
        setAddress('');
        addToast({ message: 'Замовлення успішно оформлено!', interval: 2 });
    };

    const totalItemsCount = activeCart.items.reduce(
        (sum, ci) => sum + ci.quantity,
        0
    );

    const deliveryLimit = 1000;
    const deliveryPrice = 50 + totalItemsCount * 10;
    const isFreeDelivery = activeCart.price > deliveryLimit;
    const finalPrice = isFreeDelivery ? activeCart.price : activeCart.price + deliveryPrice;

    return <>
        {activeCart.items.length == 0
        ? <div className='cart-empty-card'>
            <div className='cart-empty-icon'>
                <span className="material-symbols-outlined">shopping_bag</span>
            </div>
            <h2>Мій кошик порожній</h2>
            <p>Ви поки що не додали жодного товару. Перегляньте каталог, щоб обрати щось до душі.</p>
            <Link to="/" className='cart-empty-btn'>
                Перейти до каталогу
            </Link>
          </div>
        : <>
            <h1 className='cart-page-title'>Мій кошик</h1>
            <div className='cart-page-container'>
                <div className='cart-content'>
                    <div className='cart-content-title'>
                        <div className='cart-col-1'>Товар</div>
                        <div className='cart-col-2'>Деталі</div>
                        <div className='cart-col-3'>Ціна</div>
                        <div className='cart-col-4'>Кількість</div>
                        <div className='cart-col-5'>Вартість</div>
                        <div className='cart-col-6'></div>
                    </div>
                    {activeCart.items.map(ci => {
                        const imgFile = ci.productVersion.imageUrl || ci.productVersion.product?.imageUrl;
                        return <div key={ci.id} className='cart-item-row'>
                            <div className='cart-col-1'>
                                <img
                                    src={'/mock/' + imgFile}
                                    alt={ci.productVersion.product?.title ?? ci.id}
                                />
                            </div>
                            <div className='cart-col-2'>
                                <h3>
                                    {ci.productVersion.product?.title}{' '}
                                    {ci.productVersion.titleAddon}
                                </h3>
                                <p>
                                    {ci.productVersion.product?.description}{' '}
                                    {ci.productVersion.descriptionAddon}
                                </p>
                            </div>
                            <div className='cart-col-3'>{ci.productVersion.price} грн</div>
                            <div className='cart-col-4'>
                                <button
                                    type="button"
                                    className="cart-qty-btn"
                                    onClick={() => decClick(ci)}
                                >
                                    −
                                </button>
                                <span>{ci.quantity}</span>
                                <button
                                    type="button"
                                    className="cart-qty-btn"
                                    onClick={() => incClick(ci)}
                                >
                                    +
                                </button>
                            </div>
                            <div className='cart-col-5'>
                                {ci.price < ci.productVersion.price * ci.quantity ? (
                                    <>
                                        <div className='cart-old-price-row'>
                                            <s className='cart-old-price'>{ci.productVersion.price * ci.quantity} грн</s>
                                            <span className='cart-discount-badge'>-10%</span>
                                        </div>
                                        <span className='cart-new-price'>{ci.price} грн</span>
                                    </>
                                ) : (
                                    <span>{ci.price} грн</span>
                                )}
                            </div>
                            <div className='cart-col-6'>
                                <button
                                    type="button"
                                    className="cart-remove-btn"
                                    title="Видалити товар"
                                    onClick={() => delClick(ci)}
                                >
                                    ✕
                                </button>
                            </div>
                        </div>;
                    })}
                </div>

                <div className='cart-summary'>
                    <div className='cart-summary-title'>Разом</div>

                    <div className='cart-summary-body'>
                        <div className='cart-summary-row'>
                            <span>Позицій у кошику</span>
                            <span>{activeCart.items.length}</span>
                        </div>
                        <div className='cart-summary-row'>
                            <span>Всього одиниць</span>
                            <span>{totalItemsCount}</span>
                        </div>
                        <div className='cart-summary-row'>
                            <span>Товари</span>
                            <span>{activeCart.price} грн</span>
                        </div>
                        <div className='cart-summary-row'>
                            <span>Доставка</span>
                            <span>
                                {isFreeDelivery ? (
                                    <>
                                        <s className='cart-old-price'>{deliveryPrice} грн</s>{' '}
                                        <span className='cart-free-delivery'>0 грн</span>
                                    </>
                                ) : (
                                    `${deliveryPrice} грн`
                                )}
                            </span>
                        </div>

                        <div className='cart-summary-total'>
                            <span>До сплати</span>
                            <strong>{finalPrice} грн</strong>
                        </div>

                        {!user && (
                            <div className='cart-guest-form'>
                                <div className='cart-guest-header'>
                                    <span>Дані замовника</span>
                                    <Link to="/auth" className='cart-guest-login-link'>Увійти</Link>
                                </div>

                                <input
                                    type="text"
                                    className='cart-guest-input'
                                    placeholder="ПІБ"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                />

                                <input
                                    type="tel"
                                    className={`cart-guest-input ${phone && !isPhoneValid ? 'cart-guest-input-error' : ''}`}
                                    placeholder="Телефон (+380...)"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                />
                                {phone && !isPhoneValid && (
                                    <span className='cart-guest-error'>Введіть коректний номер (напр. +380991234567)</span>
                                )}

                                <input
                                    type="text"
                                    className='cart-guest-input'
                                    placeholder="Адреса доставки"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                            </div>
                        )}

                        <div className={!canCheckout ? 'cart-checkout-disabled' : ''}>
                            <SiteButton
                                title="Оформити замовлення"
                                buttonType={ButtonTypes.primary}
                                action={checkoutClick}
                            />
                        </div>
                    </div>
                </div>
            </div>
          </>
        }
    </>;
}
