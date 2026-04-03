'use client';

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SlidersHorizontal, Tag, Percent, ChevronDown, Heart, ShoppingCart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

/* ───────────────────────── product data per category ───────────────────────── */

const categoryData = {
    sunglasses: {
        title: 'SUNGLASSES',
        filters: ['All Filters', 'ALL PROMOS', '20% OFF'],
        subcategories: {
            men: { label: 'Men' },
            women: { label: 'Women' },
            kids: { label: 'Kids' },
        },
        products: [
            {
                id: 1,
                name: 'AVIATOR TOTAL BLACK',
                image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb3025i_004_78_030a_new.png',
                price: 14990,
                oldPrice: null,
                badge: 'Polarized',
            },
            {
                id: 2,
                name: 'Metal Man Sunglass',
                image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb3025_002_48_030a_new.png',
                price: 7192,
                oldPrice: 8990,
                badge: null,
            },
            {
                id: 3,
                name: 'Aviator Large Metal',
                image: 'https://india.ray-ban.com/media/catalog/product/cache/9198bde1d0eff71feec5e39d680e88c5/0/r/0rb3025_919648_030a_new_1.png',
                price: 19090,
                oldPrice: null,
                badge: null,
            },
            {
                id: 4,
                name: 'Wayfarer Classic',
                image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb2140_901_030a.png',
                price: 12790,
                oldPrice: null,
                badge: 'Polarized',
            },
            {
                id: 5,
                name: 'Round Metal',
                image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb3447i_001_030a_1.png',
                price: 9890,
                oldPrice: 12490,
                badge: null,
            },
            {
                id: 6,
                name: 'Clubmaster Classic',
                image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb2132_901_58_030a_1.png',
                price: 11590,
                oldPrice: null,
                badge: 'Polarized',
            },
        ],
    },

    eyeglasses: {
        title: 'EYEGLASSES',
        filters: ['All Filters', 'ALL PROMOS', '30% OFF'],
        subcategories: {
            men: { label: 'Men' },
            women: { label: 'Women' },
            kids: { label: 'Kids' },
        },
        products: [
            {
                id: 1,
                name: 'CLUBMASTER OPTICS',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//l/i/lenskart-air-la-e13568-c2-eyeglasses_g_9642_1_14jan25.jpg',
                price: 8490,
                oldPrice: null,
                badge: 'Blue Light',
            },
            {
                id: 2,
                name: 'Round Optics Classic',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//v/i/vincent-chase-vc-e15070-c1-eyeglasses_g_5765_1_14jan25.jpg',
                price: 5990,
                oldPrice: 7490,
                badge: null,
            },
            {
                id: 3,
                name: 'Rectangular Frame',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//l/i/lenskart-air-la-e13569-c3-eyeglasses_g_9646_1_14jan25.jpg',
                price: 6290,
                oldPrice: null,
                badge: null,
            },
            {
                id: 4,
                name: 'Cat Eye Frame',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//v/i/vincent-chase-vc-e15071-c2-eyeglasses_g_5812_1_14jan25.jpg',
                price: 4990,
                oldPrice: null,
                badge: 'Blue Light',
            },
            {
                id: 5,
                name: 'Aviator Optics',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//l/i/lenskart-air-la-e13808-c2-eyeglasses_g_9842_1_14jan25.jpg',
                price: 7290,
                oldPrice: 8990,
                badge: null,
            },
            {
                id: 6,
                name: 'Geometric Frame',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//v/i/vincent-chase-vc-e15069-c1-eyeglasses_g_6006_1_14jan25.jpg',
                price: 5590,
                oldPrice: null,
                badge: null,
            },
        ],
    },

    contacts: {
        title: 'CONTACTS',
        filters: ['All Filters', 'ALL PROMOS', 'BEST SELLERS'],
        subcategories: {
            'daily wear': { label: 'Daily Wear' },
            monthly: { label: 'Monthly' },
            colored: { label: 'Colored' },
        },
        products: [
            {
                id: 1,
                name: 'Aqua Comfort Plus',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//j/o/johnson-johnson-1-day-acuvue-moist-30-lens-box_csvfile-1696830571108-1_06jan25.jpg',
                price: 1250,
                oldPrice: 1490,
                badge: 'Daily',
            },
            {
                id: 2,
                name: 'Air Optix Night & Day',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//a/i/air-optix-aqua-6-lens-box_csvfile-1696484523504_06jan25.jpg',
                price: 2190,
                oldPrice: null,
                badge: 'Monthly',
            },
            {
                id: 3,
                name: 'FreshLook ColorBlends',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//a/l/alcon-freshlook-colorblends-2-lens-box_csvfile-1696484497498-1_06jan25.jpg',
                price: 1690,
                oldPrice: null,
                badge: 'Colored',
            },
            {
                id: 4,
                name: 'Bausch + Lomb ULTRA',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//b/a/bausch-lomb-soflens-monthly-6-lens-box_csvfile-1696413937974_06jan25.jpg',
                price: 1890,
                oldPrice: 2290,
                badge: null,
            },
            {
                id: 5,
                name: 'Acuvue Oasys',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//j/o/johnson-johnson-acuvue-oasys-6-lens-box_csvfile-1696830499746-1_06jan25.jpg',
                price: 2490,
                oldPrice: null,
                badge: 'Bi-Weekly',
            },
            {
                id: 6,
                name: 'Soflens Natural Colors',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//b/a/bausch-lomb-soflens-natural-colors-2-lens-box_csvfile-1696413984766_06jan25.jpg',
                price: 999,
                oldPrice: 1299,
                badge: 'Colored',
            },
        ],
    },

    'special power': {
        title: 'SPECIAL POWER',
        filters: ['All Filters', 'ALL PROMOS', 'NEW ARRIVALS'],
        subcategories: {
            'blue light': { label: 'Blue Light' },
            progressive: { label: 'Progressive' },
            reading: { label: 'Reading' },
        },
        products: [
            {
                id: 1,
                name: 'Zero Power Blue Cut',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//l/i/lenskart-air-la-e13568-c2-eyeglasses_g_9642_1_14jan25.jpg',
                price: 3490,
                oldPrice: null,
                badge: 'Blue Light',
            },
            {
                id: 2,
                name: 'Progressive Comfort',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//v/i/vincent-chase-vc-e15070-c1-eyeglasses_g_5765_1_14jan25.jpg',
                price: 8990,
                oldPrice: 10490,
                badge: 'Progressive',
            },
            {
                id: 3,
                name: 'Reading +1.50',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//l/i/lenskart-air-la-e13569-c3-eyeglasses_g_9646_1_14jan25.jpg',
                price: 1990,
                oldPrice: null,
                badge: 'Reading',
            },
            {
                id: 4,
                name: 'Digital Screen Guard',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//v/i/vincent-chase-vc-e15071-c2-eyeglasses_g_5812_1_14jan25.jpg',
                price: 2990,
                oldPrice: null,
                badge: 'Blue Light',
            },
            {
                id: 5,
                name: 'Progressive HD Vision',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//l/i/lenskart-air-la-e13808-c2-eyeglasses_g_9842_1_14jan25.jpg',
                price: 12990,
                oldPrice: 14990,
                badge: 'Progressive',
            },
            {
                id: 6,
                name: 'Reading +2.00',
                image: 'https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//v/i/vincent-chase-vc-e15069-c1-eyeglasses_g_6006_1_14jan25.jpg',
                price: 2490,
                oldPrice: null,
                badge: 'Reading',
            },
        ],
    },
};

