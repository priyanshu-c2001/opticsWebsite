import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ChevronDown, ChevronRight, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN') + '.00';
const serif = { fontFamily: "'Georgia','Times New Roman',serif" };

const CartPage = () => {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const [discountOpen, setDiscountOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  const deliveryDate = new Date(Date.now() + 5 * 86400000).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: '2-digit' });

  return (
    <div className="min-h-screen bg-white">
      {/* Success banner */}
      {showBanner && items.length > 0 && (
        <div className="bg-green-50 border-b border-green-200 py-3 px-4 flex items-center gap-3 animate-in slide-in-from-top duration-300">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
          <p className="text-sm text-green-800">
            You added <strong>{items[items.length - 1]?.name}</strong> to your shopping cart.
          </p>
          <button onClick={() => setShowBanner(false)} className="ml-auto text-green-600 hover:text-green-800 text-lg leading-none">×</button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-wide mb-8" style={serif}>SHOPPING CART</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🛒</p>
            <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
            <Link to="/sunglasses" className="inline-block bg-red-600 text-white text-xs font-bold uppercase tracking-[0.2em] px-8 py-3 hover:bg-red-700 transition-all duration-300">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left — Table */}
            <div className="flex-1">
              {/* Header row */}
              <div className="hidden sm:grid grid-cols-12 gap-4 bg-gray-100 py-3 px-4 text-xs font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                <div className="col-span-6">Product details</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-center">Delivery Date</div>
                <div className="col-span-2 text-right">Price</div>
              </div>

              {/* Items */}
              {items.map((item, index) => (
                <div
                  key={`${item.category}-${item.id}`}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center py-6 px-4 border-b border-gray-100 hover:bg-gray-50/50 transition-all duration-300"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  {/* Product details */}
                  <div className="sm:col-span-6 flex gap-4 items-center">
                    <div className="w-24 h-24 bg-gray-50 rounded flex-shrink-0 flex items-center justify-center p-3">
                      <img src={item.image} alt={item.name} className="object-contain w-full h-full" />
                    </div>
                    <div>
                      <Link to={`/${item.category}/product/${item.id}`} className="text-sm font-bold text-gray-900 uppercase hover:text-red-700 underline transition-colors" style={serif}>
                        {item.name}
                      </Link>
                      <p className="text-xs text-gray-500 mt-1">{item.sku || item.modelCode}</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="sm:col-span-2 flex justify-center">
                    <div className="inline-flex items-center border border-gray-300 rounded">
                      <button onClick={() => updateQty(item.id, item.category, item.qty - 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors active:scale-90">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 h-8 flex items-center justify-center text-sm font-semibold border-x border-gray-300">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.category, item.qty + 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors active:scale-90">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id, item.category)} className="ml-2 text-gray-400 hover:text-red-600 transition-colors active:scale-90">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Delivery */}
                  <div className="sm:col-span-2 text-center">
                    <p className="text-xs text-gray-500">Estimated Delivery Date</p>
                    <p className="text-xs font-bold text-red-600">{deliveryDate}</p>
                  </div>

                  {/* Price */}
                  <div className="sm:col-span-2 text-right">
                    <p className="text-base font-semibold text-gray-900">{fmt(item.price * item.qty)}</p>
                    {item.oldPrice && (
                      <p className="text-xs text-red-500 line-through">{fmt(item.oldPrice * item.qty)}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Discount code */}
              <div className="mt-6">
                <button onClick={() => setDiscountOpen(!discountOpen)} className="flex items-center gap-2 text-sm font-bold text-gray-900 uppercase tracking-wider hover:text-red-700 transition-colors">
                  Apply Discount Code
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${discountOpen ? 'rotate-180' : ''}`} />
                </button>
                {discountOpen && (
                  <div className="mt-3 flex gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <input type="text" placeholder="Enter discount code" className="flex-1 border border-gray-300 rounded px-4 py-2 text-sm focus:outline-none focus:border-gray-900 transition-colors" />
                    <button className="bg-gray-900 text-white text-xs font-bold uppercase tracking-wider px-6 py-2 hover:bg-gray-800 transition-colors active:scale-95">
                      Apply
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right — Summary */}
            <div className="lg:w-[360px] flex-shrink-0">
              <div className="lg:sticky lg:top-6 bg-gray-50 border border-gray-200 rounded p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5 italic" style={serif}>Summary</h2>

                <div className="space-y-3 text-sm border-b border-gray-200 pb-4 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900 font-medium">{fmt(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping (Free Shipping)</span>
                    <span className="text-gray-900 font-medium">₹0.00</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-base font-bold text-gray-900 uppercase tracking-wider" style={serif}>ORDER TOTAL</span>
                  <span className="text-xl font-bold text-gray-900" style={serif}>{fmt(subtotal)}</span>
                </div>

                <Link
                  to="/checkout/shipping"
                  className="block w-full bg-red-600 text-white text-center text-xs font-bold uppercase tracking-[0.2em] py-3.5 hover:bg-red-700 transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
                >
                  CHECKOUT NOW
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
