'use client';

import { useState, useEffect, useRef } from 'react';

const trendingCards = [
    {
        id: 1,
        title: 'Superman',
        subtitle: 'Inspired by Superman',
        videoUrl:
            'https://res.cloudinary.com/dof7yblai/video/upload/v1747895249/Sequence_01_cq8dxe.mp4',
        poster:
            'https://static1.lenskart.com/media/desktop/img/2024/may/superman/Superman_Desktop_Banner.jpg',
        buttonText: 'Shop Now',
    },
    {
        id: 2,
        title: 'Superman Collection',
        subtitle: 'Inspired by Superman',
        videoUrl:
            'https://res.cloudinary.com/dof7yblai/video/upload/v1744090163/diving_d295is.mp4',
        poster:
            'https://images.pexels.com/photos/3991467/pexels-photo-3991467.jpeg',
        buttonText: 'Shop now',
    },
    {
        id: 3,
        title: 'LE PETIT LUNETIER',
        subtitle: 'French Collection',
        videoUrl:
            'https://res.cloudinary.com/dof7yblai/video/upload/v1744090499/jetskii_lkxi0q.mp4',
        poster:
            'https://images.pexels.com/photos/3988168/pexels-photo-3988168.jpeg',
        buttonText: 'Shop now',
    },
    {
        id: 4,
        title: 'Harry Potter',
        subtitle: 'Limited Edition',
        videoUrl:
            'https://res.cloudinary.com/dof7yblai/video/upload/v1744044442/boatparty_s7ri8o.mp4',
        poster:
            'https://images.pexels.com/photos/3045163/pexels-photo-3045163.jpeg',
        buttonText: 'Shop Now',
    },
];

const extendedCards = [...trendingCards, ...trendingCards];

const TrendingCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsPerView, setCardsPerView] = useState(4);
    const [isTransitioning, setIsTransitioning] = useState(true);

    const videoRefs = useRef([]);

    useEffect(() => {
        const updateView = () => {
            if (window.innerWidth < 640) setCardsPerView(1);
            else if (window.innerWidth < 1024) setCardsPerView(2);
            else setCardsPerView(4);
        };

        updateView();
        window.addEventListener('resize', updateView);
        return () => window.removeEventListener('resize', updateView);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(prev => prev + 1);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        videoRefs.current.forEach((video, index) => {
            if (!video) return;

            if (index === currentIndex) {
                video.currentTime = 0;
                video.muted = true;
                video.play().catch(() => { });
            } else {
                video.pause();
                video.currentTime = 0;
            }
        });
    }, [currentIndex]);

    useEffect(() => {
        if (currentIndex === trendingCards.length) {
            const timer = setTimeout(() => {
                setIsTransitioning(false);
                setCurrentIndex(0);
            }, 500);

            return () => clearTimeout(timer);
        }
    }, [currentIndex]);

    useEffect(() => {
        if (!isTransitioning) {
            const t = setTimeout(() => setIsTransitioning(true), 50);
            return () => clearTimeout(t);
        }
    }, [isTransitioning]);

    const slidePercentage = 100 / cardsPerView;

    return (
        <section className="py-12 px-4 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 lg:mb-12">
                    #Trending at Optics
                </h2>

                <div className="relative overflow-hidden">

                    <div
                        className={`flex ${isTransitioning
                                ? 'transition-transform duration-500 ease-in-out'
                                : ''
                            }`}
                        style={{
                            transform: `translateX(-${currentIndex * slidePercentage
                                }%)`,
                        }}
                    >
                        {extendedCards.map((card, idx) => (
                            <div
                                key={idx}
                                className="
                                    flex-shrink-0
                                    w-full
                                    sm:w-1/2
                                    lg:w-1/4
                                    px-2 sm:px-3
                                "
                            >
                                <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden bg-black">

                                    <video
                                        ref={(el) =>
                                            (videoRefs.current[idx] = el)
                                        }
                                        className="absolute inset-0 w-full h-full object-cover"
                                        loop
                                        muted
                                        playsInline
                                        preload="metadata"
                                        poster={
                                            idx === currentIndex
                                                ? undefined
                                                : card.poster
                                        }
                                    >
                                        <source src={card.videoUrl} type="video/mp4" />
                                    </video>

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                                    <div className="absolute inset-0 flex flex-col justify-between p-5">
                                        <div>
                                            <p className="text-white text-[10px] sm:text-xs font-bold uppercase">
                                                {card.subtitle}
                                            </p>
                                            <h3 className="text-white text-lg sm:text-2xl font-bold">
                                                {card.title}
                                            </h3>
                                        </div>

                                        <button className="bg-white/20 backdrop-blur-md text-white text-sm px-5 py-2 rounded-full hover:bg-white hover:text-black transition">
                                            {card.buttonText}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TrendingCarousel;