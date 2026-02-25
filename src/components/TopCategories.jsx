'use client';

import { Link } from 'react-router-dom';

const categories = [
    {
        id: 1,
        name: 'Eyeglasses',
        image: 'https://static5.lenskart.com/media/uploads/eyeglasses-top-grid-080126.png',
        href: '/eyeglasses',
    },
    {
        id: 2,
        name: 'Sunglasses',
        image: 'https://static5.lenskart.com/media/uploads/sun-grid-080126.png',
        href: '/sunglasses',
    },
    {
        id: 3,
        name: 'Special Power',
        image: 'https://static5.lenskart.com/media/uploads/special-grid-080126.png',
        href: '/special-power',
    },
    {
        id: 4,
        name: 'Contact Lenses',
        image: 'https://static5.lenskart.com/media/uploads/cl-grid-080126.png',
        href: '/contact-lenses',
    },
    {
        id: 5,
        name: 'Kids Glasses',
        image: 'https://static5.lenskart.com/media/uploads/kids-grid-080126.png',
        href: '/kids-glasses',
    },
];

const TopCategories = () => {
    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-blue-900 mb-12">Top Categories</h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                    {categories.map((category, index) => (
                        <Link
                            key={category.id}
                            to={category.href}
                            className="group opacity-0 animate-[zoomIn_0.6s_ease-out_forwards]"
                            style={{
                                animationDelay: `${index * 0.1}s`,
                            }}
                        >
                            <div className="flex flex-col items-center cursor-pointer">
                                <div className="relative mb-4 w-full aspect-square bg-gray-100 rounded-2xl flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110 overflow-hidden">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <p className="text-center text-sm font-medium text-blue-700">{category.name}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default TopCategories;