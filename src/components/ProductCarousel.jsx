'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const products = [
    { id: 1, name: 'Aviator Classic', image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb3025i_004_78_030a_new.png', price: '₹10,990.00' },
    { id: 2, name: 'Round', image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb2140_901_030a.png', price: '₹8,690.00' },
    { id: 3, name: 'Wayfarer', image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb3447i_001_030a_1.png', price: '₹12,790.00' },
    { id: 4, name: 'New Wayfarer', image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb3025_002_48_030a_new.png', price: '₹14,090.00' },
    { id: 5, name: 'Classic Round', image: 'https://india.ray-ban.com/media/catalog/product/cache/9c388a372adceb7533a34d93b7f26458/0/r/0rb2132_901_58_030a_1.png', price: '₹9,890.00' },
    { id: 6, name: 'Modern Square', image: 'https://india.ray-ban.com/media/catalog/product/cache/9198bde1d0eff71feec5e39d680e88c5/0/r/0rb3025_919648_030a_new_1.png', price: '₹11,590.00' },
];

const ProductCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [autoPlay, setAutoPlay] = useState(true);
    const [itemsToScroll, setItemsToScroll] = useState(1);
    const autoPlayTimer = useRef(null);
    const inactivityTimer = useRef(null);

    const totalItems = products.length;

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) setItemsToScroll(4);
            else if (window.innerWidth >= 640) setItemsToScroll(2);
            else setItemsToScroll(1);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (!autoPlay) return;

        autoPlayTimer.current = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % totalItems);
        }, 3000);

        return () => {
            if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
        };
    }, [autoPlay, totalItems]);

    const resetInactivityTimer = () => {
        if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
        inactivityTimer.current = setTimeout(() => {
            setAutoPlay(true);
        }, 5000);
    };

    const handlePrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
        setAutoPlay(false);
        resetInactivityTimer();
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % totalItems);
        setAutoPlay(false);
        resetInactivityTimer();
    };

    useEffect(() => {
        return () => {
            if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
        };
    }, []);

    const displayProducts = [...products, ...products, ...products];

    return (
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl sm:text-4xl font-bold text-center text-gray-700 mb-8 sm:mb-12">
                    OUR MOST LOVED STYLES
                </h2>

                <div className="relative group">
                    <div className="overflow-hidden px-1">
                        <div
                            className="flex transition-transform duration-700 ease-out"
                            style={{
                                transform: `translateX(-${currentIndex * (100 / itemsToScroll)}%)`,
                            }}
                        >
                            {displayProducts.map((product, index) => (
                                <div
                                    key={`${product.id}-${index}`}
                                    className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 px-2"
                                >
                                    <div className="bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
                                        <div className="w-full h-64 bg-gray-100 flex items-center justify-center p-6">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="object-contain w-full h-full transition-transform duration-300 hover:scale-105"
                                            />
                                        </div>

                                        <div className="p-4 sm:p-6 bg-white">
                                            <h3 className="text-xs sm:text-base font-bold text-gray-900 uppercase tracking-wide mb-1">
                                                {product.name}
                                            </h3>
                                            <p className="text-sm sm:text-lg font-semibold text-gray-700">
                                                {product.price}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handlePrevious}
                        className="absolute left-0 sm:-left-12 top-1/2 -translate-y-1/2 z-20 bg-white/90 sm:bg-white hover:bg-gray-100 text-gray-900 p-2 sm:p-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                        aria-label="Previous products"
                    >
                        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>

                    <button
                        onClick={handleNext}
                        className="absolute right-0 sm:-right-12 top-1/2 -translate-y-1/2 z-20 bg-white/90 sm:bg-white hover:bg-gray-100 text-gray-900 p-2 sm:p-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                        aria-label="Next products"
                    >
                        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ProductCarousel;