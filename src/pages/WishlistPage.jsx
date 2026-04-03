import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, AlertTriangle } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN') + '.00';
const serif = { fontFamily: "'Georgia','Times New Roman',serif" };

const sidebarLinks = [
  { label: 'My Account', to: '/account' },
  { label: 'My Orders', to: '/orders' },
  { label: 'My Wish List', to: '/wishlist' },
  { label: 'Address Book', to: '/address-book' },
  { label: 'Store Credit & Refunds', to: '/store-credit' },
  { label: 'My Return Requests', to: '/returns' },
];

const WishlistPage = () => {
  const { items, removeItem } = useWishlist();
  const { addItem: addToCart } = useCart();
  const [removedId, setRemovedId] = useState(null);
  const [addedId, setAddedId] = useState(null);
  const [loaded, setLoaded] = useState(true);

  const handleAddToCart = (item) => {
    addToCart({
      id: item.id,
      category: item.category,
      name: item.name,
      image: item.image,
      price: item.price,
      oldPrice: item.oldPrice,
      sku: item.sku || '',
      modelCode: item.modelCode || '',
      specs: item.specs || {},
    }, 1);
    setAddedId(`${item.category}-${item.id}`);
    setTimeout(() => setAddedId(null), 2000);
  };

  const handleRemove = (item) => {
    setRemovedId(`${item.category}-${item.id}`);
    setTimeout(() => {
      removeItem(item.id, item.category);
      setRemovedId(null);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* ═══ Left Sidebar ═══ */}
          <div className="lg:w-[220px] flex-shrink-0">
            <nav className="border-r border-gray-200 pr-6">
              <ul className="space-y-1">
                {sidebarLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className={`block py-2.5 text-sm transition-all duration-200 border-l-3 pl-4 ${
                        link.to === '/wishlist'
                          ? 'border-l-red-600 text-red-700 font-bold'
                          : 'border-l-transparent text-blue-700 hover:text-red-700 hover:border-l-gray-300 font-medium'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* ═══ Main Content ═══ */}
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 uppercase tracking-wide mb-6" style={serif}>
              MY WISH LIST
            </h1>

            {/* Empty state */}
            {items.length === 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded px-5 py-4 flex items-center gap-3 animate-in fade-in duration-300">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <p className="text-sm text-amber-800">You have no items in your wish list.</p>
              </div>
            )}

            {/* Wishlist items */}
            {items.length > 0 && (
              <div className="space-y-0">
                {/* Header */}
                <div className="hidden sm:grid grid-cols-12 gap-4 bg-gray-100 py-3 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200 rounded-t">
                  <div className="col-span-5">Product</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-3 text-center">Actions</div>
                  <div className="col-span-2 text-right">Remove</div>
                </div>

                {items.map((item, index) => {
                  const key = `${item.category}-${item.id}`;
                  const isRemoving = removedId === key;
                  const isAdded = addedId === key;

                  return (
                    <div
                      key={key}
                      className={`grid grid-cols-1 sm:grid-cols-12 gap-4 items-center py-5 px-4 border-b border-gray-100 transition-all duration-300 ${
                        isRemoving ? 'opacity-0 translate-x-8 scale-95' : 'opacity-100 translate-x-0 scale-100'
                      } hover:bg-gray-50/50`}
                      style={{ animationDelay: `${index * 60}ms` }}
                    >
                      {/* Product info */}
                      <div className="sm:col-span-5 flex gap-4 items-center">
                        <Link to={`/${item.category}/product/${item.id}`} className="w-24 h-24 bg-gray-50 rounded flex-shrink-0 flex items-center justify-center p-3 group overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="object-contain w-full h-full transition-transform duration-500 group-hover:scale-110"
                          />
                        </Link>
                        <div>
                          <Link
                            to={`/${item.category}/product/${item.id}`}
                            className="text-sm font-bold text-gray-900 uppercase hover:text-red-700 transition-colors duration-200 underline"
                            style={serif}
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-gray-500 mt-1 capitalize">{item.category}</p>
                          {item.badge && (
                            <span className="inline-block mt-1 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                              ⊘ {item.badge}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Price */}
                      <div className="sm:col-span-2 text-center">
                        <p className="text-base font-semibold text-gray-900">{fmt(item.price)}</p>
                        {item.oldPrice && (
                          <p className="text-xs text-red-500 line-through">{fmt(item.oldPrice)}</p>
                        )}
                      </div>

                      {/* Add to cart */}
                      <div className="sm:col-span-3 flex justify-center">
                        <button
                          onClick={() => handleAddToCart(item)}
                          className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                            isAdded
                              ? 'bg-green-600 text-white shadow-md'
                              : 'bg-red-600 text-white hover:bg-red-700 hover:shadow-lg'
                          }`}
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          {isAdded ? '✓ ADDED' : 'ADD TO CART'}
                        </button>
                      </div>

                      {/* Remove */}
                      <div className="sm:col-span-2 flex justify-end">
                        <button
                          onClick={() => handleRemove(item)}
                          className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200 active:scale-90"
                          title="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Footer summary */}
                <div className="flex items-center justify-between pt-6 mt-2">
                  <p className="text-sm text-gray-500">
                    <span className="font-bold text-gray-900">{items.length}</span> item{items.length !== 1 ? 's' : ''} in your wishlist
                  </p>
                  <Link
                    to="/sunglasses"
                    className="text-sm text-red-700 font-semibold hover:text-red-900 underline transition-colors"
                  >
                    Continue Shopping →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
