import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN') + '.00';
const serif = { fontFamily: "'Georgia','Times New Roman',serif" };

const Field = ({ label, required, children }) => (
  <div>
    <label className="block text-xs font-bold text-gray-700 mb-1.5">
      {label} {required && <span className="text-red-600">*</span>}
    </label>
    {children}
  </div>
);

const inputCls = 'w-full border border-gray-300 rounded px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all duration-200 hover:border-gray-400';

const ShippingPage = () => {
  const navigate = useNavigate();
  const { items, subtotal } = useCart();
  const [form, setForm] = useState({ firstName: '', lastName: '', street1: '', street2: '', zip: '', state: '', city: '', country: 'India', phone: '' });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleNext = (e) => {
    e.preventDefault();
    navigate('/checkout/payment');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* Left — Form */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 uppercase tracking-wide mb-8" style={serif}>SHIPPING ADDRESS</h1>
            <form onSubmit={handleNext} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="First Name" required>
                  <input type="text" value={form.firstName} onChange={set('firstName')} className={inputCls} required />
                </Field>
                <Field label="Last Name" required>
                  <input type="text" value={form.lastName} onChange={set('lastName')} className={inputCls} required />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-3">
                  <Field label="Street Address" required>
                    <input type="text" value={form.street1} onChange={set('street1')} className={inputCls} required />
                  </Field>
                  <input type="text" value={form.street2} onChange={set('street2')} className={inputCls} placeholder="Apartment, suite, etc." />
                </div>
                <Field label="Zip/Postal Code">
                  <input type="text" value={form.zip} onChange={set('zip')} className={inputCls} />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="State/Province" required>
                  <select value={form.state} onChange={set('state')} className={inputCls} required>
                    <option value="">Please select a region, state or province.</option>
                    {['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <Field label="City" required>
                  <input type="text" value={form.city} onChange={set('city')} className={inputCls} required />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Country" required>
                  <input type="text" value={form.country} onChange={set('country')} className={inputCls} readOnly />
                </Field>
                <Field label="Phone Number" required>
                  <input type="tel" value={form.phone} onChange={set('phone')} className={inputCls} required />
                </Field>
              </div>

              <button type="submit" className="bg-red-600 text-white text-xs font-bold uppercase tracking-[0.2em] px-10 py-3 mt-4 hover:bg-red-700 transition-all duration-300 hover:shadow-lg active:scale-[0.98]">
                NEXT
              </button>
            </form>
          </div>

          {/* Right — Order Summary */}
          <div className="lg:w-[360px] flex-shrink-0">
            <div className="lg:sticky lg:top-6 border border-gray-200 rounded p-6">
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-[0.15em] mb-3" style={serif}>ORDER SUMMARY</h2>
              <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-4 pb-3 border-b border-gray-200">{items.reduce((s,i)=>s+i.qty,0)} ITEMS IN CART</p>

              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.category}-${item.id}`} className="flex gap-3">
                    <div className="w-16 h-16 bg-gray-50 rounded flex-shrink-0 flex items-center justify-center p-1">
                      <img src={item.image} alt={item.name} className="object-contain w-full h-full" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 uppercase truncate" style={serif}>{item.name}</p>
                      <p className="text-xs text-gray-800 font-medium mt-0.5">{fmt(item.price * item.qty)}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">FRAME: {item.specs?.frame || 'N/A'}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm border-t border-gray-200 pt-4">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-700 uppercase tracking-wider text-xs">CART SUBTOTAL</span>
                  <span className="text-gray-900 font-medium">{fmt(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <div>
                    <span className="font-bold text-gray-700 uppercase tracking-wider text-xs">SHIPPING</span>
                    <br/>
                    <span className="text-xs text-gray-500">FREE SHIPPING</span>
                  </div>
                  <span className="text-gray-900 font-medium">₹0.00</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200 mt-2">
                  <span className="font-bold text-gray-900 uppercase tracking-wider text-sm" style={serif}>ORDER TOTAL</span>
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

export default ShippingPage;
