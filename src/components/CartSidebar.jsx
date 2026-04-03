import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN') + '.00';
const serif = { fontFamily: "'Georgia','Times New Roman',serif" };

const CartSidebar = () => {
  const { items, updateQty, removeItem, totalItems, subtotal, sidebarOpen, setSidebarOpen } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-400 ease-out ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <span className="text-sm font-bold text-gray-900">{totalItems} Items in Cart</span>
            <span className="ml-4 text-sm text-gray-500">Cart Subtotal: <strong className="text-gray-900">{fmt(subtotal)}</strong></span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors active:scale-90">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Proceed Button */}
        <div className="px-6 py-3">
          <Link
            to="/checkout/shipping"
            onClick={() => setSidebarOpen(false)}
            className="block w-full bg-red-600 text-white text-center text-xs font-bold uppercase tracking-[0.2em] py-3.5 hover:bg-red-700 transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
          >
            PROCEED TO CHECKOUT
          </Link>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5" style={{ maxHeight: 'calc(100vh - 200px)' }}>
          {items.length === 0 && (
            <div className="text-center py-16">
              <p className="text-4xl mb-3">🛒</p>
              <p className="text-gray-400 text-sm">Your cart is empty</p>
            </div>
          )}

          {items.map((item) => (
            <div key={`${item.category}-${item.id}`} className="flex gap-4 pb-5 border-b border-gray-100 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="w-20 h-20 bg-gray-50 rounded flex-shrink-0 flex items-center justify-center p-2">
                <img src={item.image} alt={item.name} className="object-contain w-full h-full" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-gray-900 truncate" style={serif}>{item.name}</h4>
                <p className="text-sm font-semibold text-gray-800 mt-1">{fmt(item.price * item.qty)}</p>
                <p className="text-xs text-gray-500 mt-0.5">FRAME: {item.specs?.frame || 'N/A'}</p>

                {/* Qty controls */}
                <div className="flex items-center gap-3 mt-2">
                  <div className="inline-flex items-center border border-gray-300 rounded">
                    <button onClick={() => updateQty(item.id, item.category, item.qty - 1)} className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors active:scale-90">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-7 h-7 flex items-center justify-center text-xs font-semibold border-x border-gray-300">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.category, item.qty + 1)} className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors active:scale-90">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button onClick={() => removeItem(item.id, item.category)} className="text-gray-400 hover:text-red-600 transition-colors active:scale-90">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View and Edit Cart link */}
        {items.length > 0 && (
          <div className="px-6 py-3 border-t border-gray-200">
            <Link
              to="/cart"
              onClick={() => setSidebarOpen(false)}
              className="block text-center text-sm text-gray-600 hover:text-gray-900 underline transition-colors"
            >
              View and Edit Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