/* ───────────────────────── helper ───────────────────────── */

const formatPrice = (n) => '₹' + n.toLocaleString('en-IN') + '.00';

const filterIcon = (text) => {
    if (text === 'All Filters') return <SlidersHorizontal className="w-4 h-4" />;
    if (text.includes('PROMOS')) return <Tag className="w-4 h-4" />;
    return <Percent className="w-4 h-4" />;
};

/* ───────────────────────── component ───────────────────────── */

const CategoryPage = () => {
    const { category, subcategory } = useParams();
    const [sortBy, setSortBy] = useState('Newest First');
    const [sortOpen, setSortOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const { toggleItem, isWished } = useWishlist();

    const catKey = category?.toLowerCase() || '';
    const data = categoryData[catKey];

    useEffect(() => {
        setIsLoaded(false);
        const t = setTimeout(() => setIsLoaded(true), 120);
        return () => clearTimeout(t);
    }, [category, subcategory]);

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <p className="text-gray-500 text-lg">Category not found.</p>
            </div>
        );
    }

    const subLabel = subcategory
        ? Object.values(data.subcategories).find(
              (s) => s.label.toLowerCase() === subcategory.toLowerCase()
          )?.label
        : null;

    const displayTitle = subLabel ? `${data.title} — ${subLabel}` : data.title;

    const sortOptions = ['Newest First', 'Price: Low to High', 'Price: High to Low', 'Popularity'];

    let products = [...data.products];
    if (sortBy === 'Price: Low to High') products.sort((a, b) => a.price - b.price);
    if (sortBy === 'Price: High to Low') products.sort((a, b) => b.price - a.price);

    const handleWishlistToggle = (e, product) => {
        e.preventDefault();
        e.stopPropagation();
        toggleItem({ id: product.id, category: catKey, name: product.name, image: product.image, price: product.price, oldPrice: product.oldPrice, badge: product.badge });
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

                {/* ── Title ── */}
                <h1
                    className={`text-3xl sm:text-4xl font-bold text-gray-900 uppercase tracking-wide mb-6 transition-all duration-700 ${
                        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                    }`}
                    style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                >
                    {displayTitle}
                </h1>

                {/* ── Filter bar + Sort ── */}
                <div
                    className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 transition-all duration-700 delay-100 ${
                        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                >
                    {/* filter pills */}
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                        {data.filters.map((f, i) => (
                            <button
                                key={f}
                                onClick={() => setActiveFilter(activeFilter === f ? null : f)}
                                className={`inline-flex items-center gap-2 px-4 py-2 border rounded-sm text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                                    activeFilter === f
                                        ? 'bg-gray-900 text-white border-gray-900 shadow-md'
                                        : 'bg-white text-gray-700 border-gray-300 hover:border-gray-900 hover:shadow-sm'
                                }`}
                            >
                                {filterIcon(f)}
                                {f}
                            </button>
                        ))}
                    </div>

                    {/* sort dropdown */}
                    <div className="relative flex-shrink-0">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Sort By:</span>
                            <button
                                onClick={() => setSortOpen(!sortOpen)}
                                className="flex items-center gap-1 bg-gray-100 border border-gray-300 rounded-sm px-4 py-2 text-sm font-medium text-gray-800 hover:border-gray-500 transition-all duration-200 min-w-[160px] justify-between"
                            >
                                {sortBy}
                                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${sortOpen ? 'rotate-180' : ''}`} />
                            </button>
                        </div>

                        {sortOpen && (
                            <div className="absolute right-0 mt-1 bg-white border border-gray-200 rounded shadow-lg z-30 min-w-[180px] animate-in fade-in zoom-in-95 duration-200">
                                {sortOptions.map((opt) => (
                                    <button
                                        key={opt}
                                        onClick={() => { setSortBy(opt); setSortOpen(false); }}
                                        className={`block w-full text-left px-4 py-2.5 text-sm transition-colors duration-200 ${
                                            sortBy === opt
                                                ? 'bg-gray-100 text-gray-900 font-semibold'
                                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* ── Product grid ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product, index) => (
                        <Link
                            to={`/${category}/product/${product.id}`}
                            key={product.id}
                            className={`group bg-gray-50 rounded overflow-hidden transition-all duration-700 block ${
                                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                            style={{ transitionDelay: `${200 + index * 80}ms` }}
                        >
                            {/* image container */}
                            <div className="relative bg-gray-100 aspect-[4/3] flex items-center justify-center p-6 overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="object-contain w-full h-full transition-transform duration-500 ease-out group-hover:scale-110"
                                />

                                {/* wishlist btn */}
                                <button
                                    onClick={(e) => handleWishlistToggle(e, product)}
                                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hover:bg-white hover:shadow-md"
                                >
                                    <Heart
                                        className={`w-4 h-4 transition-colors duration-200 ${
                                            isWished(product.id, catKey)
                                                ? 'fill-red-500 text-red-500'
                                                : 'text-gray-600'
                                        }`}
                                    />
                                </button>

                                {/* quick add btn */}
                                <button className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-gray-900 text-white text-xs font-bold uppercase tracking-widest px-6 py-2.5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 hover:bg-red-700 active:scale-95">
                                    <ShoppingCart className="w-3.5 h-3.5" />
                                    Quick Add
                                </button>
                            </div>

                            {/* info */}
                            <div className="px-4 py-4 bg-white border-t border-gray-100">
                                <h3
                                    className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-1 group-hover:text-red-700 transition-colors duration-300"
                                    style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                                >
                                    {product.name}
                                </h3>

                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm font-semibold text-gray-800">
                                        {formatPrice(product.price)}
                                    </span>
                                    {product.oldPrice && (
                                        <span className="text-sm text-red-600 line-through">
                                            {formatPrice(product.oldPrice)}
                                        </span>
                                    )}
                                </div>

                                {product.badge && (
                                    <div className="inline-flex items-center gap-1 mt-1">
                                        <span className="text-xs text-gray-500 font-medium tracking-wide">
                                            ⊘ {product.badge}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* close sort dropdown on outside click */}
            {sortOpen && (
                <div className="fixed inset-0 z-20" onClick={() => setSortOpen(false)} />
            )}
        </div>
    );
};

export default CategoryPage;
