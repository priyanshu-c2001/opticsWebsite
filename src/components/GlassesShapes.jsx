'use client';

import { Link } from 'react-router-dom';

const shapes = [
    {
        id: 1,
        name: 'Rectangle',
        image: 'https://static5.lenskart.com/media/uploads/Rectangledesktop-18-12.png',
        href: '/shapes/rectangle',
    },
    {
        id: 2,
        name: 'Cateye',
        image: 'https://static5.lenskart.com/media/uploads/Cateyedesktop-18-12.png',
        href: '/shapes/cateye',
    },
    {
        id: 3,
        name: 'Aviator',
        image: 'https://static5.lenskart.com/media/uploads/Aviatordesktop-18-12.png',
        href: '/shapes/aviator',
    },
    {
        id: 4,
        name: 'Geometric',
        image: 'https://static5.lenskart.com/media/uploads/Geometricdesktop-18-12.png',
        href: '/shapes/geometric',
    },
    {
        id: 5,
        name: 'Round',
        image: 'https://static5.lenskart.com/media/uploads/Rounddesktop-18-12.png',
        href: '/shapes/round',
    },
    {
        id: 6,
        name: 'Clubmaster',
        image: 'https://static5.lenskart.com/media/uploads/Clubmasterdesktop-18-12.png',
        href: '/shapes/clubmaster',
    },
];

const GlassesShapes = () => {
    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-blue-900 mb-12 text-left">
                    Get the perfect shape – Eyeglasses
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                    {shapes.map((shape, index) => (
                        <Link
                            key={shape.id}
                            to={shape.href}
                            className="group opacity-0 animate-[zoomIn_0.6s_ease-out_forwards]"
                            style={{
                                animationDelay: `${index * 0.1}s`,
                            }}
                        >
                            <div className="flex flex-col items-center cursor-pointer">
                                <div className="relative mb-4 w-full aspect-square bg-gray-100 rounded-full flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110 overflow-hidden">
                                    <img
                                        src={shape.image}
                                        alt={shape.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <p className="text-center text-sm font-semibold text-blue-900">
                                    {shape.name}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default GlassesShapes;