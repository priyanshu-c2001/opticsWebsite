import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Minus, Plus, ChevronRight, Glasses, Ruler, Package, Sparkles } from 'lucide-react';
import { getProduct } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN') + '.00';
const serif = { fontFamily: "'Georgia','Times New Roman',serif" };

const Section = ({ icon: Icon, title, children }) => (
  <div className="mb-8">
    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
      {Icon && <Icon className="w-5 h-5 text-gray-700" />}
      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-[0.15em]" style={serif}>{title}</h3>
    </div>
    {children}
  </div>
);

const Spec = ({ label, value }) => (
  <li className="flex gap-2 text-sm py-1">
    <span className="font-bold text-gray-900 uppercase tracking-wider text-xs">{label}</span>
    <span className="text-gray-600">{value}</span>
  </li>
);

const ProductPage = () => {
  const { category, productId } = useParams();
  const product = getProduct(category, productId);
  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);
  const leftRef = useRef(null);
  const { toggleItem, isWished } = useWishlist();
  const wished = product ? isWished(product.id, category) : false;

  useEffect(() => { setLoaded(false); setTimeout(() => setLoaded(true), 120); }, [productId]);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <p className="text-gray-400 text-6xl mb-4">🕶</p>
        <p className="text-gray-500 text-lg">Product not found.</p>
        <Link to={`/${category || ''}`} className="mt-4 inline-block text-red-700 underline text-sm font-semibold hover:text-red-900 transition-colors">
          ← Back to {category || 'store'}
        </Link>
      </div>
    </div>
  );

  const { addItem } = useCart();

  const handleAdd = () => {
    addItem({
      id: product.id,
      category: category,
      name: product.name,
      image: product.images[0],
      price: product.price,
      oldPrice: product.oldPrice,
      sku: product.sku,
      modelCode: product.modelCode,
      specs: product.specs,
    }, qty);
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 2000);
  };
  const isContact = category?.toLowerCase() === 'contacts';

  return (
    <div className="min-h-screen bg-white">
      {/* breadcrumb */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 transition-all duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <nav className="flex items-center gap-1 text-xs text-gray-400 font-medium">
          <Link to="/" className="hover:text-gray-700 transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/${category}`} className="hover:text-gray-700 transition-colors capitalize">{category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-700">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* ═══════ LEFT — Image gallery (scrollable) ═══════ */}
          <div ref={leftRef} className={`flex-1 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            {/* Hero image */}
            <div className="bg-gray-50 aspect-square flex items-center justify-center p-8 mb-4 overflow-hidden group">
              <img
                src={product.images[selectedImg]}
                alt={product.name}
                className="object-contain w-full h-full transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3 mb-10">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`bg-gray-50 aspect-square flex items-center justify-center p-3 overflow-hidden transition-all duration-300 border-2 ${
                    selectedImg === i ? 'border-gray-900 shadow-md' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt={`View ${i + 1}`} className="object-contain w-full h-full transition-transform duration-300 hover:scale-110" />
                </button>
              ))}
            </div>

            {/* ═══════ PRODUCT DETAILS (below images on scroll) ═══════ */}
            <div className={`transition-all duration-700 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-lg font-bold text-gray-900 uppercase tracking-[0.15em] mb-4 pb-2 border-b border-gray-200" style={serif}>
                PRODUCT DETAILS
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{product.description}</p>
              <p className="text-sm text-gray-500 mb-8"><span className="font-bold text-gray-700">SKU:</span> {product.sku}</p>

              {/* Frame Description + Lens Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <Section icon={Glasses} title="Frame Description">
                  <ul className="space-y-1">
                    {Object.entries(product.frameDesc).filter(([,v]) => v !== 'N/A').map(([k, v]) => (
                      <Spec key={k} label={k.replace(/([A-Z])/g, ' $1').trim()} value={v} />
                    ))}
                  </ul>
                </Section>
                <Section icon={Sparkles} title="Lens Information">
                  <ul className="space-y-1">
                    {Object.entries(product.lensInfo).filter(([,v]) => v !== 'N/A').map(([k, v]) => (
                      <Spec key={k} label={k.replace(/([A-Z])/g, ' $1').trim()} value={v} />
                    ))}
                  </ul>
                </Section>
              </div>

              {/* Dimensions + Fitting */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <Section icon={Ruler} title="Product Dimensions">
                  <ul className="space-y-1">
                    {Object.entries(product.dimensions).map(([k, v]) => (
                      <Spec key={k} label={k.replace(/([A-Z])/g, ' $1').trim()} value={v} />
                    ))}
                  </ul>
                </Section>
                {!isContact && (
                  <Section icon={Glasses} title="Fitting">
                    <ul className="space-y-1">
                      {Object.entries(product.fitting).filter(([,v]) => v !== 'N/A').map(([k, v]) => (
                        <Spec key={k} label={k.replace(/([A-Z])/g, ' $1').trim()} value={v} />
                      ))}
                    </ul>
                  </Section>
                )}
              </div>

              {/* Included */}
              <Section icon={Package} title="Included In Your Order">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {product.included.map((item) => (
                    <div key={item} className="flex items-center gap-2 py-2 px-3 border border-gray-100 rounded bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                      <Package className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Polarized Benefits */}
              {product.badge === 'Polarized' && (
                <div className="mt-8">
                  <h3 className="text-center text-lg font-bold text-gray-900 uppercase tracking-[0.15em] mb-6" style={serif}>
                    BENEFITS OF POLARIZED LENSES
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { title: 'ELIMINATES GLARES', icon: '🚫', color: 'bg-red-50 border-red-100' },
                      { title: 'INCREASES VISUAL CLARITY', icon: '👁', color: 'bg-blue-50 border-blue-100' },
                      { title: 'ENHANCES CONTRAST', icon: '🎯', color: 'bg-green-50 border-green-100' },
                      { title: 'REDUCES EYE STRAIN', icon: '😌', color: 'bg-amber-50 border-amber-100' },
                    ].map((b) => (
                      <div key={b.title} className={`${b.color} border rounded-lg p-4 text-center transition-all duration-300 hover:shadow-md hover:scale-105`}>
                        <div className="text-3xl mb-2">{b.icon}</div>
                        <p className="text-xs font-bold text-gray-800 uppercase tracking-wider">{b.title}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-center text-xs text-gray-500 mt-4 italic">
                    Ray-Ban polarized lenses, the result of more than 70 years of innovation and research, block more than 99% of the reflected lights.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ═══════ RIGHT — Sticky sidebar ═══════ */}
          <div className="lg:w-[380px] flex-shrink-0">
            <div className={`lg:sticky lg:top-6 transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              {/* Name + wishlist */}
              <div className="flex items-start justify-between gap-4 mb-3">
                <h1 className="text-xl font-bold text-gray-900 uppercase tracking-wide" style={serif}>{product.name}</h1>
                <button onClick={() => toggleItem({ id: product.id, category, name: product.name, image: product.images[0], price: product.price, oldPrice: product.oldPrice, sku: product.sku, modelCode: product.modelCode, specs: product.specs, badge: product.badge })} className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-all duration-200 active:scale-90">
                  <Heart className={`w-5 h-5 transition-all duration-300 ${wished ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-400 hover:text-red-400'}`} />
                </button>
              </div>

              {/* Size + Face guide */}
              <div className="flex gap-4 mb-5 text-xs text-gray-500 underline">
                <button className="hover:text-gray-900 transition-colors">Size Guide</button>
                <button className="hover:text-gray-900 transition-colors">Face Guide</button>
              </div>

              {/* Specs */}
              <div className="space-y-1 mb-6 text-sm">
                <div><span className="font-bold text-gray-900 uppercase tracking-wider text-xs">Frame</span>{' '}<span className="text-gray-600">{product.specs.frame}</span></div>
                <div><span className="font-bold text-gray-900 uppercase tracking-wider text-xs">Lenses</span>{' '}<span className="text-gray-600">{product.specs.lenses}</span></div>
                <div><span className="font-bold text-gray-900 uppercase tracking-wider text-xs">Lens Technology</span>{' '}<span className="text-gray-600">{product.specs.lensTech}</span></div>
              </div>

              {/* Colors */}
              {product.colors.length > 0 && (
                <div className="mb-6">
                  <p className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Color</p>
                  <div className="flex gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        title={c.name}
                        className={`w-12 h-12 rounded border-2 transition-all duration-200 hover:scale-110 flex items-center justify-center ${
                          c.active ? 'border-gray-900 shadow-md' : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-sm" style={{ backgroundColor: c.hex }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <p className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Qty</p>
                <div className="inline-flex items-center border border-gray-300 rounded">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all active:scale-90">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 h-10 flex items-center justify-center text-sm font-semibold text-gray-900 border-x border-gray-300">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all active:scale-90">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Price + Add to Bag */}
              <div className="bg-gray-50 border border-gray-200 rounded p-5 mb-6">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-gray-500 font-medium">MRP</span>
                      <span className="text-2xl font-bold text-gray-900" style={serif}>{fmt(product.price)}</span>
                    </div>
                    {product.oldPrice && (
                      <span className="text-sm text-red-600 line-through ml-10">{fmt(product.oldPrice)}</span>
                    )}
                    <p className="text-xs text-gray-400 mt-1">(incl. of all taxes)</p>
                  </div>
                  <button
                    onClick={handleAdd}
                    className={`px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                      addedToBag
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-red-600 text-white hover:bg-red-700 hover:shadow-lg'
                    }`}
                  >
                    {addedToBag ? '✓ ADDED' : 'ADD TO BAG'}
                  </button>
                </div>
              </div>

              {/* Model Code */}
              <div className="text-sm mb-4">
                <span className="font-bold text-gray-900 text-xs uppercase tracking-wider">Model Code:</span>{' '}
                <span className="text-gray-600">{product.modelCode}</span>
              </div>

              {/* Description in sidebar */}
              <p className="text-xs text-gray-500 leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
