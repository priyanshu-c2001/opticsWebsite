'use client';

import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

const AnnouncementBar = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isSliding, setIsSliding] = useState(false);

    const announcements = [
        {
            icon: <ShoppingBag className="w-4 h-4" />,
            text: 'Ray-Ban® Official Store India : Free Shipping',
        },
        {
            icon: <ShoppingBag className="w-4 h-4" />,
            text: 'Exclusive Offers on Premium Collections : Shop Now',
        },
        {
            icon: <ShoppingBag className="w-4 h-4" />,
            text: '30% Off on Selected Items : Limited Time Only',
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setIsSliding(true);

            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % announcements.length);
                setIsSliding(false);
            }, 300);
        }, 3000);

        return () => clearInterval(interval);
    }, [announcements.length]);

    return (
        <div className="w-full bg-gray-100 text-black py-2 px-4">
            <div className="flex items-center justify-center gap-1 overflow-hidden">
                <div className="flex-shrink-0">
                    {announcements[currentIndex].icon}
                </div>
                <div
                    className={`transition-all duration-300 ease-in-out ${isSliding ? 'opacity-0 translate-x-full' : 'opacity-100 translate-x-0'
                        }`}
                >
                    <p className="text-xs font-semibold text-center whitespace-nowrap">
                        {announcements[currentIndex].text}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AnnouncementBar;