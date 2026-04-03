import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, Smartphone, Building, Wallet, CheckCircle } from 'lucide-react';

const fmt = (n) => '₹' + n.toLocaleString('en-IN') + '.00';
const serif = { fontFamily: "'Georgia','Times New Roman',serif" };
const inputCls = 'w-full border border-gray-300 rounded px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all duration-200 hover:border-gray-400';

const methods = [
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'netbanking', label: 'Net Banking', icon: Building },
  { id: 'cod', label: 'Cash on Delivery', icon: Wallet },
];

const PaymentPage = () => {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const [method, setMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [cardForm, setCardForm] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [upiId, setUpiId] = useState('');

  const cSet = (k) => (e) => setCardForm({ ...cardForm, [k]: e.target.value });

  const handlePlace = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    setTimeout(() => { clearCart(); navigate('/'); }, 3000);
  };

  if (orderPlaced) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center animate-in fade-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2" style={serif}>ORDER PLACED!</h1>
        <p className="text-gray-500 text-sm mb-1">Thank you for your purchase.</p>
        <p className="text-gray-400 text-xs">Redirecting to homepage…</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* Left — Payment form */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 uppercase tracking-wide mb-8" style={serif}>PAYMENT METHOD</h1>

            {/* Method selection */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {methods.map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded border-2 transition-all duration-300 hover:scale-105 active:scale-95 ${
                      method === m.id ? 'border-gray-900 bg-gray-50 shadow-md' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <Icon className={`w-6 h-6 transition-colors ${method === m.id ? 'text-gray-900' : 'text-gray-400'}`} />
                    <span className={`text-xs font-bold uppercase tracking-wider ${method === m.id ? 'text-gray-900' : 'text-gray-500'}`}>{m.label}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handlePlace} className="space-y-5">
              {method === 'card' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Card Number <span className="text-red-600">*</span></label>
                    <input type="text" value={cardForm.number} onChange={cSet('number')} className={inputCls} placeholder="1234 5678 9012 3456" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Name on Card <span className="text-red-600">*</span></label>
                    <input type="text" value={cardForm.name} onChange={cSet('name')} className={inputCls} required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Expiry Date <span className="text-red-600">*</span></label>
                      <input type="text" value={cardForm.expiry} onChange={cSet('expiry')} className={inputCls} placeholder="MM/YY" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">CVV <span className="text-red-600">*</span></label>
                      <input type="password" value={cardForm.cvv} onChange={cSet('cvv')} className={inputCls} placeholder="•••" maxLength={4} required />
                    </div>
                  </div>
                </div>
              )}

              {method === 'upi' && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">UPI ID <span className="text-red-600">*</span></label>
                  <input type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} className={inputCls} placeholder="yourname@upi" required />
                </div>
              )}

              {method === 'netbanking' && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Select Bank <span className="text-red-600">*</span></label>
                  <select className={inputCls} required>
                    <option value="">Choose your bank</option>
                    {['State Bank of India','HDFC Bank','ICICI Bank','Axis Bank','Kotak Mahindra','Punjab National Bank','Bank of Baroda'].map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              )}

              {method === 'cod' && (
                <div className="bg-amber-50 border border-amber-200 rounded p-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <p className="text-sm text-amber-800">💵 Pay with cash when your order is delivered. An additional fee of ₹50 may apply.</p>
                </div>
              )}

              <button type="submit" className="bg-red-600 text-white text-xs font-bold uppercase tracking-[0.2em] px-10 py-3.5 mt-4 hover:bg-red-700 transition-all duration-300 hover:shadow-lg active:scale-[0.98]">
                PLACE ORDER
              </button>
            </form>
          </div>

          {/* Right — Order Summary */}
          <div className="lg:w-[360px] flex-shrink-0">
            <div className="lg:sticky lg:top-6 border border-gray-200 rounded p-6">
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-[0.15em] mb-3" style={serif}>ORDER SUMMARY</h2>
              <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-4 pb-3 border-b border-gray-200">{items.reduce((s,i)=>s+i.qty,0)} ITEMS IN CART</p>

              <div className="space-y-4 mb-6 max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.category}-${item.id}`} className="flex gap-3">
                    <div className="w-14 h-14 bg-gray-50 rounded flex-shrink-0 flex items-center justify-center p-1">
                      <img src={item.image} alt={item.name} className="object-contain w-full h-full" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 uppercase truncate" style={serif}>{item.name}</p>
                      <p className="text-xs text-gray-800 mt-0.5">{fmt(item.price * item.qty)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm border-t border-gray-200 pt-4">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-700 uppercase tracking-wider text-xs">SUBTOTAL</span>
                  <span>{fmt(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gray-700 uppercase tracking-wider text-xs">SHIPPING</span>
                  <span>₹0.00</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span className="font-bold text-gray-900 uppercase text-sm" style={serif}>ORDER TOTAL</span>
                  <span className="text-lg font-bold text-gray-900" style={serif}>{fmt(subtotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
