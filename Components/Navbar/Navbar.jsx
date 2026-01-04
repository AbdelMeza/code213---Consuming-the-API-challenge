import { useNavigate } from 'react-router-dom';
import { cartStore } from '../../src/Store/CartStore';
import './NavBar.css';

export default function NavBar({ username, setUsername, connected, setConnected, cartStatu, setCartStatu }) {
    const navigate = useNavigate()

    const connect = () => {
        const getUsername = prompt('Enter your username')

        if (getUsername) {
            setUsername(getUsername);
            setConnected(true);
        }
    };

    return (
        <nav>
            <div className="content">
                <a href="/" onClick={(e) => { e.preventDefault(); navigate(''); }}>Home</a>
                <a href="/about" onClick={(e) => { e.preventDefault(); navigate('about'); }}>About</a>
                <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>Contact</a>
            </div>
            <div className="content">
                <div className="account">
                    {connected ? (
                        <span className="username">{username}</span>
                    ) : (
                        <span className="connect" onClick={connect}>Connect</span>
                    )}
                </div>
                <button className="cart-btn" onClick={() => setCartStatu(!cartStatu)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width={15} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                </button>
                <CartContainer cartStatu={cartStatu} />
            </div>
        </nav>
    );
}

function CartContainer({ cartStatu }) {
    const { cartProduct } = cartStore()
    const { removeProductFromCart } = cartStore()

    return (
        <div className={`cart-container ${cartStatu ? "opened" : "closed"}`}>
            {cartProduct.length > 0 ? (
                cartProduct.map((product, index) => (
                    <div className="cart-product" key={product.id}>
                        <div className="image-container">
                            <img src={product.images[0]} alt={product.title} className="product-image" />
                        </div>
                        <div className="product-informations">
                            <div className="content">
                                <div className="product-title">
                                    <span className="title">{product.title}</span>
                                </div>
                                <div className="product-price">
                                    <span className="price">{product.price}$</span>
                                </div>
                            </div>
                            <div className="content">
                                <button className="confirm">Confirm order</button>
                                <button className="cancel" onClick={() => removeProductFromCart(index)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width={15} viewBox="0 0 20 20" fill="currentColor" className="size-5">
                                        <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <code>Your cart is empty</code>
            )}
        </div>
    );
}
